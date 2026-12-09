import { readMockDb, writeMockDb, type MockSessionUser } from '@/mocks/dataStore';

export const accountApi = {
  async updateProfile(payload: {
    name: string;
    email: string;
    phone: string;
  }): Promise<MockSessionUser> {
    const db = readMockDb();
    if (!db.user) throw new Error('Not signed in.');
    db.user = {
      ...db.user,
      name: payload.name,
      email: payload.email,
      phone: payload.phone,
    };
    writeMockDb(db);
    return db.user;
  },

  async deleteAddress(addressId: string): Promise<void> {
    const db = readMockDb();
    db.addresses = db.addresses.filter((a) => a.id !== addressId);
    writeMockDb(db);
  },

  async setDefaultAddress(addressId: string): Promise<void> {
    const db = readMockDb();
    db.addresses = db.addresses.map((a) => ({
      ...a,
      isDefault: a.id === addressId,
    }));
    writeMockDb(db);
  },
};
