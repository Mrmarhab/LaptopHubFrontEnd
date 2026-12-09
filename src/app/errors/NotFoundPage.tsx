import React from 'react';
import { Laptop } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ROUTE_PATHS } from '@/app/routePaths';
import { Button } from '@/shared/ui/Button';

export const NotFoundPage: React.FC = () => {
  return (
    <div className="min-h-[65vh] flex items-center justify-center p-6">
      <div className="bg-surface border border-border rounded-xl max-w-md w-full p-8 text-center flex flex-col items-center gap-4">
        <span className="w-12 h-12 rounded-full bg-primary-tint text-primary flex items-center justify-center">
          <Laptop className="w-6 h-6" aria-hidden="true" />
        </span>
        <p className="text-xs font-semibold uppercase tracking-wider text-muted">404 • Not Found</p>
        <h1 className="text-2xl font-bold text-navy">Page not found</h1>
        <p className="text-sm text-muted">
          The page or laptop model you requested could not be found.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Link to={ROUTE_PATHS.home}>
            <Button variant="primary">Go to Storefront</Button>
          </Link>
          <Link to={ROUTE_PATHS.products}>
            <Button variant="outline">Browse Laptops</Button>
          </Link>
        </div>
      </div>
    </div>
  );
};
