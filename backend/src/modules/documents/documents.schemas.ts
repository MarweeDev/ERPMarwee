import { z } from 'zod';
import { optionalUuid } from '../common/schemas.js';

export const createDocumentSchema = z.object({
  companyId: z.string().uuid(),
  employeeId: optionalUuid,
  title: z.string().min(1),
  documentType: z.string().min(1),
  filePath: z.string().min(1),
  createdById: optionalUuid
});

export const updateDocumentSchema = createDocumentSchema.partial().extend({
  isActive: z.boolean().optional()
});
