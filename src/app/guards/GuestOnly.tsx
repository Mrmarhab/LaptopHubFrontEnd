import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { ROUTE_PATHS } from '@/app/routePaths';
import { useSessionQuery } from '@/features/auth/hooks/auth.queries';
import { LoadingScreen } from '@/shared/components/LoadingScreen';

export const GuestOnly: React.FC = () => {
  const { data: user, isLoading } = useSessionQuery();

  if (isLoading) {
    return <LoadingScreen message="Loading..." />;
  }

  if (user) {
    return <Navigate to={ROUTE_PATHS.home} replace />;
  }

  return <Outlet />;
};
