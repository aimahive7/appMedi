import type { Customer } from '@/types/user';
import type { Salesman } from '@/types/user';

export const mockCustomers: Customer[] = [
  { id: 'cust-001', name: 'Arun Kumar', phone: '+91 90001 10001', email: 'arun.k@gmail.com', address: '123, 5th Cross, Koramangala', area: 'Koramangala', city: 'Bengaluru', state: 'Karnataka', pincode: '560034', latitude: 12.9340, longitude: 77.6260, isActive: true, preferredRetailerId: 'rt-001', totalOrders: 12, totalSpent: 4560, lastOrderDate: '2026-08-10', createdAt: '2025-01-15' },
  { id: 'cust-002', name: 'Sneha Patil', phone: '+91 90001 10002', email: 'sneha.p@gmail.com', address: '45, 12th Main, Indiranagar', area: 'Indiranagar', city: 'Bengaluru', state: 'Karnataka', pincode: '560038', latitude: 12.9780, longitude: 77.6400, isActive: true, preferredRetailerId: 'rt-002', totalOrders: 8, totalSpent: 3200, lastOrderDate: '2026-08-09', createdAt: '2025-03-20' },
  { id: 'cust-003', name: 'Mohammed Ismail', phone: '+91 90001 10003', address: '67, 2nd Block, Jayanagar', area: 'Jayanagar', city: 'Bengaluru', state: 'Karnataka', pincode: '560041', latitude: 12.9260, longitude: 77.5930, isActive: true, preferredRetailerId: 'rt-003', totalOrders: 23, totalSpent: 8900, lastOrderDate: '2026-08-12', createdAt: '2024-11-10' },
  { id: 'cust-004', name: 'Lakshmi Devi', phone: '+91 90001 10004', address: '89, HSR Layout Sector 4', area: 'HSR Layout', city: 'Bengaluru', state: 'Karnataka', pincode: '560102', isActive: true, preferredRetailerId: 'rt-004', totalOrders: 5, totalSpent: 1800, lastOrderDate: '2026-08-05', createdAt: '2025-06-01' },
  { id: 'cust-005', name: 'Vijay Krishnan', phone: '+91 90001 10005', email: 'vijay.k@outlook.com', address: '34, BTM 1st Stage', area: 'BTM Layout', city: 'Bengaluru', state: 'Karnataka', pincode: '560076', latitude: 12.9170, longitude: 77.6105, isActive: true, preferredRetailerId: 'rt-005', totalOrders: 15, totalSpent: 6700, lastOrderDate: '2026-08-11', createdAt: '2025-02-14' },
  { id: 'cust-006', name: 'Kavitha R', phone: '+91 90001 10006', address: '56, Whitefield ITPL Road', area: 'Whitefield', city: 'Bengaluru', state: 'Karnataka', pincode: '560066', isActive: true, preferredRetailerId: 'rt-006', totalOrders: 3, totalSpent: 950, lastOrderDate: '2026-07-28', createdAt: '2025-07-10' },
  { id: 'cust-007', name: 'Ramesh Babu', phone: '+91 90001 10007', address: '78, Electronic City Phase 2', area: 'Electronic City', city: 'Bengaluru', state: 'Karnataka', pincode: '560100', isActive: true, totalOrders: 9, totalSpent: 3400, lastOrderDate: '2026-08-08', createdAt: '2025-04-22' },
  { id: 'cust-008', name: 'Pooja Hegde', phone: '+91 90001 10008', email: 'pooja.h@gmail.com', address: '90, Marathahalli Outer Ring Road', area: 'Marathahalli', city: 'Bengaluru', state: 'Karnataka', pincode: '560037', latitude: 12.9585, longitude: 77.6980, isActive: true, preferredRetailerId: 'rt-008', totalOrders: 18, totalSpent: 7200, lastOrderDate: '2026-08-12', createdAt: '2024-12-05' },
  { id: 'cust-009', name: 'Srinivas Rao', phone: '+91 90001 10009', address: '12, JP Nagar 5th Phase', area: 'JP Nagar', city: 'Bengaluru', state: 'Karnataka', pincode: '560078', isActive: true, preferredRetailerId: 'rt-009', totalOrders: 7, totalSpent: 2800, lastOrderDate: '2026-08-06', createdAt: '2025-05-18' },
  { id: 'cust-010', name: 'Nandini S', phone: '+91 90001 10010', address: '23, Rajajinagar 4th Block', area: 'Rajajinagar', city: 'Bengaluru', state: 'Karnataka', pincode: '560010', isActive: true, preferredRetailerId: 'rt-010', totalOrders: 11, totalSpent: 4100, lastOrderDate: '2026-08-10', createdAt: '2025-01-28' },
  { id: 'cust-011', name: 'Fathima Begum', phone: '+91 90001 10011', address: '45, Wilson Garden', area: 'Wilson Garden', city: 'Bengaluru', state: 'Karnataka', pincode: '560027', isActive: true, totalOrders: 4, totalSpent: 1500, lastOrderDate: '2026-07-30', createdAt: '2025-08-01' },
  { id: 'cust-012', name: 'Harish M', phone: '+91 90001 10012', email: 'harish.m@yahoo.com', address: '67, Malleshwaram 15th Cross', area: 'Malleshwaram', city: 'Bengaluru', state: 'Karnataka', pincode: '560003', latitude: 13.0012, longitude: 77.5700, isActive: true, totalOrders: 20, totalSpent: 8500, lastOrderDate: '2026-08-11', createdAt: '2024-10-15' },
];

export const mockSalesmen: Salesman[] = [
  {
    id: 'sm-001', name: 'Rajesh Gowda', phone: '+91 99001 20001', email: 'rajesh.g@medidistro.com',
    employeeId: 'EMP-SM-001', wholesaleId: 'ws-001', assignedArea: 'Koramangala, Indiranagar, JP Nagar',
    assignedRetailers: ['rt-001', 'rt-002', 'rt-009'], dailyTarget: 50000,
    monthlySales: 890000, todaySales: 34500, todayOrders: 4, todayVisits: 3, pendingVisits: 2,
    collectionAmount: 25000, latitude: 12.9400, longitude: 77.6300, lastLocationUpdate: '2026-08-12T14:30:00Z',
    isActive: true, isOnline: true, createdAt: '2024-02-01',
  },
  {
    id: 'sm-002', name: 'Manoj Kumar', phone: '+91 99001 20002', email: 'manoj.k@medidistro.com',
    employeeId: 'EMP-SM-002', wholesaleId: 'ws-001', assignedArea: 'Jayanagar, HSR Layout, Rajajinagar',
    assignedRetailers: ['rt-003', 'rt-004', 'rt-010'], dailyTarget: 45000,
    monthlySales: 760000, todaySales: 28900, todayOrders: 3, todayVisits: 2, pendingVisits: 3,
    collectionAmount: 18000, latitude: 12.9280, longitude: 77.5950, lastLocationUpdate: '2026-08-12T14:15:00Z',
    isActive: true, isOnline: true, createdAt: '2024-03-15',
  },
  {
    id: 'sm-003', name: 'Sunil Reddy', phone: '+91 99001 20003', email: 'sunil.r@medidistro.com',
    employeeId: 'EMP-SM-003', wholesaleId: 'ws-001', assignedArea: 'BTM Layout, Whitefield',
    assignedRetailers: ['rt-005', 'rt-006'], dailyTarget: 40000,
    monthlySales: 650000, todaySales: 22100, todayOrders: 2, todayVisits: 1, pendingVisits: 2,
    collectionAmount: 12000, latitude: 12.9200, longitude: 77.6150, lastLocationUpdate: '2026-08-12T13:45:00Z',
    isActive: true, isOnline: true, createdAt: '2024-05-10',
  },
  {
    id: 'sm-004', name: 'Prakash T', phone: '+91 99001 20004', email: 'prakash.t@medidistro.com',
    employeeId: 'EMP-SM-004', wholesaleId: 'ws-001', assignedArea: 'Electronic City, Marathahalli',
    assignedRetailers: ['rt-007', 'rt-008'], dailyTarget: 35000,
    monthlySales: 520000, todaySales: 15600, todayOrders: 2, todayVisits: 1, pendingVisits: 1,
    collectionAmount: 8000, latitude: 12.8500, longitude: 77.6650, lastLocationUpdate: '2026-08-12T14:00:00Z',
    isActive: true, isOnline: false, createdAt: '2024-06-20',
  },
];
