import { prisma } from '../../db/prisma.js';
import { createCrudRouter } from '../common/crud-router.js';
import { createDepartmentSchema, updateDepartmentSchema } from './departments.schemas.js';

export const departmentsRouter = createCrudRouter({
  entityName: 'departments',
  delegate: prisma.department,
  createSchema: createDepartmentSchema,
  updateSchema: updateDepartmentSchema,
  searchFields: ['name', 'description'],
  include: { parentDepartment: true },
  defaultOrderBy: { name: 'asc' }
});
