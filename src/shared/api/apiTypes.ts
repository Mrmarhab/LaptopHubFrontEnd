import type { PaginationMeta } from '@/shared/types/common.types';

export interface ApiResponse<T> {
  data: T;
  requestId?: string;
}

export interface PaginatedResponse<T> {
  items: T[];
  meta: PaginationMeta;
}
