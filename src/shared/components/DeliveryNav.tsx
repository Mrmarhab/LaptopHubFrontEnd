import React from 'react';
import { LogOut, Truck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ROUTE_PATHS } from '@/app/routePaths';

export const DeliveryNav: React.FC<{ driverName?: string }> = ({
  driverName = 'R. Fernando',
}) => {
  return (
    <header className="bg-navy text-on-navy px-4 sm:px-6 py-3 flex items-center justify-between sticky top-0 z-30">
      <div className="max-w-3xl w-full mx-auto flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Link
            to={ROUTE_PATHS.delivery}
            className="w-9 h-9 rounded-lg bg-primary flex items-center justify-center text-on-primary shrink-0"
          >
            <Truck className="w-5 h-5" aria-hidden="true" />
          </Link>
          <div>
            <p className="text-base font-bold leading-tight bg-surface px-2 py-0.5 rounded inline-block">
              <span className="text-navy">LapTop</span>
              <span className="text-primary">Hub</span>
            </p>
            <p className="text-xs text-on-navy-subtle/70 mt-1">Delivery Portal • {driverName}</p>
          </div>
        </div>

        <Link
          to={ROUTE_PATHS.home}
          aria-label="Exit delivery portal to storefront"
          className="min-w-[44px] min-h-[44px] px-3 rounded-lg bg-navy-subtle hover:bg-navy-subtle/80 flex items-center justify-center gap-2 text-on-navy text-xs font-medium"
        >
          <LogOut className="w-4 h-4" aria-hidden="true" />
          <span className="hidden sm:inline">Storefront</span>
        </Link>
      </div>
    </header>
  );
};
