import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { cartKeys } from '@/features/cart';
import { checkoutApi } from '../api/checkout.api';

export const checkoutKeys = {
  addresses: ['private', 'addresses'] as const,
  districtRules: ['checkout', 'district-rules'] as const,
};

export function useAddressesQuery() {
  return useQuery({
    queryKey: checkoutKeys.addresses,
    queryFn: () => checkoutApi.getAddresses(),
    staleTime: 60_000,
  });
}

export function useDistrictRulesQuery() {
  return useQuery({
    queryKey: checkoutKeys.districtRules,
    queryFn: () => checkoutApi.getDistrictRules(),
    staleTime: 60_000,
  });
}

export function useAddAddressMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: checkoutApi.addAddress,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: checkoutKeys.addresses });
    },
  });
}

export function usePlaceCodOrderMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: checkoutApi.placeCodOrder,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: cartKeys.root });
      qc.invalidateQueries({ queryKey: ['private', 'orders'] });
      qc.invalidateQueries({ queryKey: ['catalogue'] });
      qc.invalidateQueries({ queryKey: ['private', 'admin'] });
    },
  });
}
