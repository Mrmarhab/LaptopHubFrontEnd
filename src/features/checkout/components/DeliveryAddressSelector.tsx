import React from 'react';
import { MapPin, Plus } from 'lucide-react';
import { Button } from '@/shared/ui/Button';
import type { DeliveryAddress } from '../types/checkout.types';

interface DeliveryAddressSelectorProps {
  addresses: DeliveryAddress[];
  selectedId: string;
  onSelect: (id: string) => void;
  onAddNewClick: () => void;
}

export const DeliveryAddressSelector: React.FC<DeliveryAddressSelectorProps> = ({
  addresses,
  selectedId,
  onSelect,
  onAddNewClick,
}) => {
  return (
    <div className="bg-surface border border-border-subtle rounded-xl p-6 flex flex-col gap-4">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <MapPin className="w-5 h-5 text-primary" />
          <h2 className="text-lg font-bold text-navy">Delivery Address</h2>
        </div>
        <Button variant="outline" size="sm" onClick={onAddNewClick}>
          <Plus className="w-4 h-4" />
          Add Address
        </Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {addresses.map((addr) => {
          const selected = addr.id === selectedId;
          return (
            <label
              key={addr.id}
              className={`p-4 rounded-xl border cursor-pointer transition-colors flex flex-col gap-1 ${
                selected
                  ? 'border-primary bg-primary-tint/30 ring-2 ring-primary/15'
                  : 'border-border bg-surface hover:bg-surface-subtle'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-bold text-navy">{addr.label}</span>
                <input
                  type="radio"
                  name="deliveryAddress"
                  checked={selected}
                  onChange={() => onSelect(addr.id)}
                  className="text-primary focus:ring-primary"
                />
              </div>
              <p className="text-sm font-medium text-navy">{addr.recipientName}</p>
              <p className="text-xs text-muted">{addr.street}</p>
              <p className="text-xs text-muted">
                {addr.city}, {addr.district} {addr.postalCode}
              </p>
              <p className="text-xs font-mono text-navy mt-1">{addr.phone}</p>
            </label>
          );
        })}
      </div>
    </div>
  );
};
