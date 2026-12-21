import { useCallback } from 'react';
import { useAuth } from './useAuth';
import { hasPermission } from '../config/permissions';

export function usePermission() {
  const { user } = useAuth();
  const can = useCallback((permission) => !permission || hasPermission(user?.role, permission), [user]);
  return { can, role: user?.role };
}
