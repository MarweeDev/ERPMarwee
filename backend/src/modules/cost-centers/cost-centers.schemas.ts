import { z } from 'zod';
import { optionalText } from '../common/schemas.js';

export const createCostCenterSchema = z.object({
  companyId: z.string().uuid(),
  code: z.string().min(1),
  name: z.string().min(1),
  description: optionalText
});

export const updateCostCenterSchema = createCostCenterSchema.partial().extend({
  isActive: z.boolean().optional()
});
