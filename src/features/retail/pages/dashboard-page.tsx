import { cn, formatCurrency } from '@/lib/utils';
import { retailDashboardStats, mockOrders } from '@/data/orders';
import {
  TrendingUp, Package, ShoppingCart, IndianRupee,
  AlertTriangle, Clock, ArrowUpRight, Pill,
  ChevronRight,
} from 'lucide-react';
import { ORDER_STATUS_CONFIG } from '@/constants/status';

const stats = retailDashboardStats;

export function RetailDashboardPage() {
  const customerOrders = mockOrders.filter((o) => o.type === 'customer_order');

  return (
    <div className="space-y-5 p-4 lg:p-0">
      {/* Greeting */}
      <div>
        <h1 className="text-xl font-bold text-surface-900">Dashboard</h1>
        <p className="text-surface-500 text-sm">HealthPlus Medical Store</p>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-2 gap-3">
        <div className="bg-white rounded-2xl border border-surface-200 p-4">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-8 h-8 rounded-lg bg-emerald-50 flex items-center justify-center">
              <TrendingUp size={16} className="text-emerald-600" />
            </div>
            <span className="text-[11px] text-emerald-600 font-medium bg-emerald-50 px-1.5 py-0.5 rounded-full flex items-center gap-0.5">
              <ArrowUpRight size={10} /> +8%
            </span>
          </div>
          <p className="text-xs text-surface-500 mb-0.5">Today's Sales</p>
          <p className="text-lg font-bold text-surface-800">{formatCurrency(stats.todaySales)}</p>
        </div>

        <div className="bg-white rounded-2xl border border-surface-200 p-4">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center">
              <Package size={16} className="text-blue-600" />
            </div>
          </div>
          <p className="text-xs text-surface-500 mb-0.5">Today's Purchases</p>
          <p className="text-lg font-bold text-surface-800">{formatCurrency(stats.todayPurchases)}</p>
        </div>

        <div className="bg-white rounded-2xl border border-surface-200 p-4">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-8 h-8 rounded-lg bg-amber-50 flex items-center justify-center">
              <ShoppingCart size={16} className="text-amber-600" />
            </div>
          </div>
          <p className="text-xs text-surface-500 mb-0.5">Pending Orders</p>
          <p className="text-lg font-bold text-surface-800">{stats.pendingCustomerOrders}</p>
        </div>

        <div className="bg-white rounded-2xl border border-surface-200 p-4">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-8 h-8 rounded-lg bg-rose-50 flex items-center justify-center">
              <IndianRupee size={16} className="text-rose-600" />
            </div>
          </div>
          <p className="text-xs text-surface-500 mb-0.5">Outstanding</p>
          <p className="text-lg font-bold text-surface-800">{formatCurrency(stats.outstanding)}</p>
        </div>
      </div>

      {/* Alert Cards */}
      <div className="flex gap-3">
        <div className="flex-1 bg-amber-50 border border-amber-200 rounded-xl p-3 flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-amber-100 flex items-center justify-center flex-shrink-0">
            <AlertTriangle size={16} className="text-amber-600" />
          </div>
          <div>
            <p className="text-xs font-semibold text-amber-800">{stats.lowStock} Low Stock</p>
            <p className="text-[10px] text-amber-600">Items need reorder</p>
          </div>
        </div>
        <div className="flex-1 bg-red-50 border border-red-200 rounded-xl p-3 flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-red-100 flex items-center justify-center flex-shrink-0">
            <Clock size={16} className="text-red-600" />
          </div>
          <div>
            <p className="text-xs font-semibold text-red-800">{stats.nearExpiry} Near Expiry</p>
            <p className="text-[10px] text-red-600">Expiring within 90 days</p>
          </div>
        </div>
      </div>

      {/* Customer Orders */}
      <div className="bg-white rounded-2xl border border-surface-200 p-4">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-semibold text-surface-800">Recent Customer Orders</h3>
          <button className="text-xs text-primary-600 font-medium flex items-center gap-0.5">
            View All <ChevronRight size={13} />
          </button>
        </div>
        <div className="space-y-3">
          {customerOrders.slice(0, 3).map((order) => {
            const statusConfig = ORDER_STATUS_CONFIG[order.status];
            return (
              <div key={order.id} className="flex items-center gap-3 p-3 rounded-xl bg-surface-50">
                <div className="w-10 h-10 rounded-xl bg-rose-50 flex items-center justify-center flex-shrink-0">
                  <Pill size={16} className="text-rose-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-surface-800 truncate">{order.buyerName}</p>
                  <p className="text-[11px] text-surface-500">
                    {order.items.length} item{order.items.length > 1 ? 's' : ''} · {formatCurrency(order.totalAmount)}
                  </p>
                </div>
                <span className={cn('status-badge text-[10px]', statusConfig.color)}>
                  {statusConfig.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Frequently Sold */}
      <div className="bg-white rounded-2xl border border-surface-200 p-4">
        <h3 className="text-sm font-semibold text-surface-800 mb-3">Frequently Sold Medicines</h3>
        <div className="grid grid-cols-2 gap-2">
          {[
            { name: 'Dolo 650', generic: 'Paracetamol', sales: 145, stock: 450 },
            { name: 'Pan 40', generic: 'Pantoprazole', sales: 98, stock: 320 },
            { name: 'Cetzine', generic: 'Cetirizine', sales: 87, stock: 280 },
            { name: 'Omez', generic: 'Omeprazole', sales: 76, stock: 200 },
          ].map((med) => (
            <div key={med.name} className="p-3 rounded-xl bg-surface-50 border border-surface-100">
              <p className="text-sm font-medium text-surface-800">{med.name}</p>
              <p className="text-[10px] text-surface-400 mb-2">{med.generic}</p>
              <div className="flex items-center justify-between">
                <span className="text-[10px] text-primary-600 font-medium">{med.sales} sold/mo</span>
                <span className="text-[10px] text-surface-500">Stock: {med.stock}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
