import { z } from 'zod';
import { optionalText } from '../common/schemas.js';

export const createCompanySchema = z.object({
  name: z.string().min(1),
  legalName: optionalText,
  taxId: optionalText,
  email: z.string().email().optional().nullable(),
  phone: optionalText,
  address: optionalText,
  city: optionalText,
  country: z.string().default('Colombia')
});

export const updateCompanySchema = createCompanySchema.partial();
