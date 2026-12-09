import React from 'react';
import { cn } from '@/shared/utils/cn';

export interface IconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  label: string;
  active?: boolean;
}

export const IconButton: React.FC<IconButtonProps> = ({
  label,
  active = false,
  className,
  children,
  type = 'button',
  ...rest
}) => {
  return (
    <button
      type={type}
      aria-label={label}
      className={cn(
        'inline-flex items-center justify-center w-11 h-11 rounded-lg border transition-colors duration-150 cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary',
        active
          ? 'border-primary bg-primary-tint text-primary'
          : 'border-border-subtle bg-surface hover:bg-surface-subtle text-navy',
        className
      )}
      {...rest}
    >
      {children}
    </button>
  );
};
