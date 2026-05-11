import { z } from 'zod';

export const createEmployeeSchema = z.object({
  companyId: z.string().uuid(),
  costCenterId: z.string().uuid().optional(),
  departmentId: z.string().uuid().optional(),
  positionId: z.string().uuid().optional(),
  managerEmployeeId: z.string().uuid().optional(),
  documentType: z.string().min(1).default('CC'),
  documentNumber: z.string().min(3),
  firstName: z.string().min(1),
  lastName: z.string().min(1),
  email: z.string().email().optional(),
  phone: z.string().optional(),
  address: z.string().optional(),
  hireDate: z.string().datetime().optional()
});
