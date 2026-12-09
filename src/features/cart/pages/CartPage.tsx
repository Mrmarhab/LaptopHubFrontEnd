import React from 'react';
import { ShoppingBag } from 'lucide-react';
import { Link } from 'react-router-dom';
import { toast } from 'sonner';
import { ROUTE_PATHS } from '@/app/routePaths';
import { EmptyState } from '@/shared/components/EmptyState';
import { PageContainer } from '@/shared/components/PageContainer';
import { useDocumentTitle } from '@/shared/hooks/useDocumentTitle';
import { Breadcrumbs } from '@/shared/ui/Breadcrumbs';
import { Button } from '@/shared/ui/Button';
import { Skeleton } from '@/shared/ui/Skeleton';
import { CartConflictAlert } from '../components/CartConflictAlert';
import { CartItemList } from '../components/CartItemList';
import { CartSummary } from '../components/CartSummary';
import {
  useCartQuery,
  useRemoveCartItemMutation,
  useUpdateCartQtyMutation,
} from '../hooks/cart.queries';

export const CartPage: React.FC = () => {
  useDocumentTitle('Shopping Cart');
  const { data: cart, isLoading } = useCartQuery();
  const updateQty = useUpdateCartQtyMutation();
  const removeItem = useRemoveCartItemMutation();

  const items = cart?.items ?? [];
  const hasConflict = items.some(
    (item) => item.product.stock <= 0 || item.quantity > item.product.stock
  );

  return (
    <PageContainer className="py-8">
      <Breadcrumbs
        items={[{ label: 'Home', to: ROUTE_PATHS.home }, { label: 'Shopping Cart' }]}
      />

      <div className="flex items-end justify-between gap-4 mb-6">
        <div>
          <h1 className="text-3xl font-bold text-navy tracking-tight">Shopping Cart</h1>
          <p className="text-sm text-muted mt-1">
            Review quantities before locking stock reservation at Cash on Delivery checkout.
          </p>
        </div>
        <Link to={ROUTE_PATHS.products} className="text-sm font-semibold text-primary hover:underline">
          Continue shopping →
        </Link>
      </div>

      {isLoading ? (
        <Skeleton className="h-[320px] rounded-xl" />
      ) : items.length === 0 ? (
        <EmptyState
          icon={<ShoppingBag className="w-6 h-6" />}
          title="Your cart is empty"
          description="Explore our Sri Lanka laptop inventory and add a verified machine to begin checkout."
          action={
            <Link to={ROUTE_PATHS.products}>
              <Button variant="primary">Browse Laptops</Button>
            </Link>
          }
        />
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8">
            <CartConflictAlert items={items} />
            <CartItemList
              items={items}
              busy={updateQty.isPending || removeItem.isPending}
              onUpdateQty={(productId, qty) => updateQty.mutate({ productId, quantity: qty })}
              onRemove={(productId) => {
                removeItem.mutate(productId, {
                  onSuccess: () => toast.info('Removed item from cart.'),
                });
              }}
            />
          </div>

          <div className="lg:col-span-4">
            <CartSummary
              totalCount={cart?.totalCount ?? 0}
              subtotalLkr={cart?.subtotalLkr ?? 0}
              hasConflict={hasConflict}
            />
          </div>
        </div>
      )}
    </PageContainer>
  );
};
export default CartPage;
