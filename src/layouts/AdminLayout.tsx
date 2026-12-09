import React, { Suspense } from 'react';
import { Outlet } from 'react-router-dom';
import { useSessionQuery } from '@/features/auth/hooks/auth.queries';
import { AdminSidebar } from '@/shared/components/AdminSidebar';
import { AdminTopbar } from '@/shared/components/AdminTopbar';
import { LoadingScreen } from '@/shared/components/LoadingScreen';
import { OfflineBanner } from '@/shared/components/OfflineBanner';

export const AdminLayout: React.FC = () => {
  const { data: user } = useSessionQuery();

  return (
    <div className="min-h-screen flex bg-bg text-navy">
      <AdminSidebar />
      <div className="flex-1 min-w-0 flex flex-col">
        <OfflineBanner />
        <AdminTopbar adminName={user?.name || 'Nimal Silva'} />
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-[1440px] w-full mx-auto">
          <Suspense fallback={<LoadingScreen message="Loading admin module..." />}>
            <Outlet />
          </Suspense>
        </main>
      </div>
    </div>
  );
};
