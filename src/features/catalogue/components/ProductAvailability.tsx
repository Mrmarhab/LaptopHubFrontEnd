import React from 'react';
import { Banknote, CheckCircle2, ShieldCheck, Truck, XCircle } from 'lucide-react';
import type { Product } from '../types/catalogue.types';

export const ProductAvailability: React.FC<{ product: Product }> = ({ product }) => {
  const available = Math.max(0, product.stock);

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center gap-2">
        {available > 3 ? (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-success-bg text-on-success-bg text-xs font-semibold">
            <CheckCircle2 className="w-4 h-4" />
            In Stock ({available} units available)
          </span>
        ) : available > 0 ? (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-warning-bg text-on-warning-bg text-xs font-semibold">
            Low Stock — Only {available} left
          </span>
        ) : (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-error-bg text-on-error-bg text-xs font-semibold">
            <XCircle className="w-4 h-4" />
            Out of Stock
          </span>
        )}
        <span className="text-xs font-mono text-muted">SKU: {product.sku}</span>
      </div>

      <div className="bg-surface-subtle border border-border-subtle rounded-xl p-4 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
        <div className="flex items-start gap-2">
          <Banknote className="w-4 h-4 text-primary shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold text-navy">Cash on Delivery</p>
            <p className="text-muted">Pay in LKR upon receipt</p>
          </div>
        </div>
        <div className="flex items-start gap-2">
          <Truck className="w-4 h-4 text-primary shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold text-navy">Islandwide Courier</p>
            <p className="text-muted">1–5 business days</p>
          </div>
        </div>
        <div className="flex items-start gap-2">
          <ShieldCheck className="w-4 h-4 text-primary shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold text-navy">Official Warranty</p>
            <p className="text-muted">Serial-tracked genuine unit</p>
          </div>
        </div>
      </div>
    </div>
  );
};
