import React from 'react';
import { cn } from '@/shared/utils/cn';

export const PageContainer: React.FC<{
  className?: string;
  children: React.ReactNode;
}> = ({ className, children }) => {
  return (
    <div className={cn('max-w-[1280px] w-full mx-auto px-4 sm:px-6', className)}>
      {children}
    </div>
  );
};
