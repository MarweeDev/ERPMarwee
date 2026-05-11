import { prisma } from '../../db/prisma.js';
import { createCrudRouter } from '../common/crud-router.js';
import { createCompanySchema, updateCompanySchema } from './companies.schemas.js';

export const companiesRouter = createCrudRouter({
  entityName: 'companies',
  delegate: prisma.company,
  createSchema: createCompanySchema,
  updateSchema: updateCompanySchema,
  searchFields: ['name', 'legalName', 'taxId'],
  defaultOrderBy: { name: 'asc' }
});
