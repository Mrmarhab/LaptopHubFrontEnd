import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { ROUTE_PATHS } from '@/app/routePaths';
import { EmptyState } from '@/shared/components/EmptyState';
import { Money } from '@/shared/components/Money';
import { StatusBadge } from '@/shared/components/StatusBadge';
import { useDocumentTitle } from '@/shared/hooks/useDocumentTitle';
import { Card } from '@/shared/ui/Card';
import { useDeliveryDetailQuery } from '../hooks/delivery.queries';

export const DeliveryDetailPage: React.FC = () => {
  const { id = '' } = useParams();
  const { data: order } = useDeliveryDetailQuery(id);
  useDocumentTitle(order ? `Delivery ${order.ref}` : 'Delivery Details');

  if (!order) {
    return (
      <EmptyState
        title="Delivery task not found"
        action={
          <Link to={ROUTE_PATHS.delivery} className="text-primary font-semibold hover:underline">
            Back to Assigned Deliveries
          </Link>
        }
      />
    );
  }

  return (
    <div className="flex flex-col gap-5">
      <Link
        to={ROUTE_PATHS.delivery}
        className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
      >
        <ArrowLeft className="w-4 h-4" /> All Assigned Deliveries
      </Link>

      <Card className="p-6 flex flex-col gap-4">
        <div className="flex items-center justify-between gap-2 pb-3 border-b border-border-subtle">
          <div>
            <h1 className="text-xl font-mono font-bold text-navy">{order.ref}</h1>
            <p className="text-xs text-muted">{order.customerName} • {order.customerPhone}</p>
          </div>
          <StatusBadge status={order.status} />
        </div>

        <div className="text-sm">
          <p className="text-xs font-semibold text-muted uppercase">Address</p>
          <p className="text-navy mt-1">
            {order.address.street}, {order.address.city}, {order.address.district} {order.address.postalCode}
          </p>
        </div>

        <div className="divide-y divide-border-subtle">
          {order.items.map((item) => (
            <div key={item.sku} className="py-2.5 flex justify-between text-sm">
              <div>
                <p className="font-medium text-navy">{item.brand} {item.name} × {item.quantity}</p>
                <p className="text-xs font-mono text-muted">Serial: {item.serialNumber ?? 'Pending'}</p>
              </div>
              <Money amount={item.unitPriceLkr * item.quantity} className="font-semibold text-navy" />
            </div>
          ))}
        </div>

        <div className="pt-3 border-t border-border-subtle flex justify-between text-base font-bold text-navy">
          <span>COD Collection Amount</span>
          <Money amount={order.totalLkr} />
        </div>
      </Card>
    </div>
  );
};
export default DeliveryDetailPage;
