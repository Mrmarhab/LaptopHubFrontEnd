import React from 'react';
import { Banknote, ShieldCheck } from 'lucide-react';
import { Money } from '@/shared/components/Money';
import { Button } from '@/shared/ui/Button';

interface DeliveryFeeSummaryProps {
  itemCount: number;
  subtotalLkr: number;
  district: string;
  deliveryFeeLkr: number;
  etaDays: string;
  disabled?: boolean;
  loading?: boolean;
  onPlaceOrder: () => void;
}

export const DeliveryFeeSummary: React.FC<DeliveryFeeSummaryProps> = ({
  itemCount,
  subtotalLkr,
  district,
  deliveryFeeLkr,
  etaDays,
  disabled,
  loading,
  onPlaceOrder,
}) => {
  const total = subtotalLkr + deliveryFeeLkr;

  return (
    <aside className="bg-surface border border-border-subtle rounded-xl p-6 flex flex-col gap-5 sticky top-28">
      <h2 className="text-lg font-bold text-navy pb-3 border-b border-border-subtle">
        COD Order Quote
      </h2>

      <div className="flex flex-col gap-3 text-sm">
        <div className="flex items-center justify-between">
          <span className="text-muted">Laptops ({itemCount})</span>
          <span className="font-semibold text-navy">
            <Money amount={subtotalLkr} />
          </span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-muted">Courier ({district})</span>
          <span className="font-semibold text-navy">
            <Money amount={deliveryFeeLkr} />
          </span>
        </div>
        <div className="flex items-center justify-between text-xs text-muted">
          <span>Estimated arrival</span>
          <span>{etaDays}</span>
        </div>

        <div className="pt-3 border-t border-border-subtle flex items-center justify-between">
          <span className="text-base font-bold text-navy">Cash Payable on Delivery</span>
          <span className="text-xl font-bold text-navy">
            <Money amount={total} />
          </span>
        </div>
      </div>

      <Button
        size="lg"
        variant="primary"
        disabled={disabled}
        loading={loading}
        onClick={onPlaceOrder}
        className="w-full"
      >
        <Banknote className="w-5 h-5" />
        Confirm COD Order
      </Button>

      <div className="text-xs text-muted flex items-start gap-2">
        <ShieldCheck className="w-4 h-4 text-success shrink-0 mt-0.5" />
        <span>
          Stock is reserved on order confirmation and deducted when serial numbers are assigned at dispatch.
        </span>
      </div>
    </aside>
  );
};
