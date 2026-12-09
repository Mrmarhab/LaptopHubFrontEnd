import React, { useState } from 'react';
import { Truck } from 'lucide-react';
import { toast } from 'sonner';
import type { MockOrder } from '@/mocks/dataStore';
import { EmptyState } from '@/shared/components/EmptyState';
import { Money } from '@/shared/components/Money';
import { useDocumentTitle } from '@/shared/hooks/useDocumentTitle';
import { Button } from '@/shared/ui/Button';
import { Dialog } from '@/shared/ui/Dialog';
import { Skeleton } from '@/shared/ui/Skeleton';
import { DeliveryTaskCard } from '../components/DeliveryTaskCard';
import {
  useAssignedDeliveriesQuery,
  useFailedAttemptMutation,
  useMarkDeliveredMutation,
} from '../hooks/delivery.queries';

export const AssignedDeliveriesPage: React.FC = () => {
  useDocumentTitle('Delivery Partner Portal');
  const { data: deliveries = [], isLoading } = useAssignedDeliveriesQuery();
  const markDelivered = useMarkDeliveredMutation();
  const recordFailed = useFailedAttemptMutation();

  const [failedTarget, setFailedTarget] = useState<MockOrder | null>(null);
  const [reason, setReason] = useState('Customer unavailable at delivery address');

  const activeTasks = deliveries.filter((d) => d.status === 'Out for delivery');
  const cashPendingLkr = activeTasks.reduce((sum, d) => sum + d.totalLkr, 0);

  return (
    <div className="flex flex-col gap-6">
      <div className="bg-surface border border-border-subtle rounded-xl p-5 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-navy">Assigned Route • R. Fernando</h1>
          <p className="text-xs text-muted mt-0.5">
            {activeTasks.length} active drop-offs • {deliveries.length} total manifest entries
          </p>
        </div>
        <div className="text-right">
          <p className="text-xs text-muted">Active COD Collection Target</p>
          <p className="text-xl font-bold text-primary">
            <Money amount={cashPendingLkr} />
          </p>
        </div>
      </div>

      {isLoading ? (
        <Skeleton className="h-[320px] rounded-xl" />
      ) : deliveries.length === 0 ? (
        <EmptyState
          icon={<Truck className="w-6 h-6" />}
          title="No assigned deliveries"
          description="Dispatched laptop shipments assigned to your courier route will appear here."
        />
      ) : (
        <div className="flex flex-col gap-4">
          {deliveries.map((order) => (
            <DeliveryTaskCard
              key={order.id}
              order={order}
              busy={markDelivered.isPending || recordFailed.isPending}
              onMarkDelivered={async (orderId) => {
                const updated = await markDelivered.mutateAsync(orderId);
                toast.success(`Cash collected & ${updated.ref} marked Delivered.`);
              }}
              onOpenFailedDialog={(ord) => {
                setFailedTarget(ord);
                setReason('Customer unavailable at delivery address');
              }}
            />
          ))}
        </div>
      )}

      <Dialog
        open={Boolean(failedTarget)}
        onClose={() => setFailedTarget(null)}
        title={`Record Failed Attempt • ${failedTarget?.ref ?? ''}`}
        subtitle={`Attempt ${(failedTarget?.attempts ?? 0) + 1} of 3 (3rd failure returns to store)`}
      >
        <div className="flex flex-col gap-4">
          <label className="flex flex-col gap-1.5 text-sm font-medium text-navy">
            Failure reason
            <textarea
              rows={3}
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              className="rounded-lg border border-border bg-surface text-navy text-sm p-3 focus:outline-none focus:ring-2 focus:ring-primary/20"
            />
          </label>
          <div className="flex justify-end gap-3">
            <Button variant="outline" onClick={() => setFailedTarget(null)}>
              Cancel
            </Button>
            <Button
              variant="danger"
              loading={recordFailed.isPending}
              onClick={async () => {
                if (!failedTarget) return;
                const updated = await recordFailed.mutateAsync({
                  orderId: failedTarget.id,
                  reason: reason.trim() || 'Recipient unreachable',
                });
                setFailedTarget(null);
                if (updated.status === 'Return to store') {
                  toast.error(`${updated.ref} reached 3 failed attempts — flagged Return to store.`);
                } else {
                  toast.info(`Recorded attempt ${updated.attempts}/3 for ${updated.ref}.`);
                }
              }}
            >
              Confirm Failed Attempt
            </Button>
          </div>
        </div>
      </Dialog>
    </div>
  );
};
export default AssignedDeliveriesPage;
