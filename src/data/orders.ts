import type { Order } from '@/types/order';

export const mockOrders: Order[] = [
  {
    id: 'ord-001', orderNumber: 'WS-2608-001', type: 'sale', date: '2026-08-12T09:30:00Z',
    buyerId: 'rt-001', buyerName: 'HealthPlus Medical Store', buyerType: 'retailer',
    sellerId: 'ws-001', sellerName: 'MediDistro Wholesale', sellerType: 'wholesale',
    items: [
      { id: 'oi-001', productId: 'med-001', productName: 'Amoxicillin 500mg', genericName: 'Amoxicillin', manufacturer: 'Mankind Pharma', batchNumber: 'MK-A500-2601', expiryDate: '2027-06-30', hsnCode: '30041090', packSize: '10 Caps', quantity: 50, freeQuantity: 5, mrp: 125, rate: 85, discount: 10, discountAmount: 425, gstRate: 12, gstAmount: 459, totalAmount: 4284, scheme: '10+1' },
      { id: 'oi-002', productId: 'med-002', productName: 'Paracetamol 650mg', genericName: 'Paracetamol', manufacturer: 'Micro Labs', batchNumber: 'ML-P650-2603', expiryDate: '2028-03-31', hsnCode: '30049099', packSize: '15 Tabs', quantity: 100, freeQuantity: 10, mrp: 35, rate: 22, discount: 5, discountAmount: 110, gstRate: 12, gstAmount: 224.4, totalAmount: 2094.4, scheme: '10+1' },
    ],
    subtotal: 6400, totalDiscount: 535, totalGst: 683.4, totalAmount: 6378.4,
    status: 'processing', paymentStatus: 'unpaid', deliveryStatus: 'not_assigned',
    prescriptionRequired: false, salesmanId: 'sm-001', salesmanName: 'Rajesh Gowda',
    createdAt: '2026-08-12T09:30:00Z', updatedAt: '2026-08-12T10:15:00Z',
    timeline: [
      { id: 'tl-001', status: 'pending', message: 'Order placed by Salesman Rajesh Gowda', timestamp: '2026-08-12T09:30:00Z', userName: 'Rajesh Gowda' },
      { id: 'tl-002', status: 'accepted', message: 'Order accepted by wholesale manager', timestamp: '2026-08-12T09:45:00Z', userName: 'Admin' },
      { id: 'tl-003', status: 'processing', message: 'Order is being processed', timestamp: '2026-08-12T10:15:00Z', userName: 'Admin' },
    ],
  },
  {
    id: 'ord-002', orderNumber: 'WS-2608-002', type: 'sale', date: '2026-08-12T10:00:00Z',
    buyerId: 'rt-003', buyerName: 'Apollo Pharmacy - Jayanagar', buyerType: 'retailer',
    sellerId: 'ws-001', sellerName: 'MediDistro Wholesale', sellerType: 'wholesale',
    items: [
      { id: 'oi-003', productId: 'med-005', productName: 'Omeprazole 20mg', genericName: 'Omeprazole', manufacturer: 'Dr. Reddy\'s', batchNumber: 'DR-O20-2605', expiryDate: '2027-12-31', hsnCode: '30049099', packSize: '10 Caps', quantity: 30, freeQuantity: 3, mrp: 95, rate: 62, discount: 8, discountAmount: 148.8, gstRate: 12, gstAmount: 198.1, totalAmount: 1860, scheme: '10+1' },
    ],
    subtotal: 1860, totalDiscount: 148.8, totalGst: 198.1, totalAmount: 1909.3,
    status: 'packed', paymentStatus: 'unpaid', deliveryStatus: 'assigned',
    prescriptionRequired: false, salesmanId: 'sm-002', salesmanName: 'Manoj Kumar',
    createdAt: '2026-08-12T10:00:00Z', updatedAt: '2026-08-12T11:30:00Z',
    timeline: [
      { id: 'tl-004', status: 'pending', message: 'Order placed by Salesman Manoj Kumar', timestamp: '2026-08-12T10:00:00Z' },
      { id: 'tl-005', status: 'accepted', message: 'Order accepted', timestamp: '2026-08-12T10:20:00Z' },
      { id: 'tl-006', status: 'processing', message: 'Picking items from warehouse', timestamp: '2026-08-12T10:45:00Z' },
      { id: 'tl-007', status: 'packed', message: 'Order packed and ready for dispatch', timestamp: '2026-08-12T11:30:00Z' },
    ],
  },
  {
    id: 'ord-003', orderNumber: 'WS-2608-003', type: 'sale', date: '2026-08-11T14:00:00Z',
    buyerId: 'rt-005', buyerName: 'Sai Medical & General', buyerType: 'retailer',
    sellerId: 'ws-001', sellerName: 'MediDistro Wholesale', sellerType: 'wholesale',
    items: [
      { id: 'oi-004', productId: 'med-008', productName: 'Pantoprazole 40mg', genericName: 'Pantoprazole', manufacturer: 'Alkem Labs', batchNumber: 'AL-P40-2604', expiryDate: '2027-09-30', hsnCode: '30049099', packSize: '10 Tabs', quantity: 40, freeQuantity: 4, mrp: 110, rate: 72, discount: 10, discountAmount: 288, gstRate: 12, gstAmount: 311.04, totalAmount: 2903.04 },
    ],
    subtotal: 2880, totalDiscount: 288, totalGst: 311.04, totalAmount: 2903.04,
    status: 'delivered', paymentStatus: 'paid', deliveryStatus: 'delivered',
    prescriptionRequired: false, salesmanId: 'sm-003', salesmanName: 'Sunil Reddy',
    createdAt: '2026-08-11T14:00:00Z', updatedAt: '2026-08-11T18:30:00Z',
    timeline: [
      { id: 'tl-008', status: 'pending', message: 'Order placed', timestamp: '2026-08-11T14:00:00Z' },
      { id: 'tl-009', status: 'accepted', message: 'Order accepted', timestamp: '2026-08-11T14:15:00Z' },
      { id: 'tl-010', status: 'processing', message: 'Processing', timestamp: '2026-08-11T14:45:00Z' },
      { id: 'tl-011', status: 'packed', message: 'Packed', timestamp: '2026-08-11T15:30:00Z' },
      { id: 'tl-012', status: 'out_for_delivery', message: 'Out for delivery', timestamp: '2026-08-11T16:00:00Z' },
      { id: 'tl-013', status: 'delivered', message: 'Delivered successfully', timestamp: '2026-08-11T18:30:00Z' },
    ],
  },
  {
    id: 'ord-004', orderNumber: 'RT-2608-001', type: 'customer_order', date: '2026-08-12T11:00:00Z',
    buyerId: 'cust-001', buyerName: 'Arun Kumar', buyerType: 'customer',
    sellerId: 'rt-001', sellerName: 'HealthPlus Medical Store', sellerType: 'retailer',
    items: [
      { id: 'oi-005', productId: 'med-002', productName: 'Paracetamol 650mg', genericName: 'Paracetamol', manufacturer: 'Micro Labs', batchNumber: 'ML-P650-2603', expiryDate: '2028-03-31', hsnCode: '30049099', packSize: '15 Tabs', quantity: 2, freeQuantity: 0, mrp: 35, rate: 35, discount: 0, discountAmount: 0, gstRate: 12, gstAmount: 7.5, totalAmount: 70 },
      { id: 'oi-006', productId: 'med-009', productName: 'Cough Syrup', genericName: 'Dextromethorphan', manufacturer: 'Johnson & Johnson', batchNumber: 'JJ-CS-2606', expiryDate: '2028-06-30', hsnCode: '30049011', packSize: '100ml', quantity: 1, freeQuantity: 0, mrp: 120, rate: 120, discount: 0, discountAmount: 0, gstRate: 12, gstAmount: 12.86, totalAmount: 120 },
    ],
    subtotal: 190, totalDiscount: 0, totalGst: 20.36, totalAmount: 190,
    status: 'pending', paymentStatus: 'unpaid', deliveryStatus: 'not_assigned',
    prescriptionRequired: false,
    createdAt: '2026-08-12T11:00:00Z', updatedAt: '2026-08-12T11:00:00Z',
    timeline: [
      { id: 'tl-014', status: 'pending', message: 'Order placed by customer via app', timestamp: '2026-08-12T11:00:00Z', userName: 'Arun Kumar' },
    ],
  },
  {
    id: 'ord-005', orderNumber: 'RT-2608-002', type: 'customer_order', date: '2026-08-12T08:30:00Z',
    buyerId: 'cust-003', buyerName: 'Mohammed Ismail', buyerType: 'customer',
    sellerId: 'rt-003', sellerName: 'Apollo Pharmacy - Jayanagar', sellerType: 'retailer',
    items: [
      { id: 'oi-007', productId: 'med-006', productName: 'Metformin 500mg', genericName: 'Metformin', manufacturer: 'USV Pvt Ltd', batchNumber: 'USV-M500-2601', expiryDate: '2027-08-31', hsnCode: '30049099', packSize: '20 Tabs', quantity: 3, freeQuantity: 0, mrp: 45, rate: 45, discount: 0, discountAmount: 0, gstRate: 12, gstAmount: 14.46, totalAmount: 135, notes: 'Regular monthly order' },
    ],
    subtotal: 135, totalDiscount: 0, totalGst: 14.46, totalAmount: 135,
    status: 'accepted', paymentStatus: 'unpaid', deliveryStatus: 'not_assigned',
    prescriptionRequired: true, prescriptionId: 'presc-001',
    createdAt: '2026-08-12T08:30:00Z', updatedAt: '2026-08-12T09:00:00Z',
    timeline: [
      { id: 'tl-015', status: 'pending', message: 'Order placed with prescription', timestamp: '2026-08-12T08:30:00Z' },
      { id: 'tl-016', status: 'accepted', message: 'Prescription verified and order accepted', timestamp: '2026-08-12T09:00:00Z' },
    ],
  },
  {
    id: 'ord-006', orderNumber: 'WS-2607-045', type: 'purchase', date: '2026-07-28T10:00:00Z',
    buyerId: 'ws-001', buyerName: 'MediDistro Wholesale', buyerType: 'wholesale',
    sellerId: 'mfg-001', sellerName: 'Cipla Ltd', sellerType: 'manufacturer',
    items: [
      { id: 'oi-008', productId: 'med-003', productName: 'Azithromycin 500mg', genericName: 'Azithromycin', manufacturer: 'Cipla Ltd', batchNumber: 'CP-AZ500-2607', expiryDate: '2028-07-31', hsnCode: '30041090', packSize: '3 Tabs', quantity: 200, freeQuantity: 20, mrp: 180, rate: 110, discount: 15, discountAmount: 3300, gstRate: 12, gstAmount: 2244, totalAmount: 20944 },
    ],
    subtotal: 22000, totalDiscount: 3300, totalGst: 2244, totalAmount: 20944,
    status: 'delivered', paymentStatus: 'paid', deliveryStatus: 'delivered',
    prescriptionRequired: false,
    createdAt: '2026-07-28T10:00:00Z', updatedAt: '2026-07-30T14:00:00Z',
    timeline: [
      { id: 'tl-017', status: 'pending', message: 'Purchase order sent to Cipla Ltd', timestamp: '2026-07-28T10:00:00Z' },
      { id: 'tl-018', status: 'accepted', message: 'PO confirmed by manufacturer', timestamp: '2026-07-28T14:00:00Z' },
      { id: 'tl-019', status: 'processing', message: 'Shipment dispatched', timestamp: '2026-07-29T09:00:00Z' },
      { id: 'tl-020', status: 'delivered', message: 'Goods received at warehouse', timestamp: '2026-07-30T14:00:00Z' },
    ],
  },
];

// Dashboard Stats (mock)
export const wholesaleDashboardStats = {
  todayPurchase: 125000,
  todaySales: 89500,
  pendingOrders: 12,
  retailerOrders: 8,
  outstandingAmount: 456000,
  inventoryValue: 2340000,
  lowStock: 15,
  nearExpiry: 8,
  activeDeliveries: 5,
  totalRetailers: 10,
  totalSalesmen: 4,
  monthlyRevenue: 2850000,
  monthlyPurchase: 1950000,
};

export const retailDashboardStats = {
  todaySales: 12500,
  todayPurchases: 8900,
  pendingCustomerOrders: 4,
  outstanding: 23400,
  lowStock: 7,
  nearExpiry: 3,
  totalCustomers: 45,
  monthlyRevenue: 385000,
};

export const salesTrendData = [
  { month: 'Mar', sales: 1850000, purchases: 1200000 },
  { month: 'Apr', sales: 2100000, purchases: 1450000 },
  { month: 'May', sales: 1950000, purchases: 1300000 },
  { month: 'Jun', sales: 2400000, purchases: 1600000 },
  { month: 'Jul', sales: 2650000, purchases: 1800000 },
  { month: 'Aug', sales: 2850000, purchases: 1950000 },
];

export const topMedicinesData = [
  { name: 'Dolo 650', sales: 45000 },
  { name: 'Azee 500', sales: 38000 },
  { name: 'Pan 40', sales: 32000 },
  { name: 'Omez', sales: 28000 },
  { name: 'Cetzine', sales: 25000 },
];

export const topRetailersData = [
  { name: 'Apollo Pharmacy', orders: 234, value: 3450000 },
  { name: 'Wellness Hub', orders: 178, value: 2340000 },
  { name: 'Trustmed', orders: 134, value: 1870000 },
  { name: 'HealthPlus', orders: 156, value: 1875000 },
  { name: 'Lifeline', orders: 112, value: 1560000 },
];

export const orderStatusData = [
  { status: 'Pending', count: 12, color: '#f59e0b' },
  { status: 'Processing', count: 8, color: '#6366f1' },
  { status: 'Packed', count: 5, color: '#8b5cf6' },
  { status: 'Delivered', count: 45, color: '#10b981' },
  { status: 'Cancelled', count: 3, color: '#94a3b8' },
];
