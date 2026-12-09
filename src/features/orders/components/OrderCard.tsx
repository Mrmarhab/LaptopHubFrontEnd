import React from 'react';
import { ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ROUTE_PATHS } from '@/app/routePaths';
import type { MockOrder } from '@/mocks/dataStore';
import { Money } from '@/shared/components/Money';
import { StatusBadge } from '@/shared/components/StatusBadge';
import { formatColomboDate } from '@/shared/utils/formatDate';
import { Button } from '@/shared/ui/Button';

export const OrderCard: React.FC<{ order: MockOrder }> = ({ order }) => {
  return (
    <div className="bg-surface border border-border-subtle rounded-xl p-5 flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-border-subtle">
        <div>
          <p className="text-sm font-mono font-bold text-navy">{order.ref}</p>
          <p className="text-xs text-muted">Placed {formatColomboDate(order.createdAt)}</p>
        </div>
        <div className="flex items-center gap-3">
          <StatusBadge status={order.status} />
          <Link to={ROUTE_PATHS.accountOrderDetail(order.id)}>
            <Button variant="outline" size="sm">
              View Details
              <ChevronRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        {order.items.map((item) => (
          <div key={item.sku} className="flex items-center justify-between text-sm">
            <span className="text-navy font-medium">
              {item.brand} {item.name} × {item.quantity}
            </span>
            <Money amount={item.unitPriceLkr * item.quantity} className="font-semibold text-navy" />
          </div>
        ))}
      </div>

      <div className="pt-3 border-t border-border-subtle flex flex-wrap items-center justify-between gap-2 text-sm">
        <span className="text-xs text-muted">
          COD Total (incl. {order.address.district} delivery <Money amount={order.deliveryFeeLkr} />)
        </span>
        <span className="text-base font-bold text-navy">
          <Money amount={order.totalLkr} />
        </span>
      </div>
    </div>
  );
};
