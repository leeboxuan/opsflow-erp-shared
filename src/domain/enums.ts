export enum Role {
  Admin = 'Admin',
  Ops = 'Ops',
  Finance = 'Finance',
  Driver = 'Driver',
}

export enum MembershipStatus {
  Active = 'Active',
  Invited = 'Invited',
  Suspended = 'Suspended',
}

export enum TripStatus {
  Draft = 'Draft',
  Planned = 'Planned',
  Dispatched = 'Dispatched',
  InTransit = 'InTransit',
  Delivered = 'Delivered',
  Closed = 'Closed',
  Cancelled = 'Cancelled',
}

export enum StopType {
  PICKUP = 'PICKUP',
  DELIVERY = 'DELIVERY',
}

export enum PodStatus {
  Pending = 'Pending',
  Completed = 'Completed',
  Failed = 'Failed',
}
