import { prisma } from '../../db/prisma.js';
import { createCrudRouter } from '../common/crud-router.js';
import { createDocumentSchema, updateDocumentSchema } from './documents.schemas.js';

export const documentsRouter = createCrudRouter({
  entityName: 'documents',
  delegate: prisma.document,
  createSchema: createDocumentSchema,
  updateSchema: updateDocumentSchema,
  searchFields: ['title', 'documentType', 'filePath'],
  include: { employee: true, createdBy: true },
  defaultOrderBy: { createdAt: 'desc' }
});
