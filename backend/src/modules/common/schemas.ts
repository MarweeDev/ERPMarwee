import { z } from 'zod';

export const idParamSchema = z.object({
  id: z.string().uuid()
});

export const listQuerySchema = z.object({
  search: z.string().optional(),
  status: z.string().optional(),
  page: z.coerce.number().int().positive().default(1),
  pageSize: z.coerce.number().int().positive().max(100).default(20)
});

export const optionalUuid = z.string().uuid().optional().nullable();
export const optionalText = z.string().optional().nullable();
