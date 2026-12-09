import React from 'react';

interface EmptyStateProps {
  icon?: React.ReactNode;
  title: string;
  description?: string;
  action?: React.ReactNode;
}

export const EmptyState: React.FC<EmptyStateProps> = ({ icon, title, description, action }) => {
  return (
    <div className="bg-surface border border-border-subtle rounded-xl p-10 text-center flex flex-col items-center gap-3">
      {icon && (
        <span className="w-12 h-12 rounded-full bg-surface-subtle flex items-center justify-center text-muted">
          {icon}
        </span>
      )}
      <h2 className="text-lg font-semibold text-navy">{title}</h2>
      {description && <p className="text-sm text-muted max-w-md">{description}</p>}
      {action && <div className="mt-2">{action}</div>}
    </div>
  );
};
