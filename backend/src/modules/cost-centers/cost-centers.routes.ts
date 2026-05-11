import { prisma } from '../../db/prisma.js';
import { createCrudRouter } from '../common/crud-router.js';
import { createCostCenterSchema, updateCostCenterSchema } from './cost-centers.schemas.js';

export const costCentersRouter = createCrudRouter({
  entityName: 'cost_centers',
  delegate: prisma.costCenter,
  createSchema: createCostCenterSchema,
  updateSchema: updateCostCenterSchema,
  searchFields: ['code', 'name', 'description'],
  defaultOrderBy: { code: 'asc' }
});
