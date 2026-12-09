import React from 'react';
import { Alert } from '@/shared/ui/Alert';
import type { CartLineItem } from '../types/cart.types';

export const CartConflictAlert: React.FC<{ items: CartLineItem[] }> = ({ items }) => {
  const conflicts = items.filter(
    (item) => item.product.stock <= 0 || item.quantity > item.product.stock
  );
  if (conflicts.length === 0) return null;

  return (
    <Alert tone="warning" className="mb-5">
      <p className="font-semibold">Stock availability changed for one or more items</p>
      <p className="text-xs mt-1">
        Adjust quantities or remove out-of-stock laptops before proceeding to COD checkout.
      </p>
    </Alert>
  );
};
