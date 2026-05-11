import { Router } from 'express';
import { Prisma } from '@prisma/client';
import { prisma } from '../../db/prisma.js';
import { asyncHandler } from '../../middleware/async-handler.js';
import { requireAuth } from '../../middleware/auth.js';
import { listQuerySchema } from '../common/schemas.js';

export const auditRouter = Router();

auditRouter.use(requireAuth);

auditRouter.get('/', asyncHandler(async (req, res) => {
  const query = listQuerySchema.parse(req.query);
  const search = typeof req.query['search'] === 'string' ? req.query['search'] : '';
  const skip = (query.page - 1) * query.pageSize;
  const where: Prisma.AuditLogWhereInput = search
    ? {
        OR: [
          { action: { contains: search, mode: 'insensitive' } },
          { entityName: { contains: search, mode: 'insensitive' } }
        ]
      }
    : {};

  const [items, total] = await Promise.all([
    prisma.auditLog.findMany({
      where,
      include: { actorProfile: true, company: true },
      orderBy: { createdAt: 'desc' },
      skip,
      take: query.pageSize
    }),
    prisma.auditLog.count({ where })
  ]);

  res.json({ data: items, meta: { page: query.page, pageSize: query.pageSize, total } });
}));
