import React, { Suspense } from 'react';
import { Outlet } from 'react-router-dom';
import { DeliveryNav } from '@/shared/components/DeliveryNav';
import { LoadingScreen } from '@/shared/components/LoadingScreen';
import { OfflineBanner } from '@/shared/components/OfflineBanner';

export const DeliveryLayout: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col bg-bg text-navy">
      <OfflineBanner />
      <DeliveryNav driverName="R. Fernando" />
      <main className="flex-1 max-w-3xl w-full mx-auto px-4 sm:px-6 py-6">
        <Suspense fallback={<LoadingScreen message="Loading assigned deliveries..." />}>
          <Outlet />
        </Suspense>
      </main>
    </div>
  );
};
