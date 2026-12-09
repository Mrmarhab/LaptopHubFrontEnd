import React, { Suspense } from 'react';
import { ArrowLeft, Laptop } from 'lucide-react';
import { Link, Outlet } from 'react-router-dom';
import { ROUTE_PATHS } from '@/app/routePaths';
import { LoadingScreen } from '@/shared/components/LoadingScreen';

export const AuthLayout: React.FC = () => {
  return (
    <div className="min-h-screen bg-bg flex flex-col">
      <header className="px-4 sm:px-6 py-4 border-b border-border-subtle bg-surface">
        <div className="max-w-md mx-auto flex items-center justify-between">
          <Link to={ROUTE_PATHS.home} className="flex items-center gap-2 font-bold text-lg">
            <span className="w-8 h-8 rounded-lg bg-navy flex items-center justify-center text-on-navy">
              <Laptop className="w-4 h-4" />
            </span>
            <span>
              <span className="text-navy">LapTop</span>
              <span className="text-primary">Hub</span>
            </span>
          </Link>
          <Link
            to={ROUTE_PATHS.home}
            className="text-xs font-medium text-muted hover:text-navy inline-flex items-center gap-1"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Storefront
          </Link>
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center p-4 sm:p-6">
        <div className="max-w-md w-full">
          <Suspense fallback={<LoadingScreen message="Loading authentication..." />}>
            <Outlet />
          </Suspense>
        </div>
      </main>
    </div>
  );
};
