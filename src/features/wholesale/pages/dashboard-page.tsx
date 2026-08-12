import { cn, formatCurrency } from '@/lib/utils';
import { wholesaleDashboardStats, salesTrendData, topMedicinesData, topRetailersData, orderStatusData, mockOrders } from '@/data/orders';
import {
  ShoppingCart, TrendingUp, Package, IndianRupee, Boxes,
  AlertTriangle, Clock, Truck, Users, UserCheck,
  ArrowUpRight, ArrowDownRight,
} from 'lucide-react';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, PieChart, Pie, Cell,
} from 'recharts';
import { ORDER_STATUS_CONFIG } from '@/constants/status';

const stats = wholesaleDashboardStats;

const statCards = [
  { label: "Today's Sales", value: stats.todaySales, icon: TrendingUp, change: '+12.5%', up: true, gradient: 'stat-card-emerald' },
  { label: "Today's Purchase", value: stats.todayPurchase, icon: Package, change: '+8.3%', up: true, gradient: 'stat-card-blue' },
  { label: 'Pending Orders', value: stats.pendingOrders, icon: ShoppingCart, change: '-3', up: false, gradient: 'stat-card-amber', isCurrency: false },
  { label: 'Outstanding', value: stats.outstandingAmount, icon: IndianRupee, change: '+2.1%', up: true, gradient: 'stat-card-rose' },
  { label: 'Inventory Value', value: stats.inventoryValue, icon: Boxes, gradient: 'stat-card-violet' },
  { label: 'Low Stock', value: stats.lowStock, icon: AlertTriangle, gradient: 'stat-card-orange', isCurrency: false },
  { label: 'Near Expiry', value: stats.nearExpiry, icon: Clock, gradient: 'stat-card-teal', isCurrency: false },
  { label: 'Active Deliveries', value: stats.activeDeliveries, icon: Truck, gradient: 'stat-card-indigo', isCurrency: false },
];

export function WholesaleDashboardPage() {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-surface-900">Dashboard</h1>
        <p className="text-surface-500 text-sm mt-0.5">Welcome back! Here's your business overview for today.</p>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((card) => {
          const Icon = card.icon;
          return (
            <div key={card.label} className={cn('rounded-2xl p-4 text-white relative overflow-hidden', card.gradient)}>
              <div className="absolute top-0 right-0 w-20 h-20 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
              <div className="relative">
                <div className="flex items-center justify-between mb-2">
                  <div className="w-9 h-9 rounded-xl bg-white/20 flex items-center justify-center">
                    <Icon size={18} />
                  </div>
                  {card.change && (
                    <div className={cn(
                      'flex items-center gap-0.5 text-[11px] font-medium px-1.5 py-0.5 rounded-full',
                      card.up ? 'bg-white/20 text-white' : 'bg-white/20 text-white'
                    )}>
                      {card.up ? <ArrowUpRight size={11} /> : <ArrowDownRight size={11} />}
                      {card.change}
                    </div>
                  )}
                </div>
                <p className="text-white/70 text-xs font-medium mb-0.5">{card.label}</p>
                <p className="text-xl font-bold">
                  {card.isCurrency === false ? card.value : formatCurrency(card.value)}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Sales & Purchase Trend */}
        <div className="bg-white rounded-2xl border border-surface-200 p-5">
          <h3 className="text-sm font-semibold text-surface-800 mb-4">Sales & Purchase Trend</h3>
          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={salesTrendData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} tickFormatter={(v) => `₹${(v / 100000).toFixed(0)}L`} />
              <Tooltip
                contentStyle={{ borderRadius: '12px', border: '1px solid #e2e8f0', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                formatter={(value: number) => [formatCurrency(value), '']}
              />
              <Line type="monotone" dataKey="sales" stroke="#10b981" strokeWidth={2.5} dot={{ fill: '#10b981', strokeWidth: 0, r: 4 }} name="Sales" />
              <Line type="monotone" dataKey="purchases" stroke="#3b82f6" strokeWidth={2.5} dot={{ fill: '#3b82f6', strokeWidth: 0, r: 4 }} name="Purchases" />
            </LineChart>
          </ResponsiveContainer>
          <div className="flex items-center gap-4 mt-2 justify-center">
            <div className="flex items-center gap-1.5 text-xs text-surface-600"><div className="w-3 h-0.5 rounded bg-primary-500" />Sales</div>
            <div className="flex items-center gap-1.5 text-xs text-surface-600"><div className="w-3 h-0.5 rounded bg-accent-500" />Purchases</div>
          </div>
        </div>

        {/* Order Status Distribution */}
        <div className="bg-white rounded-2xl border border-surface-200 p-5">
          <h3 className="text-sm font-semibold text-surface-800 mb-4">Order Status Distribution</h3>
          <div className="flex items-center gap-6">
            <ResponsiveContainer width="50%" height={220}>
              <PieChart>
                <Pie
                  data={orderStatusData}
                  cx="50%"
                  cy="50%"
                  innerRadius={55}
                  outerRadius={85}
                  dataKey="count"
                  paddingAngle={3}
                  cornerRadius={4}
                >
                  {orderStatusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ borderRadius: '12px', border: '1px solid #e2e8f0' }} />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex-1 space-y-2.5">
              {orderStatusData.map((item) => (
                <div key={item.status} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                    <span className="text-xs text-surface-600">{item.status}</span>
                  </div>
                  <span className="text-xs font-semibold text-surface-800">{item.count}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Second Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Top Medicines */}
        <div className="bg-white rounded-2xl border border-surface-200 p-5">
          <h3 className="text-sm font-semibold text-surface-800 mb-4">Top Selling Medicines</h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={topMedicinesData} layout="vertical" barCategoryGap={8}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" horizontal={false} />
              <XAxis type="number" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}K`} />
              <YAxis type="category" dataKey="name" tick={{ fontSize: 11, fill: '#64748b' }} axisLine={false} tickLine={false} width={80} />
              <Bar dataKey="sales" fill="#10b981" radius={[0, 6, 6, 0]} barSize={18} />
              <Tooltip contentStyle={{ borderRadius: '12px', border: '1px solid #e2e8f0' }} formatter={(value: number) => [formatCurrency(value), 'Sales']} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Top Retailers */}
        <div className="bg-white rounded-2xl border border-surface-200 p-5">
          <h3 className="text-sm font-semibold text-surface-800 mb-4">Top Retailers</h3>
          <div className="space-y-3">
            {topRetailersData.map((retailer, i) => (
              <div key={retailer.name} className="flex items-center gap-3">
                <div className={cn(
                  'w-7 h-7 rounded-lg flex items-center justify-center text-[11px] font-bold',
                  i === 0 ? 'bg-amber-100 text-amber-700' :
                  i === 1 ? 'bg-surface-200 text-surface-600' :
                  i === 2 ? 'bg-orange-100 text-orange-600' :
                  'bg-surface-100 text-surface-500'
                )}>
                  {i + 1}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-surface-800 truncate">{retailer.name}</p>
                  <p className="text-[11px] text-surface-500">{retailer.orders} orders</p>
                </div>
                <p className="text-sm font-semibold text-surface-700">{formatCurrency(retailer.value)}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Salesman Performance */}
        <div className="bg-white rounded-2xl border border-surface-200 p-5">
          <h3 className="text-sm font-semibold text-surface-800 mb-4">Salesman Performance</h3>
          <div className="space-y-3">
            {[
              { name: 'Rajesh Gowda', area: 'Koramangala', sales: 34500, target: 50000 },
              { name: 'Manoj Kumar', area: 'Jayanagar', sales: 28900, target: 45000 },
              { name: 'Sunil Reddy', area: 'BTM Layout', sales: 22100, target: 40000 },
              { name: 'Prakash T', area: 'E-City', sales: 15600, target: 35000 },
            ].map((sm) => {
              const pct = Math.round((sm.sales / sm.target) * 100);
              return (
                <div key={sm.name} className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-surface-800">{sm.name}</p>
                      <p className="text-[11px] text-surface-500">{sm.area}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs font-semibold text-surface-700">{formatCurrency(sm.sales)}</p>
                      <p className="text-[10px] text-surface-400">{pct}% of target</p>
                    </div>
                  </div>
                  <div className="h-1.5 bg-surface-100 rounded-full overflow-hidden">
                    <div
                      className={cn(
                        'h-full rounded-full transition-all',
                        pct >= 80 ? 'bg-primary-500' : pct >= 50 ? 'bg-amber-500' : 'bg-red-500'
                      )}
                      style={{ width: `${Math.min(pct, 100)}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Recent Orders */}
      <div className="bg-white rounded-2xl border border-surface-200 p-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-semibold text-surface-800">Recent Orders</h3>
          <button className="text-xs text-primary-600 hover:text-primary-700 font-medium">View All</button>
        </div>
        <div className="overflow-x-auto">
          <table className="data-table">
            <thead>
              <tr>
                <th>Order #</th>
                <th>Date</th>
                <th>Buyer</th>
                <th>Type</th>
                <th>Amount</th>
                <th>Status</th>
                <th>Payment</th>
              </tr>
            </thead>
            <tbody>
              {mockOrders.slice(0, 5).map((order) => {
                const statusConfig = ORDER_STATUS_CONFIG[order.status];
                return (
                  <tr key={order.id}>
                    <td className="font-medium text-surface-800">{order.orderNumber}</td>
                    <td>{new Date(order.date).toLocaleDateString('en-IN', { day: '2-digit', month: 'short' })}</td>
                    <td>
                      <div>
                        <p className="text-surface-800 font-medium text-xs">{order.buyerName}</p>
                        <p className="text-[10px] text-surface-400">{order.buyerType}</p>
                      </div>
                    </td>
                    <td className="capitalize text-xs">{order.type.replace('_', ' ')}</td>
                    <td className="font-semibold text-surface-800">{formatCurrency(order.totalAmount)}</td>
                    <td>
                      <span className={cn('status-badge', statusConfig.color)}>
                        <span className={cn('status-dot', statusConfig.dot)} />
                        {statusConfig.label}
                      </span>
                    </td>
                    <td>
                      <span className={cn(
                        'text-xs font-medium px-2 py-0.5 rounded-full',
                        order.paymentStatus === 'paid' ? 'bg-green-50 text-green-700' : 'bg-amber-50 text-amber-700'
                      )}>
                        {order.paymentStatus}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Quick Info Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl border border-surface-200 p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center">
            <Users size={18} className="text-blue-600" />
          </div>
          <div>
            <p className="text-xs text-surface-500">Total Retailers</p>
            <p className="text-lg font-bold text-surface-800">{stats.totalRetailers}</p>
          </div>
        </div>
        <div className="bg-white rounded-2xl border border-surface-200 p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-amber-50 flex items-center justify-center">
            <UserCheck size={18} className="text-amber-600" />
          </div>
          <div>
            <p className="text-xs text-surface-500">Active Salesmen</p>
            <p className="text-lg font-bold text-surface-800">{stats.totalSalesmen}</p>
          </div>
        </div>
        <div className="bg-white rounded-2xl border border-surface-200 p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center">
            <TrendingUp size={18} className="text-emerald-600" />
          </div>
          <div>
            <p className="text-xs text-surface-500">Monthly Revenue</p>
            <p className="text-lg font-bold text-surface-800">{formatCurrency(stats.monthlyRevenue)}</p>
          </div>
        </div>
        <div className="bg-white rounded-2xl border border-surface-200 p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-violet-50 flex items-center justify-center">
            <Package size={18} className="text-violet-600" />
          </div>
          <div>
            <p className="text-xs text-surface-500">Monthly Purchase</p>
            <p className="text-lg font-bold text-surface-800">{formatCurrency(stats.monthlyPurchase)}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
