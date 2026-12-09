import { useQuery } from '@tanstack/react-query';
import { catalogueApi } from '../api/catalogue.api';
import type { CatalogueFilterParams } from '../types/catalogue.types';

export const catalogueKeys = {
  all: ['catalogue', 'products'] as const,
  list: (params: CatalogueFilterParams) => ['catalogue', 'products', 'list', params] as const,
  detail: (slug: string) => ['catalogue', 'products', 'detail', slug] as const,
  allPublic: ['catalogue', 'products', 'all-public'] as const,
};

export function useProductsQuery(params: CatalogueFilterParams) {
  return useQuery({
    queryKey: catalogueKeys.list(params),
    queryFn: () => catalogueApi.listProducts(params),
    staleTime: 60_000,
  });
}

export function useAllProductsQuery() {
  return useQuery({
    queryKey: catalogueKeys.allPublic,
    queryFn: () => catalogueApi.listAllProducts(),
    staleTime: 60_000,
  });
}

export function useProductDetailQuery(slug: string) {
  return useQuery({
    queryKey: catalogueKeys.detail(slug),
    queryFn: () => catalogueApi.getProductBySlugOrId(slug),
    staleTime: 30_000,
    enabled: Boolean(slug),
  });
}
