import { z } from 'zod';
import { optionalText, optionalUuid } from '../common/schemas.js';

export const createPositionSchema = z.object({
  companyId: z.string().uuid(),
  departmentId: optionalUuid,
  name: z.string().min(1),
  description: optionalText
});

export const updatePositionSchema = createPositionSchema.partial().extend({
  isActive: z.boolean().optional()
});
