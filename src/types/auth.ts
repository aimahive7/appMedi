// ============================================================
// Authentication & Authorization Types
// ============================================================

export type AppRole =
  | 'wholesale_owner'
  | 'wholesale_manager'
  | 'wholesale_salesman'
  | 'wholesale_accountant'
  | 'wholesale_delivery'
  | 'retail_owner'
  | 'retail_manager'
  | 'retail_staff'
  | 'retail_delivery'
  | 'customer';

export type AppInterface = 'wholesale' | 'retail' | 'salesman' | 'customer' | 'delivery';

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: AppRole;
  interface: AppInterface;
  avatar?: string;
  businessId?: string;
  businessName?: string;
  isActive: boolean;
  createdAt: string;
  lastLogin?: string;
}

export interface DemoCredential {
  id: string;
  label: string;
  description: string;
  role: AppRole;
  interface: AppInterface;
  icon: string;
  color: string;
  email: string;
  password: string;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  loginAsDemo: (credential: DemoCredential) => void;
  logout: () => void;
}

export interface Permission {
  module: string;
  actions: ('view' | 'create' | 'edit' | 'delete' | 'export')[];
}

export interface RolePermissions {
  role: AppRole;
  permissions: Permission[];
}
