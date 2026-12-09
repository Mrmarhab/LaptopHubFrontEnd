import React from 'react';
import { PageHeading } from '@/shared/components/PageHeading';
import { useDocumentTitle } from '@/shared/hooks/useDocumentTitle';
import { Badge } from '@/shared/ui/Badge';

const STAFF_ROSTER = [
  { id: 'stf-1', name: 'Nimal Silva', email: 'nimal.admin@laptophub.lk', role: 'ADMIN', mfa: true },
  { id: 'stf-2', name: 'R. Fernando', email: 'r.fernando@laptophub.lk', role: 'DELIVERY', mfa: true },
  { id: 'stf-3', name: 'K. Jayasuriya', email: 'k.jayasuriya@laptophub.lk', role: 'DELIVERY', mfa: true },
  { id: 'stf-4', name: 'S. Bandara', email: 's.bandara@laptophub.lk', role: 'DELIVERY', mfa: false },
];

export const AdminStaffPage: React.FC = () => {
  useDocumentTitle('Staff & Roles');

  return (
    <div className="flex flex-col gap-6">
      <PageHeading title="Staff & Role Access" subtitle="Operations administrators and delivery couriers." />
      <div className="bg-surface border border-border-subtle rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-surface-subtle text-xs uppercase text-muted">
              <tr>
                <th className="px-6 py-3">Staff Member</th>
                <th className="px-6 py-3">Email</th>
                <th className="px-6 py-3">Role</th>
                <th className="px-6 py-3">MFA Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-subtle">
              {STAFF_ROSTER.map((s) => (
                <tr key={s.id}>
                  <td className="px-6 py-3.5 font-semibold text-navy">{s.name}</td>
                  <td className="px-6 py-3.5 text-muted">{s.email}</td>
                  <td className="px-6 py-3.5"><Badge tone={s.role === 'ADMIN' ? 'primary' : 'neutral'}>{s.role}</Badge></td>
                  <td className="px-6 py-3.5">
                    <Badge tone={s.mfa ? 'success' : 'warning'}>{s.mfa ? 'Enforced' : 'Pending'}</Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
export default AdminStaffPage;
