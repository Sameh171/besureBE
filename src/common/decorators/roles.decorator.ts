import { SetMetadata } from '@nestjs/common';
// Define your user roles (adjust these strings to match your application's roles)
export enum UserRole {
  USER = 'user',
  ENGINEER = 'engineer', // This matches your Frontend "engineer" value
  ADMIN = 'admin',
}

export const ROLES_KEY = 'roles';
export const Roles = (...roles: UserRole[]) => SetMetadata(ROLES_KEY, roles);