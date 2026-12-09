import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { adminProductsApi, type SaveProductPayload } from '../api/admin-products.api';

export const adminProductKeys = {
  list: ['private', 'admin', 'products'] as const,
  detail: (id: string) => ['private', 'admin', 'products', id] as const,
};

export function useAdminProductsQuery() {
  return useQuery({
    queryKey: adminProductKeys.list,
    queryFn: () => adminProductsApi.listAll(),
    staleTime: 30_000,
  });
}

export function useAdminProductDetailQuery(id: string) {
  return useQuery({
    queryKey: adminProductKeys.detail(id),
    queryFn: () => adminProductsApi.getById(id),
    enabled: Boolean(id),
  });
}

function invalidateProductDependents(qc: ReturnType<typeof useQueryClient>) {
  qc.invalidateQueries({ queryKey: adminProductKeys.list });
  qc.invalidateQueries({ queryKey: ['catalogue'] });
  qc.invalidateQueries({ queryKey: ['private', 'cart'] });
  qc.invalidateQueries({ queryKey: ['private', 'admin', 'inventory'] });
  qc.invalidateQueries({ queryKey: ['private', 'admin', 'dashboard'] });
}

export function useCreateProductMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: adminProductsApi.create,
    onSuccess: () => {
      invalidateProductDependents(qc);
    },
  });
}

export function useUpdateProductMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, payload }: { id: string; payload: Partial<SaveProductPayload> }) =>
      adminProductsApi.update(id, payload),
    onSuccess: (_, vars) => {
      invalidateProductDependents(qc);
      qc.invalidateQueries({ queryKey: adminProductKeys.detail(vars.id) });
    },
  });
}

export function useToggleProductActiveMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: adminProductsApi.toggleActive,
    onSuccess: (_, id) => {
      invalidateProductDependents(qc);
      qc.invalidateQueries({ queryKey: adminProductKeys.detail(id) });
    },
  });
}

export function useToggleProductFeaturedMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: adminProductsApi.toggleFeatured,
    onSuccess: (_, id) => {
      invalidateProductDependents(qc);
      qc.invalidateQueries({ queryKey: adminProductKeys.detail(id) });
    },
  });
}
