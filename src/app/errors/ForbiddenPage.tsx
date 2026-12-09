import React from 'react';
import { ShieldAlert } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ROUTE_PATHS } from '@/app/routePaths';
import { Button } from '@/shared/ui/Button';

export const ForbiddenPage: React.FC = () => {
  return (
    <div className="min-h-[65vh] flex items-center justify-center p-6">
      <div className="bg-surface border border-border rounded-xl max-w-md w-full p-8 text-center flex flex-col items-center gap-4">
        <span className="w-12 h-12 rounded-full bg-error-bg text-error flex items-center justify-center">
          <ShieldAlert className="w-6 h-6" aria-hidden="true" />
        </span>
        <p className="text-xs font-semibold uppercase tracking-wider text-muted">403 • Access Restricted</p>
        <h1 className="text-2xl font-bold text-navy">Permission required</h1>
        <p className="text-sm text-muted">
          Your current account role does not have permission to open this workspace.
        </p>
        <Link to={ROUTE_PATHS.home}>
          <Button variant="primary">Return to Storefront</Button>
        </Link>
      </div>
    </div>
  );
};
