import type { UserRole } from '@/shared/types/common.types';

export type AdminPermission =
  | 'view:dashboard'
  | 'manage:products'
  | 'manage:inventory'
  | 'manage:orders'
  | 'manage:deliveries'
  | 'manage:customers'
  | 'manage:staff'
  | 'manage:returns'
  | 'view:reports'
  | 'view:audit'
  | 'manage:settings';

const ROLE_PERMISSIONS: Record<UserRole, AdminPermission[]> = {
  CUSTOMER: [],
  DELIVERY: [],
  ADMIN: [
    'view:dashboard',
    'manage:products',
    'manage:inventory',
    'manage:orders',
    'manage:deliveries',
    'manage:customers',
    'manage:staff',
    'manage:returns',
    'view:reports',
    'view:audit',
    'manage:settings',
  ],
};

export function hasPermission(role: UserRole | undefined, permission: AdminPermission): boolean {
  if (!role) return false;
  return ROLE_PERMISSIONS[role]?.includes(permission) ?? false;
}
