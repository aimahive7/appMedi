// ============================================================
// Order Types
// ============================================================

export type OrderStatus =
  | 'pending'
  | 'accepted'
  | 'rejected'
  | 'processing'
  | 'packed'
  | 'out_for_delivery'
  | 'delivered'
  | 'cancelled';

export type OrderType = 'purchase' | 'sale' | 'customer_order' | 'salesman_order';

export type PaymentStatus = 'unpaid' | 'partial' | 'paid' | 'overdue' | 'refunded';

export interface OrderItem {
  id: string;
  productId: string;
  productName: string;
  genericName: string;
  manufacturer: string;
  batchNumber: string;
  expiryDate: string;
  hsnCode: string;
  packSize: string;
  quantity: number;
  freeQuantity: number;
  mrp: number;
  rate: number;
  discount: number;
  discountAmount: number;
  gstRate: number;
  gstAmount: number;
  totalAmount: number;
  scheme?: string;
  notes?: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  type: OrderType;
  date: string;
  buyerId: string;
  buyerName: string;
  buyerType: 'retailer' | 'customer' | 'wholesale';
  sellerId: string;
  sellerName: string;
  sellerType: 'wholesale' | 'retailer' | 'manufacturer' | 'super_distributor';
  items: OrderItem[];
  subtotal: number;
  totalDiscount: number;
  totalGst: number;
  totalAmount: number;
  status: OrderStatus;
  paymentStatus: PaymentStatus;
  deliveryStatus: DeliveryStatus;
  prescriptionRequired: boolean;
  prescriptionId?: string;
  salesmanId?: string;
  salesmanName?: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
  timeline: OrderTimelineEvent[];
}

export type DeliveryStatus = 'not_assigned' | 'assigned' | 'picked_up' | 'in_transit' | 'delivered' | 'failed';

export interface OrderTimelineEvent {
  id: string;
  status: OrderStatus;
  message: string;
  timestamp: string;
  userId?: string;
  userName?: string;
}
