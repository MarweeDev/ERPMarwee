import { prisma } from '../../db/prisma.js';
import { createCrudRouter } from '../common/crud-router.js';
import { createCertificateSchema, updateCertificateSchema } from './certificates.schemas.js';

function mapCertificateDates(data: any) {
  return {
    ...data,
    issuedAt: data.issuedAt ? new Date(data.issuedAt) : data.issuedAt
  };
}

export const certificatesRouter = createCrudRouter({
  entityName: 'certificates',
  delegate: prisma.certificate,
  createSchema: createCertificateSchema,
  updateSchema: updateCertificateSchema,
  searchFields: ['title', 'filePath'],
  include: { employee: true, certificateType: true, createdBy: true },
  defaultOrderBy: { createdAt: 'desc' },
  deactivateData: { status: 'cancelled' },
  transformCreate: mapCertificateDates,
  transformUpdate: mapCertificateDates
});
