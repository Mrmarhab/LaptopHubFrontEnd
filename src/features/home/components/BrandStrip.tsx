import React from 'react';
import { Link } from 'react-router-dom';
import { ROUTE_PATHS } from '@/app/routePaths';
import { PageContainer } from '@/shared/components/PageContainer';
import { BRANDS } from '@/shared/config/constants';

export const BrandStrip: React.FC = () => {
  return (
    <section id="brands-section" className="py-12">
      <PageContainer>
        <div className="text-center mb-6">
          <h2 className="text-2xl font-bold text-navy">Authorized Brands</h2>
          <p className="text-sm text-muted mt-1">Select a manufacturer to filter available models</p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {BRANDS.map((brand) => (
            <Link
              key={brand}
              to={`${ROUTE_PATHS.products}?brand=${encodeURIComponent(brand)}`}
              className="bg-surface border border-border-subtle rounded-xl py-5 px-4 text-center font-bold text-navy hover:border-primary hover:text-primary transition-colors"
            >
              {brand}
            </Link>
          ))}
        </div>
      </PageContainer>
    </section>
  );
};
