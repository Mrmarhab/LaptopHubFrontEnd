import React from 'react';
import { AlertTriangle, Banknote, ShoppingBag, Truck } from 'lucide-react';
import { Money } from '@/shared/components/Money';
import { PageHeading } from '@/shared/components/PageHeading';
import { useDocumentTitle } from '@/shared/hooks/useDocumentTitle';
import { Skeleton } from '@/shared/ui/Skeleton';
import { LowStockPanel, RecentOrdersTable } from '../components/DashboardPanels';
import { KpiCard } from '../components/KpiCard';
import { SalesChart } from '../components/SalesChart';
import { useAdminDashboardQuery } from '../hooks/admin-dashboard.queries';

export const AdminDashboardPage: React.FC = () => {
  useDocumentTitle('Admin Overview');
  const { data, isLoading } = useAdminDashboardQuery();

  if (isLoading || !data) {
    return <Skeleton className="h-[460px] rounded-xl" />;
  }

  return (
    <div className="flex flex-col gap-6">
      <PageHeading
        title="Operations Overview"
        subtitle="Real-time COD pipeline, warehouse stock alerts, and courier dispatch status."
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <KpiCard
          label="Active COD Volume"
          value={<Money amount={data.totalRevenueLkr} />}
          hint="Tax-inclusive order value"
          icon={<Banknote className="w-5 h-5" />}
        />
        <KpiCard
          label="Orders Awaiting Dispatch"
          value={data.pendingOrdersCount}
          hint="Confirm & assign serial numbers"
          icon={<ShoppingBag className="w-5 h-5" />}
        />
        <KpiCard
          label="Out for Delivery"
          value={data.outForDeliveryCount}
          hint="Active islandwide couriers"
          icon={<Truck className="w-5 h-5" />}
        />
        <KpiCard
          label="Low Stock Alerts"
          value={data.lowStockProducts.length}
          hint="SKUs with ≤ 3 units"
          icon={<AlertTriangle className="w-5 h-5" />}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7">
          <SalesChart data={data.weeklyCodSeries} />
        </div>
        <div className="lg:col-span-5">
          <LowStockPanel products={data.lowStockProducts} />
        </div>
      </div>

      <RecentOrdersTable orders={data.recentOrders} />
    </div>
  );
};
export default AdminDashboardPage;
