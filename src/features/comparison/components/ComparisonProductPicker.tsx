import React from 'react';
import { Plus } from 'lucide-react';
import { toast } from 'sonner';
import type { Product } from '@/features/catalogue';
import { MAX_COMPARISON_ITEMS } from '@/shared/config/constants';
import { Select } from '@/shared/ui/Select';
import { useComparisonStore } from '../stores/comparison.store';

interface ComparisonProductPickerProps {
  allProducts: Product[];
}

export const ComparisonProductPicker: React.FC<ComparisonProductPickerProps> = ({ allProducts }) => {
  const { productIds, toggleProduct } = useComparisonStore();
  const available = allProducts.filter((p) => !productIds.includes(p.id));

  if (productIds.length >= MAX_COMPARISON_ITEMS) {
    return null;
  }

  return (
    <div className="flex items-center gap-2">
      <Plus className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
      <Select
        aria-label="Add a laptop to compare"
        defaultValue=""
        onChange={(e) => {
          const id = e.target.value;
          if (!id) return;
          const res = toggleProduct(id);
          if (res.added) toast.success('Added laptop to comparison.');
          e.target.value = '';
        }}
      >
        <option value="">+ Add laptop to compare...</option>
        {available.map((p) => (
          <option key={p.id} value={p.id}>
            {p.brand} {p.name}
          </option>
        ))}
      </Select>
    </div>
  );
};
