import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ROUTE_PATHS } from '@/app/routePaths';
import { readMockDb } from '@/mocks/dataStore';
import { Money } from '@/shared/components/Money';
import { PageHeading } from '@/shared/components/PageHeading';
import { StatusBadge } from '@/shared/components/StatusBadge';
import { useDocumentTitle } from '@/shared/hooks/useDocumentTitle';
import { Card } from '@/shared/ui/Card';

export const AdminCustomersPage: React.FC = () => {
  useDocumentTitle('Admin Customers');
  const db = readMockDb();
  const customerMap = new Map<
    string,
    { id: string; name: string; phone: string; district: string; orders: number; spend: number }
  >();

  db.orders.forEach((o) => {
    const existing = customerMap.get(o.customerId);
    if (existing) {
      existing.orders += 1;
      existing.spend += o.totalLkr;
    } else {
      customerMap.set(o.customerId, {
        id: o.customerId,
        name: o.customerName,
        phone: o.customerPhone,
        district: o.address.district,
        orders: 1,
        spend: o.totalLkr,
      });
    }
  });

  const customers = Array.from(customerMap.values());

  return (
    <div className="flex flex-col gap-6">
      <PageHeading title="Verified Customers" subtitle="Phone-verified Sri Lankan buyer directory." />
      <div className="bg-surface border border-border-subtle rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-surface-subtle text-xs uppercase text-muted">
              <tr>
                <th className="px-6 py-3">Customer</th>
                <th className="px-6 py-3">Mobile</th>
                <th className="px-6 py-3">District</th>
                <th className="px-6 py-3">Orders</th>
                <th className="px-6 py-3">COD Volume</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-subtle">
              {customers.map((c) => (
                <tr key={c.id}>
                  <td className="px-6 py-3.5 font-semibold text-primary">
                    <Link to={ROUTE_PATHS.adminCustomerDetail(c.id)} className="hover:underline">
                      {c.name}
                    </Link>
                  </td>
                  <td className="px-6 py-3.5 font-mono text-xs text-muted">{c.phone}</td>
                  <td className="px-6 py-3.5 text-navy">{c.district}</td>
                  <td className="px-6 py-3.5 tabular-nums">{c.orders}</td>
                  <td className="px-6 py-3.5 font-bold text-navy"><Money amount={c.spend} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export const AdminCustomerDetailPage: React.FC = () => {
  const { id = '' } = useParams();
  const orders = readMockDb().orders.filter((o) => o.customerId === id);
  const name = orders[0]?.customerName || 'Customer';
  useDocumentTitle(`Customer • ${name}`);

  return (
    <div className="flex flex-col gap-6">
      <PageHeading title={name} subtitle={`Phone: ${orders[0]?.customerPhone ?? 'Verified'}`} />
      <Card className="p-6 divide-y divide-border-subtle">
        {orders.map((o) => (
          <div key={o.id} className="py-3 flex items-center justify-between text-sm">
            <div>
              <Link to={ROUTE_PATHS.adminOrderDetail(o.id)} className="font-mono font-bold text-primary hover:underline">
                {o.ref}
              </Link>
              <p className="text-xs text-muted">{o.address.street}, {o.address.district}</p>
            </div>
            <div className="flex items-center gap-3">
              <Money amount={o.totalLkr} className="font-bold text-navy" />
              <StatusBadge status={o.status} />
            </div>
          </div>
        ))}
      </Card>
    </div>
  );
};
