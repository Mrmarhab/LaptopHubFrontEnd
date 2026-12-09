import React from 'react';
import { ArrowLeftRight, BadgeCheck, Banknote, Laptop, Menu, ShieldCheck, Truck } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { ROUTE_PATHS } from '@/app/routePaths';
import { useUiStore } from '@/stores/ui.store';
import { AccountMenu } from './AccountMenu';
import { CartBadge } from './CartBadge';
import { SearchBar } from './SearchBar';

interface HeaderProps {
  cartCount: number;
  compareCount: number;
  isAuthenticated: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  cartCount,
  compareCount,
  isAuthenticated,
}) => {
  const { pathname, search } = useLocation();
  const setMobileNavOpen = useUiStore((s) => s.setMobileNavOpen);
  const currentPurpose = new URLSearchParams(search).get('purpose');

  return (
    <>
      <div className="bg-navy text-on-navy py-2 px-4 sm:px-6 border-b border-navy-subtle">
        <div className="max-w-[1280px] mx-auto flex flex-wrap items-center justify-center gap-x-6 gap-y-1 text-xs font-medium">
          <span className="inline-flex items-center gap-1.5">
            <Truck className="w-4 h-4 text-primary" aria-hidden="true" />
            Islandwide delivery
          </span>
          <span className="inline-flex items-center gap-1.5">
            <BadgeCheck className="w-4 h-4 text-primary" aria-hidden="true" />
            Genuine products
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Banknote className="w-4 h-4 text-primary" aria-hidden="true" />
            Cash on Delivery
          </span>
        </div>
      </div>

      <header className="bg-surface border-b border-border-subtle sticky top-0 z-30">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-4 sm:gap-6">
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setMobileNavOpen(true)}
              aria-label="Open navigation menu"
              className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-navy hover:bg-surface-subtle cursor-pointer"
            >
              <Menu className="w-6 h-6" aria-hidden="true" />
            </button>
            <Link
              to={ROUTE_PATHS.home}
              className="flex items-center gap-2 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-md"
            >
              <span className="w-9 h-9 rounded-lg bg-navy flex items-center justify-center text-on-navy">
                <Laptop className="w-5 h-5" aria-hidden="true" />
              </span>
              <span className="text-xl tracking-tight font-bold whitespace-nowrap">
                <span className="text-navy">LapTop</span>
                <span className="text-primary">Hub</span>
              </span>
            </Link>
          </div>

          <div className="hidden md:flex flex-1 max-w-xl">
            <SearchBar />
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <Link
              to={ROUTE_PATHS.admin}
              className="hidden lg:inline-flex items-center gap-1.5 h-11 px-3 rounded-lg border border-border-subtle hover:bg-surface-subtle text-xs font-semibold text-navy transition-colors whitespace-nowrap"
            >
              <ShieldCheck className="w-4 h-4 text-primary" aria-hidden="true" />
              Admin
            </Link>
            <Link
              to={ROUTE_PATHS.delivery}
              className="hidden lg:inline-flex items-center gap-1.5 h-11 px-3 rounded-lg border border-border-subtle hover:bg-surface-subtle text-xs font-semibold text-navy transition-colors whitespace-nowrap"
            >
              <Truck className="w-4 h-4 text-primary" aria-hidden="true" />
              Delivery
            </Link>
            <AccountMenu isAuthenticated={isAuthenticated} />
            <Link
              to={ROUTE_PATHS.compare}
              aria-label={`Compare laptops (${compareCount} selected)`}
              className={`relative inline-flex items-center justify-center w-11 h-11 rounded-lg border transition-colors ${
                pathname === ROUTE_PATHS.compare
                  ? 'border-primary bg-primary-tint text-primary'
                  : 'border-border-subtle hover:bg-surface-subtle text-navy'
              }`}
            >
              <ArrowLeftRight className="w-5 h-5" aria-hidden="true" />
              <span className="absolute -top-1 -right-1 min-w-[20px] h-[20px] px-1 rounded-full bg-navy text-on-navy text-xs font-semibold flex items-center justify-center tabular-nums">
                {compareCount}
              </span>
            </Link>
            <CartBadge count={cartCount} />
          </div>
        </div>

        <div className="md:hidden px-4 pb-3">
          <SearchBar placeholder="Search laptops, brands, specs..." />
        </div>

        <nav aria-label="Primary categories" className="hidden md:block border-t border-border-subtle bg-surface">
          <div className="max-w-[1280px] mx-auto px-6 flex items-center gap-6 overflow-x-auto">
            <Link
              to={ROUTE_PATHS.home}
              className={`py-3 border-b-2 text-sm font-medium whitespace-nowrap transition-colors ${
                pathname === ROUTE_PATHS.home
                  ? 'border-primary text-primary'
                  : 'border-transparent text-navy hover:text-primary'
              }`}
            >
              Home
            </Link>
            <Link
              to={ROUTE_PATHS.products}
              className={`py-3 border-b-2 text-sm font-medium whitespace-nowrap transition-colors ${
                pathname === ROUTE_PATHS.products && !currentPurpose
                  ? 'border-primary text-primary'
                  : 'border-transparent text-navy hover:text-primary'
              }`}
            >
              All Laptops
            </Link>
            <Link
              to={`${ROUTE_PATHS.products}?purpose=Gaming`}
              className={`py-3 border-b-2 text-sm font-medium whitespace-nowrap transition-colors ${
                currentPurpose === 'Gaming'
                  ? 'border-primary text-primary'
                  : 'border-transparent text-muted hover:text-primary'
              }`}
            >
              Gaming
            </Link>
            <Link
              to={`${ROUTE_PATHS.products}?purpose=Business`}
              className={`py-3 border-b-2 text-sm font-medium whitespace-nowrap transition-colors ${
                currentPurpose === 'Business'
                  ? 'border-primary text-primary'
                  : 'border-transparent text-muted hover:text-primary'
              }`}
            >
              Business
            </Link>
            <Link
              to={`${ROUTE_PATHS.products}?purpose=Student`}
              className={`py-3 border-b-2 text-sm font-medium whitespace-nowrap transition-colors ${
                currentPurpose === 'Student'
                  ? 'border-primary text-primary'
                  : 'border-transparent text-muted hover:text-primary'
              }`}
            >
              Student
            </Link>
            <Link
              to={`${ROUTE_PATHS.home}#brands-section`}
              className="py-3 border-b-2 border-transparent text-muted hover:text-primary text-sm font-medium whitespace-nowrap transition-colors"
            >
              Brands
            </Link>
            <Link
              to={ROUTE_PATHS.compare}
              className={`py-3 border-b-2 text-sm font-medium whitespace-nowrap transition-colors ${
                pathname === ROUTE_PATHS.compare
                  ? 'border-primary text-primary'
                  : 'border-transparent text-muted hover:text-primary'
              }`}
            >
              Compare
            </Link>
          </div>
        </nav>
      </header>
    </>
  );
};
