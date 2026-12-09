import React, { useState } from 'react';
import { Edit3, ExternalLink, Plus, Power, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { toast } from 'sonner';
import { ROUTE_PATHS } from '@/app/routePaths';
import type { MockProduct } from '@/mocks/dataStore';
import { Money } from '@/shared/components/Money';
import { PageHeading } from '@/shared/components/PageHeading';
import { useDocumentTitle } from '@/shared/hooks/useDocumentTitle';
import { Badge } from '@/shared/ui/Badge';
import { Button } from '@/shared/ui/Button';
import { ConfirmDialog } from '@/shared/ui/ConfirmDialog';
import { Image } from '@/shared/ui/Image';
import {
  useAdminProductsQuery,
  useToggleProductActiveMutation,
  useToggleProductFeaturedMutation,
} from '../hooks/admin-products.queries';

export const AdminProductsPage: React.FC = () => {
  useDocumentTitle('Admin Products');
  const { data: products = [] } = useAdminProductsQuery();
  const toggleActive = useToggleProductActiveMutation();
  const toggleFeatured = useToggleProductFeaturedMutation();
  const [target, setTarget] = useState<MockProduct | null>(null);

  return (
    <div className="flex flex-col gap-6">
      <PageHeading
        title="Product Catalogue"
        subtitle="Upload laptop photos, manage Sri Lanka LKR pricing, hardware specifications, and storefront visibility."
        actions={
          <Link to={ROUTE_PATHS.adminProductsNew}>
            <Button>
              <Plus className="w-4 h-4" />
              Add Laptop
            </Button>
          </Link>
        }
      />

      <div className="bg-surface border border-border-subtle rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-surface-subtle text-xs uppercase text-muted">
              <tr>
                <th className="px-6 py-3">Laptop</th>
                <th className="px-6 py-3">SKU</th>
                <th className="px-6 py-3">Price (LKR)</th>
                <th className="px-6 py-3">Stock</th>
                <th className="px-6 py-3">Home Featured</th>
                <th className="px-6 py-3">Status</th>
                <th className="px-6 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-subtle">
              {products.map((p) => (
                <tr key={p.id} className="hover:bg-surface-subtle/40">
                  <td className="px-6 py-3.5">
                    <div className="flex items-center gap-3 min-w-[220px]">
                      <div className="w-12 h-10 rounded-lg bg-surface-subtle border border-border-subtle p-1 shrink-0 flex items-center justify-center overflow-hidden">
                        <Image
                          src={p.image}
                          alt={`${p.brand} ${p.name}`}
                          className="w-full h-full object-contain"
                        />
                      </div>
                      <div className="min-w-0">
                        <p className="font-semibold text-navy truncate">{p.name}</p>
                        <p className="text-xs text-muted">{p.brand}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-3.5 font-mono text-xs text-muted whitespace-nowrap">
                    {p.sku}
                  </td>
                  <td className="px-6 py-3.5 font-bold text-navy whitespace-nowrap">
                    <Money amount={p.priceLkr} />
                  </td>
                  <td className="px-6 py-3.5 tabular-nums whitespace-nowrap">{p.stock}</td>
                  <td className="px-6 py-3.5 whitespace-nowrap">
                    <button
                      type="button"
                      disabled={toggleFeatured.isPending}
                      onClick={async () => {
                        const updated = await toggleFeatured.mutateAsync(p.id);
                        toast.success(
                          updated.featured
                            ? `${updated.name} is now featured on Home.`
                            : `${updated.name} removed from Home featured section.`
                        );
                      }}
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                        p.featured
                          ? 'bg-primary-tint border-primary/30 text-primary'
                          : 'bg-surface border-border-subtle text-muted hover:text-navy'
                      }`}
                      title="Toggle Home storefront featured visibility"
                    >
                      <Star className={`w-3.5 h-3.5 ${p.featured ? 'fill-current' : ''}`} />
                      {p.featured ? 'Featured' : 'Standard'}
                    </button>
                  </td>
                  <td className="px-6 py-3.5 whitespace-nowrap">
                    <Badge tone={p.active ? 'success' : 'neutral'}>
                      {p.active ? 'Active' : 'Inactive'}
                    </Badge>
                  </td>
                  <td className="px-6 py-3.5 text-right whitespace-nowrap">
                    <div className="inline-flex items-center gap-2">
                      <Link
                        to={ROUTE_PATHS.productDetail(p.slug)}
                        title="Open on public storefront"
                      >
                        <Button variant="ghost" size="sm">
                          <ExternalLink className="w-3.5 h-3.5" />
                          View
                        </Button>
                      </Link>
                      <Link to={ROUTE_PATHS.adminProductsEdit(p.id)}>
                        <Button variant="outline" size="sm">
                          <Edit3 className="w-3.5 h-3.5" />
                          Edit
                        </Button>
                      </Link>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setTarget(p)}
                        aria-label={p.active ? `Deactivate ${p.name}` : `Activate ${p.name}`}
                      >
                        <Power className="w-3.5 h-3.5" />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <ConfirmDialog
        open={Boolean(target)}
        onClose={() => setTarget(null)}
        title={target?.active ? `Deactivate ${target.name}?` : `Reactivate ${target?.name}?`}
        description="Inactive models are hidden from public storefront search while preserving order history."
        confirmLabel={target?.active ? 'Deactivate' : 'Activate'}
        variant={target?.active ? 'danger' : 'primary'}
        loading={toggleActive.isPending}
        onConfirm={async () => {
          if (!target) return;
          const updated = await toggleActive.mutateAsync(target.id);
          setTarget(null);
          toast.info(`${updated.name} is now ${updated.active ? 'active' : 'inactive'}.`);
        }}
      />
    </div>
  );
};

export default AdminProductsPage;
