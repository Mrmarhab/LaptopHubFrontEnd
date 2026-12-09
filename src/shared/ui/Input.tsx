import React from 'react';
import { cn } from '@/shared/utils/cn';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  error?: string;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, error, ...rest }, ref) => {
    return (
      <input
        ref={ref}
        aria-invalid={Boolean(error)}
        className={cn(
          'w-full min-h-[44px] px-3 py-2 rounded-lg border bg-surface text-navy placeholder:text-muted text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-primary/20',
          error ? 'border-error focus:border-error' : 'border-border focus:border-primary',
          className
        )}
        {...rest}
      />
    );
  }
);
Input.displayName = 'Input';
