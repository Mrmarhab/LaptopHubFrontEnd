import React from 'react';
import { cn } from '@/shared/utils/cn';

export type BadgeTone = 'neutral' | 'primary' | 'success' | 'warning' | 'error';

const TONE_CLASSES: Record<BadgeTone, string> = {
  neutral: 'bg-surface-subtle text-navy',
  primary: 'bg-primary-tint text-on-primary-tint',
  success: 'bg-success-bg text-on-success-bg',
  warning: 'bg-warning-bg text-on-warning-bg',
  error: 'bg-error-bg text-on-error-bg',
};

export const Badge: React.FC<{
  tone?: BadgeTone;
  className?: string;
  children: React.ReactNode;
}> = ({ tone = 'neutral', className, children }) => {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium whitespace-nowrap',
        TONE_CLASSES[tone],
        className
      )}
    >
      {children}
    </span>
  );
};
