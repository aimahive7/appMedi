import { useState } from 'react';
import { useNavigate } from 'react-router';
import { useAuth } from '@/hooks/use-auth';
import { DEMO_CREDENTIALS, INTERFACE_HOME_ROUTES } from '@/constants/roles';
import { cn } from '@/lib/utils';
import { Building2, Store, UserCheck, Heart, Truck, ArrowRight, Shield, Pill } from 'lucide-react';
import type { DemoCredential } from '@/types/auth';

const iconMap: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  Building2, Store, UserCheck, Heart, Truck,
};

export function LoginPage() {
  const [selectedRole, setSelectedRole] = useState<DemoCredential | null>(null);
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const { loginAsDemo } = useAuth();
  const navigate = useNavigate();

  const handleDemoLogin = async (credential: DemoCredential) => {
    setSelectedRole(credential);
    setIsLoggingIn(true);

    // Simulate brief loading
    await new Promise((resolve) => setTimeout(resolve, 600));

    loginAsDemo(credential);
    const homePath = INTERFACE_HOME_ROUTES[credential.interface];
    navigate(homePath);
  };

  return (
    <div className="min-h-screen bg-surface-950 flex flex-col relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-primary-600/20 rounded-full blur-[128px] -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-accent-600/15 rounded-full blur-[128px] translate-x-1/3 translate-y-1/3" />
        <div className="absolute top-1/2 left-1/2 w-[400px] h-[400px] bg-purple-600/10 rounded-full blur-[100px] -translate-x-1/2 -translate-y-1/2" />
        {/* Grid Pattern */}
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }} />
      </div>

      {/* Header */}
      <header className="relative z-10 flex items-center justify-between px-6 lg:px-12 py-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center shadow-lg shadow-primary-500/30">
            <Pill size={22} className="text-white" />
          </div>
          <div>
            <h1 className="text-white font-bold text-xl leading-tight">MediDistro</h1>
            <p className="text-surface-500 text-[11px]">Pharmaceutical Distribution Platform</p>
          </div>
        </div>
        <div className="hidden sm:flex items-center gap-2 text-surface-500 text-xs">
          <Shield size={14} />
          <span>Secure Login</span>
        </div>
      </header>

      {/* Main Content */}
      <div className="relative z-10 flex-1 flex items-center justify-center px-4 py-8">
        <div className="w-full max-w-4xl">
          {/* Title */}
          <div className="text-center mb-10">
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-3">
              Welcome to MediDistro
            </h2>
            <p className="text-surface-400 text-base lg:text-lg max-w-2xl mx-auto">
              Complete pharmaceutical distribution ecosystem connecting manufacturers, wholesalers, retailers, and customers.
            </p>
          </div>

          {/* Role Selection */}
          <div className="mb-6">
            <p className="text-center text-surface-500 text-sm mb-6">Select your role to explore the platform</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-3xl mx-auto">
              {DEMO_CREDENTIALS.map((credential) => {
                const Icon = iconMap[credential.icon] || Building2;
                const isSelected = selectedRole?.id === credential.id;
                const isLoading = isSelected && isLoggingIn;

                return (
                  <button
                    key={credential.id}
                    onClick={() => handleDemoLogin(credential)}
                    disabled={isLoggingIn}
                    className={cn(
                      'group relative flex flex-col items-start p-5 rounded-2xl border transition-all duration-300 text-left',
                      'hover:scale-[1.02] active:scale-[0.98]',
                      isSelected
                        ? 'bg-white/10 border-white/30 shadow-xl'
                        : 'bg-white/5 border-white/10 hover:bg-white/8 hover:border-white/20',
                      isLoggingIn && !isSelected && 'opacity-50 pointer-events-none'
                    )}
                  >
                    {/* Gradient Icon */}
                    <div className={cn(
                      'w-11 h-11 rounded-xl flex items-center justify-center mb-3 bg-gradient-to-br shadow-lg transition-transform group-hover:scale-110',
                      credential.color,
                    )}>
                      <Icon size={20} className="text-white" />
                    </div>

                    <h3 className="text-white font-semibold text-base mb-1">{credential.label}</h3>
                    <p className="text-surface-400 text-xs leading-relaxed mb-3">{credential.description}</p>

                    <div className="flex items-center gap-1.5 text-primary-400 text-xs font-medium mt-auto">
                      {isLoading ? (
                        <>
                          <div className="w-3.5 h-3.5 border-2 border-primary-400 border-t-transparent rounded-full animate-spin" />
                          <span>Signing in...</span>
                        </>
                      ) : (
                        <>
                          <span>Enter Dashboard</span>
                          <ArrowRight size={13} className="transition-transform group-hover:translate-x-1" />
                        </>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Supply Chain Visual */}
          <div className="mt-10 flex items-center justify-center gap-2 flex-wrap">
            {[
              { label: 'Manufacturer', color: 'bg-blue-500' },
              { label: '→', color: '' },
              { label: 'Wholesale', color: 'bg-indigo-500' },
              { label: '→', color: '' },
              { label: 'Retailer', color: 'bg-emerald-500' },
              { label: '→', color: '' },
              { label: 'Customer', color: 'bg-rose-500' },
            ].map((step, i) => (
              step.color ? (
                <span key={i} className={cn('px-3 py-1 rounded-full text-white text-[11px] font-medium', step.color)}>
                  {step.label}
                </span>
              ) : (
                <span key={i} className="text-surface-600 text-sm">→</span>
              )
            ))}
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="relative z-10 text-center py-4 text-surface-600 text-[11px]">
        <p>Demo Mode — No real data is being processed</p>
      </footer>
    </div>
  );
}
