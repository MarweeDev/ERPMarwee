import { EmployeeStatus, EmploymentType } from '@prisma/client';
import { z } from 'zod';
import { optionalText, optionalUuid } from '../common/schemas.js';

export const createEmployeeSchema = z.object({
  companyId: z.string().uuid(),
  profileId: optionalUuid,
  costCenterId: optionalUuid,
  departmentId: optionalUuid,
  positionId: optionalUuid,
  managerEmployeeId: optionalUuid,
  documentType: z.string().min(1).default('CC'),
  documentNumber: z.string().min(3),
  firstName: z.string().min(1),
  lastName: z.string().min(1),
  email: z.string().email().optional().nullable(),
  phone: optionalText,
  address: optionalText,
  hireDate: z.string().optional().nullable(),
  terminationDate: z.string().optional().nullable(),
  employmentType: z.nativeEnum(EmploymentType).default(EmploymentType.employee),
  status: z.nativeEnum(EmployeeStatus).default(EmployeeStatus.active)
});

export const updateEmployeeSchema = createEmployeeSchema.partial();
