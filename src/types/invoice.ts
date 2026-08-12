// ============================================================
// Invoice Types
// ============================================================

export interface Invoice {
  id: string;
  invoiceNumber: string;
  date: string;
  dueDate: string;
  orderId: string;
  orderNumber: string;
  type: 'purchase' | 'sale';
  
  // Seller
  sellerName: string;
  sellerAddress: string;
  sellerGst: string;
  sellerDrugLicense: string;
  sellerPhone: string;
  sellerEmail: string;

  // Buyer
  buyerName: string;
  buyerAddress: string;
  buyerGst: string;
  buyerDrugLicense?: string;
  buyerPhone: string;
  buyerEmail?: string;

  // Shipping
  shippingAddress: string;
  shippingPincode: string;

  // Items
  items: InvoiceItem[];

  // Totals
  subtotal: number;
  totalDiscount: number;
  cgstAmount: number;
  sgstAmount: number;
  igstAmount: number;
  totalGst: number;
  roundOff: number;
  grandTotal: number;

  // Payment
  paymentStatus: 'unpaid' | 'partial' | 'paid';
  paidAmount: number;
  balanceAmount: number;
  paymentMode?: string;

  notes?: string;
  createdAt: string;
}

export interface InvoiceItem {
  id: string;
  productName: string;
  hsnCode: string;
  batchNumber: string;
  expiryDate: string;
  packSize: string;
  quantity: number;
  freeQuantity: number;
  mrp: number;
  rate: number;
  discount: number;
  discountAmount: number;
  taxableAmount: number;
  cgstRate: number;
  cgstAmount: number;
  sgstRate: number;
  sgstAmount: number;
  totalAmount: number;
}
