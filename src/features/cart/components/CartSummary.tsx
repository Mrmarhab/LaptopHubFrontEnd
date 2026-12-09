import React from 'react';
import { Banknote, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ROUTE_PATHS } from '@/app/routePaths';
import { Money } from '@/shared/components/Money';
import { Button } from '@/shared/ui/Button';

interface CartSummaryProps {
  totalCount: number;
  subtotalLkr: number;
  hasConflict: boolean;
}

export const CartSummary: React.FC<CartSummaryProps> = ({
  totalCount,
  subtotalLkr,
  hasConflict,
}) => {
  return (
    <aside className="bg-surface border border-border-subtle rounded-xl p-6 flex flex-col gap-5 sticky top-28">
      <h2 className="text-lg font-bold text-navy pb-3 border-b border-border-subtle">
        Order Summary
      </h2>

      <div className="flex flex-col gap-3 text-sm">
        <div className="flex items-center justify-between">
          <span className="text-muted">Items ({totalCount})</span>
          <span className="font-semibold text-navy">
            <Money amount={subtotalLkr} />
          </span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-muted">District Delivery Fee</span>
          <span className="text-muted">Calculated at checkout</span>
        </div>
        <div className="pt-3 border-t border-border-subtle flex items-center justify-between">
          <span className="text-base font-bold text-navy">Estimated Subtotal</span>
          <span className="text-xl font-bold text-navy">
            <Money amount={subtotalLkr} />
          </span>
        </div>
      </div>

      <div className="p-3.5 rounded-lg bg-surface-subtle border border-border-subtle flex items-start gap-2.5 text-xs text-muted">
        <Banknote className="w-4 h-4 text-primary shrink-0 mt-0.5" />
        <span>
          <strong className="text-navy">Cash on Delivery only:</strong> Pay in LKR when our courier
          delivers your sealed unit.
        </span>
      </div>

      <Link to={hasConflict ? '#' : ROUTE_PATHS.checkout}>
        <Button
          variant="primary"
          size="lg"
          disabled={hasConflict || totalCount === 0}
          className="w-full"
        >
          Proceed to COD Checkout
        </Button>
      </Link>

      <div className="flex items-center justify-center gap-1.5 text-xs text-muted">
        <ShieldCheck className="w-4 h-4 text-success" />
        <span>Serial numbers verified prior to shipment</span>
      </div>
    </aside>
  );
};
