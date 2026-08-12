// ============================================================
// User Entity Types (Retailers, Customers, Salesmen)
// ============================================================

export interface Retailer {
  id: string;
  shopName: string;
  ownerName: string;
  contactPerson: string;
  phone: string;
  email?: string;
  address: string;
  area: string;
  city: string;
  state: string;
  pincode: string;
  gstNumber: string;
  drugLicense: string;
  panNumber?: string;
  latitude: number;
  longitude: number;
  creditLimit: number;
  outstandingAmount: number;
  isActive: boolean;
  assignedSalesmanId?: string;
  wholesaleId: string;
  lastOrderDate?: string;
  totalOrders: number;
  totalPurchaseValue: number;
  createdAt: string;
}

export interface Customer {
  id: string;
  name: string;
  phone: string;
  email?: string;
  address: string;
  area: string;
  city: string;
  state: string;
  pincode: string;
  latitude?: number;
  longitude?: number;
  isActive: boolean;
  preferredRetailerId?: string;
  totalOrders: number;
  totalSpent: number;
  lastOrderDate?: string;
  createdAt: string;
}

export interface Salesman {
  id: string;
  name: string;
  phone: string;
  email?: string;
  employeeId: string;
  wholesaleId: string;
  assignedArea: string;
  assignedRetailers: string[]; // retailer IDs
  dailyTarget: number;
  monthlySales: number;
  todaySales: number;
  todayOrders: number;
  todayVisits: number;
  pendingVisits: number;
  collectionAmount: number;
  latitude?: number;
  longitude?: number;
  lastLocationUpdate?: string;
  isActive: boolean;
  isOnline: boolean;
  createdAt: string;
}

export interface DeliveryStaff {
  id: string;
  name: string;
  phone: string;
  employeeId: string;
  businessId: string;
  businessType: 'wholesale' | 'retail';
  vehicleNumber?: string;
  latitude?: number;
  longitude?: number;
  lastLocationUpdate?: string;
  isActive: boolean;
  isOnline: boolean;
  currentDeliveryId?: string;
  totalDeliveriesToday: number;
  completedDeliveriesToday: number;
}

export interface Prescription {
  id: string;
  customerId: string;
  customerName: string;
  orderId?: string;
  imageUrl: string;
  fileType: 'image' | 'pdf';
  patientName: string;
  doctorName: string;
  prescriptionDate: string;
  notes?: string;
  status: 'uploaded' | 'verified' | 'rejected';
  verifiedBy?: string;
  uploadedAt: string;
}
