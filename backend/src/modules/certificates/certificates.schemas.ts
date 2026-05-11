import { CertificateStatus } from '@prisma/client';
import { z } from 'zod';
import { optionalText, optionalUuid } from '../common/schemas.js';

export const createCertificateSchema = z.object({
  companyId: z.string().uuid(),
  employeeId: z.string().uuid(),
  certificateTypeId: optionalUuid,
  title: z.string().min(1),
  status: z.nativeEnum(CertificateStatus).default(CertificateStatus.draft),
  filePath: optionalText,
  issuedAt: z.string().optional().nullable(),
  createdById: optionalUuid
});

export const updateCertificateSchema = createCertificateSchema.partial();
