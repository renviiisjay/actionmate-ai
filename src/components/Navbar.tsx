import React from 'react';
import { 
  Bell, 
  Menu, 
  Zap, 
  ShieldCheck,
  Plus,
  Coins
} from 'lucide-react';
import { useFinancial } from '../context/FinancialContext';

interface NavbarProps {
  onOpenMobileMenu: () => void;
  onOpenQuickAdd: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenMobileMenu, onOpenQuickAdd }) => {
  const { alerts, setActiveTab, profile } = useFinancial();
  const unreadAlerts = alerts.filter(a => !a.read).length;

  return (
    <header className="sticky top-0 z-30 w-full bg-white/80 backdrop-blur-xl border-b border-slate-200/80 px-4 md:px-8 py-3 flex items-center justify-between shadow-xs">
      <div className="flex items-center gap-3">
        <button
          onClick={onOpenMobileMenu}
          className="p-2 text-slate-500 hover:text-slate-800 rounded-lg hover:bg-slate-100 md:hidden cursor-pointer"
        >
          <Menu className="w-5 h-5" />
        </button>

        <div>
          <h1 className="text-base md:text-lg font-bold text-slate-900 tracking-tight flex items-center gap-2">
            <span>Financial Overview</span>
            <span className="hidden sm:inline-block text-xs font-semibold text-purple-700 bg-purple-100 px-2.5 py-0.5 rounded-full border border-purple-200">
              ⚡ Action Mode Ready
            </span>
          </h1>
          <p className="text-xs text-slate-500 hidden sm:block">
            AI copilot & autonomous action planner for personal financial optimization
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2.5 md:gap-4">
        {/* Launch action agent button */}
        <button
          onClick={() => setActiveTab('action-agent')}
          className="hidden lg:flex items-center gap-2 px-3.5 py-2 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-semibold shadow-sm shadow-purple-600/20 transition-all cursor-pointer"
        >
          <Zap className="w-3.5 h-3.5 fill-current" />
          <span>Launch Action Agent</span>
        </button>

        {/* Quick Add Transaction Modal trigger */}
        <button
          onClick={onOpenQuickAdd}
          className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 text-xs font-semibold shadow-xs transition cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5 text-purple-600" />
          <span className="hidden sm:inline">Add Transaction</span>
        </button>

        {/* Notifications Icon */}
        <button
          onClick={() => setActiveTab('alerts')}
          className="relative p-2 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-slate-600 hover:text-slate-900 transition cursor-pointer shadow-xs"
          title="Smart Alerts"
        >
          <Bell className="w-4 h-4" />
          {unreadAlerts > 0 && (
            <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-rose-500 text-[10px] font-bold text-white shadow-sm">
              {unreadAlerts}
            </span>
          )}
        </button>

        {/* Generic Balance Pill */}
        <div className="hidden sm:flex items-center gap-2 pl-3 border-l border-slate-200">
          <div className="text-right">
            <span className="text-[10px] uppercase font-bold text-slate-400 block tracking-wider">Live Balance</span>
            <span className="text-xs font-bold font-mono text-slate-900">₹{profile.totalBalance.toLocaleString('en-IN')}</span>
          </div>
        </div>
      </div>
    </header>
  );
};
