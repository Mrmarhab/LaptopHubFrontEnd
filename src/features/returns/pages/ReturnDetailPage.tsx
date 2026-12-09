import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ROUTE_PATHS } from '@/app/routePaths';
import { EmptyState } from '@/shared/components/EmptyState';
import { Money } from '@/shared/components/Money';
import { PageHeading } from '@/shared/components/PageHeading';
import { StatusBadge } from '@/shared/components/StatusBadge';
import { useDocumentTitle } from '@/shared/hooks/useDocumentTitle';
import { Breadcrumbs } from '@/shared/ui/Breadcrumbs';
import { Button } from '@/shared/ui/Button';
import { Card } from '@/shared/ui/Card';
import { useReturnDetailQuery } from '../hooks/returns.queries';

export const ReturnDetailPage: React.FC = () => {
  const { id = '' } = useParams();
  const { data: ret } = useReturnDetailQuery(id);
  useDocumentTitle(ret ? `Return ${ret.orderRef}` : 'Return Details');

  if (!ret) {
    return (
      <EmptyState
        title="Return record not found"
        action={
          <Link to={ROUTE_PATHS.accountReturns}>
            <Button variant="primary">Back to My Returns</Button>
          </Link>
        }
      />
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <Breadcrumbs
        items={[
          { label: 'Returns', to: ROUTE_PATHS.accountReturns },
          { label: ret.orderRef },
        ]}
        className="mb-0"
      />
      <PageHeading
        title={`Return • ${ret.orderRef}`}
        subtitle={`Submitted ${ret.createdAt}`}
        actions={<StatusBadge status={ret.status} />}
      />
      <Card className="p-6 flex flex-col gap-4">
        <div className="flex justify-between text-sm">
          <span className="text-muted">Returned Laptop</span>
          <span className="font-semibold text-navy">{ret.productName}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-muted">Reason</span>
          <span className="text-navy text-right max-w-md">{ret.reason}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-muted">Delivery Fee Refund Included</span>
          <span className="text-navy font-medium">{ret.includeDeliveryFee ? 'Yes' : 'No'}</span>
        </div>
        <div className="flex justify-between text-base font-bold text-navy pt-3 border-t border-border-subtle">
          <span>Estimated / Approved Refund</span>
          <Money amount={ret.amountLkr} />
        </div>
      </Card>
    </div>
  );
};
export default ReturnDetailPage;
