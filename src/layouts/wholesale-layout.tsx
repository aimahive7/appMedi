import { useState, useCallback } from 'react';
import { Outlet, NavLink, useNavigate } from 'react-router';
import { useAuth } from '@/hooks/use-auth';
import { cn } from '@/lib/utils';
import {
  LayoutDashboard, ShoppingCart, Package, TrendingUp, Boxes,
  Users, Factory, Building2, UserCheck, Truck, MapPin,
  CreditCard, FileText, BarChart3, Bell, Settings,
  Search, ChevronLeft, ChevronRight, LogOut, Menu, X, Shield,
} from 'lucide-react';

const sidebarItems = [
  { label: 'Dashboard', icon: LayoutDashboard, path: '/wholesale/dashboard' },
  { label: 'Orders', icon: ShoppingCart, path: '/wholesale/orders' },
  { label: 'Purchases', icon: Package, path: '/wholesale/purchases' },
  { label: 'Sales', icon: TrendingUp, path: '/wholesale/sales' },
  { label: 'Inventory', icon: Boxes, path: '/wholesale/inventory' },
  { type: 'divider' as const },
  { label: 'Retailers', icon: Users, path: '/wholesale/retailers' },
  { label: 'Manufacturers', icon: Factory, path: '/wholesale/manufacturers' },
  { label: 'Super Distributors', icon: Building2, path: '/wholesale/super-distributors' },
  { label: 'Salesmen', icon: UserCheck, path: '/wholesale/salesmen' },
  { type: 'divider' as const },
  { label: 'Deliveries', icon: Truck, path: '/wholesale/deliveries' },
  { label: 'GPS Tracking', icon: MapPin, path: '/wholesale/gps-tracking' },
  { label: 'Payments', icon: CreditCard, path: '/wholesale/payments' },
  { label: 'Invoices', icon: FileText, path: '/wholesale/invoices' },
  { label: 'Reports', icon: BarChart3, path: '/wholesale/reports' },
  { type: 'divider' as const },
  { label: 'Users & Roles', icon: Shield, path: '/wholesale/users' },
  { label: 'Settings', icon: Settings, path: '/wholesale/settings' },
];

export function WholesaleLayout() {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = useCallback(() => {
    logout();
    navigate('/login');
  }, [logout, navigate]);

  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
      e.preventDefault();
      setSearchOpen(true);
    }
  }, []);

  return (
    <div className="flex h-screen overflow-hidden bg-surface-50" onKeyDown={handleKeyDown} tabIndex={-1}>
      {/* Mobile Overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={() => setMobileOpen(false)} />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          'sidebar flex flex-col h-full z-50 transition-all duration-300 ease-in-out',
          collapsed ? 'w-[68px]' : 'w-[260px]',
          'fixed lg:relative',
          mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        )}
      >
        {/* Logo Area */}
        <div className={cn('flex items-center gap-3 px-4 h-16 border-b border-white/10 flex-shrink-0', collapsed && 'justify-center')}>
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center flex-shrink-0">
            <span className="text-white font-bold text-sm">M</span>
          </div>
          {!collapsed && (
            <div className="overflow-hidden">
              <h1 className="text-white font-bold text-base leading-tight">MediDistro</h1>
              <p className="text-surface-500 text-[10px] leading-tight">Wholesale Distribution</p>
            </div>
          )}
          <button
            onClick={() => setMobileOpen(false)}
            className="lg:hidden ml-auto text-surface-400 hover:text-white"
            aria-label="Close sidebar"
          >
            <X size={20} />
          </button>
        </div>

        {/* Nav Items */}
        <nav className="flex-1 overflow-y-auto px-3 py-3 space-y-0.5">
          {sidebarItems.map((item, i) => {
            if ('type' in item && item.type === 'divider') {
              return <div key={`div-${i}`} className="my-2 border-t border-white/5" />;
            }
            const navItem = item as { label: string; icon: React.ComponentType<{ size?: number }>; path: string };
            const Icon = navItem.icon;
            return (
              <NavLink
                key={navItem.path}
                to={navItem.path}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) => cn('sidebar-item', isActive && 'active', collapsed && 'justify-center px-0')}
                title={collapsed ? navItem.label : undefined}
              >
                <Icon size={18} />
                {!collapsed && <span>{navItem.label}</span>}
              </NavLink>
            );
          })}
        </nav>

        {/* Collapse Toggle */}
        <div className="hidden lg:flex items-center justify-center px-3 py-3 border-t border-white/10">
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="w-full flex items-center justify-center gap-2 py-2 rounded-lg text-surface-400 hover:text-white hover:bg-white/5 transition"
            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {collapsed ? <ChevronRight size={16} /> : <><ChevronLeft size={16} /><span className="text-xs">Collapse</span></>}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Header */}
        <header className="h-16 bg-white border-b border-surface-200 flex items-center justify-between px-4 lg:px-6 flex-shrink-0">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileOpen(true)}
              className="lg:hidden p-2 -ml-2 text-surface-600 hover:text-surface-900 rounded-lg hover:bg-surface-100"
              aria-label="Open sidebar"
            >
              <Menu size={20} />
            </button>

            {/* Search */}
            <button
              onClick={() => setSearchOpen(!searchOpen)}
              className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-surface-100 text-surface-500 hover:bg-surface-200 transition text-sm"
            >
              <Search size={15} />
              <span>Search...</span>
              <kbd className="hidden md:inline ml-4 px-1.5 py-0.5 rounded bg-surface-200 text-[10px] font-mono text-surface-500">⌘K</kbd>
            </button>
          </div>

          <div className="flex items-center gap-2">
            {/* GPS Status */}
            <div className="hidden md:flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-green-50 text-green-700 text-xs font-medium">
              <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
              GPS Active
            </div>

            {/* Notifications */}
            <button className="relative p-2 rounded-lg text-surface-600 hover:bg-surface-100 hover:text-surface-900 transition" aria-label="Notifications">
              <Bell size={18} />
              <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-red-500" />
            </button>

            {/* Profile */}
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 pl-2 pr-3 py-1.5 rounded-lg hover:bg-surface-100 transition"
            >
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center text-white text-xs font-bold">
                {user?.name?.charAt(0) || 'A'}
              </div>
              <div className="hidden md:block text-left">
                <p className="text-xs font-semibold text-surface-800 leading-tight">{user?.name || 'Admin'}</p>
                <p className="text-[10px] text-surface-500 leading-tight">{user?.businessName || 'Wholesale'}</p>
              </div>
              <LogOut size={14} className="hidden md:block text-surface-400 ml-1" />
            </button>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto p-4 lg:p-6">
          <Outlet />
        </main>
      </div>

      {/* Command Palette (Search) */}
      {searchOpen && (
        <div className="command-palette-overlay" onClick={() => setSearchOpen(false)}>
          <div className="command-palette" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center gap-3 px-4 py-3 border-b border-surface-200">
              <Search size={18} className="text-surface-400" />
              <input
                type="text"
                placeholder="Search medicines, orders, retailers..."
                className="flex-1 outline-none text-sm bg-transparent text-surface-900 placeholder:text-surface-400"
                autoFocus
              />
              <kbd className="px-2 py-0.5 rounded bg-surface-100 text-[10px] font-mono text-surface-500">ESC</kbd>
            </div>
            <div className="p-3 max-h-[60vh] overflow-y-auto">
              <p className="text-xs text-surface-400 px-2 py-3">Start typing to search across medicines, orders, retailers, invoices...</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
