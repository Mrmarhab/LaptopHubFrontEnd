import React from 'react';
import { CheckCircle2, Package } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { ROUTE_PATHS } from '@/app/routePaths';
import { readMockDb } from '@/mocks/dataStore';
import { Money } from '@/shared/components/Money';
import { PageContainer } from '@/shared/components/PageContainer';
import { useDocumentTitle } from '@/shared/hooks/useDocumentTitle';
import { Button } from '@/shared/ui/Button';
import { Card } from '@/shared/ui/Card';

export const OrderSuccessPage: React.FC = () => {
  useDocumentTitle('Order Confirmed');
  const { id } = useParams();
  const order = readMockDb().orders.find((o) => o.id === id);

  return (
    <PageContainer className="py-12">
      <Card className="max-w-2xl mx-auto p-8 text-center flex flex-col items-center gap-4">
        <span className="w-14 h-14 rounded-full bg-success-bg text-success flex items-center justify-center">
          <CheckCircle2 className="w-8 h-8" />
        </span>
        <h1 className="text-2xl sm:text-3xl font-bold text-navy">COD Order Received!</h1>
        <p className="text-sm text-muted max-w-md">
          Thank you for shopping with LapTopHub. Our Colombo dispatch team will assign serial
          numbers and confirm your delivery window shortly.
        </p>

        {order && (
          <div className="w-full bg-surface-subtle border border-border-subtle rounded-xl p-5 text-left flex flex-col gap-2 text-sm mt-2">
            <div className="flex justify-between">
              <span className="text-muted">Order Reference</span>
              <span className="font-mono font-bold text-navy">{order.ref}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted">Cash Payable on Delivery</span>
              <span className="font-bold text-navy">
                <Money amount={order.totalLkr} />
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted">Delivery Destination</span>
              <span className="text-navy font-medium">
                {order.address.city}, {order.address.district}
              </span>
            </div>
          </div>
        )}

        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <Link to={ROUTE_PATHS.accountOrders}>
            <Button variant="primary">
              <Package className="w-4 h-4" />
              Track My Orders
            </Button>
          </Link>
          <Link to={ROUTE_PATHS.products}>
            <Button variant="outline">Continue Shopping</Button>
          </Link>
        </div>
      </Card>
    </PageContainer>
  );
};
export default OrderSuccessPage;
