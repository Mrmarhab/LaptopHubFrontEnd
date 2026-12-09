import React, { useState } from 'react';
import { RotateCcw, Truck } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { toast } from 'sonner';
import { ROUTE_PATHS } from '@/app/routePaths';
import { EmptyState } from '@/shared/components/EmptyState';
import { Money } from '@/shared/components/Money';
import { PageHeading } from '@/shared/components/PageHeading';
import { StatusBadge } from '@/shared/components/StatusBadge';
import { useDocumentTitle } from '@/shared/hooks/useDocumentTitle';
import { formatColomboDate } from '@/shared/utils/formatDate';
import { Breadcrumbs } from '@/shared/ui/Breadcrumbs';
import { Button } from '@/shared/ui/Button';
import { Card } from '@/shared/ui/Card';
import { ConfirmDialog } from '@/shared/ui/ConfirmDialog';
import { Skeleton } from '@/shared/ui/Skeleton';
import { OrderStatusTimeline } from '../components/OrderStatusTimeline';
import { useCancelOrderMutation, useOrderDetailQuery } from '../hooks/orders.queries';

export const OrderDetailPage: React.FC = () => {
  const { id = '' } = useParams();
  const { data: order, isLoading } = useOrderDetailQuery(id);
  const cancelOrder = useCancelOrderMutation();
  const [cancelOpen, setCancelOpen] = useState(false);

  useDocumentTitle(order ? `Order ${order.ref}` : 'Order Details');

  if (isLoading) return <Skeleton className="h-[360px] rounded-xl" />;

  if (!order) {
    return (
      <EmptyState
        title="Order not found"
        description="The requested order reference could not be located."
        action={
          <Link to={ROUTE_PATHS.accountOrders}>
            <Button variant="primary">Back to My Orders</Button>
          </Link>
        }
      />
    );
  }

  const canCancel = order.status === 'Pending' || order.status === 'Confirmed';
  const canReturn = order.status === 'Delivered';

  return (
    <div className="flex flex-col gap-6">
      <Breadcrumbs
        items={[
          { label: 'My Orders', to: ROUTE_PATHS.accountOrders },
          { label: order.ref },
        ]}
        className="mb-0"
      />

      <PageHeading
        title={`Order ${order.ref}`}
        subtitle={`Placed on ${formatColomboDate(order.createdAt)} • COD Payment`}
        actions={
          <div className="flex items-center gap-2">
            <StatusBadge status={order.status} />
            {canCancel && (
              <Button variant="danger" size="sm" onClick={() => setCancelOpen(true)}>
                Cancel Order
              </Button>
            )}
            {canReturn && (
              <Link to={ROUTE_PATHS.accountReturnNew(order.id)}>
                <Button variant="outline" size="sm">
                  <RotateCcw className="w-4 h-4" />
                  Request Return
                </Button>
              </Link>
            )}
          </div>
        }
      />

      <OrderStatusTimeline status={order.status} />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="p-5 flex flex-col gap-2">
          <h2 className="text-sm font-bold text-navy uppercase tracking-wider">Delivery Address</h2>
          <p className="text-sm font-semibold text-navy">{order.address.recipientName}</p>
          <p className="text-xs text-muted">{order.address.street}</p>
          <p className="text-xs text-muted">
            {order.address.city}, {order.address.district} {order.address.postalCode}
          </p>
          <p className="text-xs font-mono text-navy mt-1">{order.address.phone}</p>
        </Card>

        <Card className="p-5 flex flex-col gap-2">
          <h2 className="text-sm font-bold text-navy uppercase tracking-wider flex items-center gap-1.5">
            <Truck className="w-4 h-4 text-primary" /> Courier Dispatch Info
          </h2>
          <p className="text-sm text-navy">
            Driver: <strong>{order.assignedDriver ?? 'Pending dispatch assignment'}</strong>
          </p>
          <p className="text-xs text-muted">Delivery Attempts Recorded: {order.attempts}/3</p>
          {order.lastAttemptNote && (
            <p className="text-xs text-on-warning-bg bg-warning-bg p-2 rounded mt-1">
              {order.lastAttemptNote}
            </p>
          )}
        </Card>
      </div>

      <Card className="p-6 flex flex-col gap-4">
        <h2 className="text-base font-bold text-navy">Laptops & Serial Numbers</h2>
        <div className="divide-y divide-border-subtle">
          {order.items.map((item) => (
            <div key={item.sku} className="py-3 flex flex-wrap items-center justify-between gap-2 text-sm">
              <div>
                <p className="font-semibold text-navy">
                  {item.brand} {item.name} × {item.quantity}
                </p>
                <p className="text-xs font-mono text-muted">
                  SKU: {item.sku} • Serial: {item.serialNumber ?? 'Assigned at shipment'}
                </p>
              </div>
              <Money amount={item.unitPriceLkr * item.quantity} className="font-bold text-navy" />
            </div>
          ))}
        </div>

        <div className="pt-4 border-t border-border-subtle flex flex-col gap-1.5 text-sm">
          <div className="flex justify-between text-muted">
            <span>Subtotal</span>
            <Money amount={order.subtotalLkr} />
          </div>
          <div className="flex justify-between text-muted">
            <span>District Delivery Fee ({order.address.district})</span>
            <Money amount={order.deliveryFeeLkr} />
          </div>
          <div className="flex justify-between text-base font-bold text-navy pt-2 border-t border-border-subtle">
            <span>Total COD Payable</span>
            <Money amount={order.totalLkr} />
          </div>
        </div>
      </Card>

      <ConfirmDialog
        open={cancelOpen}
        onClose={() => setCancelOpen(false)}
        title={`Cancel order ${order.ref}?`}
        description="Cancelling releases your reserved stock immediately."
        confirmLabel="Cancel Order"
        loading={cancelOrder.isPending}
        onConfirm={async () => {
          await cancelOrder.mutateAsync(order.id);
          setCancelOpen(false);
          toast.info(`Order ${order.ref} cancelled.`);
        }}
      />
    </div>
  );
};
export default OrderDetailPage;
