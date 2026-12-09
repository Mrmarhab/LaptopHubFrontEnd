import React from 'react';
import { cn } from '@/shared/utils/cn';

export const Skeleton: React.FC<{ className?: string }> = ({ className }) => {
  return (
    <div
      aria-hidden="true"
      className={cn('animate-pulse rounded-lg bg-surface-subtle', className)}
    />
  );
};
