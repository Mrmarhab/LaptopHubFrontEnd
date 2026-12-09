import React, { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { ROUTE_PATHS } from '@/app/routePaths';
import { EmptyState } from '@/shared/components/EmptyState';
import { Money } from '@/shared/components/Money';
import { PageContainer } from '@/shared/components/PageContainer';
import { useDocumentTitle } from '@/shared/hooks/useDocumentTitle';
import { Breadcrumbs } from '@/shared/ui/Breadcrumbs';
import { Button } from '@/shared/ui/Button';
import { Skeleton } from '@/shared/ui/Skeleton';
import { AddToCartButton } from '../components/AddToCartButton';
import { CompareButton } from '../components/CompareButton';
import { ProductAvailability } from '../components/ProductAvailability';
import { ProductGallery } from '../components/ProductGallery';
import { ProductSpecifications } from '../components/ProductSpecifications';
import { useProductDetailQuery } from '../hooks/catalogue.queries';

export const ProductDetailPage: React.FC = () => {
  const { slug = '' } = useParams();
  const { data: product, isLoading } = useProductDetailQuery(slug);
  const [qty, setQty] = useState(1);

  useDocumentTitle(product ? `${product.brand} ${product.name}` : 'Product Details');

  if (isLoading) {
    return (
      <PageContainer className="py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <Skeleton className="lg:col-span-6 h-[420px] rounded-xl" />
          <Skeleton className="lg:col-span-6 h-[420px] rounded-xl" />
        </div>
      </PageContainer>
    );
  }

  if (!product) {
    return (
      <PageContainer className="py-12">
        <EmptyState
          title="Laptop not found"
          description="This model may have been removed or the product link is invalid."
          action={
            <Link to={ROUTE_PATHS.products}>
              <Button variant="primary">Browse All Laptops</Button>
            </Link>
          }
        />
      </PageContainer>
    );
  }

  const maxQty = Math.max(1, product.stock);

  return (
    <PageContainer className="py-8 flex flex-col gap-10">
      <Breadcrumbs
        items={[
          { label: 'Home', to: ROUTE_PATHS.home },
          { label: 'All Laptops', to: ROUTE_PATHS.products },
          { label: `${product.brand} ${product.name}` },
        ]}
        className="mb-0"
      />

      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-6">
          <ProductGallery
            images={Array.from(new Set([product.image, ...product.gallery].filter(Boolean)))}
            title={`${product.brand} ${product.name}`}
          />
        </div>

        <div className="lg:col-span-6 bg-surface border border-border-subtle rounded-xl p-6 sm:p-8 flex flex-col gap-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-primary">
              {product.brand} • {product.purpose.join(' / ')}
            </p>
            <h1 className="text-2xl sm:text-3xl font-bold text-navy mt-1">{product.name}</h1>
            <p className="text-sm text-muted mt-2 leading-relaxed">{product.overview}</p>
          </div>

          <div className="py-4 border-y border-border-subtle flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <p className="text-3xl font-bold text-navy">
                <Money amount={product.priceLkr} />
              </p>
              <p className="text-xs text-muted mt-1">
                All taxes included • District COD fee calculated at checkout
              </p>
            </div>
          </div>

          <ProductAvailability product={product} />

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
            <div className="inline-flex items-center justify-between border border-border rounded-lg h-11 px-2 bg-surface">
              <button
                type="button"
                aria-label="Decrease quantity"
                disabled={qty <= 1 || product.stock === 0}
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                className="w-8 h-8 flex items-center justify-center rounded hover:bg-surface-subtle disabled:opacity-40 cursor-pointer"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="w-10 text-center text-sm font-semibold tabular-nums">{qty}</span>
              <button
                type="button"
                aria-label="Increase quantity"
                disabled={qty >= maxQty || product.stock === 0}
                onClick={() => setQty((q) => Math.min(maxQty, q + 1))}
                className="w-8 h-8 flex items-center justify-center rounded hover:bg-surface-subtle disabled:opacity-40 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>

            <AddToCartButton product={product} quantity={qty} size="lg" className="flex-1" />
            <CompareButton productId={product.id} productName={product.name} className="h-12" />
          </div>
        </div>
      </section>

      <ProductSpecifications product={product} />
    </PageContainer>
  );
};
export default ProductDetailPage;
