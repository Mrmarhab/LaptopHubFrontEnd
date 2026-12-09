import React from 'react';
import { Loader2 } from 'lucide-react';

export const LoadingScreen: React.FC<{ label?: string; message?: string }> = ({
  label,
  message,
}) => {
  return (
    <div className="min-h-[50vh] flex flex-col items-center justify-center gap-3 p-8 text-muted">
      <Loader2 className="w-7 h-7 animate-spin text-primary" aria-hidden="true" />
      <p className="text-sm font-medium">{message ?? label ?? 'Loading LapTopHub...'}</p>
    </div>
  );
};
