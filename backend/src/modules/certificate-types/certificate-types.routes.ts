import { prisma } from '../../db/prisma.js';
import { createCrudRouter } from '../common/crud-router.js';
import { createCertificateTypeSchema, updateCertificateTypeSchema } from './certificate-types.schemas.js';

export const certificateTypesRouter = createCrudRouter({
  entityName: 'certificate_types',
  delegate: prisma.certificateType,
  createSchema: createCertificateTypeSchema,
  updateSchema: updateCertificateTypeSchema,
  searchFields: ['name', 'description', 'templateKey'],
  defaultOrderBy: { name: 'asc' }
});
