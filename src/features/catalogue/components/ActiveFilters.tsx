import React from 'react';
import { X } from 'lucide-react';
import type { LaptopBrand, LaptopPurpose } from '@/shared/types/common.types';

interface ActiveFiltersProps {
  q?: string;
  brands: LaptopBrand[];
  purposes: LaptopPurpose[];
  ramGb: number[];
  inStockOnly: boolean;
  onClearQuery: () => void;
  onToggleBrand: (b: LaptopBrand) => void;
  onTogglePurpose: (p: LaptopPurpose) => void;
  onToggleRam: (r: number) => void;
  onToggleInStock: () => void;
}

export const ActiveFilters: React.FC<ActiveFiltersProps> = ({
  q,
  brands,
  purposes,
  ramGb,
  inStockOnly,
  onClearQuery,
  onToggleBrand,
  onTogglePurpose,
  onToggleRam,
  onToggleInStock,
}) => {
  const hasAny =
    Boolean(q) || brands.length > 0 || purposes.length > 0 || ramGb.length > 0 || inStockOnly;
  if (!hasAny) return null;

  return (
    <div className="flex flex-wrap items-center gap-2 mb-5">
      {q && (
        <button
          type="button"
          onClick={onClearQuery}
          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-tint text-on-primary-tint text-xs font-medium cursor-pointer"
        >
          Search: “{q}” <X className="w-3.5 h-3.5" />
        </button>
      )}
      {brands.map((b) => (
        <button
          key={b}
          type="button"
          onClick={() => onToggleBrand(b)}
          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-tint text-on-primary-tint text-xs font-medium cursor-pointer"
        >
          {b} <X className="w-3.5 h-3.5" />
        </button>
      ))}
      {purposes.map((p) => (
        <button
          key={p}
          type="button"
          onClick={() => onTogglePurpose(p)}
          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-tint text-on-primary-tint text-xs font-medium cursor-pointer"
        >
          {p} <X className="w-3.5 h-3.5" />
        </button>
      ))}
      {ramGb.map((r) => (
        <button
          key={r}
          type="button"
          onClick={() => onToggleRam(r)}
          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-tint text-on-primary-tint text-xs font-medium cursor-pointer"
        >
          {r} GB RAM <X className="w-3.5 h-3.5" />
        </button>
      ))}
      {inStockOnly && (
        <button
          type="button"
          onClick={onToggleInStock}
          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-tint text-on-primary-tint text-xs font-medium cursor-pointer"
        >
          In Stock <X className="w-3.5 h-3.5" />
        </button>
      )}
    </div>
  );
};
