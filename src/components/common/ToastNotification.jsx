import React, { useEffect } from 'react';
import { CheckCircle2, AlertCircle, Info, AlertTriangle, X } from 'lucide-react';

export default function ToastNotification({ toast, onDismiss }) {
  useEffect(() => {
    if (!toast) return;

    const timer = setTimeout(() => {
      onDismiss();
    }, toast.duration || 3500);

    return () => clearTimeout(timer);
  }, [toast, onDismiss]);

  if (!toast) return null;

  const typeConfig = {
    success: {
      icon: CheckCircle2,
      iconColor: 'text-emerald-400',
      iconBg: 'bg-emerald-500/20',
      borderColor: 'border-emerald-600/30',
    },
    info: {
      icon: Info,
      iconColor: 'text-brand-400',
      iconBg: 'bg-brand-500/20',
      borderColor: 'border-brand-500/30',
    },
    warning: {
      icon: AlertTriangle,
      iconColor: 'text-amber-400',
      iconBg: 'bg-amber-500/20',
      borderColor: 'border-amber-500/30',
    },
    error: {
      icon: AlertCircle,
      iconColor: 'text-rose-400',
      iconBg: 'bg-rose-500/20',
      borderColor: 'border-rose-500/30',
    },
  };

  const config = typeConfig[toast.type || 'info'] || typeConfig.info;
  const Icon = config.icon;

  return (
    <div className="fixed bottom-6 right-6 z-50 max-w-sm w-full mx-auto px-4 sm:px-0">
      <div 
        className={`bg-slate-900/95 text-white p-3.5 sm:p-4 rounded-2xl shadow-2xl backdrop-blur-md border ${config.borderColor} flex items-start space-x-3 transition-all transform ease-out duration-300 animate-in slide-in-from-bottom-5`}
        role="status"
        aria-live="polite"
      >
        <div className={`w-7 h-7 rounded-full ${config.iconBg} flex items-center justify-center flex-shrink-0 mt-0.5`}>
          <Icon className={`w-4 h-4 ${config.iconColor}`} />
        </div>

        <div className="flex-1 min-w-0 pr-1">
          <p className="font-semibold text-white text-xs leading-snug">
            {toast.title}
          </p>
          {toast.description && (
            <p className="text-[11px] text-slate-300 mt-0.5 leading-relaxed">
              {toast.description}
            </p>
          )}
        </div>

        <button
          type="button"
          onClick={onDismiss}
          className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800 transition-colors cursor-pointer flex-shrink-0"
          aria-label="Dismiss notification"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
