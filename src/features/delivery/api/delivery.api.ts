import { readMockDb, writeMockDb, type MockOrder } from '@/mocks/dataStore';

export const deliveryApi = {
  async listAssigned(): Promise<MockOrder[]> {
    const db = readMockDb();
    return db.orders.filter(
      (o) =>
        o.status === 'Out for delivery' ||
        o.status === 'Return to store' ||
        (o.status === 'Delivered' && o.assignedDriver)
    );
  },

  async getById(id: string): Promise<MockOrder | null> {
    return readMockDb().orders.find((o) => o.id === id) ?? null;
  },

  async markDelivered(orderId: string): Promise<MockOrder> {
    const db = readMockDb();
    const order = db.orders.find((o) => o.id === orderId);
    if (!order) throw new Error('Delivery task not found.');

    order.status = 'Delivered';
    order.deliveredAt = new Date().toISOString();
    db.auditLogs.unshift({
      id: `log-${Date.now()}`,
      timestamp: new Date().toISOString(),
      actor: order.assignedDriver || 'R. Fernando',
      role: 'Delivery',
      action: 'COD Collected & Delivered',
      detail: `Collected Rs. ${order.totalLkr.toLocaleString()} in cash for ${order.ref}.`,
    });
    writeMockDb(db);
    return order;
  },

  async recordFailedAttempt(payload: { orderId: string; reason: string }): Promise<MockOrder> {
    const db = readMockDb();
    const order = db.orders.find((o) => o.id === payload.orderId);
    if (!order) throw new Error('Delivery task not found.');

    order.attempts = Math.min(3, order.attempts + 1);
    order.lastAttemptNote = payload.reason;

    if (order.attempts >= 3) {
      order.status = 'Return to store';
    }

    db.auditLogs.unshift({
      id: `log-${Date.now()}`,
      timestamp: new Date().toISOString(),
      actor: order.assignedDriver || 'R. Fernando',
      role: 'Delivery',
      action: order.attempts >= 3 ? '3rd Attempt Failed' : `Delivery Attempt #${order.attempts} Failed`,
      detail: `${order.ref}: ${payload.reason}`,
    });
    writeMockDb(db);
    return order;
  },
};
