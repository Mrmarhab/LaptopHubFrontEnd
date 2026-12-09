import { IMAGES, readMockDb, writeMockDb, type MockProduct } from '@/mocks/dataStore';
import type { LaptopBrand, LaptopPurpose } from '@/shared/types/common.types';

export interface SaveProductPayload {
  name: string;
  brand: LaptopBrand;
  sku: string;
  priceLkr: number;
  stock: number;
  purpose: LaptopPurpose[];
  featured?: boolean;
  image?: string;
  gallery?: string[];
  shortSpecs: string;
  overview: string;
  processor: string;
  ram: string;
  ramGb: number;
  storage: string;
  graphics: string;
  display: string;
  os: string;
  warranty: string;
}

export const adminProductsApi = {
  async listAll(): Promise<MockProduct[]> {
    return readMockDb().products;
  },

  async getById(id: string): Promise<MockProduct | null> {
    return readMockDb().products.find((p) => p.id === id) ?? null;
  },

  async create(payload: SaveProductPayload): Promise<MockProduct> {
    const db = readMockDb();
    const id = payload.name.toLowerCase().replace(/[^a-z0-9]+/g, '-') + `-${Date.now()}`;
    const primaryImage = payload.image?.trim() || payload.gallery?.[0] || IMAGES.dellXps;
    const gallery =
      payload.gallery && payload.gallery.length > 0
        ? payload.gallery
        : [primaryImage];

    const created: MockProduct = {
      id,
      slug: id,
      sku: payload.sku,
      brand: payload.brand,
      name: payload.name,
      shortSpecs: payload.shortSpecs,
      priceLkr: payload.priceLkr,
      stock: payload.stock,
      reserved: 0,
      active: true,
      featured: payload.featured ?? true,
      purpose: payload.purpose.length > 0 ? payload.purpose : ['Business'],
      image: primaryImage,
      gallery,
      overview: payload.overview,
      serialPrefix: `SN-${payload.brand.slice(0, 3).toUpperCase()}`,
      specs: {
        processor: payload.processor,
        ram: payload.ram,
        ramGb: payload.ramGb,
        storage: payload.storage,
        graphics: payload.graphics,
        display: payload.display,
        os: payload.os,
        battery: '65Wh Li-ion',
        connectivity: 'Wi-Fi 6E, Bluetooth 5.3',
        ports: '2× USB-C, 2× USB-A, HDMI 2.1',
        weight: '1.65 kg',
        warranty: payload.warranty,
      },
    };
    db.products.unshift(created);
    db.auditLogs.unshift({
      id: `log-${Date.now()}`,
      timestamp: new Date().toISOString(),
      actor: db.user?.name || 'Admin',
      role: 'Admin',
      action: 'Product Created',
      detail: `Created ${created.brand} ${created.name} (${created.sku}) at Rs. ${created.priceLkr.toLocaleString()}.`,
    });
    writeMockDb(db);
    return created;
  },

  async update(
    id: string,
    payload: Partial<SaveProductPayload> & { active?: boolean }
  ): Promise<MockProduct> {
    const db = readMockDb();
    const existing = db.products.find((p) => p.id === id);
    if (!existing) throw new Error('Product not found.');

    const nextGallery =
      payload.gallery !== undefined ? payload.gallery : existing.gallery;
    const nextImage =
      payload.image !== undefined
        ? payload.image || nextGallery[0] || ''
        : existing.image;

    const updated: MockProduct = {
      ...existing,
      name: payload.name ?? existing.name,
      brand: payload.brand ?? existing.brand,
      sku: payload.sku ?? existing.sku,
      priceLkr: payload.priceLkr ?? existing.priceLkr,
      stock: payload.stock ?? existing.stock,
      shortSpecs: payload.shortSpecs ?? existing.shortSpecs,
      overview: payload.overview ?? existing.overview,
      purpose: payload.purpose ?? existing.purpose,
      featured: payload.featured ?? existing.featured,
      image: nextImage,
      gallery: nextGallery.length > 0 ? nextGallery : nextImage ? [nextImage] : [],
      active: payload.active ?? existing.active,
      specs: {
        ...existing.specs,
        processor: payload.processor ?? existing.specs.processor,
        ram: payload.ram ?? existing.specs.ram,
        ramGb: payload.ramGb ?? existing.specs.ramGb,
        storage: payload.storage ?? existing.specs.storage,
        graphics: payload.graphics ?? existing.specs.graphics,
        display: payload.display ?? existing.specs.display,
        os: payload.os ?? existing.specs.os,
        warranty: payload.warranty ?? existing.specs.warranty,
      },
    };
    db.products = db.products.map((p) => (p.id === id ? updated : p));
    db.auditLogs.unshift({
      id: `log-${Date.now()}`,
      timestamp: new Date().toISOString(),
      actor: db.user?.name || 'Admin',
      role: 'Admin',
      action: 'Product Updated',
      detail: `Updated ${updated.brand} ${updated.name} (${updated.sku}).`,
    });
    writeMockDb(db);
    return updated;
  },

  async toggleActive(id: string): Promise<MockProduct> {
    const db = readMockDb();
    const existing = db.products.find((p) => p.id === id);
    if (!existing) throw new Error('Product not found.');
    return adminProductsApi.update(id, { active: !existing.active });
  },

  async toggleFeatured(id: string): Promise<MockProduct> {
    const db = readMockDb();
    const existing = db.products.find((p) => p.id === id);
    if (!existing) throw new Error('Product not found.');
    return adminProductsApi.update(id, { featured: !existing.featured });
  },
};
