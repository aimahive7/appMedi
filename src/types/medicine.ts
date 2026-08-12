// ============================================================
// Medicine / Product Types
// ============================================================

export interface Medicine {
  id: string;
  name: string;
  genericName: string;
  brand: string;
  manufacturer: string;
  category: MedicineCategory;
  sku: string;
  hsn: string;
  strength: string;
  packSize: string;
  packType: string;
  schedule: 'H' | 'H1' | 'X' | 'OTC' | 'G';
  prescriptionRequired: boolean;
  description?: string;
  composition?: string;
  sideEffects?: string;
  imageUrl?: string;
}

export type MedicineCategory =
  | 'Tablets'
  | 'Capsules'
  | 'Syrups'
  | 'Injections'
  | 'Ointments'
  | 'Drops'
  | 'Inhalers'
  | 'Surgical'
  | 'Medical Devices'
  | 'Ayurvedic'
  | 'Supplements'
  | 'Personal Care'
  | 'Baby Care'
  | 'OTC';

export interface Batch {
  id: string;
  productId: string;
  batchNumber: string;
  manufacturingDate: string;
  expiryDate: string;
  mrp: number;
  purchasePrice: number;
  sellingPrice: number;
  gstRate: number;
  quantity: number;
  reservedQuantity: number;
  freeQuantity: number;
  status: BatchStatus;
}

export type BatchStatus = 'active' | 'expiring_soon' | 'critical' | 'expired' | 'depleted';

export interface InventoryItem {
  id: string;
  medicine: Medicine;
  batches: Batch[];
  totalQuantity: number;
  availableQuantity: number;
  reservedQuantity: number;
  freeQuantity: number;
  minimumStock: number;
  maximumStock: number;
  reorderLevel: number;
  stockStatus: StockStatus;
  lastUpdated: string;
}

export type StockStatus = 'in_stock' | 'low_stock' | 'out_of_stock' | 'overstock';

export type ExpiryStatus = 'safe' | 'expiring_soon' | 'critical' | 'expired';

export interface InventoryStats {
  totalProducts: number;
  totalStockValue: number;
  lowStock: number;
  nearExpiry: number;
  expired: number;
  outOfStock: number;
  fastMoving: number;
  slowMoving: number;
}

export interface Manufacturer {
  id: string;
  name: string;
  shortName: string;
  contact: string;
  email: string;
  phone: string;
  address: string;
  gstNumber: string;
  drugLicense: string;
  isActive: boolean;
  type: 'manufacturer' | 'super_distributor';
}
