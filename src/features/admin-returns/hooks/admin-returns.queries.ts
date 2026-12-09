import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { adminReturnsApi } from '../api/admin-returns.api';

export const adminReturnKeys = {
  list: ['private', 'admin', 'returns'] as const,
  detail: (id: string) => ['private', 'admin', 'returns', id] as const,
};

export function useAdminReturnsQuery() {
  return useQuery({
    queryKey: adminReturnKeys.list,
    queryFn: () => adminReturnsApi.listReturns(),
  });
}

export function useAdminReturnDetailQuery(id: string) {
  return useQuery({
    queryKey: adminReturnKeys.detail(id),
    queryFn: () => adminReturnsApi.getById(id),
    enabled: Boolean(id),
  });
}

export function useUpdateReturnStatusMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: adminReturnsApi.updateStatus,
    onSuccess: (record) => {
      qc.invalidateQueries({ queryKey: adminReturnKeys.list });
      qc.invalidateQueries({ queryKey: adminReturnKeys.detail(record.id) });
      qc.invalidateQueries({ queryKey: ['private', 'returns'] });
    },
  });
}
