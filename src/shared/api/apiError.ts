import axios from 'axios';

export interface DomainApiError {
  status: number;
  code: string;
  message: string;
  fieldErrors?: Record<string, string>;
  retryable: boolean;
}

export function normalizeApiError(error: unknown): DomainApiError {
  if (axios.isCancel(error)) {
    return { status: 0, code: 'CANCELLED', message: 'Request cancelled', retryable: false };
  }
  if (axios.isAxiosError(error)) {
    const status = error.response?.status ?? 0;
    const data = error.response?.data as
      | { message?: string; code?: string; fieldErrors?: Record<string, string> }
      | undefined;
    return {
      status,
      code: data?.code ?? (status ? `HTTP_${status}` : 'NETWORK_ERROR'),
      message: data?.message ?? error.message ?? 'Unexpected network error',
      fieldErrors: data?.fieldErrors,
      retryable: status === 0 || status >= 500 || status === 429,
    };
  }
  if (error instanceof Error) {
    return {
      status: 400,
      code: 'CLIENT_ERROR',
      message: error.message,
      retryable: false,
    };
  }
  return {
    status: 500,
    code: 'UNKNOWN_ERROR',
    message: 'An unexpected error occurred',
    retryable: false,
  };
}

export function isRetryableReadError(error: unknown): boolean {
  const normalized = normalizeApiError(error);
  if (normalized.code === 'CANCELLED') return false;
  return normalized.retryable;
}
