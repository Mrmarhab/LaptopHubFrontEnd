import React, { useMemo, useState } from 'react';
import { SlidersHorizontal } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import { ROUTE_PATHS } from '@/app/routePaths';
import { PageContainer } from '@/shared/components/PageContainer';
import { useDocumentTitle } from '@/shared/hooks/useDocumentTitle';
import type { LaptopBrand, LaptopPurpose } from '@/shared/types/common.types';
import { Breadcrumbs } from '@/shared/ui/Breadcrumbs';
import { Button } from '@/shared/ui/Button';
import { Pagination } from '@/shared/ui/Pagination';
import { parseCsvParam, serializeCsvParam } from '@/shared/utils/queryParams';
import { ActiveFilters } from '../components/ActiveFilters';
import { FilterDrawer } from '../components/FilterDrawer';
import { ProductFilters } from '../components/ProductFilters';
import { ProductGrid } from '../components/ProductGrid';
import { SortSelect } from '../components/SortSelect';
import { useProductsQuery } from '../hooks/catalogue.queries';
import type { CatalogueFilterParams } from '../types/catalogue.types';

export const ProductListPage: React.FC = () => {
  useDocumentTitle('Laptop Catalogue');
  const [searchParams, setSearchParams] = useSearchParams();
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  const q = searchParams.get('q') || undefined;
  const selectedBrands = parseCsvParam(searchParams.get('brand')) as LaptopBrand[];
  const selectedPurposes = parseCsvParam(searchParams.get('purpose')) as LaptopPurpose[];
  const selectedRam = parseCsvParam(searchParams.get('ram')).map(Number).filter(Boolean);
  const minPrice = searchParams.get('minPrice') ? Number(searchParams.get('minPrice')) : undefined;
  const maxPrice = searchParams.get('maxPrice') ? Number(searchParams.get('maxPrice')) : undefined;
  const inStockOnly = searchParams.get('inStock') === 'true';
  const sortBy = (searchParams.get('sort') as CatalogueFilterParams['sortBy']) || 'newest';
  const page = Math.max(1, Number(searchParams.get('page') || 1));

  const filterParams: CatalogueFilterParams = useMemo(
    () => ({
      q,
      brands: selectedBrands,
      purposes: selectedPurposes,
      ramGb: selectedRam,
      minPrice,
      maxPrice,
      inStockOnly,
      sortBy,
      page,
      pageSize: 9,
    }),
    [q, selectedBrands, selectedPurposes, selectedRam, minPrice, maxPrice, inStockOnly, sortBy, page]
  );

  const { data, isLoading } = useProductsQuery(filterParams);

  const updateParam = (key: string, value?: string) => {
    const next = new URLSearchParams(searchParams);
    if (value) next.set(key, value);
    else next.delete(key);
    if (key !== 'page') next.delete('page');
    setSearchParams(next);
  };

  const toggleCsv = (key: string, current: string[], item: string) => {
    const nextList = current.includes(item)
      ? current.filter((x) => x !== item)
      : [...current, item];
    updateParam(key, serializeCsvParam(nextList));
  };

  const resetAll = () => setSearchParams({});

  const filterControls = (
    <ProductFilters
      selectedBrands={selectedBrands}
      selectedPurposes={selectedPurposes}
      selectedRam={selectedRam}
      minPrice={minPrice}
      maxPrice={maxPrice}
      inStockOnly={inStockOnly}
      onToggleBrand={(b) => toggleCsv('brand', selectedBrands, b)}
      onTogglePurpose={(p) => toggleCsv('purpose', selectedPurposes, p)}
      onToggleRam={(r) => toggleCsv('ram', selectedRam.map(String), String(r))}
      onPriceChange={(min, max) => {
        const next = new URLSearchParams(searchParams);
        if (min !== undefined && !Number.isNaN(min)) next.set('minPrice', String(min));
        else next.delete('minPrice');
        if (max !== undefined && !Number.isNaN(max)) next.set('maxPrice', String(max));
        else next.delete('maxPrice');
        next.delete('page');
        setSearchParams(next);
      }}
      onToggleInStock={() => updateParam('inStock', inStockOnly ? undefined : 'true')}
      onReset={resetAll}
    />
  );

  return (
    <PageContainer className="py-8">
      <Breadcrumbs items={[{ label: 'Home', to: ROUTE_PATHS.home }, { label: 'All Laptops' }]} />

      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
        <div>
          <h1 className="text-3xl font-bold text-navy tracking-tight">Laptop Catalogue</h1>
          <p className="text-sm text-muted mt-1">
            {data ? `Showing ${data.items.length} of ${data.meta.totalItems} verified models` : 'Loading laptops...'}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setMobileFilterOpen(true)}
            className="lg:hidden"
          >
            <SlidersHorizontal className="w-4 h-4" />
            Filters
          </Button>
          <SortSelect
            value={sortBy}
            onChange={(nextSort) => updateParam('sort', nextSort === 'newest' ? undefined : nextSort)}
          />
        </div>
      </div>

      <ActiveFilters
        q={q}
        brands={selectedBrands}
        purposes={selectedPurposes}
        ramGb={selectedRam}
        inStockOnly={inStockOnly}
        onClearQuery={() => updateParam('q')}
        onToggleBrand={(b) => toggleCsv('brand', selectedBrands, b)}
        onTogglePurpose={(p) => toggleCsv('purpose', selectedPurposes, p)}
        onToggleRam={(r) => toggleCsv('ram', selectedRam.map(String), String(r))}
        onToggleInStock={() => updateParam('inStock')}
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <aside className="hidden lg:block lg:col-span-3 bg-surface border border-border-subtle rounded-xl p-5 sticky top-28">
          {filterControls}
        </aside>

        <div className="lg:col-span-9 flex flex-col gap-8">
          <ProductGrid
            products={data?.items ?? []}
            loading={isLoading}
            onResetFilters={resetAll}
          />
          {data && (
            <Pagination
              page={data.meta.page}
              totalPages={data.meta.totalPages}
              onPageChange={(nextPage) =>
                updateParam('page', nextPage <= 1 ? undefined : String(nextPage))
              }
            />
          )}
        </div>
      </div>

      <FilterDrawer open={mobileFilterOpen} onClose={() => setMobileFilterOpen(false)}>
        {filterControls}
      </FilterDrawer>
    </PageContainer>
  );
};
export default ProductListPage;
