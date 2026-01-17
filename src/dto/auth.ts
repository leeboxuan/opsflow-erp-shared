import { Role } from '../domain/enums';

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  user: {
    id: string;
    email: string;
    firstName?: string;
    lastName?: string;
  };
}

export interface MeResponse {
  id: string;
  email: string;
  firstName?: string;
  lastName?: string;
  tenants: Array<{
    id: string;
    name: string;
    role: Role;
  }>;
}
