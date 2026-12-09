import React, { Suspense } from 'react';
import { LogOut, MapPin, Package, RotateCcw, ShieldCheck, Truck, User } from 'lucide-react';
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { ROUTE_PATHS } from '@/app/routePaths';
import { useLogoutMutation, useSessionQuery } from '@/features/auth/hooks/auth.queries';
import { useCartQuery } from '@/features/cart/hooks/cart.queries';
import { useComparisonStore } from '@/features/comparison/stores/comparison.store';
import { Footer } from '@/shared/components/Footer';
import { Header } from '@/shared/components/Header';
import { LoadingScreen } from '@/shared/components/LoadingScreen';
import { MobileNav } from '@/shared/components/MobileNav';
import { OfflineBanner } from '@/shared/components/OfflineBanner';
import { PageContainer } from '@/shared/components/PageContainer';
import { SkipLink } from '@/shared/components/SkipLink';

const ACCOUNT_NAV = [
  { to: ROUTE_PATHS.accountProfile, label: 'Profile & Security', icon: User },
  { to: ROUTE_PATHS.accountAddresses, label: 'Delivery Addresses', icon: MapPin },
  { to: ROUTE_PATHS.accountOrders, label: 'My Orders', icon: Package },
  { to: ROUTE_PATHS.accountReturns, label: 'Returns & Refunds', icon: RotateCcw },
];

export const AccountLayout: React.FC = () => {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { data: user } = useSessionQuery();
  const { data: cart } = useCartQuery();
  const compareCount = useComparisonStore((s) => s.productIds.length);
  const logout = useLogoutMutation();

  const handleLogout = async () => {
    await logout.mutateAsync();
    toast.success('Signed out of LapTopHub.');
    navigate(ROUTE_PATHS.home);
  };

  return (
    <div className="min-h-screen flex flex-col bg-bg text-navy">
      <SkipLink />
      <OfflineBanner />
      <Header
        cartCount={cart?.totalCount ?? 0}
        compareCount={compareCount}
        isAuthenticated={Boolean(user)}
      />
      <MobileNav compareCount={compareCount} />

      <main id="main-content" className="flex-1 py-8">
        <PageContainer>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <aside className="lg:col-span-3 bg-surface border border-border-subtle rounded-xl p-4 flex flex-col gap-4">
              <div className="pb-4 border-b border-border-subtle">
                <p className="text-xs font-semibold text-muted uppercase tracking-wider">Account</p>
                <p className="text-base font-bold text-navy mt-1">{user?.name || 'Customer'}</p>
                <p className="text-xs text-muted">{user?.phone}</p>
              </div>

              <nav aria-label="Account navigation" className="flex flex-col gap-1">
                {ACCOUNT_NAV.map(({ to, label, icon: Icon }) => {
                  const active = pathname === to || pathname.startsWith(`${to}/`);
                  return (
                    <Link
                      key={to}
                      to={to}
                      className={`flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                        active
                          ? 'bg-primary text-on-primary'
                          : 'text-navy hover:bg-surface-subtle'
                      }`}
                    >
                      <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                      {label}
                    </Link>
                  );
                })}
              </nav>

              <div className="pt-3 border-t border-border-subtle flex flex-col gap-1">
                {user?.role === 'ADMIN' && (
                  <Link
                    to={ROUTE_PATHS.admin}
                    className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium text-muted hover:text-navy hover:bg-surface-subtle"
                  >
                    <ShieldCheck className="w-4 h-4 text-primary" />
                    Admin Operations Console
                  </Link>
                )}
                {(user?.role === 'ADMIN' || user?.role === 'DELIVERY') && (
                  <Link
                    to={ROUTE_PATHS.delivery}
                    className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium text-muted hover:text-navy hover:bg-surface-subtle"
                  >
                    <Truck className="w-4 h-4 text-primary" />
                    Delivery Partner Portal
                  </Link>
                )}
                <button
                  type="button"
                  onClick={handleLogout}
                  className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium text-error hover:bg-error-bg cursor-pointer text-left"
                >
                  <LogOut className="w-4 h-4" />
                  Sign Out
                </button>
              </div>
            </aside>

            <div className="lg:col-span-9">
              <Suspense fallback={<LoadingScreen message="Loading account section..." />}>
                <Outlet />
              </Suspense>
            </div>
          </div>
        </PageContainer>
      </main>

      <Footer />
    </div>
  );
};
