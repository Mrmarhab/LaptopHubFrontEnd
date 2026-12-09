import React from 'react';
import { Badge, type BadgeTone } from '@/shared/ui/Badge';
import type { OrderStatus, ReturnStatus } from '@/shared/types/common.types';

function resolveTone(status: OrderStatus | ReturnStatus | string): BadgeTone {
  switch (status) {
    case 'Delivered':
    case 'Approved':
    case 'Refunded':
    case 'Verified':
      return 'success';
    case 'Out for delivery':
    case 'Confirmed':
      return 'primary';
    case 'Pending':
    case 'Awaiting inspection':
      return 'warning';
    case 'Return to store':
    case 'Returned':
    case 'Cancelled':
    case 'Rejected':
      return 'error';
    default:
      return 'neutral';
  }
}

export const StatusBadge: React.FC<{ status: string; className?: string }> = ({
  status,
  className,
}) => {
  return (
    <Badge tone={resolveTone(status)} className={className}>
      {status}
    </Badge>
  );
};
