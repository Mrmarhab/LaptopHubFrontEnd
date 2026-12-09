import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { ROUTE_PATHS } from '@/app/routePaths';
import { useSessionQuery } from '@/features/auth/hooks/auth.queries';
import { LoadingScreen } from '@/shared/components/LoadingScreen';
import type { UserRole } from '@/shared/types/common.types';
import { ForbiddenPage } from '@/app/errors/ForbiddenPage';

interface RequireRoleProps {
  allowedRoles: UserRole[];
}

export const RequireRole: React.FC<RequireRoleProps> = ({ allowedRoles }) => {
  const { data: user, isLoading } = useSessionQuery();

  if (isLoading) {
    return <LoadingScreen message="Verifying access permissions..." />;
  }

  if (!user) {
    return <Navigate to={ROUTE_PATHS.login} replace />;
  }

  if (!allowedRoles.includes(user.role)) {
    return <ForbiddenPage />;
  }

  return <Outlet />;
};
