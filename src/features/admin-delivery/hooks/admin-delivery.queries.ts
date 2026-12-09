import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { checkoutKeys } from '@/features/checkout';
import { adminDeliveryApi } from '../api/admin-delivery.api';

export const adminDeliveryKeys = {
  deliveries: ['private', 'admin', 'deliveries'] as const,
  fees: ['private', 'admin', 'district-fees'] as const,
};

export function useAdminDeliveriesQuery() {
  return useQuery({
    queryKey: adminDeliveryKeys.deliveries,
    queryFn: () => adminDeliveryApi.listDeliveries(),
  });
}

export function useAdminDistrictFeesQuery() {
  return useQuery({
    queryKey: adminDeliveryKeys.fees,
    queryFn: () => adminDeliveryApi.listDistrictRules(),
  });
}

export function useUpdateDistrictFeeMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: adminDeliveryApi.updateDistrictFee,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: adminDeliveryKeys.fees });
      qc.invalidateQueries({ queryKey: checkoutKeys.districtRules });
    },
  });
}
