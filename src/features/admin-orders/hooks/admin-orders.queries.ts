import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { adminOrdersApi } from '../api/admin-orders.api';

export const adminOrderKeys = {
  list: ['private', 'admin', 'orders'] as const,
  detail: (id: string) => ['private', 'admin', 'orders', id] as const,
};

export function useAdminOrdersQuery() {
  return useQuery({
    queryKey: adminOrderKeys.list,
    queryFn: () => adminOrdersApi.listOrders(),
    staleTime: 0,
  });
}

export function useAdminOrderDetailQuery(id: string) {
  return useQuery({
    queryKey: adminOrderKeys.detail(id),
    queryFn: () => adminOrdersApi.getById(id),
    enabled: Boolean(id),
    staleTime: 0,
  });
}

export function useConfirmAdminOrderMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: adminOrdersApi.confirmOrder,
    onSuccess: (order) => {
      qc.invalidateQueries({ queryKey: adminOrderKeys.list });
      qc.invalidateQueries({ queryKey: adminOrderKeys.detail(order.id) });
      qc.invalidateQueries({ queryKey: ['private', 'admin', 'dashboard'] });
    },
  });
}

export function useShipAdminOrderMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: adminOrdersApi.shipOrder,
    onSuccess: (order) => {
      qc.invalidateQueries({ queryKey: adminOrderKeys.list });
      qc.invalidateQueries({ queryKey: adminOrderKeys.detail(order.id) });
      qc.invalidateQueries({ queryKey: ['private', 'admin'] });
      qc.invalidateQueries({ queryKey: ['private', 'delivery'] });
      qc.invalidateQueries({ queryKey: ['catalogue'] });
    },
  });
}

export function useCancelAdminOrderMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: adminOrdersApi.cancelOrder,
    onSuccess: (order) => {
      qc.invalidateQueries({ queryKey: adminOrderKeys.list });
      qc.invalidateQueries({ queryKey: adminOrderKeys.detail(order.id) });
      qc.invalidateQueries({ queryKey: ['private', 'admin'] });
    },
  });
}
