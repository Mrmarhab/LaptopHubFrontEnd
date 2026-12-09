import { useQuery } from '@tanstack/react-query';
import { adminDashboardApi } from '../api/admin-dashboard.api';

export const adminDashboardKeys = {
  snapshot: ['private', 'admin', 'dashboard'] as const,
};

export function useAdminDashboardQuery() {
  return useQuery({
    queryKey: adminDashboardKeys.snapshot,
    queryFn: () => adminDashboardApi.getSnapshot(),
    staleTime: 30_000,
  });
}
