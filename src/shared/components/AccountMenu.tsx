import React from 'react';
import { User } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { ROUTE_PATHS } from '@/app/routePaths';

export const AccountMenu: React.FC<{ isAuthenticated: boolean }> = ({ isAuthenticated }) => {
  const { pathname } = useLocation();
  const active = pathname.startsWith('/account') || pathname === ROUTE_PATHS.login;

  return (
    <Link
      to={isAuthenticated ? ROUTE_PATHS.accountOrders : ROUTE_PATHS.login}
      aria-label={isAuthenticated ? 'Customer account & orders' : 'Sign in'}
      className={`inline-flex items-center justify-center w-11 h-11 rounded-lg border transition-colors ${
        active
          ? 'border-primary bg-primary-tint text-primary'
          : 'border-border-subtle hover:bg-surface-subtle text-navy'
      }`}
    >
      <User className="w-5 h-5" aria-hidden="true" />
    </Link>
  );
};
