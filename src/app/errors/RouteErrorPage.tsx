import React from 'react';
import { AlertTriangle } from 'lucide-react';
import { Link, useRouteError } from 'react-router-dom';
import { ROUTE_PATHS } from '@/app/routePaths';
import { Button } from '@/shared/ui/Button';

export const RouteErrorPage: React.FC = () => {
  const error = useRouteError() as { message?: string } | undefined;

  return (
    <div className="min-h-[60vh] flex items-center justify-center p-6">
      <div className="bg-surface border border-border rounded-xl max-w-md w-full p-8 text-center flex flex-col items-center gap-4">
        <span className="w-12 h-12 rounded-full bg-error-bg text-error flex items-center justify-center">
          <AlertTriangle className="w-6 h-6" aria-hidden="true" />
        </span>
        <h1 className="text-xl font-bold text-navy">Unable to load page</h1>
        <p className="text-sm text-muted">
          {error?.message || 'A route loading issue prevented this view from rendering.'}
        </p>
        <div className="flex items-center gap-3">
          <Link to={ROUTE_PATHS.home}>
            <Button variant="primary">Back to Home</Button>
          </Link>
        </div>
      </div>
    </div>
  );
};
