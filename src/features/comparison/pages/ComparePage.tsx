import React, { useState } from 'react';
import { ArrowLeftRight, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ROUTE_PATHS } from '@/app/routePaths';
import { useAllProductsQuery } from '@/features/catalogue';
import { EmptyState } from '@/shared/components/EmptyState';
import { PageContainer } from '@/shared/components/PageContainer';
import { useDocumentTitle } from '@/shared/hooks/useDocumentTitle';
import { Breadcrumbs } from '@/shared/ui/Breadcrumbs';
import { Button } from '@/shared/ui/Button';
import { Skeleton } from '@/shared/ui/Skeleton';
import { ComparisonProductPicker } from '../components/ComparisonProductPicker';
import { ComparisonTable } from '../components/ComparisonTable';
import { DifferenceToggle } from '../components/DifferenceToggle';
import { useComparisonStore } from '../stores/comparison.store';

export const ComparePage: React.FC = () => {
  useDocumentTitle('Compare Laptops');
  const { productIds, removeProduct, clearAll } = useComparisonStore();
  const { data: allProducts = [], isLoading } = useAllProductsQuery();
  const [differencesOnly, setDifferencesOnly] = useState(false);

  const selectedProducts = productIds
    .map((id) => allProducts.find((p) => p.id === id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <PageContainer className="py-8 flex flex-col gap-6">
      <Breadcrumbs
        items={[{ label: 'Home', to: ROUTE_PATHS.home }, { label: 'Compare Laptops' }]}
        className="mb-0"
      />

      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-navy tracking-tight">Compare Specifications</h1>
          <p className="text-sm text-muted mt-1">
            Side-by-side hardware breakdown for up to 3 laptops ({selectedProducts.length}/3 selected).
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {allProducts.length > 0 && <ComparisonProductPicker allProducts={allProducts} />}
          {selectedProducts.length > 1 && (
            <DifferenceToggle checked={differencesOnly} onChange={setDifferencesOnly} />
          )}
          {selectedProducts.length > 0 && (
            <Button variant="ghost" size="sm" onClick={clearAll}>
              <Trash2 className="w-4 h-4" />
              Clear All
            </Button>
          )}
        </div>
      </div>

      {isLoading ? (
        <Skeleton className="h-[420px] rounded-xl" />
      ) : selectedProducts.length === 0 ? (
        <EmptyState
          icon={<ArrowLeftRight className="w-6 h-6" />}
          title="No laptops selected for comparison"
          description="Select up to 3 models from the dropdown above or browse the catalogue to compare CPU, GPU, display, and LKR price."
          action={
            <Link to={ROUTE_PATHS.products}>
              <Button variant="primary">Browse Laptops</Button>
            </Link>
          }
        />
      ) : (
        <ComparisonTable
          products={selectedProducts}
          differencesOnly={differencesOnly}
          onRemove={removeProduct}
        />
      )}
    </PageContainer>
  );
};
export default ComparePage;
