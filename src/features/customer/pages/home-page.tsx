import { cn } from '@/lib/utils';
import { mockMedicines } from '@/data/medicines';
import { mockRetailers } from '@/data/retailers';
import {
  Search, Upload, RefreshCw, Tag, Pill,
  ChevronRight, MapPin, Star, Clock,
  Tablets, Stethoscope, Baby, Heart,
  ShieldCheck, Droplets, Syringe, ShoppingBag,
} from 'lucide-react';

const categories = [
  { name: 'Tablets', icon: Pill, color: 'bg-blue-50 text-blue-600' },
  { name: 'Syrups', icon: Droplets, color: 'bg-amber-50 text-amber-600' },
  { name: 'Capsules', icon: Tablets, color: 'bg-emerald-50 text-emerald-600' },
  { name: 'Injections', icon: Syringe, color: 'bg-red-50 text-red-600' },
  { name: 'Supplements', icon: ShieldCheck, color: 'bg-violet-50 text-violet-600' },
  { name: 'Baby Care', icon: Baby, color: 'bg-pink-50 text-pink-600' },
  { name: 'Ayurvedic', icon: Heart, color: 'bg-green-50 text-green-600' },
  { name: 'Devices', icon: Stethoscope, color: 'bg-indigo-50 text-indigo-600' },
];

export function CustomerHomePage() {
  const nearbyStores = mockRetailers.slice(0, 3);
  const popularMeds = mockMedicines.filter((m) => !m.prescriptionRequired).slice(0, 4);

  return (
    <div className="space-y-5 pb-4">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-rose-500 to-pink-600 p-5 pb-8 -mt-0">
        <h2 className="text-white font-bold text-lg mb-1">What are you looking for?</h2>
        <p className="text-rose-100 text-xs mb-4">Search medicines, health products & more</p>

        {/* Search Bar */}
        <div className="bg-white rounded-xl flex items-center gap-2 px-3.5 py-3 shadow-lg shadow-rose-900/20">
          <Search size={18} className="text-surface-400" />
          <input
            type="text"
            placeholder="Search medicines, health products..."
            className="flex-1 outline-none text-sm bg-transparent text-surface-800 placeholder:text-surface-400"
          />
        </div>
      </div>

      {/* Quick Actions */}
      <div className="px-4 -mt-5">
        <div className="grid grid-cols-3 gap-3">
          <button className="bg-white rounded-2xl p-3 flex flex-col items-center gap-2 shadow-sm border border-surface-100 active:scale-95 transition">
            <div className="w-10 h-10 rounded-xl bg-rose-50 flex items-center justify-center">
              <Upload size={18} className="text-rose-600" />
            </div>
            <span className="text-[11px] font-medium text-surface-700">Upload Rx</span>
          </button>
          <button className="bg-white rounded-2xl p-3 flex flex-col items-center gap-2 shadow-sm border border-surface-100 active:scale-95 transition">
            <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center">
              <RefreshCw size={18} className="text-blue-600" />
            </div>
            <span className="text-[11px] font-medium text-surface-700">Reorder</span>
          </button>
          <button className="bg-white rounded-2xl p-3 flex flex-col items-center gap-2 shadow-sm border border-surface-100 active:scale-95 transition">
            <div className="w-10 h-10 rounded-xl bg-amber-50 flex items-center justify-center">
              <Tag size={18} className="text-amber-600" />
            </div>
            <span className="text-[11px] font-medium text-surface-700">Offers</span>
          </button>
        </div>
      </div>

      {/* Categories */}
      <div className="px-4">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-semibold text-surface-800">Shop by Category</h3>
          <button className="text-xs text-rose-600 font-medium flex items-center gap-0.5">
            See All <ChevronRight size={13} />
          </button>
        </div>
        <div className="grid grid-cols-4 gap-3">
          {categories.map((cat) => {
            const Icon = cat.icon;
            return (
              <button key={cat.name} className="flex flex-col items-center gap-1.5 active:scale-95 transition">
                <div className={cn('w-12 h-12 rounded-2xl flex items-center justify-center', cat.color)}>
                  <Icon size={20} />
                </div>
                <span className="text-[10px] text-surface-600 font-medium">{cat.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Nearby Medical Stores */}
      <div className="px-4">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-semibold text-surface-800">Nearby Medical Stores</h3>
          <button className="text-xs text-rose-600 font-medium flex items-center gap-0.5">
            View All <ChevronRight size={13} />
          </button>
        </div>
        <div className="space-y-2.5">
          {nearbyStores.map((store) => (
            <button key={store.id} className="w-full bg-white rounded-2xl p-3.5 flex items-center gap-3 border border-surface-100 shadow-sm text-left active:scale-[0.99] transition">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-50 to-teal-50 flex items-center justify-center flex-shrink-0">
                <Pill size={20} className="text-emerald-600" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-surface-800 truncate">{store.shopName}</p>
                <p className="text-[11px] text-surface-500 flex items-center gap-1 mt-0.5">
                  <MapPin size={10} /> {store.area}, {store.city}
                </p>
                <div className="flex items-center gap-2 mt-1">
                  <span className="flex items-center gap-0.5 text-[10px] text-amber-600 font-medium">
                    <Star size={10} className="fill-amber-400 text-amber-400" /> 4.5
                  </span>
                  <span className="text-[10px] text-surface-400">•</span>
                  <span className="text-[10px] text-surface-500 flex items-center gap-0.5">
                    <Clock size={9} /> 1.2 km
                  </span>
                </div>
              </div>
              <ChevronRight size={16} className="text-surface-400" />
            </button>
          ))}
        </div>
      </div>

      {/* Popular Medicines */}
      <div className="px-4">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-semibold text-surface-800">Popular Medicines</h3>
          <button className="text-xs text-rose-600 font-medium flex items-center gap-0.5">
            See All <ChevronRight size={13} />
          </button>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {popularMeds.map((med) => (
            <div key={med.id} className="bg-white rounded-2xl border border-surface-100 p-3 shadow-sm">
              <div className="w-full h-20 rounded-xl bg-gradient-to-br from-surface-50 to-surface-100 flex items-center justify-center mb-2">
                <Pill size={28} className="text-surface-300" />
              </div>
              <p className="text-sm font-medium text-surface-800 truncate">{med.name}</p>
              <p className="text-[10px] text-surface-400 truncate">{med.genericName} · {med.manufacturer}</p>
              <div className="flex items-center justify-between mt-2">
                <p className="text-sm font-bold text-surface-800">₹35</p>
                <button className="w-7 h-7 rounded-lg bg-rose-50 flex items-center justify-center text-rose-600 active:scale-90 transition">
                  <ShoppingBag size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Orders */}
      <div className="px-4">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-semibold text-surface-800">Recent Orders</h3>
          <button className="text-xs text-rose-600 font-medium flex items-center gap-0.5">
            View All <ChevronRight size={13} />
          </button>
        </div>
        <div className="bg-white rounded-2xl border border-surface-100 p-3.5 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center flex-shrink-0">
              <ShoppingBag size={16} className="text-blue-600" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-surface-800">Order #RT-2608-001</p>
              <p className="text-[11px] text-surface-500">2 items · ₹190</p>
            </div>
            <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-amber-50 text-amber-700">Pending</span>
          </div>
        </div>
      </div>
    </div>
  );
}
