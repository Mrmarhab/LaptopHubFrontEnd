import React from 'react';
import { Package } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ROUTE_PATHS } from '@/app/routePaths';
import { EmptyState } from '@/shared/components/EmptyState';
import { PageHeading } from '@/shared/components/PageHeading';
import { useDocumentTitle } from '@/shared/hooks/useDocumentTitle';
import { Button } from '@/shared/ui/Button';
import { Skeleton } from '@/shared/ui/Skeleton';
import { OrderCard } from '../components/OrderCard';
import { useMyOrdersQuery } from '../hooks/orders.queries';

export const MyOrdersPage: React.FC = () => {
  useDocumentTitle('My Orders');
  const { data: orders = [], isLoading } = useMyOrdersQuery();

  return (
    <div className="flex flex-col gap-6">
      <PageHeading
        title="My Orders"
        subtitle="Track shipment progress, assigned serial numbers, and Cash on Delivery totals."
      />

      {isLoading ? (
        <Skeleton className="h-[260px] rounded-xl" />
      ) : orders.length === 0 ? (
        <EmptyState
          icon={<Package className="w-6 h-6" />}
          title="No orders placed yet"
          description="Once you place a Cash on Delivery laptop order, tracking and receipts will appear here."
          action={
            <Link to={ROUTE_PATHS.products}>
              <Button variant="primary">Browse Laptops</Button>
            </Link>
          }
        />
      ) : (
        <div className="flex flex-col gap-4">
          {orders.map((order) => (
            <OrderCard key={order.id} order={order} />
          ))}
        </div>
      )}
    </div>
  );
};
export default MyOrdersPage;
