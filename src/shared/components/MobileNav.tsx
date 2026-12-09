import React from 'react';
import { ShieldCheck, Truck, User } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ROUTE_PATHS } from '@/app/routePaths';
import { Drawer } from '@/shared/ui/Drawer';
import { useUiStore } from '@/stores/ui.store';

export const MobileNav: React.FC<{ compareCount: number }> = ({ compareCount }) => {
  const { mobileNavOpen, setMobileNavOpen } = useUiStore();
  const close = () => setMobileNavOpen(false);

  return (
    <Drawer open={mobileNavOpen} onClose={close} title="LapTopHub">
      <nav className="flex flex-col gap-1">
        <Link to={ROUTE_PATHS.home} onClick={close} className="px-3 py-2.5 rounded-lg text-sm font-medium text-navy hover:bg-surface-subtle">
          Home
        </Link>
        <Link to={ROUTE_PATHS.products} onClick={close} className="px-3 py-2.5 rounded-lg text-sm font-medium text-navy hover:bg-surface-subtle">
          All Laptops
        </Link>
        <Link to={`${ROUTE_PATHS.products}?purpose=Gaming`} onClick={close} className="px-3 py-2.5 rounded-lg text-sm font-medium text-navy hover:bg-surface-subtle">
          Gaming Laptops
        </Link>
        <Link to={`${ROUTE_PATHS.products}?purpose=Business`} onClick={close} className="px-3 py-2.5 rounded-lg text-sm font-medium text-navy hover:bg-surface-subtle">
          Business Laptops
        </Link>
        <Link to={`${ROUTE_PATHS.products}?purpose=Student`} onClick={close} className="px-3 py-2.5 rounded-lg text-sm font-medium text-navy hover:bg-surface-subtle">
          Student Laptops
        </Link>
        <Link to={ROUTE_PATHS.compare} onClick={close} className="px-3 py-2.5 rounded-lg text-sm font-medium text-navy hover:bg-surface-subtle">
          Compare ({compareCount}/3)
        </Link>
      </nav>

      <div className="pt-4 border-t border-border-subtle flex flex-col gap-2">
        <p className="text-xs font-semibold text-muted uppercase tracking-wider px-3">Account & Portals</p>
        <Link to={ROUTE_PATHS.accountOrders} onClick={close} className="flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm font-medium text-navy hover:bg-surface-subtle">
          <User className="w-4 h-4 text-primary" /> Customer Orders
        </Link>
        <Link to={ROUTE_PATHS.admin} onClick={close} className="flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm font-medium text-navy hover:bg-surface-subtle">
          <ShieldCheck className="w-4 h-4 text-primary" /> Admin Console
        </Link>
        <Link to={ROUTE_PATHS.delivery} onClick={close} className="flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm font-medium text-navy hover:bg-surface-subtle">
          <Truck className="w-4 h-4 text-primary" /> Delivery Portal
        </Link>
      </div>
    </Drawer>
  );
};
