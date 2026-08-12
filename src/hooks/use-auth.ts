import { useAuthStore } from '@/store/auth-store';
import { ROLE_TO_INTERFACE, INTERFACE_HOME_ROUTES } from '@/constants/roles';

export function useAuth() {
  const { user, isAuthenticated, isLoading, login, loginAsDemo, logout } = useAuthStore();

  const currentInterface = user ? ROLE_TO_INTERFACE[user.role] : null;
  const homeRoute = currentInterface ? INTERFACE_HOME_ROUTES[currentInterface] : '/login';

  return {
    user,
    isAuthenticated,
    isLoading,
    currentInterface,
    homeRoute,
    login,
    loginAsDemo,
    logout,
  };
}
