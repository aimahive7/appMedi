// ============================================================
// Payment Types
// ============================================================

export interface Payment {
  id: string;
  paymentNumber: string;
  date: string;
  invoiceId: string;
  invoiceNumber: string;
  payerId: string;
  payerName: string;
  payerType: 'retailer' | 'customer' | 'wholesale';
  receiverId: string;
  receiverName: string;
  receiverType: 'wholesale' | 'retailer';
  amount: number;
  mode: PaymentMode;
  referenceNumber?: string;
  bankName?: string;
  notes?: string;
  status: 'completed' | 'pending' | 'failed' | 'reversed';
  createdAt: string;
}

export type PaymentMode = 'cash' | 'upi' | 'neft' | 'rtgs' | 'cheque' | 'card' | 'online';

export interface Outstanding {
  id: string;
  partyId: string;
  partyName: string;
  partyType: 'retailer' | 'customer';
  totalInvoiceAmount: number;
  paidAmount: number;
  balanceAmount: number;
  overdueAmount: number;
  creditLimit: number;
  lastPaymentDate?: string;
  invoiceCount: number;
  oldestDueDate: string;
}

export interface PaymentStats {
  totalReceivable: number;
  totalPayable: number;
  overdue: number;
  todaysCollection: number;
  collectedThisMonth: number;
}
