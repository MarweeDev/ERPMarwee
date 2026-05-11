import bcrypt from 'bcryptjs';
import { Router } from 'express';
import { prisma } from '../../db/prisma.js';
import { asyncHandler } from '../../middleware/async-handler.js';
import { requireAuth, signToken } from '../../middleware/auth.js';
import { validateBody } from '../../middleware/validate-body.js';
import { AuthRequest } from '../../types/http.js';
import { recordAudit } from '../../utils/audit.js';
import { loginSchema } from './auth.schemas.js';

export const authRouter = Router();

authRouter.post('/login', validateBody(loginSchema), asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  const profile = await prisma.profile.findUnique({ where: { email } });

  if (!profile || !profile.isActive) {
    res.status(401).json({ message: 'Invalid credentials' });
    return;
  }

  const isValid = await bcrypt.compare(password, profile.passwordHash);

  if (!isValid) {
    res.status(401).json({ message: 'Invalid credentials' });
    return;
  }

  const user = {
    id: profile.id,
    email: profile.email,
    role: profile.role,
    fullName: profile.fullName
  };

  const token = signToken(user);
  await recordAudit({
    actor: user,
    action: 'login',
    entityName: 'profiles',
    entityId: profile.id
  });

  res.json({ data: { token, user } });
}));

authRouter.get('/me', requireAuth, asyncHandler(async (req: AuthRequest, res) => {
  res.json({ data: req.user });
}));
