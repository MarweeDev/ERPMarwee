import cors from 'cors';
import express from 'express';
import { env } from './config/env.js';
import { healthRouter } from './modules/health/health.routes.js';
import { employeesRouter } from './modules/employees/employees.routes.js';
import { errorHandler } from './middleware/error-handler.js';

export function createServer() {
  const app = express();

  app.use(cors({ origin: env.corsOrigin }));
  app.use(express.json());

  app.use('/api/health', healthRouter);
  app.use('/api/employees', employeesRouter);

  app.use((_, res) => {
    res.status(404).json({ message: 'Route not found' });
  });

  app.use(errorHandler);

  return app;
}
