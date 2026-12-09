import type { LaptopBrand, LaptopPurpose } from '@/shared/types/common.types';

export interface ProductSpecs {
  processor: string;
  ram: string;
  ramGb: number;
  storage: string;
  graphics: string;
  display: string;
  os: string;
  battery: string;
  connectivity: string;
  ports: string;
  weight: string;
  warranty: string;
}

export interface Product {
  id: string;
  slug: string;
  sku: string;
  brand: LaptopBrand;
  name: string;
  shortSpecs: string;
  priceLkr: number;
  stock: number;
  reserved: number;
  active: boolean;
  purpose: LaptopPurpose[];
  image: string;
  gallery: string[];
  featured?: boolean;
  overview: string;
  serialPrefix: string;
  specs: ProductSpecs;
}

export interface CatalogueFilterParams {
  q?: string;
  brands?: LaptopBrand[];
  purposes?: LaptopPurpose[];
  ramGb?: number[];
  minPrice?: number;
  maxPrice?: number;
  inStockOnly?: boolean;
  sortBy?: 'newest' | 'price-asc' | 'price-desc' | 'name-asc';
  page?: number;
  pageSize?: number;
}
