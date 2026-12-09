import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import { toast } from 'sonner';
import type { MockProduct } from '@/mocks/dataStore';
import { PageHeading } from '@/shared/components/PageHeading';
import { useDocumentTitle } from '@/shared/hooks/useDocumentTitle';
import { formatColomboDate } from '@/shared/utils/formatDate';
import { Button } from '@/shared/ui/Button';
import { Dialog } from '@/shared/ui/Dialog';
import { Input } from '@/shared/ui/Input';
import { useAdjustStockMutation, useInventoryQuery, useStockMovementsQuery } from '../hooks/admin-inventory.queries';

export const InventoryPage: React.FC = () => {
  useDocumentTitle('Warehouse Inventory');
  const { data: products = [] } = useInventoryQuery();
  const adjustStock = useAdjustStockMutation();

  const [target, setTarget] = useState<MockProduct | null>(null);
  const [delta, setDelta] = useState('5');
  const [reason, setReason] = useState('Colombo warehouse restock');

  return (
    <div className="flex flex-col gap-6">
      <PageHeading
        title="Warehouse Inventory"
        subtitle="Physical vs reserved stock tracking across all active laptop SKUs."
      />

      <div className="bg-surface border border-border-subtle rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-surface-subtle text-xs uppercase text-muted">
              <tr>
                <th className="px-6 py-3">SKU</th>
                <th className="px-6 py-3">Laptop</th>
                <th className="px-6 py-3">On Hand</th>
                <th className="px-6 py-3">Reserved</th>
                <th className="px-6 py-3">Available</th>
                <th className="px-6 py-3 text-right">Adjust</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-subtle">
              {products.map((p) => (
                <tr key={p.id} className="hover:bg-surface-subtle/40">
                  <td className="px-6 py-3.5 font-mono text-xs text-muted">{p.sku}</td>
                  <td className="px-6 py-3.5 font-semibold text-navy">{p.brand} {p.name}</td>
                  <td className="px-6 py-3.5 tabular-nums font-bold text-navy">{p.stock}</td>
                  <td className="px-6 py-3.5 tabular-nums text-muted">{p.reserved}</td>
                  <td className="px-6 py-3.5 tabular-nums font-semibold text-on-success-bg">
                    {Math.max(0, p.stock - p.reserved)}
                  </td>
                  <td className="px-6 py-3.5 text-right">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        setTarget(p);
                        setDelta('5');
                        setReason('Colombo warehouse restock');
                      }}
                    >
                      <Plus className="w-3.5 h-3.5" /> Adjust Stock
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <Dialog
        open={Boolean(target)}
        onClose={() => setTarget(null)}
        title={`Adjust Stock • ${target?.sku ?? ''}`}
        subtitle={target ? `${target.brand} ${target.name} (Current: ${target.stock})` : ''}
      >
        <div className="flex flex-col gap-4">
          <label className="text-sm font-medium text-navy flex flex-col gap-1">
            Quantity Delta (use negative for write-offs)
            <Input type="number" value={delta} onChange={(e) => setDelta(e.target.value)} />
          </label>
          <label className="text-sm font-medium text-navy flex flex-col gap-1">
            Audit Reason
            <Input value={reason} onChange={(e) => setReason(e.target.value)} />
          </label>
          <div className="flex justify-end gap-3 pt-2">
            <Button variant="outline" onClick={() => setTarget(null)}>Cancel</Button>
            <Button
              loading={adjustStock.isPending}
              onClick={async () => {
                if (!target) return;
                try {
                  await adjustStock.mutateAsync({
                    productId: target.id,
                    delta: Number(delta),
                    reason: reason.trim() || 'Manual stock adjustment',
                  });
                  toast.success('Warehouse stock updated.');
                  setTarget(null);
                } catch (err) {
                  toast.error(err instanceof Error ? err.message : 'Stock adjustment failed.');
                }
              }}
            >
              Confirm Adjustment
            </Button>
          </div>
        </div>
      </Dialog>
    </div>
  );
};

export const SerialNumbersPage: React.FC = () => {
  useDocumentTitle('Serial Number Registry');
  const { data: products = [] } = useInventoryQuery();

  return (
    <div className="flex flex-col gap-6">
      <PageHeading
        title="Hardware Serial Registry"
        subtitle="Every shipped laptop requires an assigned manufacturer serial number."
      />
      <div className="bg-surface border border-border-subtle rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-surface-subtle text-xs uppercase text-muted">
              <tr>
                <th className="px-6 py-3">SKU</th>
                <th className="px-6 py-3">Model</th>
                <th className="px-6 py-3">Serial Prefix</th>
                <th className="px-6 py-3">Unassigned Stock</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-subtle">
              {products.map((p) => (
                <tr key={p.id}>
                  <td className="px-6 py-3.5 font-mono text-xs text-muted">{p.sku}</td>
                  <td className="px-6 py-3.5 font-semibold text-navy">{p.brand} {p.name}</td>
                  <td className="px-6 py-3.5 font-mono text-primary font-semibold">{p.serialPrefix}-*</td>
                  <td className="px-6 py-3.5 tabular-nums">{p.stock} units tracked</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export const StockMovementPage: React.FC = () => {
  useDocumentTitle('Stock Movements');
  const { data: movements = [] } = useStockMovementsQuery();

  return (
    <div className="flex flex-col gap-6">
      <PageHeading title="Stock Movement Ledger" subtitle="Immutable log of stock receipts and order deductions." />
      <div className="bg-surface border border-border-subtle rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-surface-subtle text-xs uppercase text-muted">
              <tr>
                <th className="px-6 py-3">Timestamp</th>
                <th className="px-6 py-3">SKU</th>
                <th className="px-6 py-3">Delta</th>
                <th className="px-6 py-3">Reason</th>
                <th className="px-6 py-3">Actor</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-subtle">
              {movements.map((m) => (
                <tr key={m.id}>
                  <td className="px-6 py-3.5 text-xs text-muted">{formatColomboDate(m.timestamp)}</td>
                  <td className="px-6 py-3.5 font-mono text-xs text-navy">{m.sku}</td>
                  <td className={`px-6 py-3.5 font-bold tabular-nums ${m.delta > 0 ? 'text-on-success-bg' : 'text-error'}`}>
                    {m.delta > 0 ? `+${m.delta}` : m.delta}
                  </td>
                  <td className="px-6 py-3.5 text-navy">{m.reason}</td>
                  <td className="px-6 py-3.5 text-muted">{m.actor}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
