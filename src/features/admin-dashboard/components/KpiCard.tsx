import React from 'react';

interface KpiCardProps {
  label: string;
  value: React.ReactNode;
  hint?: string;
  icon: React.ReactNode;
}

export const KpiCard: React.FC<KpiCardProps> = ({ label, value, hint, icon }) => {
  return (
    <div className="bg-surface border border-border-subtle rounded-xl p-5 flex items-start justify-between gap-3">
      <div>
        <p className="text-xs font-medium text-muted">{label}</p>
        <p className="text-2xl font-bold text-navy mt-1 tabular-nums">{value}</p>
        {hint && <p className="text-xs text-muted mt-1">{hint}</p>}
      </div>
      <span className="w-10 h-10 rounded-lg bg-primary-tint text-primary flex items-center justify-center shrink-0">
        {icon}
      </span>
    </div>
  );
};
