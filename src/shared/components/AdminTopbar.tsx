import React from 'react';
import { Menu } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import { useUiStore } from '@/stores/ui.store';

export const AdminTopbar: React.FC<{ adminName?: string }> = ({ adminName = 'Nimal Silva' }) => {
  const { pathname } = useLocation();
  const setAdminSidebarOpen = useUiStore((s) => s.setAdminSidebarOpen);

  const segment = pathname.replace(/^\/admin\/?/, '') || 'Overview';
  const label = segment
    .split('/')[0]
    .replace(/-/g, ' ')
    .replace(/\b\w/g, (c) => c.toUpperCase());

  return (
    <header className="bg-surface border-b border-border-subtle px-4 sm:px-8 py-3 flex items-center justify-between gap-4">
      <div className="flex items-center gap-3 text-sm text-muted">
        <button
          type="button"
          onClick={() => setAdminSidebarOpen(true)}
          aria-label="Open admin menu"
          className="lg:hidden w-9 h-9 rounded-lg border border-border flex items-center justify-center text-navy cursor-pointer"
        >
          <Menu className="w-5 h-5" />
        </button>
        <span>Admin</span>
        <span aria-hidden="true">/</span>
        <span className="text-navy font-medium">{label}</span>
      </div>

      <div className="flex items-center gap-2 pl-3 border-l border-border-subtle">
        <span className="w-8 h-8 rounded-full bg-navy text-on-navy text-xs flex items-center justify-center font-semibold">
          {adminName
            .split(' ')
            .map((n) => n[0])
            .join('')
            .slice(0, 2)}
        </span>
        <span className="text-sm font-medium text-navy hidden sm:inline">{adminName}</span>
      </div>
    </header>
  );
};
