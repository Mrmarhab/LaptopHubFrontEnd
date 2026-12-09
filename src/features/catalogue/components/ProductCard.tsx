import React from 'react';
import { Link } from 'react-router-dom';
import { ROUTE_PATHS } from '@/app/routePaths';
import { Money } from '@/shared/components/Money';
import { Badge } from '@/shared/ui/Badge';
import { Image } from '@/shared/ui/Image';
import type { Product } from '../types/catalogue.types';
import { AddToCartButton } from './AddToCartButton';
import { CompareButton } from './CompareButton';

export const ProductCard: React.FC<{ product: Product }> = ({ product }) => {
  const detailUrl = ROUTE_PATHS.productDetail(product.slug);

  return (
    <article className="bg-surface border border-border-subtle rounded-xl overflow-hidden flex flex-col hover:border-primary/40 transition-colors">
      <Link
        to={detailUrl}
        className="aspect-[4/3] bg-surface-subtle p-4 flex items-center justify-center relative group"
      >
        <Image
          src={product.image}
          alt={`${product.brand} ${product.name}`}
          className="w-full h-full object-contain group-hover:scale-[1.03] transition-transform duration-200"
        />
        {product.stock === 0 ? (
          <Badge tone="error" className="absolute top-3 left-3">
            Out of Stock
          </Badge>
        ) : product.stock <= 3 ? (
          <Badge tone="warning" className="absolute top-3 left-3">
            Low Stock ({product.stock} left)
          </Badge>
        ) : null}
      </Link>

      <div className="p-4 flex flex-col flex-1 gap-3">
        <div className="flex flex-col gap-1">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-medium text-muted uppercase tracking-wider">
              {product.brand}
            </span>
            {product.stock > 3 && (
              <span className="text-xs font-medium text-on-success-bg">In Stock</span>
            )}
          </div>
          <Link to={detailUrl} className="text-base font-semibold text-navy hover:text-primary line-clamp-1">
            {product.name}
          </Link>
          <p className="text-xs text-muted line-clamp-2 min-h-[32px]">{product.shortSpecs}</p>
        </div>

        <div className="mt-auto pt-2 flex flex-col gap-3">
          <div>
            <p className="text-lg font-bold text-navy">
              <Money amount={product.priceLkr} />
            </p>
            <p className="text-[11px] text-muted">Tax inclusive • Cash on Delivery</p>
          </div>

          <div className="flex items-center gap-2">
            <AddToCartButton product={product} size="sm" className="flex-1" />
            <CompareButton
              productId={product.id}
              productName={product.name}
              compact
              className="px-2.5"
            />
          </div>
        </div>
      </div>
    </article>
  );
};
