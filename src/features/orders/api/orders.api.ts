import { readMockDb, writeMockDb, type MockOrder } from '@/mocks/dataStore';

export const ordersApi = {
  async listMyOrders(): Promise<MockOrder[]> {
    const db = readMockDb();
    return db.orders;
  },

  async getOrderById(id: string): Promise<MockOrder | null> {
    const db = readMockDb();
    return db.orders.find((o) => o.id === id) ?? null;
  },

  async cancelOrder(id: string): Promise<MockOrder> {
    const db = readMockDb();
    const order = db.orders.find((o) => o.id === id);
    if (!order) throw new Error('Order not found.');
    if (order.status !== 'Pending' && order.status !== 'Confirmed') {
      throw new Error('Only pending or confirmed orders can be cancelled.');
    }

    order.status = 'Cancelled';
    db.products = db.products.map((p) => {
      const oi = order.items.find((i) => i.productId === p.id);
      if (!oi) return p;
      return { ...p, reserved: Math.max(0, p.reserved - oi.quantity) };
    });
    db.auditLogs.unshift({
      id: `log-${Date.now()}`,
      timestamp: new Date().toISOString(),
      actor: db.user?.name || order.customerName,
      role: 'Customer',
      action: 'Order Cancelled',
      detail: `Customer cancelled order ${order.ref}; reserved stock released.`,
    });
    writeMockDb(db);
    return order;
  },
};
