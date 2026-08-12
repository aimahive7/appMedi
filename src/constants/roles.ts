import type { AppRole, AppInterface, DemoCredential } from '@/types/auth';

// ============================================================
// Role Definitions
// ============================================================

export const ROLE_LABELS: Record<AppRole, string> = {
  wholesale_owner: 'Wholesale Owner',
  wholesale_manager: 'Wholesale Manager',
  wholesale_salesman: 'Salesman',
  wholesale_accountant: 'Accountant',
  wholesale_delivery: 'Delivery Staff',
  retail_owner: 'Retail Owner',
  retail_manager: 'Retail Manager',
  retail_staff: 'Retail Staff',
  retail_delivery: 'Retail Delivery',
  customer: 'Customer',
};

export const ROLE_TO_INTERFACE: Record<AppRole, AppInterface> = {
  wholesale_owner: 'wholesale',
  wholesale_manager: 'wholesale',
  wholesale_salesman: 'salesman',
  wholesale_accountant: 'wholesale',
  wholesale_delivery: 'delivery',
  retail_owner: 'retail',
  retail_manager: 'retail',
  retail_staff: 'retail',
  retail_delivery: 'delivery',
  customer: 'customer',
};

export const INTERFACE_HOME_ROUTES: Record<AppInterface, string> = {
  wholesale: '/wholesale/dashboard',
  retail: '/retail/dashboard',
  salesman: '/salesman/dashboard',
  customer: '/customer/home',
  delivery: '/wholesale/deliveries',
};

// ============================================================
// Demo Credentials
// ============================================================

export const DEMO_CREDENTIALS: DemoCredential[] = [
  {
    id: 'demo-wholesale',
    label: 'Wholesale Admin',
    description: 'Full access to wholesale distribution dashboard',
    role: 'wholesale_owner',
    interface: 'wholesale',
    icon: 'Building2',
    color: 'from-blue-600 to-indigo-700',
    email: 'admin@medidistro.com',
    password: 'demo123',
  },
  {
    id: 'demo-retail',
    label: 'Retailer',
    description: 'Medical shop owner dashboard',
    role: 'retail_owner',
    interface: 'retail',
    icon: 'Store',
    color: 'from-emerald-600 to-teal-700',
    email: 'retailer@medidistro.com',
    password: 'demo123',
  },
  {
    id: 'demo-salesman',
    label: 'Salesman',
    description: 'Field sales mobile application',
    role: 'wholesale_salesman',
    interface: 'salesman',
    icon: 'UserCheck',
    color: 'from-amber-500 to-orange-600',
    email: 'salesman@medidistro.com',
    password: 'demo123',
  },
  {
    id: 'demo-customer',
    label: 'Customer',
    description: 'Consumer medical application',
    role: 'customer',
    interface: 'customer',
    icon: 'Heart',
    color: 'from-rose-500 to-pink-600',
    email: 'customer@medidistro.com',
    password: 'demo123',
  },
  {
    id: 'demo-delivery',
    label: 'Delivery Staff',
    description: 'Delivery & GPS tracking',
    role: 'wholesale_delivery',
    interface: 'delivery',
    icon: 'Truck',
    color: 'from-violet-600 to-purple-700',
    email: 'delivery@medidistro.com',
    password: 'demo123',
  },
];
