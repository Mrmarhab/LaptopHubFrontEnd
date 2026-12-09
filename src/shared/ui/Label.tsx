import React from 'react';
import { cn } from '@/shared/utils/cn';

export const Label: React.FC<React.LabelHTMLAttributes<HTMLLabelElement>> = ({
  className,
  children,
  ...rest
}) => {
  return (
    <label className={cn('text-sm font-medium text-navy block', className)} {...rest}>
      {children}
    </label>
  );
};
