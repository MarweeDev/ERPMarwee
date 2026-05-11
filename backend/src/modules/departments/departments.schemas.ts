import { z } from 'zod';
import { optionalText, optionalUuid } from '../common/schemas.js';

export const createDepartmentSchema = z.object({
  companyId: z.string().uuid(),
  name: z.string().min(1),
  description: optionalText,
  parentDepartmentId: optionalUuid
});

export const updateDepartmentSchema = createDepartmentSchema.partial().extend({
  isActive: z.boolean().optional()
});
