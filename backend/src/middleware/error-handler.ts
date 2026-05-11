import { NextFunction, Request, Response } from 'express';
import { ZodError } from 'zod';

export function errorHandler(error: unknown, _: Request, res: Response, next: NextFunction) {
  if (res.headersSent) {
    next(error);
    return;
  }

  if (error instanceof ZodError) {
    res.status(400).json({
      message: 'Validation error',
      issues: error.issues
    });
    return;
  }

  console.error(error);
  res.status(500).json({ message: 'Internal server error' });
}
