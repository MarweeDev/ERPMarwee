import { Prisma } from '@prisma/client';
import { prisma } from '../db/prisma.js';
import { AuthUser } from '../types/http.js';

interface AuditInput {
  companyId?: string | null;
  actor?: AuthUser;
  action: string;
  entityName: string;
  entityId?: string | null;
  metadata?: Record<string, unknown>;
}

export async function recordAudit(input: AuditInput) {
  await prisma.auditLog.create({
    data: {
      companyId: input.companyId ?? null,
      actorProfileId: input.actor?.id ?? null,
      action: input.action,
      entityName: input.entityName,
      entityId: input.entityId ?? null,
      metadata: (input.metadata ?? {}) as Prisma.InputJsonObject
    }
  });
}
