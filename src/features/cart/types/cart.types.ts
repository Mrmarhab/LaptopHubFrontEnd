import type { Product } from '@/features/catalogue/types/catalogue.types';

export interface CartLineItem {
  productId: string;
  quantity: number;
  product: Product;
}

export interface CartSummaryData {
  items: CartLineItem[];
  totalCount: number;
  subtotalLkr: number;
}
