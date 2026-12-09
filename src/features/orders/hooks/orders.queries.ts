import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { ordersApi } from '../api/orders.api';

export const orderKeys = {
  list: ['private', 'orders', 'list'] as const,
  detail: (id: string) => ['private', 'orders', 'detail', id] as const,
};

export function useMyOrdersQuery() {
  return useQuery({
    queryKey: orderKeys.list,
    queryFn: () => ordersApi.listMyOrders(),
    staleTime: 30_000,
  });
}

export function useOrderDetailQuery(id: string) {
  return useQuery({
    queryKey: orderKeys.detail(id),
    queryFn: () => ordersApi.getOrderById(id),
    enabled: Boolean(id),
    staleTime: 10_000,
  });
}

export function useCancelOrderMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ordersApi.cancelOrder,
    onSuccess: (order) => {
      qc.invalidateQueries({ queryKey: orderKeys.list });
      qc.invalidateQueries({ queryKey: orderKeys.detail(order.id) });
      qc.invalidateQueries({ queryKey: ['catalogue'] });
      qc.invalidateQueries({ queryKey: ['private', 'admin'] });
    },
  });
}
