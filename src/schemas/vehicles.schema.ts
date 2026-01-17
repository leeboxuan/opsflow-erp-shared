import { z } from 'zod';

export const myVehiclesResponseSchema = z.object({
  vehicles: z.array(
    z.object({
      id: z.string(),
      tenantId: z.string(),
      vehicleNumber: z.string(),
      status: z.string().optional(),
      isActive: z.boolean(),
      activeFrom: z.string().optional(),
      activeTo: z.string().optional(),
    })
  ),
});
