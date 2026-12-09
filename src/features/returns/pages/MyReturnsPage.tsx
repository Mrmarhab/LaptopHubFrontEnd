import React from 'react';
import { RotateCcw } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ROUTE_PATHS } from '@/app/routePaths';
import { EmptyState } from '@/shared/components/EmptyState';
import { Money } from '@/shared/components/Money';
import { PageHeading } from '@/shared/components/PageHeading';
import { StatusBadge } from '@/shared/components/StatusBadge';
import { useDocumentTitle } from '@/shared/hooks/useDocumentTitle';
import { Button } from '@/shared/ui/Button';
import { Card } from '@/shared/ui/Card';
import { useMyReturnsQuery } from '../hooks/returns.queries';

export const MyReturnsPage: React.FC = () => {
  useDocumentTitle('Returns & Refunds');
  const { data: returns = [] } = useMyReturnsQuery();

  return (
    <div className="flex flex-col gap-6">
      <PageHeading
        title="Returns & Refunds"
        subtitle="Track hardware return inspections and LKR refund approvals."
      />

      {returns.length === 0 ? (
        <EmptyState
          icon={<RotateCcw className="w-6 h-6" />}
          title="No return requests"
          description="Delivered orders eligible for return can be initiated from your order details page."
          action={
            <Link to={ROUTE_PATHS.accountOrders}>
              <Button variant="primary">View My Orders</Button>
            </Link>
          }
        />
      ) : (
        <div className="flex flex-col gap-4">
          {returns.map((ret) => (
            <Card key={ret.id} className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex flex-col gap-1">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-sm font-bold text-navy">{ret.orderRef}</span>
                  <StatusBadge status={ret.status} />
                </div>
                <p className="text-sm font-semibold text-navy">{ret.productName}</p>
                <p className="text-xs text-muted">{ret.reason}</p>
                <p className="text-xs text-muted">Requested {ret.createdAt}</p>
              </div>
              <div className="flex items-center gap-4 shrink-0">
                <div className="text-right">
                  <p className="text-xs text-muted">Eligible Refund</p>
                  <p className="text-base font-bold text-navy">
                    <Money amount={ret.amountLkr} />
                  </p>
                </div>
                <Link to={ROUTE_PATHS.accountReturnDetail(ret.id)}>
                  <Button variant="outline" size="sm">
                    Details
                  </Button>
                </Link>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};
export default MyReturnsPage;
