export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  avatar?: string;
  phone?: string;
  roles: string[];
  permissions: string[];
  status: UserStatus;
  lastLoginAt?: string;
  createdAt: string;
  updatedAt: string;
}

export type UserStatus = 'active' | 'inactive' | 'suspended' | 'pending';

export interface UserCreateRequest {
  email: string;
  firstName: string;
  lastName: string;
  password: string;
  roles?: string[];
}

export interface UserUpdateRequest {
  firstName?: string;
  lastName?: string;
  email?: string;
  phone?: string;
  avatar?: string;
  roles?: string[];
  status?: UserStatus;
}

export interface UserFilters {
  search: string;
  role: string;
  status: string;
}
