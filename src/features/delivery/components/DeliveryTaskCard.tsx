import React from 'react';
import { Banknote, CheckCircle2, MapPin, Phone, XCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ROUTE_PATHS } from '@/app/routePaths';
import type { MockOrder } from '@/mocks/dataStore';
import { Money } from '@/shared/components/Money';
import { StatusBadge } from '@/shared/components/StatusBadge';
import { Button } from '@/shared/ui/Button';

interface DeliveryTaskCardProps {
  order: MockOrder;
  busy?: boolean;
  onMarkDelivered: (orderId: string) => void;
  onOpenFailedDialog: (order: MockOrder) => void;
}

export const DeliveryTaskCard: React.FC<DeliveryTaskCardProps> = ({
  order,
  busy,
  onMarkDelivered,
  onOpenFailedDialog,
}) => {
  const active = order.status === 'Out for delivery';

  return (
    <article className="bg-surface border border-border-subtle rounded-xl p-5 flex flex-col gap-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <Link
            to={ROUTE_PATHS.deliveryDetail(order.id)}
            className="text-base font-mono font-bold text-navy hover:text-primary"
          >
            {order.ref}
          </Link>
          <p className="text-sm font-semibold text-navy mt-0.5">{order.customerName}</p>
        </div>
        <StatusBadge status={order.status} />
      </div>

      <div className="bg-surface-subtle rounded-lg p-3.5 flex flex-col gap-2 text-xs">
        <div className="flex items-start gap-2 text-navy">
          <MapPin className="w-4 h-4 text-primary shrink-0 mt-0.5" />
          <span>
            {order.address.street}, {order.address.city}, <strong>{order.address.district}</strong>{' '}
            {order.address.postalCode}
          </span>
        </div>
        <div className="flex items-center justify-between gap-2 pt-1">
          <a
            href={`tel:${order.customerPhone}`}
            className="inline-flex items-center gap-1.5 text-primary font-semibold hover:underline"
          >
            <Phone className="w-3.5 h-3.5" />
            {order.customerPhone}
          </a>
          <span className="text-muted">Attempts: {order.attempts}/3</span>
        </div>
      </div>

      <div className="flex items-center justify-between gap-3 p-3.5 rounded-lg bg-primary-tint/50 border border-primary/20">
        <div className="flex items-center gap-2 text-xs font-semibold text-navy">
          <Banknote className="w-4 h-4 text-primary" />
          <span>COD Cash to Collect</span>
        </div>
        <span className="text-lg font-bold text-navy">
          <Money amount={order.totalLkr} />
        </span>
      </div>

      {order.lastAttemptNote && (
        <p className="text-xs bg-warning-bg text-on-warning-bg p-3 rounded-lg">
          Note: {order.lastAttemptNote}
        </p>
      )}

      {active && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
          <Button
            variant="success"
            disabled={busy}
            onClick={() => onMarkDelivered(order.id)}
            className="w-full"
          >
            <CheckCircle2 className="w-4 h-4" />
            Delivered & Cash Collected
          </Button>
          <Button
            variant="outline"
            disabled={busy}
            onClick={() => onOpenFailedDialog(order)}
            className="w-full text-error border-error/30 hover:bg-error-bg"
          >
            <XCircle className="w-4 h-4" />
            Record Failed Attempt
          </Button>
        </div>
      )}
    </article>
  );
};
