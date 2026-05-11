import cors from 'cors';
import express from 'express';
import { env } from './config/env.js';
import { healthRouter } from './modules/health/health.routes.js';
import { authRouter } from './modules/auth/auth.routes.js';
import { companiesRouter } from './modules/companies/companies.routes.js';
import { profilesRouter } from './modules/profiles/profiles.routes.js';
import { departmentsRouter } from './modules/departments/departments.routes.js';
import { positionsRouter } from './modules/positions/positions.routes.js';
import { costCentersRouter } from './modules/cost-centers/cost-centers.routes.js';
import { employeesRouter } from './modules/employees/employees.routes.js';
import { bankAccountsRouter } from './modules/bank-accounts/bank-accounts.routes.js';
import { certificateTypesRouter } from './modules/certificate-types/certificate-types.routes.js';
import { certificatesRouter } from './modules/certificates/certificates.routes.js';
import { documentsRouter } from './modules/documents/documents.routes.js';
import { auditRouter } from './modules/audit/audit.routes.js';
import { filesRouter } from './modules/files/files.routes.js';
import { errorHandler } from './middleware/error-handler.js';

export function createServer() {
  const app = express();

  app.use(cors({ origin: env.corsOrigin }));
  app.use(express.json());

  app.use('/api/health', healthRouter);
  app.use('/api/auth', authRouter);
  app.use('/api/companies', companiesRouter);
  app.use('/api/profiles', profilesRouter);
  app.use('/api/departments', departmentsRouter);
  app.use('/api/positions', positionsRouter);
  app.use('/api/cost-centers', costCentersRouter);
  app.use('/api/employees', employeesRouter);
  app.use('/api/bank-accounts', bankAccountsRouter);
  app.use('/api/certificate-types', certificateTypesRouter);
  app.use('/api/certificates', certificatesRouter);
  app.use('/api/documents', documentsRouter);
  app.use('/api/audit', auditRouter);
  app.use('/api/files', filesRouter);

  app.use((_, res) => {
    res.status(404).json({ message: 'Route not found' });
  });

  app.use(errorHandler);

  return app;
}
