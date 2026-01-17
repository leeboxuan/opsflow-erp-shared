export const Routes = {
  auth: {
    login: '/auth/login',
    me: '/auth/me',
  },
  trips: {
    list: '/trips',
    detail: (id: string) => `/trips/${id}`,
  },
  vehicles: {
    myVehicles: '/vehicles/my',
  },
  stops: {
    arrive: (stopId: string) => `/stops/${stopId}/arrive`,
    complete: (stopId: string) => `/stops/${stopId}/complete`,
  },
} as const;
