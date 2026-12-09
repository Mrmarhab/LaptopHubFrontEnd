import React from 'react';
import { AlertTriangle, CheckCircle2, Info, XCircle } from 'lucide-react';
import { cn } from '@/shared/utils/cn';

export type AlertTone = 'info' | 'success' | 'warning' | 'error';

const ALERT_STYLES: Record<AlertTone, string> = {
  info: 'bg-primary-tint border-primary/20 text-on-primary-tint',
  success: 'bg-success-bg border-success/20 text-on-success-bg',
  warning: 'bg-warning-bg border-warning-text/20 text-on-warning-bg',
  error: 'bg-error-bg border-error/20 text-on-error-bg',
};

const ALERT_ICONS: Record<AlertTone, React.FC<{ className?: string }>> = {
  info: Info,
  success: CheckCircle2,
  warning: AlertTriangle,
  error: XCircle,
};

export const Alert: React.FC<{
  tone?: AlertTone;
  className?: string;
  children: React.ReactNode;
}> = ({ tone = 'info', className, children }) => {
  const Icon = ALERT_ICONS[tone];
  return (
    <div
      role="alert"
      className={cn(
        'flex items-start gap-3 p-4 rounded-lg border text-sm',
        ALERT_STYLES[tone],
        className
      )}
    >
      <Icon className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
      <div className="flex-1">{children}</div>
    </div>
  );
};
