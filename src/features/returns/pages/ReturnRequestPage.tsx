import React from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { toast } from 'sonner';
import { z } from 'zod';
import { ROUTE_PATHS } from '@/app/routePaths';
import { useOrderDetailQuery } from '@/features/orders';
import { EmptyState } from '@/shared/components/EmptyState';
import { PageHeading } from '@/shared/components/PageHeading';
import { useDocumentTitle } from '@/shared/hooks/useDocumentTitle';
import { Alert } from '@/shared/ui/Alert';
import { Button } from '@/shared/ui/Button';
import { Card } from '@/shared/ui/Card';
import { FormField } from '@/shared/ui/FormField';
import { Select } from '@/shared/ui/Select';
import { useCreateReturnMutation } from '../hooks/returns.queries';
import { returnRequestSchema } from '../schemas/returns.schemas';

type ReturnValues = z.infer<typeof returnRequestSchema>;

export const ReturnRequestPage: React.FC = () => {
  useDocumentTitle('Request Return');
  const { orderId = '' } = useParams();
  const navigate = useNavigate();
  const { data: order } = useOrderDetailQuery(orderId);
  const createReturn = useCreateReturnMutation();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ReturnValues>({
    resolver: zodResolver(returnRequestSchema),
    defaultValues: {
      productName: order?.items[0]?.name ?? '',
      reason: '',
      sellerFault: false,
    },
  });

  if (!order) {
    return (
      <EmptyState
        title="Order not found"
        description="Select a delivered order from My Orders to request a return."
        action={
          <Link to={ROUTE_PATHS.accountOrders}>
            <Button variant="primary">Go to My Orders</Button>
          </Link>
        }
      />
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <PageHeading
        title={`Request Return • ${order.ref}`}
        subtitle="Eligible laptops within 7 days of delivery may be returned for store inspection."
      />

      <Alert tone="info">
        Original delivery fee (<strong className="font-mono">Rs. {order.deliveryFeeLkr.toLocaleString()}</strong>) is refundable for full seller-fault returns after inspection.
      </Alert>

      <Card className="p-6 max-w-xl">
        <form
          onSubmit={handleSubmit(async (values) => {
            const ret = await createReturn.mutateAsync({
              orderId: order.id,
              productName: values.productName || order.items[0].name,
              reason: values.reason,
              sellerFault: values.sellerFault,
            });
            toast.success('Return request submitted for inspection.');
            navigate(ROUTE_PATHS.accountReturnDetail(ret.id));
          })}
          className="flex flex-col gap-4"
        >
          <FormField id="ret-item" label="Laptop to return" error={errors.productName?.message}>
            <Select id="ret-item" {...register('productName')}>
              {order.items.map((item) => (
                <option key={item.sku} value={item.name}>
                  {item.brand} {item.name} (SN: {item.serialNumber ?? 'Verified'})
                </option>
              ))}
            </Select>
          </FormField>

          <FormField id="ret-reason" label="Reason for return" error={errors.reason?.message}>
            <textarea
              id="ret-reason"
              rows={4}
              placeholder="Describe hardware defect or unopened condition..."
              className="w-full rounded-lg border border-border bg-surface text-navy text-sm p-3 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
              {...register('reason')}
            />
          </FormField>

          <label className="flex items-center gap-2.5 text-sm text-navy cursor-pointer">
            <input
              type="checkbox"
              {...register('sellerFault')}
              className="w-4 h-4 rounded border-border text-primary"
            />
            Hardware defect / wrong unit shipped (eligible for delivery fee refund)
          </label>

          <div className="flex items-center gap-3 pt-2">
            <Button type="submit" loading={createReturn.isPending}>
              Submit Return Request
            </Button>
            <Link to={ROUTE_PATHS.accountOrderDetail(order.id)}>
              <Button variant="outline">Cancel</Button>
            </Link>
          </div>
        </form>
      </Card>
    </div>
  );
};
export default ReturnRequestPage;
