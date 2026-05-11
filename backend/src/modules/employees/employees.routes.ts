import { Router } from 'express';
import { prisma } from '../../db/prisma.js';
import { createEmployeeSchema } from './employees.schemas.js';

export const employeesRouter = Router();

employeesRouter.get('/', async (_, res, next) => {
  try {
    const employees = await prisma.employee.findMany({
      orderBy: [{ firstName: 'asc' }, { lastName: 'asc' }],
      include: {
        costCenter: true,
        department: true,
        position: true,
        manager: true
      }
    });

    res.json({ data: employees });
  } catch (error) {
    next(error);
  }
});

employeesRouter.post('/', async (req, res, next) => {
  try {
    const data = createEmployeeSchema.parse(req.body);

    const employee = await prisma.employee.create({
      data: {
        ...data,
        hireDate: data.hireDate ? new Date(data.hireDate) : undefined
      }
    });

    res.status(201).json({ data: employee });
  } catch (error) {
    next(error);
  }
});
