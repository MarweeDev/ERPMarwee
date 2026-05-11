import bcrypt from 'bcryptjs';
import { prisma } from '../../db/prisma.js';
import { createCrudRouter } from '../common/crud-router.js';
import { createProfileSchema, updateProfileSchema } from './profiles.schemas.js';

function mapProfileData(data: any) {
  const { password, ...rest } = data;
  return {
    ...rest,
    ...(password ? { passwordHash: bcrypt.hashSync(password, 10) } : {})
  };
}

export const profilesRouter = createCrudRouter({
  entityName: 'profiles',
  delegate: prisma.profile,
  createSchema: createProfileSchema,
  updateSchema: updateProfileSchema,
  searchFields: ['fullName', 'email'],
  defaultOrderBy: { fullName: 'asc' },
  transformCreate: mapProfileData,
  transformUpdate: mapProfileData
});
