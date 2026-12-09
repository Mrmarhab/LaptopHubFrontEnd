import React, { useEffect } from 'react';
import { X } from 'lucide-react';

interface DrawerProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  side?: 'left' | 'right';
  children: React.ReactNode;
}

export const Drawer: React.FC<DrawerProps> = ({
  open,
  onClose,
  title,
  side = 'left',
  children,
}) => {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex">
      <div className="fixed inset-0 bg-navy/60" onClick={onClose} />
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title || 'Navigation panel'}
        className={`relative w-72 max-w-[85vw] bg-surface h-full flex flex-col border-border z-10 p-5 gap-4 overflow-y-auto ${
          side === 'right' ? 'ml-auto border-l' : 'border-r'
        }`}
      >
        {title && (
          <div className="flex items-center justify-between pb-3 border-b border-border-subtle">
            <span className="text-base font-bold text-navy">{title}</span>
            <button
              type="button"
              aria-label="Close drawer"
              onClick={onClose}
              className="w-9 h-9 rounded-lg flex items-center justify-center text-muted hover:bg-surface-subtle cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        )}
        {children}
      </div>
    </div>
  );
};
