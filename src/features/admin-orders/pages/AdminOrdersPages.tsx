import React, { useState } from 'react';
import { Check, Truck, XCircle } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { toast } from 'sonner';
import { ROUTE_PATHS } from '@/app/routePaths';
import { EmptyState } from '@/shared/components/EmptyState';
import { Money } from '@/shared/components/Money';
import { PageHeading } from '@/shared/components/PageHeading';
import { StatusBadge } from '@/shared/components/StatusBadge';
import { useDocumentTitle } from '@/shared/hooks/useDocumentTitle';
import { formatColomboDate } from '@/shared/utils/formatDate';
import { Button } from '@/shared/ui/Button';
import { Card } from '@/shared/ui/Card';
import { Dialog } from '@/shared/ui/Dialog';
import { Select } from '@/shared/ui/Select';
import {
  useAdminOrderDetailQuery,
  useAdminOrdersQuery,
  useCancelAdminOrderMutation,
  useConfirmAdminOrderMutation,
  useShipAdminOrderMutation,
} from '../hooks/admin-orders.queries';

export const AdminOrdersPage: React.FC = () => {
  useDocumentTitle('Admin Orders');
  const { data: orders = [] } = useAdminOrdersQuery();

  return (
    <div className="flex flex-col gap-6">
      <PageHeading
        title="COD Order Fulfillment"
        subtitle="Verify orders, assign serial numbers, and dispatch Sri Lankan couriers."
      />

      <div className="bg-surface border border-border-subtle rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-surface-subtle text-xs uppercase text-muted">
              <tr>
                <th className="px-6 py-3">Order Ref</th>
                <th className="px-6 py-3">Customer</th>
                <th className="px-6 py-3">District</th>
                <th className="px-6 py-3">COD Total</th>
                <th className="px-6 py-3">Status</th>
                <th className="px-6 py-3 text-right">Manage</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-subtle">
              {orders.map((ord) => (
                <tr key={ord.id} className="hover:bg-surface-subtle/40">
                  <td className="px-6 py-3.5 font-mono font-semibold text-navy">{ord.ref}</td>
                  <td className="px-6 py-3.5">
                    <p className="font-medium text-navy">{ord.customerName}</p>
                    <p className="text-xs text-muted">{ord.customerPhone}</p>
                  </td>
                  <td className="px-6 py-3.5 text-muted">{ord.address.district}</td>
                  <td className="px-6 py-3.5 font-bold text-navy">
                    <Money amount={ord.totalLkr} />
                  </td>
                  <td className="px-6 py-3.5">
                    <StatusBadge status={ord.status} />
                  </td>
                  <td className="px-6 py-3.5 text-right">
                    <Link to={ROUTE_PATHS.adminOrderDetail(ord.id)}>
                      <Button variant="outline" size="sm">
                        Inspect / Process
                      </Button>
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export const AdminOrderDetailPage: React.FC = () => {
  const { id = '' } = useParams();
  const { data: order } = useAdminOrderDetailQuery(id);
  const confirmOrder = useConfirmAdminOrderMutation();
  const shipOrder = useShipAdminOrderMutation();
  const cancelOrder = useCancelAdminOrderMutation();

  const [shipOpen, setShipOpen] = useState(false);
  const [driver, setDriver] = useState('R. Fernando');

  useDocumentTitle(order ? `Admin Order ${order.ref}` : 'Admin Order Detail');

  if (!order) {
    return (
      <EmptyState
        title="Order not found"
        action={
          <Link to={ROUTE_PATHS.adminOrders}>
            <Button variant="primary">Back to Orders</Button>
          </Link>
        }
      />
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <PageHeading
        title={`Order ${order.ref}`}
        subtitle={`Placed ${formatColomboDate(order.createdAt)} • ${order.customerName}`}
        actions={
          <div className="flex flex-wrap items-center gap-2">
            <StatusBadge status={order.status} />
            {order.status === 'Pending' && (
              <Button
                variant="primary"
                size="sm"
                loading={confirmOrder.isPending}
                onClick={async () => {
                  await confirmOrder.mutateAsync(order.id);
                  toast.success(`Confirmed ${order.ref}.`);
                }}
              >
                <Check className="w-4 h-4" /> Confirm Order
              </Button>
            )}
            {(order.status === 'Pending' || order.status === 'Confirmed') && (
              <>
                <Button variant="success" size="sm" onClick={() => setShipOpen(true)}>
                  <Truck className="w-4 h-4" /> Assign Serial & Ship
                </Button>
                <Button
                  variant="danger"
                  size="sm"
                  loading={cancelOrder.isPending}
                  onClick={async () => {
                    await cancelOrder.mutateAsync(order.id);
                    toast.info(`Cancelled ${order.ref}.`);
                  }}
                >
                  <XCircle className="w-4 h-4" /> Cancel
                </Button>
              </>
            )}
          </div>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="p-5 flex flex-col gap-2 text-sm">
          <h2 className="font-bold text-navy">Delivery Destination</h2>
          <p>{order.address.recipientName} • {order.address.phone}</p>
          <p className="text-muted">
            {order.address.street}, {order.address.city}, {order.address.district} {order.address.postalCode}
          </p>
        </Card>
        <Card className="p-5 flex flex-col gap-2 text-sm">
          <h2 className="font-bold text-navy">Dispatch & COD Settlement</h2>
          <p>Assigned Driver: <strong>{order.assignedDriver ?? 'Unassigned'}</strong></p>
          <p>Attempts: {order.attempts}/3</p>
          <p className="font-bold text-navy">
            COD Total: <Money amount={order.totalLkr} />
          </p>
        </Card>
      </div>

      <Card className="p-6">
        <h2 className="text-base font-bold text-navy mb-3">Line Items & Hardware Serials</h2>
        <div className="divide-y divide-border-subtle">
          {order.items.map((item) => (
            <div key={item.sku} className="py-3 flex justify-between text-sm">
              <div>
                <p className="font-semibold text-navy">{item.brand} {item.name} × {item.quantity}</p>
                <p className="text-xs font-mono text-muted">
                  SKU: {item.sku} • Serial: {item.serialNumber ?? 'Will assign on shipment'}
                </p>
              </div>
              <Money amount={item.unitPriceLkr * item.quantity} className="font-bold text-navy" />
            </div>
          ))}
        </div>
      </Card>

      <Dialog
        open={shipOpen}
        onClose={() => setShipOpen(false)}
        title={`Dispatch Order ${order.ref}`}
        subtitle="Automatically assigns hardware serial numbers and deducts physical warehouse stock."
      >
        <div className="flex flex-col gap-4">
          <label className="flex flex-col gap-1.5 text-sm font-medium text-navy">
            Select Delivery Driver
            <Select value={driver} onChange={(e) => setDriver(e.target.value)}>
              <option value="R. Fernando">R. Fernando (Colombo / Western)</option>
              <option value="K. Jayasuriya">K. Jayasuriya (Central / Kandy)</option>
              <option value="S. Bandara">S. Bandara (Southern Express)</option>
            </Select>
          </label>
          <div className="flex justify-end gap-3 pt-2">
            <Button variant="outline" onClick={() => setShipOpen(false)}>Cancel</Button>
            <Button
              variant="primary"
              loading={shipOrder.isPending}
              onClick={async () => {
                await shipOrder.mutateAsync({ orderId: order.id, driver });
                setShipOpen(false);
                toast.success(`${order.ref} dispatched to ${driver}!`);
              }}
            >
              Confirm Shipment
            </Button>
          </div>
        </div>
      </Dialog>
    </div>
  );
};
