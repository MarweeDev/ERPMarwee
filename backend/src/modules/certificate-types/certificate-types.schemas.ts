import { z } from 'zod';
import { optionalText } from '../common/schemas.js';

export const createCertificateTypeSchema = z.object({
  companyId: z.string().uuid(),
  name: z.string().min(1),
  description: optionalText,
  templateKey: optionalText
});

export const updateCertificateTypeSchema = createCertificateTypeSchema.partial().extend({
  isActive: z.boolean().optional()
});
