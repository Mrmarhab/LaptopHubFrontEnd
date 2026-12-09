import React, { useState } from 'react';
import { toast } from 'sonner';
import type { MockDistrictRule } from '@/mocks/dataStore';
import { Money } from '@/shared/components/Money';
import { PageHeading } from '@/shared/components/PageHeading';
import { StatusBadge } from '@/shared/components/StatusBadge';
import { useDocumentTitle } from '@/shared/hooks/useDocumentTitle';
import { Button } from '@/shared/ui/Button';
import { Dialog } from '@/shared/ui/Dialog';
import { Input } from '@/shared/ui/Input';
import {
  useAdminDeliveriesQuery,
  useAdminDistrictFeesQuery,
  useUpdateDistrictFeeMutation,
} from '../hooks/admin-delivery.queries';

export const AdminDeliveriesPage: React.FC = () => {
  useDocumentTitle('Admin Deliveries');
  const { data: deliveries = [] } = useAdminDeliveriesQuery();

  return (
    <div className="flex flex-col gap-6">
      <PageHeading
        title="Courier Dispatch & Attempts"
        subtitle="Monitor Sri Lankan delivery routes, attempts, and COD collection."
      />
      <div className="bg-surface border border-border-subtle rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-surface-subtle text-xs uppercase text-muted">
              <tr>
                <th className="px-6 py-3">Order Ref</th>
                <th className="px-6 py-3">Driver</th>
                <th className="px-6 py-3">Destination</th>
                <th className="px-6 py-3">Attempts</th>
                <th className="px-6 py-3">COD Amount</th>
                <th className="px-6 py-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-subtle">
              {deliveries.map((d) => (
                <tr key={d.id}>
                  <td className="px-6 py-3.5 font-mono font-semibold text-navy">{d.ref}</td>
                  <td className="px-6 py-3.5 text-navy">{d.assignedDriver ?? 'Unassigned'}</td>
                  <td className="px-6 py-3.5 text-muted">{d.address.city}, {d.address.district}</td>
                  <td className="px-6 py-3.5 tabular-nums">{d.attempts}/3</td>
                  <td className="px-6 py-3.5 font-bold text-navy"><Money amount={d.totalLkr} /></td>
                  <td className="px-6 py-3.5"><StatusBadge status={d.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export const DeliveryChargesPage: React.FC = () => {
  useDocumentTitle('District Delivery Charges');
  const { data: rules = [] } = useAdminDistrictFeesQuery();
  const updateFee = useUpdateDistrictFeeMutation();

  const [editing, setEditing] = useState<MockDistrictRule | null>(null);
  const [feeLkr, setFeeLkr] = useState('');
  const [etaDays, setEtaDays] = useState('');

  return (
    <div className="flex flex-col gap-6">
      <PageHeading
        title="District Delivery Charges"
        subtitle="Configure Sri Lankan district courier rates applied dynamically at COD checkout."
      />

      <div className="bg-surface border border-border-subtle rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-surface-subtle text-xs uppercase text-muted">
              <tr>
                <th className="px-6 py-3">District</th>
                <th className="px-6 py-3">COD Courier Fee (LKR)</th>
                <th className="px-6 py-3">Estimated Transit</th>
                <th className="px-6 py-3 text-right">Edit</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-subtle">
              {rules.map((r) => (
                <tr key={r.district}>
                  <td className="px-6 py-3.5 font-semibold text-navy">{r.district}</td>
                  <td className="px-6 py-3.5 font-bold text-navy"><Money amount={r.feeLkr} /></td>
                  <td className="px-6 py-3.5 text-muted">{r.etaDays}</td>
                  <td className="px-6 py-3.5 text-right">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        setEditing(r);
                        setFeeLkr(String(r.feeLkr));
                        setEtaDays(r.etaDays);
                      }}
                    >
                      Edit Rate
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <Dialog
        open={Boolean(editing)}
        onClose={() => setEditing(null)}
        title={`Edit District Rate • ${editing?.district ?? ''}`}
      >
        <div className="flex flex-col gap-4">
          <label className="text-sm font-medium text-navy flex flex-col gap-1">
            Courier Fee (LKR)
            <Input type="number" min={0} value={feeLkr} onChange={(e) => setFeeLkr(e.target.value)} />
          </label>
          <label className="text-sm font-medium text-navy flex flex-col gap-1">
            Transit Window
            <Input value={etaDays} onChange={(e) => setEtaDays(e.target.value)} />
          </label>
          <div className="flex justify-end gap-3">
            <Button variant="outline" onClick={() => setEditing(null)}>Cancel</Button>
            <Button
              loading={updateFee.isPending}
              onClick={async () => {
                if (!editing) return;
                await updateFee.mutateAsync({
                  district: editing.district,
                  feeLkr: Math.max(0, Number(feeLkr) || 0),
                  etaDays: etaDays.trim() || editing.etaDays,
                });
                toast.success(`${editing.district} delivery fee updated.`);
                setEditing(null);
              }}
            >
              Save Rate
            </Button>
          </div>
        </div>
      </Dialog>
    </div>
  );
};
