import { useMutation, useQueryClient } from '@tanstack/react-query';
import { authKeys } from '@/features/auth';
import { checkoutKeys } from '@/features/checkout';
import { accountApi } from '../api/account.api';

export function useUpdateProfileMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: accountApi.updateProfile,
    onSuccess: (user) => {
      qc.setQueryData(authKeys.session, user);
    },
  });
}

export function useDeleteAddressMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: accountApi.deleteAddress,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: checkoutKeys.addresses });
    },
  });
}

export function useSetDefaultAddressMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: accountApi.setDefaultAddress,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: checkoutKeys.addresses });
    },
  });
}
