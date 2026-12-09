import { readMockDb, writeMockDb, type MockReturn } from '@/mocks/dataStore';
import type { ReturnStatus } from '@/shared/types/common.types';

export const adminReturnsApi = {
  async listReturns(): Promise<MockReturn[]> {
    return readMockDb().returns;
  },

  async getById(id: string): Promise<MockReturn | null> {
    return readMockDb().returns.find((r) => r.id === id) ?? null;
  },

  async updateStatus(payload: { id: string; status: ReturnStatus }): Promise<MockReturn> {
    const db = readMockDb();
    const record = db.returns.find((r) => r.id === payload.id);
    if (!record) throw new Error('Return not found.');

    record.status = payload.status;
    db.auditLogs.unshift({
      id: `log-${Date.now()}`,
      timestamp: new Date().toISOString(),
      actor: db.user?.name || 'Nimal Silva',
      role: 'Admin',
      action: `Return ${payload.status}`,
      detail: `Return ${record.orderRef} (${record.productName}) marked ${payload.status}.`,
    });
    writeMockDb(db);
    return record;
  },
};
