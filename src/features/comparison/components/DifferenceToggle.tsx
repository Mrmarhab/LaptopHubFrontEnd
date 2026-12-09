import React from 'react';

interface DifferenceToggleProps {
  checked: boolean;
  onChange: (next: boolean) => void;
}

export const DifferenceToggle: React.FC<DifferenceToggleProps> = ({ checked, onChange }) => {
  return (
    <label className="inline-flex items-center gap-2.5 px-3.5 py-2 rounded-lg border border-border bg-surface text-sm font-medium text-navy cursor-pointer">
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="w-4 h-4 rounded border-border text-primary focus:ring-primary"
      />
      Highlight differences only
    </label>
  );
};
