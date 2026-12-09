import { readMockDb, writeMockDb, type MockReturn } from '@/mocks/dataStore';

export const returnsApi = {
  async listMyReturns(): Promise<MockReturn[]> {
    return readMockDb().returns;
  },

  async getReturnById(id: string): Promise<MockReturn | null> {
    return readMockDb().returns.find((r) => r.id === id) ?? null;
  },

  async createReturnRequest(payload: {
    orderId: string;
    productName: string;
    reason: string;
    sellerFault: boolean;
  }): Promise<MockReturn> {
    const db = readMockDb();
    const order = db.orders.find((o) => o.id === payload.orderId);
    if (!order) throw new Error('Order not found.');

    const item = order.items.find((i) => i.name === payload.productName) ?? order.items[0];
    const amountLkr = item.unitPriceLkr + (payload.sellerFault ? order.deliveryFeeLkr : 0);

    const record: MockReturn = {
      id: `ret-${Date.now()}`,
      orderId: order.id,
      orderRef: order.ref,
      customerName: order.customerName,
      productName: item.name,
      reason: payload.reason,
      status: 'Awaiting inspection',
      amountLkr,
      includeDeliveryFee: payload.sellerFault,
      createdAt: new Date().toISOString().slice(0, 10),
    };
    db.returns.unshift(record);
    db.auditLogs.unshift({
      id: `log-${Date.now()}`,
      timestamp: new Date().toISOString(),
      actor: db.user?.name || order.customerName,
      role: 'Customer',
      action: 'Return Requested',
      detail: `Return ${record.id} submitted for ${order.ref} (${item.name}).`,
    });
    writeMockDb(db);
    return record;
  },
};
