import React from 'react';
import { Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ROUTE_PATHS } from '@/app/routePaths';
import { Money } from '@/shared/components/Money';
import { Image } from '@/shared/ui/Image';
import type { CartLineItem } from '../types/cart.types';
import { QuantityControl } from './QuantityControl';

interface CartItemProps {
  item: CartLineItem;
  busy?: boolean;
  onUpdateQty: (qty: number) => void;
  onRemove: () => void;
}

export const CartItem: React.FC<CartItemProps> = ({ item, busy, onUpdateQty, onRemove }) => {
  const { product, quantity } = item;

  return (
    <div className="p-5 flex flex-col sm:flex-row gap-4 sm:items-center justify-between border-b border-border-subtle last:border-b-0">
      <div className="flex items-start sm:items-center gap-4 min-w-0">
        <Link
          to={ROUTE_PATHS.productDetail(product.slug)}
          className="w-24 h-20 rounded-lg bg-surface-subtle border border-border-subtle p-2 flex items-center justify-center shrink-0"
        >
          <Image src={product.image} alt={`${product.brand} ${product.name}`} className="w-full h-full object-contain" />
        </Link>

        <div className="min-w-0">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted">{product.brand}</p>
          <Link
            to={ROUTE_PATHS.productDetail(product.slug)}
            className="text-base font-bold text-navy hover:text-primary line-clamp-1"
          >
            {product.name}
          </Link>
          <p className="text-xs text-muted mt-0.5 line-clamp-1">{product.shortSpecs}</p>
          <p className="text-xs text-on-success-bg font-medium mt-1">
            {product.stock > 0 ? `${product.stock} units in Colombo warehouse` : 'Out of stock'}
          </p>
        </div>
      </div>

      <div className="flex items-center justify-between sm:justify-end gap-4 shrink-0">
        <QuantityControl
          quantity={quantity}
          maxStock={Math.max(1, product.stock)}
          disabled={busy || product.stock <= 0}
          onChange={onUpdateQty}
        />

        <div className="text-right min-w-[120px]">
          <p className="text-base font-bold text-navy">
            <Money amount={product.priceLkr * quantity} />
          </p>
          {quantity > 1 && (
            <p className="text-[11px] text-muted">
              <Money amount={product.priceLkr} /> each
            </p>
          )}
        </div>

        <button
          type="button"
          disabled={busy}
          onClick={onRemove}
          aria-label={`Remove ${product.name} from cart`}
          className="w-9 h-9 rounded-lg text-muted hover:text-error hover:bg-error-bg flex items-center justify-center cursor-pointer"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
