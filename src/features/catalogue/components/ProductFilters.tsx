import React from 'react';
import { BRANDS, PURPOSES, RAM_OPTIONS } from '@/shared/config/constants';
import type { LaptopBrand, LaptopPurpose } from '@/shared/types/common.types';
import { Input } from '@/shared/ui/Input';

interface ProductFiltersProps {
  selectedBrands: LaptopBrand[];
  selectedPurposes: LaptopPurpose[];
  selectedRam: number[];
  minPrice?: number;
  maxPrice?: number;
  inStockOnly: boolean;
  onToggleBrand: (brand: LaptopBrand) => void;
  onTogglePurpose: (purpose: LaptopPurpose) => void;
  onToggleRam: (ram: number) => void;
  onPriceChange: (min?: number, max?: number) => void;
  onToggleInStock: () => void;
  onReset: () => void;
}

export const ProductFilters: React.FC<ProductFiltersProps> = ({
  selectedBrands,
  selectedPurposes,
  selectedRam,
  minPrice,
  maxPrice,
  inStockOnly,
  onToggleBrand,
  onTogglePurpose,
  onToggleRam,
  onPriceChange,
  onToggleInStock,
  onReset,
}) => {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <h2 className="text-base font-bold text-navy">Filters</h2>
        <button
          type="button"
          onClick={onReset}
          className="text-xs font-medium text-primary hover:underline cursor-pointer"
        >
          Reset all
        </button>
      </div>

      <div className="border-t border-border-subtle pt-4">
        <label className="flex items-center gap-2.5 text-sm font-medium text-navy cursor-pointer">
          <input
            type="checkbox"
            checked={inStockOnly}
            onChange={onToggleInStock}
            className="w-4 h-4 rounded border-border text-primary focus:ring-primary"
          />
          In Stock Only
        </label>
      </div>

      <div className="border-t border-border-subtle pt-4">
        <p className="text-xs font-semibold uppercase tracking-wider text-muted mb-3">Brand</p>
        <div className="flex flex-col gap-2">
          {BRANDS.map((brand) => (
            <label key={brand} className="flex items-center gap-2.5 text-sm text-navy cursor-pointer">
              <input
                type="checkbox"
                checked={selectedBrands.includes(brand)}
                onChange={() => onToggleBrand(brand)}
                className="w-4 h-4 rounded border-border text-primary focus:ring-primary"
              />
              {brand}
            </label>
          ))}
        </div>
      </div>

      <div className="border-t border-border-subtle pt-4">
        <p className="text-xs font-semibold uppercase tracking-wider text-muted mb-3">Purpose</p>
        <div className="flex flex-col gap-2">
          {PURPOSES.map((purpose) => (
            <label key={purpose} className="flex items-center gap-2.5 text-sm text-navy cursor-pointer">
              <input
                type="checkbox"
                checked={selectedPurposes.includes(purpose)}
                onChange={() => onTogglePurpose(purpose)}
                className="w-4 h-4 rounded border-border text-primary focus:ring-primary"
              />
              {purpose}
            </label>
          ))}
        </div>
      </div>

      <div className="border-t border-border-subtle pt-4">
        <p className="text-xs font-semibold uppercase tracking-wider text-muted mb-3">Memory (RAM)</p>
        <div className="flex flex-wrap gap-2">
          {RAM_OPTIONS.map((ram) => {
            const active = selectedRam.includes(ram);
            return (
              <button
                key={ram}
                type="button"
                onClick={() => onToggleRam(ram)}
                aria-pressed={active}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer transition-colors ${
                  active
                    ? 'bg-primary text-on-primary border-primary'
                    : 'bg-surface border-border text-navy hover:bg-surface-subtle'
                }`}
              >
                {ram} GB
              </button>
            );
          })}
        </div>
      </div>

      <div className="border-t border-border-subtle pt-4">
        <p className="text-xs font-semibold uppercase tracking-wider text-muted mb-3">
          Budget Range (LKR)
        </p>
        <div className="grid grid-cols-2 gap-2">
          <Input
            type="number"
            min={0}
            placeholder="Min LKR"
            aria-label="Minimum price in LKR"
            value={minPrice ?? ''}
            onChange={(e) => {
              const val = e.target.value ? Number(e.target.value) : undefined;
              onPriceChange(val, maxPrice);
            }}
          />
          <Input
            type="number"
            min={0}
            placeholder="Max LKR"
            aria-label="Maximum price in LKR"
            value={maxPrice ?? ''}
            onChange={(e) => {
              const val = e.target.value ? Number(e.target.value) : undefined;
              onPriceChange(minPrice, val);
            }}
          />
        </div>
      </div>
    </div>
  );
};
