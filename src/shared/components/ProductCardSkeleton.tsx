import React from 'react';
import { Skeleton } from '@/shared/ui/Skeleton';

export const ProductCardSkeleton: React.FC = () => {
  return (
    <div className="bg-surface border border-border-subtle rounded-xl p-5 flex flex-col gap-3">
      <Skeleton className="aspect-[4/3] w-full" />
      <Skeleton className="h-3 w-16" />
      <Skeleton className="h-5 w-3/4" />
      <Skeleton className="h-4 w-full" />
      <Skeleton className="h-6 w-28 mt-1" />
      <div className="flex gap-2 pt-3 border-t border-border-subtle">
        <Skeleton className="h-11 flex-1" />
        <Skeleton className="h-11 w-11" />
      </div>
    </div>
  );
};
