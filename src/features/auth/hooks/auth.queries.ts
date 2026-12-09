import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { authApi } from '../api/auth.api';

export const authKeys = {
  session: ['private', 'auth', 'session'] as const,
};

export function useSessionQuery() {
  return useQuery({
    queryKey: authKeys.session,
    queryFn: () => authApi.getCurrentSession(),
    staleTime: 0,
  });
}

export function useLoginMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: authApi.login,
    onSuccess: (user) => {
      qc.setQueryData(authKeys.session, user);
      qc.invalidateQueries({ queryKey: ['private'] });
    },
  });
}

export function useRegisterMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: authApi.register,
    onSuccess: (user) => {
      qc.setQueryData(authKeys.session, user);
      qc.invalidateQueries({ queryKey: ['private'] });
    },
  });
}

export function useVerifyPhoneMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: authApi.verifyPhone,
    onSuccess: (user) => {
      qc.setQueryData(authKeys.session, user);
    },
  });
}

export function useLogoutMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: authApi.logout,
    onSuccess: () => {
      qc.setQueryData(authKeys.session, null);
      qc.removeQueries({ queryKey: ['private'] });
    },
  });
}
