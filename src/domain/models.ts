import { Role, MembershipStatus, TripStatus, StopType, PodStatus } from './enums';

export interface Tenant {
  id: string;
  name: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface User {
  id: string;
  email: string;
  firstName?: string;
  lastName?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface TenantMembership {
  id: string;
  tenantId: string;
  userId: string;
  role: Role;
  status: MembershipStatus;
  createdAt: Date;
  updatedAt: Date;
}

export interface Vehicle {
  id: string;
  tenantId: string;
  vehicleNumber: string;
  status?: string;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface DriverVehicle {
  id: string;
  tenantId: string;
  userId: string;
  vehicleId: string;
  isActive: boolean;
  activeFrom?: Date;
  activeTo?: Date;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface Trip {
  id: string;
  tenantId: string;
  status: TripStatus;
  plannedStartAt?: Date;
  vehicleId?: string;
  driverUserId?: string;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface Stop {
  id: string;
  tripId: string;
  type: StopType;
  sequence: number;
  status?: string;
  plannedAt?: Date;
  arrivedAt?: Date;
  completedAt?: Date;
  address?: string;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface Pod {
  id: string;
  stopId: string;
  status: PodStatus;
  completedAt?: Date;
  createdAt?: Date;
  updatedAt?: Date;
}
