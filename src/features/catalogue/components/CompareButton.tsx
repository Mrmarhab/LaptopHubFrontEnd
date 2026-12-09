import React from 'react';
import { ArrowLeftRight, Check } from 'lucide-react';
import { toast } from 'sonner';
import { useComparisonStore } from '@/features/comparison/stores/comparison.store';
import { MAX_COMPARISON_ITEMS } from '@/shared/config/constants';
import { Button } from '@/shared/ui/Button';

interface CompareButtonProps {
  productId: string;
  productName: string;
  compact?: boolean;
  className?: string;
}

export const CompareButton: React.FC<CompareButtonProps> = ({
  productId,
  productName,
  compact = false,
  className,
}) => {
  const productIds = useComparisonStore((s) => s.productIds);
  const toggleProduct = useComparisonStore((s) => s.toggleProduct);
  const active = productIds.includes(productId);

  const handleToggle = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const res = toggleProduct(productId);
    if (res.limitReached) {
      toast.info(`Compare up to ${MAX_COMPARISON_ITEMS} laptops at once.`);
    } else if (res.added) {
      toast.success(`${productName} added to compare (${productIds.length + 1}/${MAX_COMPARISON_ITEMS}).`);
    } else {
      toast.info(`${productName} removed from comparison.`);
    }
  };

  return (
    <Button
      variant="outline"
      size={compact ? 'sm' : 'md'}
      onClick={handleToggle}
      aria-pressed={active}
      aria-label={active ? `Remove ${productName} from comparison` : `Compare ${productName}`}
      className={`${active ? 'border-primary bg-primary-tint text-primary' : ''} ${className ?? ''}`}
    >
      {active ? (
        <Check className="w-4 h-4" aria-hidden="true" />
      ) : (
        <ArrowLeftRight className="w-4 h-4" aria-hidden="true" />
      )}
      {!compact && (active ? 'In Comparison' : 'Compare')}
    </Button>
  );
};
