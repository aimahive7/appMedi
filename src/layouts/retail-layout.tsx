import { useState, useCallback } from 'react';
import { Outlet, NavLink, useNavigate } from 'react-router';
import { useAuth } from '@/hooks/use-auth';
import { useIsMobile } from '@/hooks/use-media-query';
import { cn } from '@/lib/utils';
import {
  LayoutDashboard, ShoppingCart, Package, Boxes, Users,
  TrendingUp, FileText, CreditCard, Camera, Truck,
  MapPin, BarChart3, Bell, Settings, UserCircle,
  Menu, X, LogOut, Search,
} from 'lucide-react';

const sidebarItems = [
  { label: 'Dashboard', icon: LayoutDashboard, path: '/retail/dashboard' },
  { label: 'Customer Orders', icon: ShoppingCart, path: '/retail/orders' },
  { label: 'Purchases', icon: Package, path: '/retail/purchases' },
  { label: 'Sales', icon: TrendingUp, path: '/retail/sales' },
  { label: 'Inventory', icon: Boxes, path: '/retail/inventory' },
  { label: 'Customers', icon: Users, path: '/retail/customers' },
  { label: 'Invoices', icon: FileText, path: '/retail/invoices' },
  { label: 'Payments', icon: CreditCard, path: '/retail/payments' },
  { label: 'Prescriptions', icon: Camera, path: '/retail/prescriptions' },
  { label: 'Deliveries', icon: Truck, path: '/retail/deliveries' },
  { label: 'GPS Map', icon: MapPin, path: '/retail/gps-tracking' },
  { label: 'Reports', icon: BarChart3, path: '/retail/reports' },
  { label: 'Notifications', icon: Bell, path: '/retail/notifications' },
  { label: 'Profile', icon: UserCircle, path: '/retail/profile' },
  { label: 'Settings', icon: Settings, path: '/retail/settings' },
];

const bottomNavItems = [
  { label: 'Home', icon: LayoutDashboard, path: '/retail/dashboard' },
  { label: 'Orders', icon: ShoppingCart, path: '/retail/orders' },
  { label: 'Inventory', icon: Boxes, path: '/retail/inventory' },
  { label: 'Map', icon: MapPin, path: '/retail/gps-tracking' },
  { label: 'Profile', icon: UserCircle, path: '/retail/profile' },
];

export function RetailLayout() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const isMobile = useIsMobile();
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = useCallback(() => {
    logout();
    navigate('/login');
  }, [logout, navigate]);

  // Mobile: use bottom navigation
  if (isMobile) {
    return (
      <div className="flex flex-col h-screen bg-surface-50">
        {/* Mobile Header */}
        <header className="h-14 bg-white border-b border-surface-200 flex items-center justify-between px-4 flex-shrink-0">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-emerald-400 to-teal-600 flex items-center justify-center">
              <span className="text-white font-bold text-xs">R</span>
            </div>
            <h1 className="font-bold text-sm text-surface-800">{user?.businessName || 'Retail'}</h1>
          </div>
          <div className="flex items-center gap-1">
            <button className="p-2 rounded-lg text-surface-500 hover:bg-surface-100" aria-label="Search">
              <Search size={18} />
            </button>
            <button className="relative p-2 rounded-lg text-surface-500 hover:bg-surface-100" aria-label="Notifications">
              <Bell size={18} />
              <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-red-500" />
            </button>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto pb-16">
          <Outlet />
        </main>

        {/* Bottom Navigation */}
        <nav className="bottom-nav">
          {bottomNavItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) => cn('bottom-nav-item', isActive && 'active')}
              >
                <Icon size={22} />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>
      </div>
    );
  }

  // Desktop/Tablet: use sidebar
  return (
    <div className="flex h-screen overflow-hidden bg-surface-50">
      {mobileOpen && (
        <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={() => setMobileOpen(false)} />
      )}

      <aside className={cn(
        'sidebar flex flex-col h-full w-[240px] z-50 transition-all duration-300',
        'fixed lg:relative',
        mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
      )}>
        <div className="flex items-center gap-3 px-4 h-14 border-b border-white/10 flex-shrink-0">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-emerald-400 to-teal-600 flex items-center justify-center">
            <span className="text-white font-bold text-xs">R</span>
          </div>
          <div>
            <h1 className="text-white font-bold text-sm leading-tight">MediDistro</h1>
            <p className="text-surface-500 text-[10px]">Retail Store</p>
          </div>
          <button onClick={() => setMobileOpen(false)} className="lg:hidden ml-auto text-surface-400" aria-label="Close">
            <X size={18} />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-3 space-y-0.5">
          {sidebarItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) => cn('sidebar-item', isActive && 'active')}
              >
                <Icon size={17} />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>

        <div className="px-3 py-3 border-t border-white/10">
          <button onClick={handleLogout} className="sidebar-item w-full text-red-400 hover:text-red-300">
            <LogOut size={17} />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="h-14 bg-white border-b border-surface-200 flex items-center justify-between px-4 lg:px-6 flex-shrink-0">
          <div className="flex items-center gap-3">
            <button onClick={() => setMobileOpen(true)} className="lg:hidden p-2 -ml-2 text-surface-600 rounded-lg hover:bg-surface-100" aria-label="Menu">
              <Menu size={18} />
            </button>
            <h2 className="text-sm font-semibold text-surface-800">{user?.businessName || 'Medical Store'}</h2>
          </div>
          <div className="flex items-center gap-2">
            <button className="relative p-2 rounded-lg text-surface-500 hover:bg-surface-100" aria-label="Notifications">
              <Bell size={17} />
              <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-red-500" />
            </button>
            <div className="w-7 h-7 rounded-full bg-gradient-to-br from-emerald-400 to-teal-600 flex items-center justify-center text-white text-xs font-bold">
              {user?.name?.charAt(0) || 'R'}
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-4 lg:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
