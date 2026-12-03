import React, { useEffect } from 'react';
import { CheckCircle2, AlertCircle, AlertTriangle, Info, X } from 'lucide-react';

export type ToastType = 'success' | 'error' | 'info' | 'warning';

interface ToastProps {
  id: string;
  type: ToastType;
  message: string;
  duration?: number;
  onClose: (id: string) => void;
}

export const Toast: React.FC<ToastProps> = ({
  id,
  type,
  message,
  duration = 4000,
  onClose,
}) => {
  useEffect(() => {
    if (duration > 0) {
      const timer = setTimeout(() => {
        onClose(id);
      }, duration);
      return () => clearTimeout(timer);
    }
  }, [id, duration, onClose]);

  const config = {
    success: {
      icon: <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />,
      bg: 'bg-white dark:bg-slate-900 border-emerald-500/30 dark:border-emerald-500/30',
      progress: 'bg-emerald-500',
    },
    error: {
      icon: <AlertCircle className="w-5 h-5 text-rose-500 shrink-0" />,
      bg: 'bg-white dark:bg-slate-900 border-rose-500/30 dark:border-rose-500/30',
      progress: 'bg-rose-500',
    },
    warning: {
      icon: <AlertTriangle className="w-5 h-5 text-amber-500 shrink-0" />,
      bg: 'bg-white dark:bg-slate-900 border-amber-500/30 dark:border-amber-500/30',
      progress: 'bg-amber-500',
    },
    info: {
      icon: <Info className="w-5 h-5 text-sky-500 shrink-0" />,
      bg: 'bg-white dark:bg-slate-900 border-sky-500/30 dark:border-sky-500/30',
      progress: 'bg-sky-500',
    },
  }[type];

  return (
    <div
      role="alert"
      className={`relative flex items-center gap-3 p-4 pr-10 rounded-2xl shadow-xl border backdrop-blur-md transition-all duration-300 animate-slide-up text-slate-800 dark:text-slate-100 ${config.bg} min-w-[320px] max-w-md overflow-hidden`}
    >
      {config.icon}
      <p className="text-sm font-medium leading-relaxed">{message}</p>
      <button
        onClick={() => onClose(id)}
        aria-label="Close notification"
        className="absolute right-3 top-3.5 p-1 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors"
      >
        <X className="w-4 h-4" />
      </button>
      {duration > 0 && (
        <div
          className={`absolute bottom-0 left-0 h-1 ${config.progress}`}
          style={{
            animation: `shrinkWidth ${duration}ms linear forwards`,
            width: '100%',
          }}
        />
      )}
    </div>
  );
};

export default Toast;
