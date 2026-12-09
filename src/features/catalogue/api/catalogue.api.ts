import { readMockDb } from '@/mocks/dataStore';
import { CATALOGUE_PAGE_SIZE } from '@/shared/config/constants';
import type { PaginatedResponse } from '@/shared/api/apiTypes';
import type { CatalogueFilterParams, Product } from '../types/catalogue.types';

export const catalogueApi = {
  async listProducts(params: CatalogueFilterParams = {}): Promise<PaginatedResponse<Product>> {
    const db = readMockDb();
    const q = params.q?.trim().toLowerCase() || '';

    let items = db.products.filter((p) => {
      if (!p.active) return false;
      if (q) {
        const hay = `${p.brand} ${p.name} ${p.shortSpecs} ${p.specs.processor} ${p.specs.graphics}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      if (params.brands?.length && !params.brands.includes(p.brand)) return false;
      if (params.purposes?.length && !params.purposes.some((pu) => p.purpose.includes(pu))) {
        return false;
      }
      if (params.ramGb?.length && !params.ramGb.includes(p.specs.ramGb)) return false;
      if (params.minPrice !== undefined && p.priceLkr < params.minPrice) return false;
      if (params.maxPrice !== undefined && p.priceLkr > params.maxPrice) return false;
      if (params.inStockOnly && p.stock <= 0) return false;
      return true;
    });

    if (params.sortBy === 'price-asc') {
      items = [...items].sort((a, b) => a.priceLkr - b.priceLkr);
    } else if (params.sortBy === 'price-desc') {
      items = [...items].sort((a, b) => b.priceLkr - a.priceLkr);
    } else if (params.sortBy === 'name-asc') {
      items = [...items].sort((a, b) => a.name.localeCompare(b.name));
    }

    const pageSize = params.pageSize ?? CATALOGUE_PAGE_SIZE;
    const totalItems = items.length;
    const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
    const page = Math.min(Math.max(1, params.page ?? 1), totalPages);
    const pagedItems = items.slice((page - 1) * pageSize, page * pageSize);

    return {
      items: pagedItems,
      meta: { page, pageSize, totalItems, totalPages },
    };
  },

  async listAllProducts(): Promise<Product[]> {
    const db = readMockDb();
    return db.products.filter((p) => p.active);
  },

  async getProductBySlugOrId(slugOrId: string): Promise<Product | null> {
    const db = readMockDb();
    return (
      db.products.find((p) => p.slug === slugOrId || p.id === slugOrId) ?? null
    );
  },
};
