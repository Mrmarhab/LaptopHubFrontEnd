import React from 'react';
import { Laptop } from 'lucide-react';
import { EmptyState } from '@/shared/components/EmptyState';
import { ProductCardSkeleton } from '@/shared/components/ProductCardSkeleton';
import { Button } from '@/shared/ui/Button';
import type { Product } from '../types/catalogue.types';
import { ProductCard } from './ProductCard';

interface ProductGridProps {
  products: Product[];
  loading?: boolean;
  onResetFilters?: () => void;
}

export const ProductGrid: React.FC<ProductGridProps> = ({
  products,
  loading = false,
  onResetFilters,
}) => {
  if (loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {Array.from({ length: 6 }, (_, i) => (
          <ProductCardSkeleton key={i} />
        ))}
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <EmptyState
        icon={<Laptop className="w-6 h-6" />}
        title="No matching laptops found"
        description="Try widening your brand, RAM, or budget filters to view available Sri Lanka stock."
        action={
          onResetFilters && (
            <Button variant="primary" onClick={onResetFilters}>
              Reset All Filters
            </Button>
          )
        }
      />
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
};
