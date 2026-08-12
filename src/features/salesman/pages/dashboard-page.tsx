import { cn, formatCurrency } from '@/lib/utils';
import { mockRetailers } from '@/data/retailers';
import { mockSalesmen } from '@/data/customers';
import {
  ShoppingCart, IndianRupee, Users, MapPin,
  CheckCircle2, Clock, Target, TrendingUp,
  ChevronRight, Navigation, Phone,
} from 'lucide-react';

const salesman = mockSalesmen[0]; // Current logged-in salesman
const assignedRetailers = mockRetailers.filter((r) => salesman.assignedRetailers.includes(r.id));

export function SalesmanDashboardPage() {
  return (
    <div className="space-y-4 p-4">
      {/* Quick Stats */}
      <div className="grid grid-cols-2 gap-3">
        <div className="mobile-card">
          <div className="flex items-center gap-2 mb-1">
            <ShoppingCart size={14} className="text-amber-500" />
            <span className="text-[11px] text-surface-500">Today's Orders</span>
          </div>
          <p className="text-2xl font-bold text-surface-800">{salesman.todayOrders}</p>
          <div className="flex items-center gap-2 mt-1">
            <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-green-50 text-green-700 font-medium">
              <CheckCircle2 size={9} className="inline mr-0.5" /> 2 completed
            </span>
            <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-amber-50 text-amber-700 font-medium">
              <Clock size={9} className="inline mr-0.5" /> 2 pending
            </span>
          </div>
        </div>

        <div className="mobile-card">
          <div className="flex items-center gap-2 mb-1">
            <IndianRupee size={14} className="text-emerald-500" />
            <span className="text-[11px] text-surface-500">Today's Sales</span>
          </div>
          <p className="text-2xl font-bold text-surface-800">{formatCurrency(salesman.todaySales)}</p>
          <div className="mt-1">
            <div className="flex items-center justify-between text-[10px] text-surface-500 mb-0.5">
              <span>Target: {formatCurrency(salesman.dailyTarget)}</span>
              <span>{Math.round((salesman.todaySales / salesman.dailyTarget) * 100)}%</span>
            </div>
            <div className="h-1.5 bg-surface-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-amber-400 to-orange-500 rounded-full"
                style={{ width: `${Math.min((salesman.todaySales / salesman.dailyTarget) * 100, 100)}%` }}
              />
            </div>
          </div>
        </div>

        <div className="mobile-card">
          <div className="flex items-center gap-2 mb-1">
            <Users size={14} className="text-blue-500" />
            <span className="text-[11px] text-surface-500">Retailers Visited</span>
          </div>
          <p className="text-2xl font-bold text-surface-800">
            {salesman.todayVisits}<span className="text-sm text-surface-400 font-normal">/{salesman.todayVisits + salesman.pendingVisits}</span>
          </p>
        </div>

        <div className="mobile-card">
          <div className="flex items-center gap-2 mb-1">
            <IndianRupee size={14} className="text-violet-500" />
            <span className="text-[11px] text-surface-500">Collection</span>
          </div>
          <p className="text-2xl font-bold text-surface-800">{formatCurrency(salesman.collectionAmount)}</p>
        </div>
      </div>

      {/* Route Status */}
      <div className="mobile-card">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-amber-50 flex items-center justify-center">
              <Target size={16} className="text-amber-600" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-surface-800">Today's Route</h3>
              <p className="text-[10px] text-surface-500">{salesman.assignedArea}</p>
            </div>
          </div>
          <div className="flex items-center gap-1 px-2 py-1 rounded-full bg-green-50 text-green-700 text-[10px] font-medium">
            <Navigation size={10} />
            In Progress
          </div>
        </div>

        {/* Route Progress */}
        <div className="space-y-0">
          {assignedRetailers.map((retailer, i) => {
            const isVisited = i < salesman.todayVisits;
            const isCurrent = i === salesman.todayVisits;
            return (
              <div key={retailer.id} className="flex gap-3">
                {/* Timeline Line */}
                <div className="flex flex-col items-center">
                  <div className={cn(
                    'w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 border-2',
                    isVisited ? 'bg-green-500 border-green-500' :
                    isCurrent ? 'bg-amber-500 border-amber-500 pulse-ring text-amber-500' :
                    'bg-white border-surface-300'
                  )}>
                    {isVisited && <CheckCircle2 size={14} className="text-white" />}
                    {isCurrent && <div className="w-2 h-2 rounded-full bg-white" />}
                  </div>
                  {i < assignedRetailers.length - 1 && (
                    <div className={cn('w-0.5 h-12 my-0.5', isVisited ? 'bg-green-300' : 'bg-surface-200')} />
                  )}
                </div>

                {/* Retailer Info */}
                <div className={cn(
                  'flex-1 pb-3 rounded-xl p-2.5 -mt-1 mb-1',
                  isCurrent ? 'bg-amber-50 border border-amber-200' : ''
                )}>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className={cn('text-sm font-medium', isVisited ? 'text-surface-500' : 'text-surface-800')}>
                        {retailer.shopName}
                      </p>
                      <p className="text-[10px] text-surface-400 flex items-center gap-1">
                        <MapPin size={9} /> {retailer.area}
                      </p>
                    </div>
                    {isCurrent && (
                      <button className="w-8 h-8 rounded-full bg-amber-500 flex items-center justify-center text-white shadow-lg shadow-amber-500/30">
                        <Phone size={14} />
                      </button>
                    )}
                  </div>
                  {isCurrent && (
                    <div className="mt-2 flex items-center gap-2">
                      <span className="text-[10px] text-amber-700 font-medium">Outstanding: {formatCurrency(retailer.outstandingAmount)}</span>
                      <span className="text-[10px] text-surface-400">•</span>
                      <span className="text-[10px] text-surface-500">Credit: {formatCurrency(retailer.creditLimit)}</span>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Recent Activity */}
      <div className="mobile-card">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-semibold text-surface-800">Recent Orders</h3>
          <button className="text-xs text-amber-600 font-medium flex items-center gap-0.5">
            View All <ChevronRight size={13} />
          </button>
        </div>
        <div className="space-y-2.5">
          {[
            { shop: 'HealthPlus Medical', amount: 6378, status: 'processing', time: '09:30 AM' },
            { shop: 'MedCare Pharmacy', amount: 4250, status: 'pending', time: '10:15 AM' },
          ].map((order, i) => (
            <div key={i} className="flex items-center gap-3 p-3 rounded-xl bg-surface-50">
              <div className={cn(
                'w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0',
                order.status === 'processing' ? 'bg-indigo-50' : 'bg-amber-50'
              )}>
                <ShoppingCart size={16} className={order.status === 'processing' ? 'text-indigo-600' : 'text-amber-600'} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-surface-800 truncate">{order.shop}</p>
                <p className="text-[11px] text-surface-500">{order.time} · {formatCurrency(order.amount)}</p>
              </div>
              <span className={cn(
                'text-[10px] font-medium px-2 py-0.5 rounded-full capitalize',
                order.status === 'processing' ? 'bg-indigo-50 text-indigo-700' : 'bg-amber-50 text-amber-700'
              )}>
                {order.status}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Monthly Performance */}
      <div className="mobile-card">
        <div className="flex items-center gap-2 mb-3">
          <TrendingUp size={16} className="text-amber-500" />
          <h3 className="text-sm font-semibold text-surface-800">Monthly Performance</h3>
        </div>
        <div className="grid grid-cols-3 gap-3">
          <div className="text-center p-2 rounded-xl bg-surface-50">
            <p className="text-lg font-bold text-surface-800">{formatCurrency(salesman.monthlySales)}</p>
            <p className="text-[10px] text-surface-500">Total Sales</p>
          </div>
          <div className="text-center p-2 rounded-xl bg-surface-50">
            <p className="text-lg font-bold text-surface-800">67</p>
            <p className="text-[10px] text-surface-500">Orders</p>
          </div>
          <div className="text-center p-2 rounded-xl bg-surface-50">
            <p className="text-lg font-bold text-surface-800">92%</p>
            <p className="text-[10px] text-surface-500">Target Met</p>
          </div>
        </div>
      </div>
    </div>
  );
}
