import { Navigate } from 'react-router';
import { useAuth } from '@/hooks/use-auth';
import type { AppInterface } from '@/types/auth';

interface ProtectedRouteProps {
  children: React.ReactNode;
  allowedInterfaces: AppInterface[];
}

export function ProtectedRoute({ children, allowedInterfaces }: ProtectedRouteProps) {
  const { isAuthenticated, currentInterface } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (currentInterface && !allowedInterfaces.includes(currentInterface)) {
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
}
