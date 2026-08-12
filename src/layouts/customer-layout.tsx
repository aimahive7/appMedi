import { Outlet, NavLink, useNavigate } from 'react-router';
import { useAuth } from '@/hooks/use-auth';
import { cn } from '@/lib/utils';
import { Home, Search, ShoppingBag, Store, UserCircle, Bell, MapPin } from 'lucide-react';

const bottomNavItems = [
  { label: 'Home', icon: Home, path: '/customer/home' },
  { label: 'Search', icon: Search, path: '/customer/search' },
  { label: 'Orders', icon: ShoppingBag, path: '/customer/orders' },
  { label: 'Stores', icon: Store, path: '/customer/stores' },
  { label: 'Profile', icon: UserCircle, path: '/customer/profile' },
];

export function CustomerLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="flex flex-col h-screen bg-surface-50 max-w-md mx-auto relative" style={{ maxWidth: '430px' }}>
      {/* Mobile Header */}
      <header className="h-14 bg-white border-b border-surface-100 flex items-center justify-between px-4 flex-shrink-0">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-rose-400 to-pink-600 flex items-center justify-center">
            <span className="text-white font-bold text-xs">M+</span>
          </div>
          <div>
            <h1 className="font-bold text-sm text-surface-800 leading-tight">MediDistro</h1>
            <div className="flex items-center gap-1 text-[10px] text-surface-500">
              <MapPin size={9} />
              <span>Bengaluru</span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <button className="relative p-2 rounded-lg text-surface-500 hover:bg-surface-100" aria-label="Notifications">
            <Bell size={18} />
            <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-red-500" />
          </button>
          <button
            onClick={() => { logout(); navigate('/login'); }}
            className="w-7 h-7 rounded-full bg-gradient-to-br from-rose-400 to-pink-600 flex items-center justify-center text-white text-xs font-bold"
          >
            {user?.name?.charAt(0) || 'C'}
          </button>
        </div>
      </header>

      {/* Page Content */}
      <main className="flex-1 overflow-y-auto pb-16">
        <Outlet />
      </main>

      {/* Bottom Navigation */}
      <nav className="bottom-nav" style={{ maxWidth: '430px', margin: '0 auto' }}>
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
