import React from 'react';
import { AlertTriangle } from 'lucide-react';
import { Button } from '@/shared/ui/Button';

interface ErrorStateProps {
  title?: string;
  message: string;
  onRetry?: () => void;
}

export const ErrorState: React.FC<ErrorStateProps> = ({
  title = 'Something went wrong',
  message,
  onRetry,
}) => {
  return (
    <div className="bg-surface border border-error/30 rounded-xl p-8 text-center flex flex-col items-center gap-3">
      <span className="w-11 h-11 rounded-full bg-error-bg text-error flex items-center justify-center">
        <AlertTriangle className="w-5 h-5" aria-hidden="true" />
      </span>
      <h2 className="text-lg font-semibold text-navy">{title}</h2>
      <p className="text-sm text-muted max-w-md">{message}</p>
      {onRetry && (
        <Button variant="outline" onClick={onRetry} className="mt-1">
          Try again
        </Button>
      )}
    </div>
  );
};
