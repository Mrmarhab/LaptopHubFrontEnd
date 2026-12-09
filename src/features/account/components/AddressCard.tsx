import React from 'react';
import { Trash2 } from 'lucide-react';
import type { DeliveryAddress } from '@/features/checkout';
import { Badge } from '@/shared/ui/Badge';
import { Button } from '@/shared/ui/Button';

interface AddressCardProps {
  address: DeliveryAddress;
  onMakeDefault: () => void;
  onDelete: () => void;
}

export const AddressCard: React.FC<AddressCardProps> = ({
  address,
  onMakeDefault,
  onDelete,
}) => {
  return (
    <div className="bg-surface border border-border-subtle rounded-xl p-5 flex flex-col justify-between gap-4">
      <div className="flex flex-col gap-1">
        <div className="flex items-center justify-between gap-2">
          <span className="text-sm font-bold text-navy">{address.label}</span>
          {address.isDefault && <Badge tone="primary">Default</Badge>}
        </div>
        <p className="text-sm font-medium text-navy mt-1">{address.recipientName}</p>
        <p className="text-xs text-muted">{address.street}</p>
        <p className="text-xs text-muted">
          {address.city}, {address.district} {address.postalCode}
        </p>
        <p className="text-xs font-mono text-navy mt-1">{address.phone}</p>
      </div>

      <div className="flex items-center justify-between gap-2 pt-3 border-t border-border-subtle">
        {!address.isDefault ? (
          <Button variant="outline" size="sm" onClick={onMakeDefault}>
            Set Default
          </Button>
        ) : (
          <span className="text-xs text-muted">Primary shipping destination</span>
        )}
        <button
          type="button"
          onClick={onDelete}
          aria-label={`Delete address ${address.label}`}
          className="w-9 h-9 rounded-lg text-muted hover:text-error hover:bg-error-bg flex items-center justify-center cursor-pointer"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
