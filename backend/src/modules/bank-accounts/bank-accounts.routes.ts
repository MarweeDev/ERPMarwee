import { prisma } from '../../db/prisma.js';
import { createCrudRouter } from '../common/crud-router.js';
import { createBankAccountSchema, updateBankAccountSchema } from './bank-accounts.schemas.js';

export const bankAccountsRouter = createCrudRouter({
  entityName: 'employee_bank_accounts',
  delegate: prisma.employeeBankAccount,
  createSchema: createBankAccountSchema,
  updateSchema: updateBankAccountSchema,
  searchFields: ['bankName', 'accountNumber', 'accountHolder'],
  include: { employee: true },
  defaultOrderBy: { createdAt: 'desc' }
});
