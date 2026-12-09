import React from 'react';
import { ShoppingCart } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { ROUTE_PATHS } from '@/app/routePaths';
import { useSessionQuery } from '@/features/auth';
import { useAddToCartMutation } from '@/features/cart';
import { Button } from '@/shared/ui/Button';
import type { Product } from '../types/catalogue.types';

interface AddToCartButtonProps {
  product: Product;
  quantity?: number;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  label?: string;
}

export const AddToCartButton: React.FC<AddToCartButtonProps> = ({
  product,
  quantity = 1,
  size = 'md',
  className,
  label,
}) => {
  const navigate = useNavigate();
  const { data: user } = useSessionQuery();
  const addToCart = useAddToCartMutation();
  const outOfStock = product.stock <= 0;

  const handleClick = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (!user) {
      toast.info('Please sign in to add laptops to your cart.');
      navigate(`${ROUTE_PATHS.login}?next=${encodeURIComponent(ROUTE_PATHS.productDetail(product.slug))}`);
      return;
    }

    try {
      await addToCart.mutateAsync({ productId: product.id, quantity });
      toast.success(`${product.brand} ${product.name} added to cart.`);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Unable to add item to cart.');
    }
  };

  return (
    <Button
      variant={outOfStock ? 'outline' : 'primary'}
      size={size}
      disabled={outOfStock}
      loading={addToCart.isPending}
      onClick={handleClick}
      className={className}
      aria-label={outOfStock ? `${product.name} is out of stock` : `Add ${product.name} to cart`}
    >
      <ShoppingCart className="w-4 h-4" aria-hidden="true" />
      {label ?? (outOfStock ? 'Out of Stock' : 'Add to Cart')}
    </Button>
  );
};
