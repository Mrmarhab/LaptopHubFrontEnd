import React from 'react';
import { ShoppingCart } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { ROUTE_PATHS } from '@/app/routePaths';

export const CartBadge: React.FC<{ count: number }> = ({ count }) => {
  const { pathname } = useLocation();
  const active = pathname === ROUTE_PATHS.cart;

  return (
    <Link
      to={ROUTE_PATHS.cart}
      aria-label={`Shopping cart (${count} items)`}
      className={`relative inline-flex items-center justify-center w-11 h-11 rounded-lg border transition-colors ${
        active
          ? 'border-primary bg-primary-tint text-primary'
          : 'border-border-subtle hover:bg-surface-subtle text-navy'
      }`}
    >
      <ShoppingCart className="w-5 h-5" aria-hidden="true" />
      <span className="absolute -top-1 -right-1 min-w-[20px] h-[20px] px-1 rounded-full bg-primary text-on-primary text-xs font-semibold flex items-center justify-center tabular-nums">
        {count}
      </span>
    </Link>
  );
};
