import { readMockDb, writeMockDb, type MockOrder } from '@/mocks/dataStore';

export const adminOrdersApi = {
  async listOrders(): Promise<MockOrder[]> {
    return readMockDb().orders;
  },

  async getById(id: string): Promise<MockOrder | null> {
    return readMockDb().orders.find((o) => o.id === id) ?? null;
  },

  async confirmOrder(id: string): Promise<MockOrder> {
    const db = readMockDb();
    const order = db.orders.find((o) => o.id === id);
    if (!order) throw new Error('Order not found.');
    order.status = 'Confirmed';
    db.auditLogs.unshift({
      id: `log-${Date.now()}`,
      timestamp: new Date().toISOString(),
      actor: db.user?.name || 'Nimal Silva',
      role: 'Admin',
      action: 'Order Confirmed',
      detail: `Confirmed COD order ${order.ref}; stock reservation retained.`,
    });
    writeMockDb(db);
    return order;
  },

  async shipOrder(payload: { orderId: string; driver: string }): Promise<MockOrder> {
    const db = readMockDb();
    const order = db.orders.find((o) => o.id === payload.orderId);
    if (!order) throw new Error('Order not found.');

    order.status = 'Out for delivery';
    order.assignedDriver = payload.driver;
    order.items = order.items.map((item, idx) => {
      const product = db.products.find((p) => p.id === item.productId);
      const sn = item.serialNumber || `${product?.serialPrefix ?? 'SN-LTH'}-${40100 + idx + Math.floor(Math.random() * 800)}`;
      return { ...item, serialNumber: sn };
    });

    // Deduct physical stock & release reservation at shipment
    db.products = db.products.map((p) => {
      const oi = order.items.find((i) => i.productId === p.id);
      if (!oi) return p;
      db.stockMovements.unshift({
        id: `mov-${Date.now()}-${p.sku}`,
        timestamp: new Date().toISOString(),
        sku: p.sku,
        productName: p.name,
        delta: -oi.quantity,
        reason: `Shipped with order ${order.ref}`,
        actor: db.user?.name || 'Nimal Silva',
      });
      return {
        ...p,
        stock: Math.max(0, p.stock - oi.quantity),
        reserved: Math.max(0, p.reserved - oi.quantity),
      };
    });

    db.auditLogs.unshift({
      id: `log-${Date.now()}`,
      timestamp: new Date().toISOString(),
      actor: db.user?.name || 'Nimal Silva',
      role: 'Admin',
      action: 'Courier Dispatched',
      detail: `Shipped ${order.ref} via ${payload.driver} with assigned hardware serials.`,
    });
    writeMockDb(db);
    return order;
  },

  async cancelOrder(id: string): Promise<MockOrder> {
    const db = readMockDb();
    const order = db.orders.find((o) => o.id === id);
    if (!order) throw new Error('Order not found.');

    order.status = 'Cancelled';
    db.products = db.products.map((p) => {
      const oi = order.items.find((i) => i.productId === p.id);
      if (!oi) return p;
      return { ...p, reserved: Math.max(0, p.reserved - oi.quantity) };
    });
    db.auditLogs.unshift({
      id: `log-${Date.now()}`,
      timestamp: new Date().toISOString(),
      actor: db.user?.name || 'Nimal Silva',
      role: 'Admin',
      action: 'Admin Cancelled Order',
      detail: `Cancelled ${order.ref} and released reserved units.`,
    });
    writeMockDb(db);
    return order;
  },
};
