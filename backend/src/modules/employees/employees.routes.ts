import { prisma } from '../../db/prisma.js';
import { createCrudRouter } from '../common/crud-router.js';
import { createEmployeeSchema, updateEmployeeSchema } from './employees.schemas.js';

function mapEmployeeDates(data: any) {
  return {
    ...data,
    hireDate: data.hireDate ? new Date(data.hireDate) : data.hireDate,
    terminationDate: data.terminationDate ? new Date(data.terminationDate) : data.terminationDate
  };
}

export const employeesRouter = createCrudRouter({
  entityName: 'employees',
  delegate: prisma.employee,
  createSchema: createEmployeeSchema,
  updateSchema: updateEmployeeSchema,
  searchFields: ['documentNumber', 'firstName', 'lastName', 'email'],
  include: {
    costCenter: true,
    department: true,
    position: true,
    manager: true
  },
  defaultOrderBy: [{ firstName: 'asc' }, { lastName: 'asc' }],
  deactivateData: { status: 'inactive' },
  transformCreate: mapEmployeeDates,
  transformUpdate: mapEmployeeDates
});
