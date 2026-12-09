import React from 'react';
import type { CartLineItem } from '../types/cart.types';
import { CartItem } from './CartItem';

interface CartItemListProps {
  items: CartLineItem[];
  busy?: boolean;
  onUpdateQty: (productId: string, qty: number) => void;
  onRemove: (productId: string) => void;
}

export const CartItemList: React.FC<CartItemListProps> = ({
  items,
  busy,
  onUpdateQty,
  onRemove,
}) => {
  return (
    <div className="bg-surface border border-border-subtle rounded-xl overflow-hidden">
      {items.map((item) => (
        <CartItem
          key={item.productId}
          item={item}
          busy={busy}
          onUpdateQty={(qty) => onUpdateQty(item.productId, qty)}
          onRemove={() => onRemove(item.productId)}
        />
      ))}
    </div>
  );
};
