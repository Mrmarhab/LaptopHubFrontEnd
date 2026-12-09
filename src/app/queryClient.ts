import { QueryClient } from '@tanstack/react-query';
import { isRetryableReadError } from '@/shared/api/apiError';

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 30_000,
      gcTime: 5 * 60_000,
      refetchOnWindowFocus: true,
      refetchOnReconnect: true,
      retry: (failureCount, error) => failureCount < 2 && isRetryableReadError(error),
    },
    mutations: {
      retry: false,
    },
  },
});
