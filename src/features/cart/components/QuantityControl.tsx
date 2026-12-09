import React from 'react';
import { Minus, Plus } from 'lucide-react';

interface QuantityControlProps {
  quantity: number;
  maxStock: number;
  disabled?: boolean;
  onChange: (nextQty: number) => void;
}

export const QuantityControl: React.FC<QuantityControlProps> = ({
  quantity,
  maxStock,
  disabled = false,
  onChange,
}) => {
  return (
    <div className="inline-flex items-center border border-border rounded-lg h-10 bg-surface">
      <button
        type="button"
        disabled={disabled || quantity <= 1}
        onClick={() => onChange(quantity - 1)}
        aria-label="Decrease quantity"
        className="w-9 h-full flex items-center justify-center text-navy hover:bg-surface-subtle disabled:opacity-40 cursor-pointer"
      >
        <Minus className="w-4 h-4" />
      </button>
      <span className="w-10 text-center text-sm font-semibold text-navy tabular-nums">
        {quantity}
      </span>
      <button
        type="button"
        disabled={disabled || quantity >= maxStock}
        onClick={() => onChange(quantity + 1)}
        aria-label="Increase quantity"
        className="w-9 h-full flex items-center justify-center text-navy hover:bg-surface-subtle disabled:opacity-40 cursor-pointer"
      >
        <Plus className="w-4 h-4" />
      </button>
    </div>
  );
};
