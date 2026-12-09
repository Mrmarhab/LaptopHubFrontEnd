import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { returnsApi } from '../api/returns.api';

export const returnsKeys = {
  list: ['private', 'returns', 'list'] as const,
  detail: (id: string) => ['private', 'returns', 'detail', id] as const,
};

export function useMyReturnsQuery() {
  return useQuery({
    queryKey: returnsKeys.list,
    queryFn: () => returnsApi.listMyReturns(),
    staleTime: 15_000,
  });
}

export function useReturnDetailQuery(id: string) {
  return useQuery({
    queryKey: returnsKeys.detail(id),
    queryFn: () => returnsApi.getReturnById(id),
    enabled: Boolean(id),
    staleTime: 15_000,
  });
}

export function useCreateReturnMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: returnsApi.createReturnRequest,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: returnsKeys.list });
      qc.invalidateQueries({ queryKey: ['private', 'admin'] });
    },
  });
}
