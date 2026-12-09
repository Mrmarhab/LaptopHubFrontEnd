import React from 'react';
import { BRANDS } from '@/shared/config/constants';
import { PageHeading } from '@/shared/components/PageHeading';
import { useDocumentTitle } from '@/shared/hooks/useDocumentTitle';
import { Card } from '@/shared/ui/Card';
import { useAdminProductsQuery } from '../hooks/admin-products.queries';

export const AdminBrandsPage: React.FC = () => {
  useDocumentTitle('Admin Brands');
  const { data: products = [] } = useAdminProductsQuery();

  return (
    <div className="flex flex-col gap-6">
      <PageHeading title="Authorized Brands" subtitle="Active laptop manufacturers stocked in Colombo." />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {BRANDS.map((brand) => {
          const count = products.filter((p) => p.brand === brand).length;
          return (
            <Card key={brand} className="p-5 flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold text-navy">{brand}</h2>
                <p className="text-xs text-muted">Authorized Sri Lanka distribution</p>
              </div>
              <span className="px-3 py-1 rounded-full bg-primary-tint text-on-primary-tint text-xs font-semibold tabular-nums">
                {count} models
              </span>
            </Card>
          );
        })}
      </div>
    </div>
  );
};
export default AdminBrandsPage;
