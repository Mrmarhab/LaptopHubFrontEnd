import { readMockDb, writeMockDb } from '@/mocks/dataStore';
import { authTransport } from '@/shared/api/authTransport';
import type { AuthUser, LoginPayload, RegisterPayload } from '../types/auth.types';

export const authApi = {
  async getCurrentSession(): Promise<AuthUser | null> {
    const db = readMockDb();
    return db.user;
  },

  async login(payload: LoginPayload): Promise<AuthUser> {
    const db = readMockDb();
    const user: AuthUser = {
      id: 'usr-kasun',
      name: payload.email.split('@')[0] || 'Kasun Perera',
      email: payload.email,
      phone: '+94771234567',
      phoneVerified: true,
      role: payload.email.includes('delivery')
        ? 'DELIVERY'
        : payload.email.includes('admin')
        ? 'ADMIN'
        : 'ADMIN',
      mfaEnabled: true,
    };
    db.user = user;
    writeMockDb(db);
    authTransport.setAccessToken('session-active');
    return user;
  },

  async register(payload: RegisterPayload): Promise<AuthUser> {
    const db = readMockDb();
    const user: AuthUser = {
      id: `usr-${Date.now()}`,
      name: payload.name,
      email: payload.email,
      phone: payload.phone,
      phoneVerified: false,
      role: 'CUSTOMER',
      mfaEnabled: false,
    };
    db.user = user;
    writeMockDb(db);
    authTransport.setAccessToken('session-active');
    return user;
  },

  async verifyPhone(otp: string): Promise<AuthUser> {
    if (!/^\d{6}$/.test(otp)) {
      throw new Error('Invalid 6-digit verification code.');
    }
    const db = readMockDb();
    if (!db.user) throw new Error('No active session.');
    db.user = { ...db.user, phoneVerified: true };
    writeMockDb(db);
    return db.user;
  },

  async logout(): Promise<void> {
    const db = readMockDb();
    db.user = null;
    writeMockDb(db);
    authTransport.clearSession();
  },
};
