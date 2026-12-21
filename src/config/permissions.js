import { ROLES } from './roles';

const { ADMIN, MANAGER, CASHIER, STOCK_KEEPER } = ROLES;

export const PERMISSIONS = {
  'dashboard.view': [ADMIN, MANAGER],
  'pos.use': [ADMIN, MANAGER, CASHIER],
  'sales.view': [ADMIN, MANAGER, CASHIER],
  'catalog.view': [ADMIN, MANAGER, STOCK_KEEPER],
  'inventory.view': [ADMIN, MANAGER, STOCK_KEEPER],
  'procurement.view': [ADMIN, MANAGER, STOCK_KEEPER],
  'shifts.view': [ADMIN, MANAGER, CASHIER],
  'operations.view': [ADMIN, MANAGER],
  'reports.view': [ADMIN, MANAGER],
};

export function hasPermission(role, permission) {
  return role === ADMIN || Boolean(PERMISSIONS[permission]?.includes(role));
}
