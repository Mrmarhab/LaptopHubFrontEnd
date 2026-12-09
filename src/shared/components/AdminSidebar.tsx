import React from 'react';
import {
  ArrowLeft,
  ArrowLeftRight,
  BadgeCheck,
  BarChart3,
  History,
  Laptop,
  LayoutDashboard,
  MapPin,
  Package,
  QrCode,
  RotateCcw,
  Settings,
  ShoppingBag,
  Tag,
  Truck,
  Users,
  X,
} from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { ROUTE_PATHS } from '@/app/routePaths';
import { useUiStore } from '@/stores/ui.store';

const ADMIN_LINKS = [
  { to: ROUTE_PATHS.admin, label: 'Overview', icon: LayoutDashboard, exact: true },
  { to: ROUTE_PATHS.adminProducts, label: 'Products', icon: Laptop },
  { to: ROUTE_PATHS.adminBrands, label: 'Brands', icon: Tag },
  { to: ROUTE_PATHS.adminInventory, label: 'Inventory', icon: Package, exact: true },
  { to: ROUTE_PATHS.adminSerials, label: 'Serial Numbers', icon: QrCode },
  { to: ROUTE_PATHS.adminMovements, label: 'Stock Movements', icon: ArrowLeftRight },
  { to: ROUTE_PATHS.adminOrders, label: 'Orders', icon: ShoppingBag },
  { to: ROUTE_PATHS.adminDeliveries, label: 'Deliveries', icon: Truck },
  { to: ROUTE_PATHS.adminDeliveryCharges, label: 'Delivery Charges', icon: MapPin },
  { to: ROUTE_PATHS.adminCustomers, label: 'Customers', icon: Users },
  { to: ROUTE_PATHS.adminStaff, label: 'Staff', icon: BadgeCheck },
  { to: ROUTE_PATHS.adminReturns, label: 'Returns & Refunds', icon: RotateCcw },
  { to: ROUTE_PATHS.adminReports, label: 'Reports', icon: BarChart3 },
  { to: ROUTE_PATHS.adminAudit, label: 'Audit Logs', icon: History },
  { to: ROUTE_PATHS.adminSettings, label: 'Settings & Security', icon: Settings },
];

export const AdminSidebar: React.FC = () => {
  const { pathname } = useLocation();
  const { adminSidebarOpen, setAdminSidebarOpen } = useUiStore();

  const content = (
    <div className="flex flex-col h-full">
      <div className="px-4 py-4 border-b border-navy-subtle flex items-center justify-between gap-2">
        <Link to={ROUTE_PATHS.admin} className="flex items-center gap-2">
          <span className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-on-primary">
            <Laptop className="w-4 h-4" aria-hidden="true" />
          </span>
          <span className="text-base font-bold bg-surface px-2 py-0.5 rounded">
            <span className="text-navy">LapTop</span>
            <span className="text-primary">Hub</span>
          </span>
          <span className="text-xs text-on-navy-subtle/70">Admin</span>
        </Link>
        <button
          type="button"
          onClick={() => setAdminSidebarOpen(false)}
          className="lg:hidden text-on-navy-subtle/70 hover:text-on-navy p-1"
          aria-label="Close sidebar"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <nav aria-label="Admin navigation" className="flex-1 px-3 py-4 flex flex-col gap-1 text-sm overflow-y-auto">
        {ADMIN_LINKS.map(({ to, label, icon: Icon, exact }) => {
          const active = exact ? pathname === to : pathname === to || pathname.startsWith(`${to}/`);
          return (
            <Link
              key={to}
              to={to}
              onClick={() => setAdminSidebarOpen(false)}
              aria-current={active ? 'page' : undefined}
              className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
                active
                  ? 'bg-primary text-on-primary font-medium'
                  : 'text-on-navy-subtle/80 hover:bg-navy-subtle'
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span className="truncate">{label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="p-3 border-t border-navy-subtle flex flex-col gap-1.5">
        <Link
          to={ROUTE_PATHS.delivery}
          className="flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium text-on-navy-subtle/80 hover:bg-navy-subtle"
        >
          <Truck className="w-4 h-4" />
          Open Delivery Portal
        </Link>
        <Link
          to={ROUTE_PATHS.home}
          className="flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium text-on-navy-subtle/80 hover:bg-navy-subtle"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Storefront
        </Link>
      </div>
    </div>
  );

  return (
    <>
      <aside className="hidden lg:flex w-[248px] bg-navy text-on-navy min-h-screen flex-col shrink-0 border-r border-navy-subtle">
        {content}
      </aside>
      {adminSidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div className="fixed inset-0 bg-navy/60" onClick={() => setAdminSidebarOpen(false)} />
          <aside className="relative w-[248px] bg-navy text-on-navy h-full z-10 flex flex-col">
            {content}
          </aside>
        </div>
      )}
    </>
  );
};
