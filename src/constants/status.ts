// ============================================================
// Status Enums & Labels
// ============================================================

export const ORDER_STATUS_CONFIG = {
  pending: { label: 'Pending', color: 'bg-yellow-100 text-yellow-800 border-yellow-200', dot: 'bg-yellow-500' },
  accepted: { label: 'Accepted', color: 'bg-blue-100 text-blue-800 border-blue-200', dot: 'bg-blue-500' },
  rejected: { label: 'Rejected', color: 'bg-red-100 text-red-800 border-red-200', dot: 'bg-red-500' },
  processing: { label: 'Processing', color: 'bg-indigo-100 text-indigo-800 border-indigo-200', dot: 'bg-indigo-500' },
  packed: { label: 'Packed', color: 'bg-purple-100 text-purple-800 border-purple-200', dot: 'bg-purple-500' },
  out_for_delivery: { label: 'Out for Delivery', color: 'bg-orange-100 text-orange-800 border-orange-200', dot: 'bg-orange-500' },
  delivered: { label: 'Delivered', color: 'bg-green-100 text-green-800 border-green-200', dot: 'bg-green-500' },
  cancelled: { label: 'Cancelled', color: 'bg-gray-100 text-gray-800 border-gray-200', dot: 'bg-gray-500' },
} as const;

export const PAYMENT_STATUS_CONFIG = {
  unpaid: { label: 'Unpaid', color: 'bg-red-100 text-red-800 border-red-200' },
  partial: { label: 'Partial', color: 'bg-amber-100 text-amber-800 border-amber-200' },
  paid: { label: 'Paid', color: 'bg-green-100 text-green-800 border-green-200' },
  overdue: { label: 'Overdue', color: 'bg-rose-100 text-rose-800 border-rose-200' },
  refunded: { label: 'Refunded', color: 'bg-gray-100 text-gray-800 border-gray-200' },
} as const;

export const BATCH_STATUS_CONFIG = {
  active: { label: 'Active', color: 'bg-green-100 text-green-800 border-green-200' },
  expiring_soon: { label: 'Expiring Soon', color: 'bg-amber-100 text-amber-800 border-amber-200' },
  critical: { label: 'Critical', color: 'bg-orange-100 text-orange-800 border-orange-200' },
  expired: { label: 'Expired', color: 'bg-red-100 text-red-800 border-red-200' },
  depleted: { label: 'Depleted', color: 'bg-gray-100 text-gray-800 border-gray-200' },
} as const;

export const STOCK_STATUS_CONFIG = {
  in_stock: { label: 'In Stock', color: 'bg-green-100 text-green-800 border-green-200' },
  low_stock: { label: 'Low Stock', color: 'bg-amber-100 text-amber-800 border-amber-200' },
  out_of_stock: { label: 'Out of Stock', color: 'bg-red-100 text-red-800 border-red-200' },
  overstock: { label: 'Overstock', color: 'bg-blue-100 text-blue-800 border-blue-200' },
} as const;

export const DELIVERY_STATUS_CONFIG = {
  not_assigned: { label: 'Not Assigned', color: 'bg-gray-100 text-gray-800 border-gray-200' },
  assigned: { label: 'Assigned', color: 'bg-blue-100 text-blue-800 border-blue-200' },
  picked_up: { label: 'Picked Up', color: 'bg-indigo-100 text-indigo-800 border-indigo-200' },
  in_transit: { label: 'In Transit', color: 'bg-amber-100 text-amber-800 border-amber-200' },
  delivered: { label: 'Delivered', color: 'bg-green-100 text-green-800 border-green-200' },
  failed: { label: 'Failed', color: 'bg-red-100 text-red-800 border-red-200' },
} as const;

export const GST_RATES = [0, 5, 12, 18, 28] as const;

export const MEDICINE_CATEGORIES = [
  'Tablets', 'Capsules', 'Syrups', 'Injections', 'Ointments',
  'Drops', 'Inhalers', 'Surgical', 'Medical Devices', 'Ayurvedic',
  'Supplements', 'Personal Care', 'Baby Care', 'OTC',
] as const;

export const INDIAN_STATES = [
  'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh',
  'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand',
  'Karnataka', 'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur',
  'Meghalaya', 'Mizoram', 'Nagaland', 'Odisha', 'Punjab',
  'Rajasthan', 'Sikkim', 'Tamil Nadu', 'Telangana', 'Tripura',
  'Uttar Pradesh', 'Uttarakhand', 'West Bengal',
] as const;
