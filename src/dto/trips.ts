import { TripStatus, StopType } from '../domain/enums';

export interface TripsListResponse {
  trips: Array<{
    id: string;
    tenantId: string;
    status: TripStatus;
    plannedStartAt?: string;
    vehicleId?: string;
    driverUserId?: string;
  }>;
}

export interface TripDetailResponse {
  id: string;
  tenantId: string;
  status: TripStatus;
  plannedStartAt?: string;
  vehicleId?: string;
  driverUserId?: string;
  stops?: Array<{
    id: string;
    tripId: string;
    type: StopType;
    sequence: number;
    status?: string;
    plannedAt?: string;
    arrivedAt?: string;
    completedAt?: string;
    address?: string;
  }>;
}
