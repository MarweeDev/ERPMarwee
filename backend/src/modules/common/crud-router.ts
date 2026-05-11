import { Router } from 'express';
import { ZodSchema } from 'zod';
import { asyncHandler } from '../../middleware/async-handler.js';
import { validateBody } from '../../middleware/validate-body.js';
import { requireAuth } from '../../middleware/auth.js';
import { AuthRequest } from '../../types/http.js';
import { recordAudit } from '../../utils/audit.js';
import { listQuerySchema } from './schemas.js';

type Delegate = {
  findMany(args?: any): Promise<any[]>;
  findUnique(args: any): Promise<any>;
  count(args?: any): Promise<number>;
  create(args: any): Promise<any>;
  update(args: any): Promise<any>;
};

interface CrudRouterOptions {
  entityName: string;
  delegate: Delegate;
  createSchema: ZodSchema;
  updateSchema: ZodSchema;
  searchFields?: string[];
  include?: Record<string, unknown>;
  defaultOrderBy?: Record<string, unknown> | Record<string, unknown>[];
  deactivateData?: Record<string, unknown>;
  transformCreate?: (data: any) => any;
  transformUpdate?: (data: any) => any;
}

function buildWhere(query: Record<string, unknown>, searchFields: string[]) {
  const search = typeof query['search'] === 'string' ? query['search'].trim() : '';
  const status = typeof query['status'] === 'string' ? query['status'] : '';
  const where: Record<string, unknown> = {};

  if (search && searchFields.length > 0) {
    where['OR'] = searchFields.map((field) => ({
      [field]: { contains: search, mode: 'insensitive' }
    }));
  }

  if (status === 'active') where['isActive'] = true;
  if (status === 'inactive') where['isActive'] = false;

  return where;
}

export function createCrudRouter(options: CrudRouterOptions) {
  const router = Router();
  const orderBy = options.defaultOrderBy ?? { createdAt: 'desc' };
  const include = options.include;

  router.use(requireAuth);

  router.get('/', asyncHandler(async (req, res) => {
    const query = listQuerySchema.parse(req.query);
    const where = buildWhere(req.query, options.searchFields ?? []);
    const skip = (query.page - 1) * query.pageSize;

    const [items, total] = await Promise.all([
      options.delegate.findMany({ where, include, orderBy, skip, take: query.pageSize }),
      options.delegate.count({ where })
    ]);

    res.json({
      data: items,
      meta: {
        page: query.page,
        pageSize: query.pageSize,
        total
      }
    });
  }));

  router.get('/:id', asyncHandler(async (req, res) => {
    const item = await options.delegate.findUnique({
      where: { id: req.params.id },
      include
    });

    if (!item) {
      res.status(404).json({ message: `${options.entityName} not found` });
      return;
    }

    res.json({ data: item });
  }));

  router.post('/', validateBody(options.createSchema), asyncHandler(async (req: AuthRequest, res) => {
    const data = options.transformCreate ? options.transformCreate(req.body) : req.body;
    const item = await options.delegate.create({ data, include });

    await recordAudit({
      actor: req.user,
      companyId: item.companyId ?? data.companyId ?? null,
      action: 'create',
      entityName: options.entityName,
      entityId: item.id,
      metadata: { email: req.user?.email }
    });

    res.status(201).json({ data: item });
  }));

  router.put('/:id', validateBody(options.updateSchema), asyncHandler(async (req: AuthRequest, res) => {
    const data = options.transformUpdate ? options.transformUpdate(req.body) : req.body;

    if (data.managerEmployeeId && data.managerEmployeeId === req.params.id) {
      res.status(400).json({ message: 'Un colaborador no puede ser su propio lider.' });
      return;
    }

    const item = await options.delegate.update({
      where: { id: req.params.id },
      data,
      include
    });

    await recordAudit({
      actor: req.user,
      companyId: item.companyId ?? data.companyId ?? null,
      action: 'update',
      entityName: options.entityName,
      entityId: item.id
    });

    res.json({ data: item });
  }));

  router.patch('/:id/deactivate', asyncHandler(async (req: AuthRequest, res) => {
    const item = await options.delegate.update({
      where: { id: req.params.id },
      data: options.deactivateData ?? { isActive: false },
      include
    });

    await recordAudit({
      actor: req.user,
      companyId: item.companyId ?? null,
      action: 'deactivate',
      entityName: options.entityName,
      entityId: item.id
    });

    res.json({ data: item });
  }));

  return router;
}
