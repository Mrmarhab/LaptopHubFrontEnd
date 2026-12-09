import React from 'react';
import { Banknote, CheckCircle2 } from 'lucide-react';
import { Money } from '@/shared/components/Money';
import type { CartLineItem } from '@/features/cart';

export const CodPaymentPanel: React.FC = () => {
  return (
    <div className="bg-surface border border-border-subtle rounded-xl p-6 flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Banknote className="w-5 h-5 text-primary" />
          <h2 className="text-lg font-bold text-navy">Payment Method</h2>
        </div>
        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-success-bg text-on-success-bg text-xs font-semibold">
          <CheckCircle2 className="w-3.5 h-3.5" /> COD Only
        </span>
      </div>
      <p className="text-sm text-muted">
        LapTopHub V1 settles all Sri Lanka hardware orders via verified <strong className="text-navy">Cash on Delivery (LKR)</strong>.
        No online card charges are collected upfront. Please ensure exact cash is ready for our courier upon inspection.
      </p>
    </div>
  );
};

export const OrderReview: React.FC<{ items: CartLineItem[] }> = ({ items }) => {
  return (
    <div className="bg-surface border border-border-subtle rounded-xl p-6 flex flex-col gap-4">
      <h2 className="text-lg font-bold text-navy">Order Items Review</h2>
      <div className="divide-y divide-border-subtle">
        {items.map(({ product, quantity }) => (
          <div key={product.id} className="py-3 flex items-center justify-between gap-4 text-sm">
            <div>
              <p className="font-semibold text-navy">
                {product.brand} {product.name}
              </p>
              <p className="text-xs text-muted">
                Qty: {quantity} • SKU {product.sku}
              </p>
            </div>
            <p className="font-bold text-navy">
              <Money amount={product.priceLkr * quantity} />
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};
