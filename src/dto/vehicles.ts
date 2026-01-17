export interface MyVehiclesResponse {
  vehicles: Array<{
    id: string;
    tenantId: string;
    vehicleNumber: string;
    status?: string;
    isActive: boolean;
    activeFrom?: string;
    activeTo?: string;
  }>;
}
