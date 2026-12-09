import React from 'react';
import { cn } from '@/shared/utils/cn';

export const Card: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({
  className,
  children,
  ...rest
}) => {
  return (
    <div
      className={cn('bg-surface border border-border-subtle rounded-xl', className)}
      {...rest}
    >
      {children}
    </div>
  );
};
