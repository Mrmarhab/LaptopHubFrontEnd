import React from 'react';
import { Download } from 'lucide-react';
import { toast } from 'sonner';
import { readMockDb } from '@/mocks/dataStore';
import { Money } from '@/shared/components/Money';
import { PageHeading } from '@/shared/components/PageHeading';
import { useDocumentTitle } from '@/shared/hooks/useDocumentTitle';
import { Button } from '@/shared/ui/Button';
import { Card } from '@/shared/ui/Card';

export const ReportsPage: React.FC = () => {
  useDocumentTitle('Sales & Inventory Reports');
  const db = readMockDb();
  const totalOrdersValue = db.orders.reduce((s, o) => s + o.totalLkr, 0);
  const deliveredValue = db.orders
    .filter((o) => o.status === 'Delivered')
    .reduce((s, o) => s + o.totalLkr, 0);
  const totalUnits = db.products.reduce((s, p) => s + p.stock, 0);

  return (
    <div className="flex flex-col gap-6">
      <PageHeading
        title="Sales & Inventory Reports"
        subtitle="Sri Lanka COD revenue reconciliation and Colombo stock valuation."
        actions={
          <Button
            variant="outline"
            onClick={() => toast.success('CSV summary exported for accounting review.')}
          >
            <Download className="w-4 h-4" /> Export Summary
          </Button>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="p-5">
          <p className="text-xs text-muted">Gross COD Order Value</p>
          <p className="text-2xl font-bold text-navy mt-1"><Money amount={totalOrdersValue} /></p>
        </Card>
        <Card className="p-5">
          <p className="text-xs text-muted">Collected Cash (Delivered)</p>
          <p className="text-2xl font-bold text-on-success-bg mt-1"><Money amount={deliveredValue} /></p>
        </Card>
        <Card className="p-5">
          <p className="text-xs text-muted">Total Warehouse Units</p>
          <p className="text-2xl font-bold text-navy mt-1 tabular-nums">{totalUnits}</p>
        </Card>
      </div>
    </div>
  );
};
export default ReportsPage;
