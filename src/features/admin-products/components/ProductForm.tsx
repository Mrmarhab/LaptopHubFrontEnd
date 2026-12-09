import React, { useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import type { MockProduct } from '@/mocks/dataStore';
import { BRANDS, PURPOSES } from '@/shared/config/constants';
import type { LaptopBrand, LaptopPurpose } from '@/shared/types/common.types';
import { Button } from '@/shared/ui/Button';
import { FormField } from '@/shared/ui/FormField';
import { Input } from '@/shared/ui/Input';
import { Select } from '@/shared/ui/Select';
import type { SaveProductPayload } from '../api/admin-products.api';
import { ProductImageUploader } from './ProductImageUploader';

const productSchema = z.object({
  name: z.string().trim().min(2).max(200),
  brand: z.enum(['ASUS', 'Lenovo', 'Apple', 'Dell', 'HP', 'Acer', 'MSI']),
  sku: z.string().trim().min(3),
  priceLkr: z.coerce.number().nonnegative(),
  stock: z.coerce.number().int().nonnegative(),
  shortSpecs: z.string().trim().min(5),
  overview: z.string().trim().min(10),
  processor: z.string().trim().min(3),
  ram: z.string().trim().min(2),
  ramGb: z.coerce.number().int().positive(),
  storage: z.string().trim().min(2),
  graphics: z.string().trim().min(2),
  display: z.string().trim().min(2),
  os: z.string().trim().min(2),
  warranty: z.string().trim().min(2),
});

type ProductFormValues = z.infer<typeof productSchema>;

interface ProductFormProps {
  initial?: MockProduct;
  isSubmitting?: boolean;
  onSubmit: (payload: SaveProductPayload) => Promise<void>;
  onCancel: () => void;
}

export const ProductForm: React.FC<ProductFormProps> = ({
  initial,
  isSubmitting,
  onSubmit,
  onCancel,
}) => {
  const initialGallery =
    initial?.gallery && initial.gallery.length > 0
      ? initial.gallery
      : initial?.image
        ? [initial.image]
        : [];

  const [primaryImage, setPrimaryImage] = useState<string>(
    initial?.image ?? initialGallery[0] ?? ''
  );
  const [gallery, setGallery] = useState<string[]>(initialGallery);
  const [featured, setFeatured] = useState<boolean>(initial?.featured ?? true);
  const [purposes, setPurposes] = useState<LaptopPurpose[]>(
    initial?.purpose && initial.purpose.length > 0 ? initial.purpose : ['Business']
  );

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<ProductFormValues>({
    resolver: zodResolver(productSchema) as never,
    defaultValues: initial
      ? {
          name: initial.name,
          brand: initial.brand,
          sku: initial.sku,
          priceLkr: initial.priceLkr,
          stock: initial.stock,
          shortSpecs: initial.shortSpecs,
          overview: initial.overview,
          processor: initial.specs.processor,
          ram: initial.specs.ram,
          ramGb: initial.specs.ramGb,
          storage: initial.specs.storage,
          graphics: initial.specs.graphics,
          display: initial.specs.display,
          os: initial.specs.os,
          warranty: initial.specs.warranty,
        }
      : {
          brand: 'ASUS',
          ramGb: 16,
          os: 'Windows 11 Home 64-bit',
          warranty: '2-Year Official Sri Lanka Warranty',
        },
  });

  const liveName = watch('name') || initial?.name || 'Laptop';

  const togglePurpose = (p: LaptopPurpose) => {
    setPurposes((prev) =>
      prev.includes(p)
        ? prev.length > 1
          ? prev.filter((item) => item !== p)
          : prev
        : [...prev, p]
    );
  };

  return (
    <form
      onSubmit={handleSubmit((v) =>
        onSubmit({
          ...v,
          brand: v.brand as LaptopBrand,
          purpose: purposes,
          featured,
          image: primaryImage,
          gallery,
        })
      )}
      className="grid grid-cols-1 md:grid-cols-2 gap-4"
    >
      <div className="md:col-span-2">
        <ProductImageUploader
          images={gallery}
          primaryImage={primaryImage}
          productName={liveName}
          onChange={(nextPrimary, nextGallery) => {
            setPrimaryImage(nextPrimary);
            setGallery(nextGallery);
          }}
        />
      </div>

      <FormField id="prod-name" label="Model Name" error={errors.name?.message}>
        <Input id="prod-name" error={errors.name?.message} {...register('name')} />
      </FormField>

      <FormField id="prod-brand" label="Brand" error={errors.brand?.message}>
        <Select id="prod-brand" {...register('brand')}>
          {BRANDS.map((b) => (
            <option key={b} value={b}>
              {b}
            </option>
          ))}
        </Select>
      </FormField>

      <FormField id="prod-sku" label="SKU Code" error={errors.sku?.message}>
        <Input id="prod-sku" className="font-mono" error={errors.sku?.message} {...register('sku')} />
      </FormField>

      <FormField id="prod-price" label="Price (LKR, tax inclusive)" error={errors.priceLkr?.message}>
        <Input id="prod-price" type="number" error={errors.priceLkr?.message} {...register('priceLkr')} />
      </FormField>

      <FormField id="prod-stock" label="Initial / Available Stock" error={errors.stock?.message}>
        <Input id="prod-stock" type="number" error={errors.stock?.message} {...register('stock')} />
      </FormField>

      <FormField id="prod-short" label="Short Spec Summary" error={errors.shortSpecs?.message}>
        <Input id="prod-short" error={errors.shortSpecs?.message} {...register('shortSpecs')} />
      </FormField>

      <div className="md:col-span-2 flex flex-col gap-3 rounded-xl border border-border-subtle bg-surface-subtle/40 p-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="text-sm font-semibold text-navy block">Storefront Category Tags</span>
            <span className="text-xs text-muted">Used in public catalogue &ldquo;Shop by Purpose&rdquo; filters</span>
          </div>
          <label className="inline-flex items-center gap-2 text-sm font-medium text-navy cursor-pointer select-none">
            <input
              type="checkbox"
              checked={featured}
              onChange={(e) => setFeatured(e.target.checked)}
              className="w-4 h-4 rounded border-border accent-primary cursor-pointer"
            />
            Feature on Home storefront
          </label>
        </div>

        <div className="flex flex-wrap gap-2">
          {PURPOSES.map((p) => {
            const active = purposes.includes(p);
            return (
              <label
                key={p}
                className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border text-xs font-semibold cursor-pointer transition-colors ${
                  active
                    ? 'bg-primary-tint border-primary text-primary'
                    : 'bg-surface border-border text-muted hover:text-navy'
                }`}
              >
                <input
                  type="checkbox"
                  checked={active}
                  onChange={() => togglePurpose(p)}
                  className="sr-only"
                />
                {p}
              </label>
            );
          })}
        </div>
      </div>

      <div className="md:col-span-2">
        <FormField id="prod-overview" label="Product Overview" error={errors.overview?.message}>
          <textarea
            id="prod-overview"
            rows={3}
            className="w-full rounded-lg border border-border bg-surface text-navy text-sm p-3 focus:outline-none focus:ring-2 focus:ring-primary/20"
            {...register('overview')}
          />
        </FormField>
      </div>

      <FormField id="prod-cpu" label="Processor" error={errors.processor?.message}>
        <Input id="prod-cpu" error={errors.processor?.message} {...register('processor')} />
      </FormField>
      <FormField id="prod-ram" label="RAM Label" error={errors.ram?.message}>
        <Input id="prod-ram" error={errors.ram?.message} {...register('ram')} />
      </FormField>
      <FormField id="prod-ramgb" label="RAM (GB integer)" error={errors.ramGb?.message}>
        <Input id="prod-ramgb" type="number" error={errors.ramGb?.message} {...register('ramGb')} />
      </FormField>
      <FormField id="prod-storage" label="Storage" error={errors.storage?.message}>
        <Input id="prod-storage" error={errors.storage?.message} {...register('storage')} />
      </FormField>
      <FormField id="prod-gpu" label="Graphics" error={errors.graphics?.message}>
        <Input id="prod-gpu" error={errors.graphics?.message} {...register('graphics')} />
      </FormField>
      <FormField id="prod-display" label="Display" error={errors.display?.message}>
        <Input id="prod-display" error={errors.display?.message} {...register('display')} />
      </FormField>
      <FormField id="prod-os" label="Operating System" error={errors.os?.message}>
        <Input id="prod-os" error={errors.os?.message} {...register('os')} />
      </FormField>
      <FormField id="prod-warranty" label="Warranty" error={errors.warranty?.message}>
        <Input id="prod-warranty" error={errors.warranty?.message} {...register('warranty')} />
      </FormField>

      <div className="md:col-span-2 flex justify-end gap-3 pt-4 border-t border-border-subtle">
        <Button variant="outline" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" loading={isSubmitting}>
          Save Laptop SKU
        </Button>
      </div>
    </form>
  );
};
