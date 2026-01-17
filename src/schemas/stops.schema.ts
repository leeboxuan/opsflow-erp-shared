import { z } from 'zod';

export const arriveStopRequestSchema = z.object({
  stopId: z.string(),
  timestamp: z.string().optional(),
});

export const arriveStopResponseSchema = z.object({
  stopId: z.string(),
  arrivedAt: z.string(),
});

export const completeStopRequestSchema = z.object({
  stopId: z.string(),
  timestamp: z.string().optional(),
});

export const completeStopResponseSchema = z.object({
  stopId: z.string(),
  completedAt: z.string(),
});
