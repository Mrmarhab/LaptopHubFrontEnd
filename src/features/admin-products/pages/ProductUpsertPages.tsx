import React from 'react';
import { ExternalLink, Laptop } from 'lucide-react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { toast } from 'sonner';
import { ROUTE_PATHS } from '@/app/routePaths';
import { EmptyState } from '@/shared/components/EmptyState';
import { PageHeading } from '@/shared/components/PageHeading';
import { useDocumentTitle } from '@/shared/hooks/useDocumentTitle';
import { Button } from '@/shared/ui/Button';
import { Card } from '@/shared/ui/Card';
import { Skeleton } from '@/shared/ui/Skeleton';
import { ProductForm } from '../components/ProductForm';
import {
  useAdminProductDetailQuery,
  useCreateProductMutation,
  useUpdateProductMutation,
} from '../hooks/admin-products.queries';

export const CreateProductPage: React.FC = () => {
  useDocumentTitle('Add New Laptop');
  const navigate = useNavigate();
  const createProduct = useCreateProductMutation();

  return (
    <div className="flex flex-col gap-6">
      <PageHeading
        title="Add Laptop SKU"
        subtitle="Upload product photos and publish a new serial-tracked laptop to the public storefront."
      />
      <Card className="p-6">
        <ProductForm
          isSubmitting={createProduct.isPending}
          onCancel={() => navigate(ROUTE_PATHS.adminProducts)}
          onSubmit={async (payload) => {
            try {
              const created = await createProduct.mutateAsync(payload);
              toast.success(`${created.brand} ${created.name} published to storefront.`);
              navigate(ROUTE_PATHS.adminProducts);
            } catch (err) {
              toast.error(err instanceof Error ? err.message : 'Unable to save laptop SKU.');
            }
          }}
        />
      </Card>
    </div>
  );
};

export const EditProductPage: React.FC = () => {
  useDocumentTitle('Edit Laptop SKU');
  const { id = '' } = useParams();
  const navigate = useNavigate();
  const { data: product, isLoading } = useAdminProductDetailQuery(id);
  const updateProduct = useUpdateProductMutation();

  if (isLoading) {
    return (
      <div className="flex flex-col gap-6">
        <Skeleton className="h-10 w-64" />
        <Card className="p-6 flex flex-col gap-4">
          <Skeleton className="h-44 w-full" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Skeleton className="h-12 w-full" />
            <Skeleton className="h-12 w-full" />
          </div>
        </Card>
      </div>
    );
  }

  if (!product) {
    return (
      <EmptyState
        icon={<Laptop className="w-6 h-6" />}
        title="Laptop SKU not found"
        description="The selected product may have been removed."
        action={
          <Link to={ROUTE_PATHS.adminProducts}>
            <Button variant="outline">Back to Products</Button>
          </Link>
        }
      />
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <PageHeading
        title={`Edit ${product.brand} ${product.name}`}
        subtitle={`SKU: ${product.sku}`}
        actions={
          <Link to={ROUTE_PATHS.productDetail(product.slug)}>
            <Button variant="outline" size="sm">
              <ExternalLink className="w-4 h-4" />
              View Public Page
            </Button>
          </Link>
        }
      />
      <Card className="p-6">
        <ProductForm
          initial={product}
          isSubmitting={updateProduct.isPending}
          onCancel={() => navigate(ROUTE_PATHS.adminProducts)}
          onSubmit={async (payload) => {
            try {
              await updateProduct.mutateAsync({ id: product.id, payload });
              toast.success('Product photos and details updated on storefront.');
              navigate(ROUTE_PATHS.adminProducts);
            } catch (err) {
              toast.error(err instanceof Error ? err.message : 'Unable to update laptop SKU.');
            }
          }}
        />
      </Card>
    </div>
  );
};
