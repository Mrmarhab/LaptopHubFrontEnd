import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { adminInventoryApi } from '../api/admin-inventory.api';

export const adminInventoryKeys = {
  stock: ['private', 'admin', 'inventory'] as const,
  movements: ['private', 'admin', 'movements'] as const,
};

export function useInventoryQuery() {
  return useQuery({
    queryKey: adminInventoryKeys.stock,
    queryFn: () => adminInventoryApi.listInventory(),
    staleTime: 0,
  });
}

export function useStockMovementsQuery() {
  return useQuery({
    queryKey: adminInventoryKeys.movements,
    queryFn: () => adminInventoryApi.listMovements(),
    staleTime: 0,
  });
}

export function useAdjustStockMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: adminInventoryApi.adjustStock,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: adminInventoryKeys.stock });
      qc.invalidateQueries({ queryKey: adminInventoryKeys.movements });
      qc.invalidateQueries({ queryKey: ['catalogue'] });
      qc.invalidateQueries({ queryKey: ['private', 'admin', 'dashboard'] });
    },
  });
}
