import React from 'react';
import { AlertTriangle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ROUTE_PATHS } from '@/app/routePaths';
import type { MockOrder, MockProduct } from '@/mocks/dataStore';
import { Money } from '@/shared/components/Money';
import { StatusBadge } from '@/shared/components/StatusBadge';

export const LowStockPanel: React.FC<{ products: MockProduct[] }> = ({ products }) => {
  return (
    <div className="bg-surface border border-border-subtle rounded-xl p-6 flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <AlertTriangle className="w-4 h-4 text-warning-text" />
          <h2 className="text-base font-bold text-navy">Low & Out-of-Stock Alerts</h2>
        </div>
        <Link to={ROUTE_PATHS.adminInventory} className="text-xs font-semibold text-primary hover:underline">
          Adjust stock →
        </Link>
      </div>

      {products.length === 0 ? (
        <p className="text-sm text-muted">All laptop SKUs are adequately stocked.</p>
      ) : (
        <div className="divide-y divide-border-subtle">
          {products.map((p) => (
            <div key={p.id} className="py-3 flex items-center justify-between gap-2 text-sm">
              <div className="min-w-0">
                <p className="font-semibold text-navy truncate">{p.brand} {p.name}</p>
                <p className="text-xs font-mono text-muted">{p.sku}</p>
              </div>
              <span
                className={`px-2.5 py-0.5 rounded-full text-xs font-semibold shrink-0 ${
                  p.stock === 0 ? 'bg-error-bg text-on-error-bg' : 'bg-warning-bg text-on-warning-bg'
                }`}
              >
                {p.stock === 0 ? 'Out of Stock' : `${p.stock} left`}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export const RecentOrdersTable: React.FC<{ orders: MockOrder[] }> = ({ orders }) => {
  return (
    <div className="bg-surface border border-border-subtle rounded-xl overflow-hidden">
      <div className="px-6 py-4 border-b border-border-subtle flex items-center justify-between">
        <h2 className="text-base font-bold text-navy">Recent COD Orders</h2>
        <Link to={ROUTE_PATHS.adminOrders} className="text-xs font-semibold text-primary hover:underline">
          Manage all orders →
        </Link>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="bg-surface-subtle text-xs uppercase text-muted">
            <tr>
              <th className="px-6 py-3">Order Ref</th>
              <th className="px-6 py-3">Customer</th>
              <th className="px-6 py-3">District</th>
              <th className="px-6 py-3">COD Total</th>
              <th className="px-6 py-3">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border-subtle">
            {orders.map((ord) => (
              <tr key={ord.id} className="hover:bg-surface-subtle/40">
                <td className="px-6 py-3.5 font-mono font-semibold text-primary">
                  <Link to={ROUTE_PATHS.adminOrderDetail(ord.id)} className="hover:underline">
                    {ord.ref}
                  </Link>
                </td>
                <td className="px-6 py-3.5 font-medium text-navy">{ord.customerName}</td>
                <td className="px-6 py-3.5 text-muted">{ord.address.district}</td>
                <td className="px-6 py-3.5 font-bold text-navy">
                  <Money amount={ord.totalLkr} />
                </td>
                <td className="px-6 py-3.5">
                  <StatusBadge status={ord.status} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
