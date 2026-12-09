import React from 'react';
import { formatLkr } from '@/shared/utils/formatMoney';
import { cn } from '@/shared/utils/cn';

export const Money: React.FC<{ amount: number; className?: string }> = ({ amount, className }) => {
  return <span className={cn('tabular-nums', className)}>{formatLkr(amount)}</span>;
};
