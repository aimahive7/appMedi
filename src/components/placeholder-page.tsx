import { cn } from '@/lib/utils';
import { Construction, ArrowLeft } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router';

interface PlaceholderPageProps {
  title: string;
  description?: string;
  icon?: React.ComponentType<{ size?: number; className?: string }>;
}

export function PlaceholderPage({ title, description, icon: Icon = Construction }: PlaceholderPageProps) {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center p-6">
      <div className="w-16 h-16 rounded-2xl bg-surface-100 flex items-center justify-center mb-4">
        <Icon size={28} className="text-surface-400" />
      </div>
      <h2 className="text-lg font-bold text-surface-800 mb-1">{title}</h2>
      <p className="text-sm text-surface-500 max-w-sm mb-1">
        {description || 'This module is being built. All features will be fully interactive.'}
      </p>
      <p className="text-xs text-surface-400 font-mono mb-4">{location.pathname}</p>
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-surface-100 text-surface-600 text-sm font-medium hover:bg-surface-200 transition"
      >
        <ArrowLeft size={14} />
        Go Back
      </button>
    </div>
  );
}
