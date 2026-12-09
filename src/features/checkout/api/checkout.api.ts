import { readMockDb, writeMockDb, type MockOrder } from '@/mocks/dataStore';
import type { CreateAddressPayload, DeliveryAddress, DistrictFeeRule } from '../types/checkout.types';

export const checkoutApi = {
  async getAddresses(): Promise<DeliveryAddress[]> {
    const db = readMockDb();
    return db.addresses;
  },

  async getDistrictRules(): Promise<DistrictFeeRule[]> {
    const db = readMockDb();
    return db.districtRules;
  },

  async addAddress(payload: CreateAddressPayload): Promise<DeliveryAddress> {
    const db = readMockDb();
    const next: DeliveryAddress = {
      id: `addr-${Date.now()}`,
      ...payload,
      isDefault: db.addresses.length === 0 ? true : Boolean(payload.isDefault),
    };
    if (next.isDefault) {
      db.addresses = db.addresses.map((a) => ({ ...a, isDefault: false }));
    }
    db.addresses.push(next);
    writeMockDb(db);
    return next;
  },

  async placeCodOrder(addressId: string): Promise<MockOrder> {
    const db = readMockDb();
    if (!db.user) throw new Error('Sign in required to place an order.');
    if (!db.user.phoneVerified) throw new Error('Verify your mobile number before COD checkout.');
    if (db.cart.length === 0) throw new Error('Your cart is empty.');

    const address = db.addresses.find((a) => a.id === addressId);
    if (!address) throw new Error('Select a valid delivery address.');

    const rule = db.districtRules.find((r) => r.district === address.district);
    const deliveryFeeLkr = rule?.feeLkr ?? 1200;

    const orderItems = db.cart.map((ci) => {
      const product = db.products.find((p) => p.id === ci.productId);
      if (!product || product.stock < ci.quantity) {
        throw new Error(`Insufficient stock for ${product?.name ?? ci.productId}.`);
      }
      return {
        productId: product.id,
        sku: product.sku,
        name: product.name,
        brand: product.brand,
        quantity: ci.quantity,
        unitPriceLkr: product.priceLkr,
      };
    });

    const subtotalLkr = orderItems.reduce((sum, i) => sum + i.unitPriceLkr * i.quantity, 0);
    const totalLkr = subtotalLkr + deliveryFeeLkr;
    const seq = 420 + db.orders.length;

    const order: MockOrder = {
      id: `ord-${Date.now()}`,
      ref: `LTH-2026-0${seq}`,
      createdAt: new Date().toISOString(),
      customerId: db.user.id,
      customerName: address.recipientName,
      customerPhone: address.phone,
      address,
      items: orderItems,
      subtotalLkr,
      deliveryFeeLkr,
      totalLkr,
      status: 'Pending',
      attempts: 0,
    };

    // Reserve stock until shipment
    db.products = db.products.map((p) => {
      const item = orderItems.find((oi) => oi.productId === p.id);
      if (!item) return p;
      return { ...p, reserved: p.reserved + item.quantity };
    });

    db.orders.unshift(order);
    db.cart = [];
    db.auditLogs.unshift({
      id: `log-${Date.now()}`,
      timestamp: new Date().toISOString(),
      actor: db.user.name,
      role: 'Customer',
      action: 'COD Order Placed',
      detail: `Order ${order.ref} submitted for Rs. ${totalLkr.toLocaleString()} (${address.district}).`,
    });
    writeMockDb(db);
    return order;
  },
};
