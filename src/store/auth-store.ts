import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { User, DemoCredential, AppInterface } from '@/types/auth';
import { ROLE_TO_INTERFACE } from '@/constants/roles';

interface AuthStore {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  loginAsDemo: (credential: DemoCredential) => void;
  logout: () => void;
  getCurrentInterface: () => AppInterface | null;
}

export const useAuthStore = create<AuthStore>()(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,
      isLoading: false,

      login: async (email: string, _password: string) => {
        set({ isLoading: true });
        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 800));

        const user: User = {
          id: 'usr-001',
          name: 'Admin User',
          email,
          phone: '+91 98765 43210',
          role: 'wholesale_owner',
          interface: 'wholesale',
          businessId: 'ws-001',
          businessName: 'MediDistro Wholesale Pvt. Ltd.',
          isActive: true,
          createdAt: '2024-01-15',
          lastLogin: new Date().toISOString(),
        };

        set({ user, isAuthenticated: true, isLoading: false });
      },

      loginAsDemo: (credential: DemoCredential) => {
        const user: User = {
          id: `demo-${credential.role}`,
          name: credential.label,
          email: credential.email,
          phone: '+91 98765 43210',
          role: credential.role,
          interface: credential.interface,
          businessId: credential.interface === 'wholesale' || credential.interface === 'salesman'
            ? 'ws-001'
            : credential.interface === 'retail'
              ? 'rt-001'
              : undefined,
          businessName: credential.interface === 'wholesale' || credential.interface === 'salesman'
            ? 'MediDistro Wholesale Pvt. Ltd.'
            : credential.interface === 'retail'
              ? 'HealthPlus Medical Store'
              : undefined,
          isActive: true,
          createdAt: '2024-01-15',
          lastLogin: new Date().toISOString(),
        };

        set({ user, isAuthenticated: true, isLoading: false });
      },

      logout: () => {
        set({ user: null, isAuthenticated: false, isLoading: false });
      },

      getCurrentInterface: () => {
        const { user } = get();
        if (!user) return null;
        return ROLE_TO_INTERFACE[user.role] ?? null;
      },
    }),
    {
      name: 'medidistro-auth',
      partialize: (state) => ({
        user: state.user,
        isAuthenticated: state.isAuthenticated,
      }),
    }
  )
);
