import { readMockDb, type MockOrder, type MockProduct } from '@/mocks/dataStore';

export interface AdminDashboardSnapshot {
  totalRevenueLkr: number;
  pendingOrdersCount: number;
  outForDeliveryCount: number;
  lowStockProducts: MockProduct[];
  recentOrders: MockOrder[];
  weeklyCodSeries: { day: string; amountLkr: number }[];
}

export const adminDashboardApi = {
  async getSnapshot(): Promise<AdminDashboardSnapshot> {
    const db = readMockDb();
    const totalRevenueLkr = db.orders
      .filter((o) => o.status !== 'Cancelled')
      .reduce((sum, o) => sum + o.totalLkr, 0);

    return {
      totalRevenueLkr,
      pendingOrdersCount: db.orders.filter((o) => o.status === 'Pending' || o.status === 'Confirmed').length,
      outForDeliveryCount: db.orders.filter((o) => o.status === 'Out for delivery').length,
      lowStockProducts: db.products.filter((p) => p.stock <= 3),
      recentOrders: db.orders.slice(0, 6),
      weeklyCodSeries: [
        { day: 'Mon', amountLkr: 549000 },
        { day: 'Tue', amountLkr: 398000 },
        { day: 'Wed', amountLkr: 615750 },
        { day: 'Thu', amountLkr: 389950 },
        { day: 'Fri', amountLkr: 734250 },
        { day: 'Sat', amountLkr: 485000 },
        { day: 'Sun', amountLkr: 200450 },
      ],
    };
  },
};
