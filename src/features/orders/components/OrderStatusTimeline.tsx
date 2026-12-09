import React from 'react';
import { CheckCircle2, Clock } from 'lucide-react';
import type { OrderStatus } from '@/shared/types/common.types';

const STAGES: OrderStatus[] = ['Pending', 'Confirmed', 'Out for delivery', 'Delivered'];

export const OrderStatusTimeline: React.FC<{ status: OrderStatus }> = ({ status }) => {
  if (status === 'Cancelled' || status === 'Return to store') {
    return (
      <div className="p-4 rounded-xl bg-error-bg text-on-error-bg text-sm font-medium">
        Current Order Status: <strong>{status}</strong>
      </div>
    );
  }

  const currentIdx = STAGES.indexOf(status);

  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
      {STAGES.map((stage, idx) => {
        const done = idx <= currentIdx;
        return (
          <div
            key={stage}
            className={`p-3 rounded-xl border flex items-center gap-2 text-xs font-semibold ${
              done
                ? 'border-success/30 bg-success-bg text-on-success-bg'
                : 'border-border-subtle bg-surface-subtle text-muted'
            }`}
          >
            {done ? (
              <CheckCircle2 className="w-4 h-4 text-success shrink-0" />
            ) : (
              <Clock className="w-4 h-4 shrink-0" />
            )}
            <span>{stage}</span>
          </div>
        );
      })}
    </div>
  );
};
