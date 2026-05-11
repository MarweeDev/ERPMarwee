import { BankAccountType } from '@prisma/client';
import { z } from 'zod';
import { optionalText } from '../common/schemas.js';

export const createBankAccountSchema = z.object({
  employeeId: z.string().uuid(),
  bankName: z.string().min(1),
  accountType: z.nativeEnum(BankAccountType),
  accountNumber: z.string().min(3),
  accountHolder: optionalText,
  isPrimary: z.boolean().default(true)
});

export const updateBankAccountSchema = createBankAccountSchema.partial().extend({
  isActive: z.boolean().optional()
});
