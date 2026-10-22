import React from 'react';
import { 
  Bell, 
  AlertTriangle, 
  AlertCircle, 
  Info, 
  Sparkles, 
  Check, 
  Zap
} from 'lucide-react';
import { useFinancial } from '../context/FinancialContext';

export const AlertsView: React.FC = () => {
  const { alerts, markAlertRead, setActiveTab } = useFinancial();

  const getAlertIcon = (type: string) => {
    switch (type) {
      case 'warning':
        return <AlertTriangle className="w-5 h-5 text-amber-600" />;
      case 'alert':
        return <AlertCircle className="w-5 h-5 text-rose-600" />;
      case 'tip':
        return <Sparkles className="w-5 h-5 text-purple-600" />;
      case 'info':
      default:
        return <Info className="w-5 h-5 text-cyan-600" />;
    }
  };

  const getAlertBorder = (type: string) => {
    switch (type) {
      case 'warning':
        return 'border-amber-200 bg-amber-50/50';
      case 'alert':
        return 'border-rose-200 bg-rose-50/50';
      case 'tip':
        return 'border-purple-200 bg-purple-50/50';
      case 'info':
      default:
        return 'border-cyan-200 bg-cyan-50/50';
    }
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div>
        <h2 className="text-xl md:text-2xl font-bold text-slate-900 tracking-tight flex items-center gap-2">
          <Bell className="w-6 h-6 text-purple-600" />
          <span>Smart Alerts & Sentinel Notifications</span>
        </h2>
        <p className="text-xs md:text-sm text-slate-500">
          Automated warnings for runaway dining, inactive auto-debits, bill due dates, and budget headroom
        </p>
      </div>

      {/* Alert Feed */}
      <div className="space-y-3">
        {alerts.map((alert) => (
          <div
            key={alert.id}
            className={`p-5 rounded-2xl border transition-all flex flex-col sm:flex-row items-start justify-between gap-4 ${getAlertBorder(
              alert.type
            )} ${alert.read ? 'opacity-70 bg-white' : 'shadow-xs'}`}
          >
            <div className="flex items-start gap-4">
              <div className="p-2.5 rounded-xl bg-white border border-slate-200 shrink-0 mt-0.5 shadow-2xs">
                {getAlertIcon(alert.type)}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-sm md:text-base font-bold text-slate-900">{alert.title}</h3>
                  {!alert.read && (
                    <span className="w-2 h-2 rounded-full bg-purple-600" />
                  )}
                </div>
                <p className="text-xs md:text-sm text-slate-600 mt-1 max-w-2xl leading-relaxed">
                  {alert.message}
                </p>
                <span className="text-[11px] text-slate-400 font-mono mt-2 block">
                  Detected {alert.timestamp} • ActionMate Sentinel Engine
                </span>
              </div>
            </div>

            <div className="flex flex-row sm:flex-col items-center sm:items-end justify-between w-full sm:w-auto gap-2 shrink-0 self-end sm:self-center">
              {alert.actionLabel && (
                <button
                  onClick={() => setActiveTab('action-agent')}
                  className="px-3.5 py-1.5 rounded-lg bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold flex items-center gap-1.5 transition shadow-xs cursor-pointer"
                >
                  <Zap className="w-3.5 h-3.5 fill-current" />
                  <span>{alert.actionLabel}</span>
                </button>
              )}

              {!alert.read && (
                <button
                  onClick={() => markAlertRead(alert.id)}
                  className="px-2.5 py-1 text-slate-500 hover:text-slate-800 text-xs flex items-center gap-1 transition cursor-pointer font-medium"
                >
                  <Check className="w-3.5 h-3.5" />
                  <span>Mark as read</span>
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
