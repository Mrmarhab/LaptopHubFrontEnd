import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { ROUTE_PATHS } from '@/app/routePaths';
import { useCartQuery } from '@/features/cart';
import { EmptyState } from '@/shared/components/EmptyState';
import { PageContainer } from '@/shared/components/PageContainer';
import { useDocumentTitle } from '@/shared/hooks/useDocumentTitle';
import { Breadcrumbs } from '@/shared/ui/Breadcrumbs';
import { Button } from '@/shared/ui/Button';
import { Dialog } from '@/shared/ui/Dialog';
import { Skeleton } from '@/shared/ui/Skeleton';
import { CheckoutStepper } from '../components/CheckoutStepper';
import { CodPaymentPanel, OrderReview } from '../components/CodPaymentPanel';
import { DeliveryAddressForm } from '../components/DeliveryAddressForm';
import { DeliveryAddressSelector } from '../components/DeliveryAddressSelector';
import { DeliveryFeeSummary } from '../components/DeliveryFeeSummary';
import {
  useAddAddressMutation,
  useAddressesQuery,
  useDistrictRulesQuery,
  usePlaceCodOrderMutation,
} from '../hooks/checkout.queries';

export const CheckoutPage: React.FC = () => {
  useDocumentTitle('COD Checkout');
  const navigate = useNavigate();
  const { data: cart, isLoading: cartLoading } = useCartQuery();
  const { data: addresses = [], isLoading: addrLoading } = useAddressesQuery();
  const { data: districtRules = [] } = useDistrictRulesQuery();
  const addAddress = useAddAddressMutation();
  const placeOrder = usePlaceCodOrderMutation();

  const [selectedAddressId, setSelectedAddressId] = useState<string>('');
  const [addModalOpen, setAddModalOpen] = useState(false);

  useEffect(() => {
    if (!selectedAddressId && addresses.length > 0) {
      const def = addresses.find((a) => a.isDefault) ?? addresses[0];
      setSelectedAddressId(def.id);
    }
  }, [addresses, selectedAddressId]);

  const selectedAddress = addresses.find((a) => a.id === selectedAddressId) ?? addresses[0];
  const rule = districtRules.find((r) => r.district === selectedAddress?.district);

  const handlePlaceOrder = async () => {
    if (!selectedAddress) {
      toast.error('Please add and select a Sri Lankan delivery address.');
      return;
    }
    try {
      const order = await placeOrder.mutateAsync(selectedAddress.id);
      toast.success(`Order ${order.ref} placed!`);
      navigate(ROUTE_PATHS.orderSuccess(order.id), { replace: true });
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Unable to place COD order.');
    }
  };

  if (cartLoading || addrLoading) {
    return (
      <PageContainer className="py-8">
        <Skeleton className="h-[420px] rounded-xl" />
      </PageContainer>
    );
  }

  if (!cart || cart.items.length === 0) {
    return (
      <PageContainer className="py-12">
        <EmptyState
          title="Your cart is empty"
          description="Add a laptop to your cart before starting Cash on Delivery checkout."
          action={
            <Link to={ROUTE_PATHS.products}>
              <Button variant="primary">Browse Laptops</Button>
            </Link>
          }
        />
      </PageContainer>
    );
  }

  return (
    <PageContainer className="py-8">
      <Breadcrumbs
        items={[
          { label: 'Home', to: ROUTE_PATHS.home },
          { label: 'Cart', to: ROUTE_PATHS.cart },
          { label: 'COD Checkout' },
        ]}
      />

      <h1 className="text-3xl font-bold text-navy tracking-tight mb-6">Cash on Delivery Checkout</h1>

      <CheckoutStepper activeStep={3} />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-8 flex flex-col gap-6">
          <DeliveryAddressSelector
            addresses={addresses}
            selectedId={selectedAddress?.id ?? ''}
            onSelect={setSelectedAddressId}
            onAddNewClick={() => setAddModalOpen(true)}
          />
          <CodPaymentPanel />
          <OrderReview items={cart.items} />
        </div>

        <div className="lg:col-span-4">
          <DeliveryFeeSummary
            itemCount={cart.totalCount}
            subtotalLkr={cart.subtotalLkr}
            district={selectedAddress?.district ?? 'Colombo'}
            deliveryFeeLkr={rule?.feeLkr ?? 750}
            etaDays={rule?.etaDays ?? '1–2 business days'}
            disabled={!selectedAddress}
            loading={placeOrder.isPending}
            onPlaceOrder={handlePlaceOrder}
          />
        </div>
      </div>

      <Dialog
        open={addModalOpen}
        onClose={() => setAddModalOpen(false)}
        title="Add Delivery Address"
        subtitle="Sri Lankan courier delivery address"
      >
        <DeliveryAddressForm
          districtRules={districtRules}
          isSubmitting={addAddress.isPending}
          onCancel={() => setAddModalOpen(false)}
          onSubmit={async (values) => {
            const created = await addAddress.mutateAsync({
              label: values.label,
              recipientName: values.recipientName,
              phone: values.phone,
              street: values.street,
              city: values.city,
              district: values.district,
              postalCode: values.postalCode,
            });
            setSelectedAddressId(created.id);
            setAddModalOpen(false);
            toast.success('Delivery address saved.');
          }}
        />
      </Dialog>
    </PageContainer>
  );
};
export default CheckoutPage;
