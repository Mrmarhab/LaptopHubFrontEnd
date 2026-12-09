import React from 'react';
import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { ROUTE_PATHS } from '@/app/routePaths';
import { useSessionQuery } from '@/features/auth/hooks/auth.queries';
import { LoadingScreen } from '@/shared/components/LoadingScreen';

export const RequireAuth: React.FC = () => {
  const { data: user, isLoading } = useSessionQuery();
  const location = useLocation();

  if (isLoading) {
    return <LoadingScreen message="Checking session..." />;
  }

  if (!user) {
    const returnTo = encodeURIComponent(`${location.pathname}${location.search}`);
    return <Navigate to={`${ROUTE_PATHS.login}?next=${returnTo}`} replace />;
  }

  return <Outlet />;
};
