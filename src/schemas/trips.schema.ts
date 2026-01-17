import { z } from 'zod';
import { TripStatus, StopType } from '../domain/enums';

export const tripsListResponseSchema = z.object({
  trips: z.array(
    z.object({
      id: z.string(),
      tenantId: z.string(),
      status: z.nativeEnum(TripStatus),
      plannedStartAt: z.string().optional(),
      vehicleId: z.string().optional(),
      driverUserId: z.string().optional(),
    })
  ),
});

export const tripDetailResponseSchema = z.object({
  id: z.string(),
  tenantId: z.string(),
  status: z.nativeEnum(TripStatus),
  plannedStartAt: z.string().optional(),
  vehicleId: z.string().optional(),
  driverUserId: z.string().optional(),
  stops: z
    .array(
      z.object({
        id: z.string(),
        tripId: z.string(),
        type: z.nativeEnum(StopType),
        sequence: z.number(),
        status: z.string().optional(),
        plannedAt: z.string().optional(),
        arrivedAt: z.string().optional(),
        completedAt: z.string().optional(),
        address: z.string().optional(),
      })
    )
    .optional(),
});
