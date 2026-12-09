import React from 'react';
import { Select } from '@/shared/ui/Select';
import type { CatalogueFilterParams } from '../types/catalogue.types';

interface SortSelectProps {
  value: NonNullable<CatalogueFilterParams['sortBy']>;
  onChange: (next: NonNullable<CatalogueFilterParams['sortBy']>) => void;
}

export const SortSelect: React.FC<SortSelectProps> = ({ value, onChange }) => {
  return (
    <div className="flex items-center gap-2">
      <label htmlFor="catalogue-sort" className="text-sm text-muted whitespace-nowrap">
        Sort by:
      </label>
      <Select
        id="catalogue-sort"
        value={value}
        onChange={(e) => onChange(e.target.value as NonNullable<CatalogueFilterParams['sortBy']>)}
      >
        <option value="newest">Featured & Newest</option>
        <option value="price-asc">Price: Low to High</option>
        <option value="price-desc">Price: High to Low</option>
        <option value="name-asc">Name: A to Z</option>
      </Select>
    </div>
  );
};
