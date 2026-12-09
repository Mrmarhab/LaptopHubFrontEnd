export type UserRole = 'CUSTOMER' | 'ADMIN' | 'DELIVERY';

export type LaptopBrand = 'ASUS' | 'Lenovo' | 'HP' | 'Dell' | 'Acer' | 'MSI' | 'Apple';
export type LaptopPurpose = 'Gaming' | 'Business' | 'Student' | 'Creator' | 'Everyday';

export type OrderStatus =
  | 'Pending'
  | 'Confirmed'
  | 'Out for delivery'
  | 'Delivered'
  | 'Return to store'
  | 'Returned'
  | 'Cancelled';

export type ReturnStatus = 'Awaiting inspection' | 'Approved' | 'Refunded' | 'Rejected';

export interface PaginationMeta {
  page: number;
  pageSize: number;
  totalItems: number;
  totalPages: number;
}
