import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { toast } from 'sonner';
import { ROUTE_PATHS } from '@/app/routePaths';
import { EmptyState } from '@/shared/components/EmptyState';
import { Money } from '@/shared/components/Money';
import { PageHeading } from '@/shared/components/PageHeading';
import { StatusBadge } from '@/shared/components/StatusBadge';
import { useDocumentTitle } from '@/shared/hooks/useDocumentTitle';
import { Button } from '@/shared/ui/Button';
import { Card } from '@/shared/ui/Card';
import {
  useAdminReturnDetailQuery,
  useAdminReturnsQuery,
  useUpdateReturnStatusMutation,
} from '../hooks/admin-returns.queries';

export const AdminReturnsPage: React.FC = () => {
  useDocumentTitle('Returns & Refunds');
  const { data: returns = [] } = useAdminReturnsQuery();
  const updateStatus = useUpdateReturnStatusMutation();

  return (
    <div className="flex flex-col gap-6">
      <PageHeading
        title="Returns & Inspection Queue"
        subtitle="Review customer return claims, store inspections, and LKR refund eligibility."
      />
      <div className="bg-surface border border-border-subtle rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-surface-subtle text-xs uppercase text-muted">
              <tr>
                <th className="px-6 py-3">Order Ref</th>
                <th className="px-6 py-3">Customer & Laptop</th>
                <th className="px-6 py-3">Refund Amount</th>
                <th className="px-6 py-3">Status</th>
                <th className="px-6 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-subtle">
              {returns.map((r) => (
                <tr key={r.id}>
                  <td className="px-6 py-3.5 font-mono font-semibold text-navy">
                    <Link to={ROUTE_PATHS.adminReturnDetail(r.id)} className="text-primary hover:underline">
                      {r.orderRef}
                    </Link>
                  </td>
                  <td className="px-6 py-3.5">
                    <p className="font-semibold text-navy">{r.productName}</p>
                    <p className="text-xs text-muted">{r.customerName} • {r.reason}</p>
                  </td>
                  <td className="px-6 py-3.5 font-bold text-navy"><Money amount={r.amountLkr} /></td>
                  <td className="px-6 py-3.5"><StatusBadge status={r.status} /></td>
                  <td className="px-6 py-3.5 text-right">
                    <div className="inline-flex items-center gap-2">
                      {r.status === 'Awaiting inspection' && (
                        <>
                          <Button
                            size="sm"
                            variant="success"
                            onClick={async () => {
                              await updateStatus.mutateAsync({ id: r.id, status: 'Approved' });
                              toast.success(`Approved return ${r.orderRef}.`);
                            }}
                          >
                            Approve
                          </Button>
                          <Button
                            size="sm"
                            variant="danger"
                            onClick={async () => {
                              await updateStatus.mutateAsync({ id: r.id, status: 'Rejected' });
                              toast.info(`Rejected return ${r.orderRef}.`);
                            }}
                          >
                            Reject
                          </Button>
                        </>
                      )}
                      {r.status === 'Approved' && (
                        <Button
                          size="sm"
                          variant="primary"
                          onClick={async () => {
                            await updateStatus.mutateAsync({ id: r.id, status: 'Refunded' });
                            toast.success(`Marked ${r.orderRef} refunded.`);
                          }}
                        >
                          Issue Refund
                        </Button>
                      )}
                    </div>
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

export const AdminReturnDetailPage: React.FC = () => {
  const { id = '' } = useParams();
  const { data: ret } = useAdminReturnDetailQuery(id);
  const updateStatus = useUpdateReturnStatusMutation();
  useDocumentTitle(ret ? `Inspect Return ${ret.orderRef}` : 'Return Inspection');

  if (!ret) {
    return (
      <EmptyState
        title="Return not found"
        action={
          <Link to={ROUTE_PATHS.adminReturns}>
            <Button variant="primary">Back to Returns</Button>
          </Link>
        }
      />
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <PageHeading
        title={`Inspection • ${ret.orderRef}`}
        subtitle={`${ret.customerName} • ${ret.productName}`}
        actions={<StatusBadge status={ret.status} />}
      />
      <Card className="p-6 flex flex-col gap-4 max-w-2xl">
        <p className="text-sm text-navy"><strong>Claim Reason:</strong> {ret.reason}</p>
        <p className="text-sm text-navy">
          <strong>Refundable Amount:</strong> <Money amount={ret.amountLkr} />{' '}
          {ret.includeDeliveryFee && '(includes original district delivery fee)'}
        </p>
        <div className="flex gap-3 pt-2">
          <Button
            variant="success"
            onClick={async () => {
              await updateStatus.mutateAsync({ id: ret.id, status: 'Approved' });
              toast.success('Return approved.');
            }}
          >
            Approve Return
          </Button>
          <Button
            variant="primary"
            onClick={async () => {
              await updateStatus.mutateAsync({ id: ret.id, status: 'Refunded' });
              toast.success('Refund completed.');
            }}
          >
            Complete Refund
          </Button>
        </div>
      </Card>
    </div>
  );
};

export const AdminRefundsPage: React.FC = () => {
  useDocumentTitle('Refund Ledger');
  const { data: returns = [] } = useAdminReturnsQuery();
  const refunds = returns.filter((r) => r.status === 'Approved' || r.status === 'Refunded');

  return (
    <div className="flex flex-col gap-6">
      <PageHeading title="Refund Settlement Queue" subtitle="Approved and completed LKR customer refunds." />
      <Card className="p-6 divide-y divide-border-subtle">
        {refunds.map((r) => (
          <div key={r.id} className="py-3 flex items-center justify-between text-sm">
            <div>
              <p className="font-semibold text-navy">{r.orderRef} — {r.productName}</p>
              <p className="text-xs text-muted">{r.customerName}</p>
            </div>
            <div className="flex items-center gap-3">
              <Money amount={r.amountLkr} className="font-bold text-navy" />
              <StatusBadge status={r.status} />
            </div>
          </div>
        ))}
      </Card>
    </div>
  );
};
