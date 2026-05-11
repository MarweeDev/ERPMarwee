import { prisma } from '../../db/prisma.js';
import { createCrudRouter } from '../common/crud-router.js';
import { createPositionSchema, updatePositionSchema } from './positions.schemas.js';

export const positionsRouter = createCrudRouter({
  entityName: 'positions',
  delegate: prisma.position,
  createSchema: createPositionSchema,
  updateSchema: updatePositionSchema,
  searchFields: ['name', 'description'],
  include: { department: true },
  defaultOrderBy: { name: 'asc' }
});
