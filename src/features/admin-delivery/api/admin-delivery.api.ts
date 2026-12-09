import { readMockDb, writeMockDb, type MockDistrictRule, type MockOrder } from '@/mocks/dataStore';

export const adminDeliveryApi = {
  async listDeliveries(): Promise<MockOrder[]> {
    return readMockDb().orders.filter(
      (o) => o.status === 'Out for delivery' || o.status === 'Return to store' || o.status === 'Delivered'
    );
  },

  async listDistrictRules(): Promise<MockDistrictRule[]> {
    return readMockDb().districtRules;
  },

  async updateDistrictFee(payload: { district: string; feeLkr: number; etaDays: string }): Promise<MockDistrictRule[]> {
    const db = readMockDb();
    db.districtRules = db.districtRules.map((r) =>
      r.district === payload.district
        ? { ...r, feeLkr: payload.feeLkr, etaDays: payload.etaDays }
        : r
    );
    db.auditLogs.unshift({
      id: `log-${Date.now()}`,
      timestamp: new Date().toISOString(),
      actor: db.user?.name || 'Nimal Silva',
      role: 'Admin',
      action: 'District Fee Updated',
      detail: `${payload.district} courier charge updated to Rs. ${payload.feeLkr.toLocaleString()} (${payload.etaDays}).`,
    });
    writeMockDb(db);
    return db.districtRules;
  },
};
