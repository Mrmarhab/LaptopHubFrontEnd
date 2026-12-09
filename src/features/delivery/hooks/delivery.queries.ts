import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { deliveryApi } from '../api/delivery.api';

export const deliveryKeys = {
  assigned: ['private', 'delivery', 'assigned'] as const,
  detail: (id: string) => ['private', 'delivery', 'detail', id] as const,
};

export function useAssignedDeliveriesQuery() {
  return useQuery({
    queryKey: deliveryKeys.assigned,
    queryFn: () => deliveryApi.listAssigned(),
    staleTime: 0,
  });
}

export function useDeliveryDetailQuery(id: string) {
  return useQuery({
    queryKey: deliveryKeys.detail(id),
    queryFn: () => deliveryApi.getById(id),
    enabled: Boolean(id),
    staleTime: 0,
  });
}

export function useMarkDeliveredMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: deliveryApi.markDelivered,
    onSuccess: (order) => {
      qc.invalidateQueries({ queryKey: deliveryKeys.assigned });
      qc.invalidateQueries({ queryKey: deliveryKeys.detail(order.id) });
      qc.invalidateQueries({ queryKey: ['private', 'orders'] });
      qc.invalidateQueries({ queryKey: ['private', 'admin'] });
    },
  });
}

export function useFailedAttemptMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: deliveryApi.recordFailedAttempt,
    onSuccess: (order) => {
      qc.invalidateQueries({ queryKey: deliveryKeys.assigned });
      qc.invalidateQueries({ queryKey: deliveryKeys.detail(order.id) });
      qc.invalidateQueries({ queryKey: ['private', 'orders'] });
      qc.invalidateQueries({ queryKey: ['private', 'admin'] });
    },
  });
}
