import type { MockAddress, MockDistrictRule, MockOrder } from '@/mocks/dataStore';

export type DeliveryAddress = MockAddress;
export type DistrictFeeRule = MockDistrictRule;
export type PlacedOrder = MockOrder;

export interface CreateAddressPayload {
  label: string;
  recipientName: string;
  phone: string;
  street: string;
  city: string;
  district: string;
  postalCode: string;
  isDefault?: boolean;
}
