import { readMockDb, writeMockDb, type MockProduct, type MockStockMovement } from '@/mocks/dataStore';

export const adminInventoryApi = {
  async listInventory(): Promise<MockProduct[]> {
    return readMockDb().products;
  },

  async listMovements(): Promise<MockStockMovement[]> {
    return readMockDb().stockMovements;
  },

  async adjustStock(payload: { productId: string; delta: number; reason: string }): Promise<MockProduct> {
    if (!Number.isInteger(payload.delta) || payload.delta === 0) {
      throw new Error('Adjustment delta must be a non-zero integer.');
    }
    const db = readMockDb();
    const product = db.products.find((p) => p.id === payload.productId);
    if (!product) throw new Error('Product not found.');

    const nextStock = product.stock + payload.delta;
    if (nextStock < 0) {
      throw new Error('Stock cannot drop below zero.');
    }

    product.stock = nextStock;
    db.stockMovements.unshift({
      id: `mov-${Date.now()}`,
      timestamp: new Date().toISOString(),
      sku: product.sku,
      productName: product.name,
      delta: payload.delta,
      reason: payload.reason,
      actor: db.user?.name || 'Nimal Silva',
    });
    db.auditLogs.unshift({
      id: `log-${Date.now()}`,
      timestamp: new Date().toISOString(),
      actor: db.user?.name || 'Nimal Silva',
      role: 'Admin',
      action: 'Stock Adjusted',
      detail: `${product.sku} (${payload.delta > 0 ? `+${payload.delta}` : payload.delta}): ${payload.reason}`,
    });
    writeMockDb(db);
    return product;
  },
};
