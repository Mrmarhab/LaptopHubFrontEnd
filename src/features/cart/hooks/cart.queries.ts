import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { cartApi } from '../api/cart.api';

export const cartKeys = {
  root: ['private', 'cart'] as const,
};

export function useCartQuery() {
  return useQuery({
    queryKey: cartKeys.root,
    queryFn: () => cartApi.getCart(),
    staleTime: 0,
  });
}

export function useAddToCartMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: cartApi.addItem,
    onSuccess: (data) => {
      qc.setQueryData(cartKeys.root, data);
      qc.invalidateQueries({ queryKey: ['private', 'checkout'] });
    },
  });
}

export function useUpdateCartQtyMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: cartApi.updateQuantity,
    onSuccess: (data) => {
      qc.setQueryData(cartKeys.root, data);
      qc.invalidateQueries({ queryKey: ['private', 'checkout'] });
    },
  });
}

export function useRemoveCartItemMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: cartApi.removeItem,
    onSuccess: (data) => {
      qc.setQueryData(cartKeys.root, data);
      qc.invalidateQueries({ queryKey: ['private', 'checkout'] });
    },
  });
}
