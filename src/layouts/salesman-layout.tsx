import { Outlet, NavLink, useNavigate } from 'react-router';
import { useAuth } from '@/hooks/use-auth';
import { cn } from '@/lib/utils';
import { Home, Users, PlusCircle, MapPin, UserCircle, Bell, LogOut } from 'lucide-react';

const bottomNavItems = [
  { label: 'Home', icon: Home, path: '/salesman/dashboard' },
  { label: 'Retailers', icon: Users, path: '/salesman/retailers' },
  { label: 'New Order', icon: PlusCircle, path: '/salesman/new-order' },
  { label: 'Map', icon: MapPin, path: '/salesman/map' },
  { label: 'Profile', icon: UserCircle, path: '/salesman/profile' },
];

export function SalesmanLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="flex flex-col h-screen bg-surface-50 max-w-md mx-auto relative" style={{ maxWidth: '430px' }}>
      {/* Mobile Header */}
      <header className="h-14 bg-gradient-to-r from-amber-500 to-orange-600 flex items-center justify-between px-4 flex-shrink-0">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-white/20 backdrop-blur flex items-center justify-center">
            <span className="text-white font-bold text-xs">S</span>
          </div>
          <div>
            <h1 className="text-white font-bold text-sm leading-tight">{user?.name || 'Salesman'}</h1>
            <p className="text-amber-100 text-[10px]">Field Sales</p>
          </div>
        </div>
        <div className="flex items-center gap-1">
          {/* Online Status */}
          <div className="flex items-center gap-1 px-2 py-1 rounded-full bg-white/20 text-white text-[10px] font-medium mr-1">
            <div className="w-1.5 h-1.5 rounded-full bg-green-300 animate-pulse" />
            Online
          </div>
          <button className="relative p-2 rounded-lg text-white/80 hover:text-white hover:bg-white/10" aria-label="Notifications">
            <Bell size={18} />
            <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-red-400" />
          </button>
          <button
            onClick={() => { logout(); navigate('/login'); }}
            className="p-2 rounded-lg text-white/80 hover:text-white hover:bg-white/10"
            aria-label="Logout"
          >
            <LogOut size={18} />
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
          const isCreate = item.label === 'New Order';
          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) => cn(
                'bottom-nav-item',
                isActive && 'active',
                isCreate && 'relative'
              )}
            >
              {isCreate ? (
                <div className="w-11 h-11 -mt-5 rounded-full bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center shadow-lg shadow-orange-500/30">
                  <PlusCircle size={22} className="text-white" />
                </div>
              ) : (
                <Icon size={22} />
              )}
              <span className={cn(isCreate && 'mt-0.5')}>{item.label}</span>
            </NavLink>
          );
        })}
      </nav>
    </div>
  );
}
