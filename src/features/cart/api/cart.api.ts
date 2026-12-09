import { readMockDb, writeMockDb } from '@/mocks/dataStore';
import type { CartLineItem, CartSummaryData } from '../types/cart.types';

export const cartApi = {
  async getCart(): Promise<CartSummaryData> {
    const db = readMockDb();
    if (!db.user) {
      return { items: [], totalCount: 0, subtotalLkr: 0 };
    }
    const items: CartLineItem[] = db.cart
      .map((ci) => {
        const product = db.products.find((p) => p.id === ci.productId);
        return product ? { productId: ci.productId, quantity: ci.quantity, product } : null;
      })
      .filter((x): x is CartLineItem => Boolean(x));

    const totalCount = items.reduce((sum, i) => sum + i.quantity, 0);
    const subtotalLkr = items.reduce((sum, i) => sum + i.product.priceLkr * i.quantity, 0);
    return { items, totalCount, subtotalLkr };
  },

  async addItem(payload: { productId: string; quantity: number }): Promise<CartSummaryData> {
    const db = readMockDb();
    if (!db.user) throw new Error('Sign in required to add items to cart.');
    const product = db.products.find((p) => p.id === payload.productId);
    if (!product || product.stock <= 0) {
      throw new Error('This laptop is currently out of stock.');
    }

    const existing = db.cart.find((c) => c.productId === payload.productId);
    const nextQty = Math.min(product.stock, (existing?.quantity ?? 0) + payload.quantity);
    if (existing && existing.quantity >= product.stock) {
      throw new Error(`Only ${product.stock} units available in stock.`);
    }

    if (existing) {
      existing.quantity = nextQty;
    } else {
      db.cart.push({ productId: payload.productId, quantity: nextQty });
    }
    writeMockDb(db);
    return cartApi.getCart();
  },

  async updateQuantity(payload: { productId: string; quantity: number }): Promise<CartSummaryData> {
    const db = readMockDb();
    const product = db.products.find((p) => p.id === payload.productId);
    if (!product) throw new Error('Product not found.');

    if (payload.quantity <= 0) {
      db.cart = db.cart.filter((c) => c.productId !== payload.productId);
    } else {
      const clamped = Math.min(product.stock, payload.quantity);
      db.cart = db.cart.map((c) =>
        c.productId === payload.productId ? { ...c, quantity: clamped } : c
      );
    }
    writeMockDb(db);
    return cartApi.getCart();
  },

  async removeItem(productId: string): Promise<CartSummaryData> {
    const db = readMockDb();
    db.cart = db.cart.filter((c) => c.productId !== productId);
    writeMockDb(db);
    return cartApi.getCart();
  },
};
