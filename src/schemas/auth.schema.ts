import { z } from 'zod';
import { Role } from '../domain/enums';

export const loginRequestSchema = z.object({
  email: z.string().email(),
  password: z.string(),
});

export const loginResponseSchema = z.object({
  token: z.string(),
  user: z.object({
    id: z.string(),
    email: z.string().email(),
    firstName: z.string().optional(),
    lastName: z.string().optional(),
  }),
});

export const meResponseSchema = z.object({
  id: z.string(),
  email: z.string().email(),
  firstName: z.string().optional(),
  lastName: z.string().optional(),
  tenants: z.array(
    z.object({
      id: z.string(),
      name: z.string(),
      role: z.nativeEnum(Role),
    })
  ),
});
