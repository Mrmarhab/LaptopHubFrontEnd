import React, { Suspense } from 'react';
import { Outlet } from 'react-router-dom';
import { useSessionQuery } from '@/features/auth/hooks/auth.queries';
import { useCartQuery } from '@/features/cart/hooks/cart.queries';
import { useComparisonStore } from '@/features/comparison/stores/comparison.store';
import { Footer } from '@/shared/components/Footer';
import { Header } from '@/shared/components/Header';
import { LoadingScreen } from '@/shared/components/LoadingScreen';
import { MobileNav } from '@/shared/components/MobileNav';
import { OfflineBanner } from '@/shared/components/OfflineBanner';
import { SkipLink } from '@/shared/components/SkipLink';

export const StorefrontLayout: React.FC = () => {
  const { data: user } = useSessionQuery();
  const { data: cart } = useCartQuery();
  const compareCount = useComparisonStore((s) => s.productIds.length);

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

      <main id="main-content" className="flex-1">
        <Suspense fallback={<LoadingScreen message="Loading storefront..." />}>
          <Outlet />
        </Suspense>
      </main>

      <Footer />
    </div>
  );
};
