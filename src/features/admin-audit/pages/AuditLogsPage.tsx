import React from 'react';
import { readMockDb } from '@/mocks/dataStore';
import { PageHeading } from '@/shared/components/PageHeading';
import { useDocumentTitle } from '@/shared/hooks/useDocumentTitle';
import { formatColomboDate } from '@/shared/utils/formatDate';
import { Badge } from '@/shared/ui/Badge';

export const AuditLogsPage: React.FC = () => {
  useDocumentTitle('Audit Logs');
  const logs = readMockDb().auditLogs;

  return (
    <div className="flex flex-col gap-6">
      <PageHeading title="System Audit Trail" subtitle="Chronological record of order, delivery, stock, and configuration actions." />
      <div className="bg-surface border border-border-subtle rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-surface-subtle text-xs uppercase text-muted">
              <tr>
                <th className="px-6 py-3">Time (Colombo)</th>
                <th className="px-6 py-3">Actor</th>
                <th className="px-6 py-3">Action</th>
                <th className="px-6 py-3">Detail</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-subtle">
              {logs.map((log) => (
                <tr key={log.id}>
                  <td className="px-6 py-3.5 text-xs text-muted whitespace-nowrap">
                    {formatColomboDate(log.timestamp)}
                  </td>
                  <td className="px-6 py-3.5">
                    <span className="font-semibold text-navy">{log.actor}</span>{' '}
                    <Badge tone="neutral">{log.role}</Badge>
                  </td>
                  <td className="px-6 py-3.5 font-medium text-primary">{log.action}</td>
                  <td className="px-6 py-3.5 text-navy">{log.detail}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
export default AuditLogsPage;
