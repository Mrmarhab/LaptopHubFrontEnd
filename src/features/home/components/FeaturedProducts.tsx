import React from 'react';
import { Link } from 'react-router-dom';
import { ROUTE_PATHS } from '@/app/routePaths';
import { ProductCard, useAllProductsQuery } from '@/features/catalogue';
import { PageContainer } from '@/shared/components/PageContainer';
import { ProductCardSkeleton } from '@/shared/components/ProductCardSkeleton';

export const FeaturedProducts: React.FC = () => {
  const { data: products, isLoading } = useAllProductsQuery();
  const featured = (products ?? []).filter((p) => p.featured).slice(0, 8);

  return (
    <section className="py-12 bg-surface border-y border-border-subtle">
      <PageContainer>
        <div className="flex items-end justify-between gap-4 mb-6">
          <div>
            <h2 className="text-2xl font-bold text-navy">Featured Laptops</h2>
            <p className="text-sm text-muted mt-1">
              In-stock models ready for rapid dispatch from Colombo
            </p>
          </div>
          <Link to={ROUTE_PATHS.products} className="text-sm font-semibold text-primary hover:underline">
            Browse catalogue →
          </Link>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {Array.from({ length: 4 }, (_, i) => (
              <ProductCardSkeleton key={i} />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featured.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </PageContainer>
    </section>
  );
};
