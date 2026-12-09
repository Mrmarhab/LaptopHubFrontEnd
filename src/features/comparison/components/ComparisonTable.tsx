import React from 'react';
import { X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ROUTE_PATHS } from '@/app/routePaths';
import { AddToCartButton, type Product } from '@/features/catalogue';
import { Money } from '@/shared/components/Money';
import { Image } from '@/shared/ui/Image';

interface ComparisonTableProps {
  products: Product[];
  differencesOnly: boolean;
  onRemove: (productId: string) => void;
}

const SPEC_ROWS: { key: keyof Product['specs']; label: string }[] = [
  { key: 'processor', label: 'Processor' },
  { key: 'ram', label: 'Memory (RAM)' },
  { key: 'storage', label: 'Storage' },
  { key: 'graphics', label: 'Graphics' },
  { key: 'display', label: 'Display' },
  { key: 'os', label: 'Operating System' },
  { key: 'battery', label: 'Battery' },
  { key: 'connectivity', label: 'Connectivity' },
  { key: 'ports', label: 'Ports' },
  { key: 'weight', label: 'Weight' },
  { key: 'warranty', label: 'Warranty' },
];

export const ComparisonTable: React.FC<ComparisonTableProps> = ({
  products,
  differencesOnly,
  onRemove,
}) => {
  const visibleRows = SPEC_ROWS.filter((row) => {
    if (!differencesOnly || products.length <= 1) return true;
    const vals = new Set(products.map((p) => String(p.specs[row.key])));
    return vals.size > 1;
  });

  return (
    <div className="bg-surface border border-border-subtle rounded-xl overflow-x-auto">
      <table className="w-full min-w-[680px] text-sm border-collapse">
        <thead>
          <tr className="border-b border-border-subtle">
            <th className="text-left p-5 w-48 align-bottom bg-surface-subtle/60 text-xs font-semibold uppercase tracking-wider text-muted">
              Specification
            </th>
            {products.map((p) => (
              <th key={p.id} className="p-5 align-top text-left border-l border-border-subtle min-w-[220px]">
                <div className="flex flex-col gap-3">
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-xs font-semibold uppercase tracking-wider text-primary">
                      {p.brand}
                    </span>
                    <button
                      type="button"
                      onClick={() => onRemove(p.id)}
                      aria-label={`Remove ${p.name} from comparison`}
                      className="w-7 h-7 rounded-md hover:bg-surface-subtle text-muted hover:text-error flex items-center justify-center cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                  <Link
                    to={ROUTE_PATHS.productDetail(p.slug)}
                    className="aspect-[4/3] bg-surface-subtle rounded-lg p-3 flex items-center justify-center"
                  >
                    <Image src={p.image} alt={`${p.brand} ${p.name}`} className="w-full h-full object-contain" />
                  </Link>
                  <div>
                    <Link
                      to={ROUTE_PATHS.productDetail(p.slug)}
                      className="text-base font-bold text-navy hover:text-primary"
                    >
                      {p.name}
                    </Link>
                    <p className="text-lg font-bold text-navy mt-1">
                      <Money amount={p.priceLkr} />
                    </p>
                  </div>
                  <AddToCartButton product={p} size="sm" className="w-full" />
                </div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {visibleRows.map((row, idx) => (
            <tr
              key={row.key}
              className={idx % 2 === 0 ? 'bg-surface' : 'bg-surface-subtle/40'}
            >
              <th
                scope="row"
                className="text-left px-5 py-3.5 font-medium text-muted bg-surface-subtle/60 border-t border-border-subtle align-top"
              >
                {row.label}
              </th>
              {products.map((p) => (
                <td
                  key={`${p.id}-${row.key}`}
                  className="px-5 py-3.5 text-navy font-medium border-t border-l border-border-subtle align-top"
                >
                  {String(p.specs[row.key])}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
