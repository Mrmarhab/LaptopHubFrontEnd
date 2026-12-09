import React from 'react';
import { cn } from '@/shared/utils/cn';

export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  error?: string;
}

export const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
  ({ className, error, children, ...rest }, ref) => {
    return (
      <select
        ref={ref}
        aria-invalid={Boolean(error)}
        className={cn(
          'min-h-[44px] rounded-lg border bg-surface text-navy text-sm px-3 focus:outline-none focus:ring-2 focus:ring-primary/20',
          error ? 'border-error focus:border-error' : 'border-border focus:border-primary',
          className
        )}
        {...rest}
      >
        {children}
      </select>
    );
  }
);
Select.displayName = 'Select';
