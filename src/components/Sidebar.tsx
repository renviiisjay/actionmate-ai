import React from 'react';
import { 
  LayoutDashboard, 
  Bot, 
  Zap, 
  ReceiptIndianRupee, 
  Target, 
  Bell, 
  ShieldCheck, 
  Sparkles,
  ChevronRight,
  TrendingUp,
  X,
  CreditCard
} from 'lucide-react';
import { useFinancial } from '../context/FinancialContext';

interface SidebarProps {
  mobileOpen: boolean;
  setMobileOpen: (open: boolean) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ mobileOpen, setMobileOpen }) => {
  const { activeTab, setActiveTab, alerts, profile } = useFinancial();
  const unreadAlerts = alerts.filter(a => !a.read).length;

  const navItems = [
    {
      id: 'dashboard',
      label: 'Financial Dashboard',
      icon: LayoutDashboard,
      badge: null,
      desc: 'Balance, cashflow & KPIs',
    },
    {
      id: 'action-agent',
      label: 'Action Agent',
      icon: Zap,
      badge: 'Autonomous',
      desc: 'Goal planner & execution',
    },
    {
      id: 'copilot',
      label: 'AI Copilot Chat',
      icon: Bot,
      badge: 'Assistant',
      desc: 'Personalized advisory Q&A',
    },
    {
      id: 'transactions',
      label: 'Transactions & Anomaly',
      icon: ReceiptIndianRupee,
      badge: null,
      desc: 'Auditing & categorization',
    },
    {
      id: 'goals',
      label: 'Savings Goals',
      icon: Target,
      badge: null,
      desc: 'Target vaults & deadlines',
    },
    {
      id: 'alerts',
      label: 'Smart Alerts',
      icon: Bell,
      badge: unreadAlerts > 0 ? `${unreadAlerts} new` : null,
      desc: 'Limit & due date alerts',
    },
  ];

  return (
    <>
      {/* Mobile backdrop */}
      {mobileOpen && (
        <div 
          className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-40 md:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      <aside
        className={`fixed top-0 left-0 h-screen w-72 bg-white border-r border-slate-200 z-50 flex flex-col transition-transform duration-300 md:translate-x-0 shadow-sm ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Brand Header */}
        <div className="p-6 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-purple-600 via-indigo-600 to-cyan-500 p-[2px] shadow-md shadow-purple-500/20">
                <div className="w-full h-full bg-white rounded-[10px] flex items-center justify-center">
                  <Zap className="w-5 h-5 text-purple-600 fill-purple-100" />
                </div>
              </div>
              <span className="absolute -top-1 -right-1 flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-purple-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-purple-500"></span>
              </span>
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-bold text-lg tracking-tight text-slate-900">ActionMate</span>
                <span className="text-[10px] font-semibold uppercase tracking-wider bg-purple-100 text-purple-700 px-1.5 py-0.5 rounded border border-purple-200">
                  AI
                </span>
              </div>
              <p className="text-[11px] text-slate-500 font-medium">Think Smarter. Act Financially.</p>
            </div>
          </div>
          <button 
            className="md:hidden text-slate-400 hover:text-slate-700 p-1"
            onClick={() => setMobileOpen(false)}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Generic Demo Workspace Card (No specific person) */}
        <div className="px-4 py-3 mx-3 my-3 rounded-xl bg-slate-50 border border-slate-200/80 flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-purple-100 text-purple-700 border border-purple-200 flex items-center justify-center font-bold text-sm shadow-sm">
            <CreditCard className="w-4 h-4" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-xs font-bold text-slate-800 truncate">Fintech Demo Workspace</p>
            <p className="text-[10px] text-slate-500 truncate font-mono">Sandbox • Multi-Bank Link</p>
          </div>
          <div className="flex items-center gap-1 bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded text-[10px] font-semibold border border-emerald-200">
            <ShieldCheck className="w-3 h-3" />
            <span>Active</span>
          </div>
        </div>

        {/* Navigation items */}
        <nav className="flex-1 px-3 space-y-1.5 overflow-y-auto py-2">
          <div className="px-3 pb-1 text-[11px] font-bold uppercase tracking-wider text-slate-400">
            Tools & Features
          </div>
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id as any);
                  setMobileOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-left transition-all group relative cursor-pointer ${
                  isActive
                    ? 'bg-purple-50 text-purple-950 font-semibold border border-purple-200 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                }`}
              >
                <div
                  className={`p-2 rounded-lg transition-colors ${
                    isActive
                      ? 'bg-purple-600 text-white shadow-sm shadow-purple-600/30'
                      : 'bg-slate-100 text-slate-500 group-hover:bg-purple-100 group-hover:text-purple-700'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <span className="text-sm truncate">{item.label}</span>
                    {item.badge && (
                      <span
                        className={`text-[10px] px-1.5 py-0.5 rounded-full font-semibold border ${
                          item.badge.includes('new')
                            ? 'bg-amber-100 text-amber-800 border-amber-300'
                            : 'bg-purple-100 text-purple-700 border-purple-200'
                        }`}
                      >
                        {item.badge}
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] text-slate-500 truncate group-hover:text-slate-600">
                    {item.desc}
                  </p>
                </div>
                {isActive && <ChevronRight className="w-4 h-4 text-purple-600 shrink-0" />}
              </button>
            );
          })}
        </nav>

        {/* Safety Lock Info Box */}
        <div className="p-4 m-3 rounded-xl bg-purple-50/70 border border-purple-200/80 relative overflow-hidden">
          <div className="flex items-center gap-2 mb-1">
            <Sparkles className="w-4 h-4 text-purple-600" />
            <span className="text-xs font-bold text-purple-900">Safe Action Protocol</span>
          </div>
          <p className="text-[11px] text-slate-600 leading-relaxed mb-2.5">
            Every action generated by the autonomous agent requires explicit user review before execution.
          </p>
          <div className="flex items-center gap-1.5 text-[10px] text-purple-700 font-semibold font-mono">
            <TrendingUp className="w-3.5 h-3.5" />
            <span>₹5,000 monthly optimization identified</span>
          </div>
        </div>

        {/* Footer Meta */}
        <div className="p-3 border-t border-slate-100 text-center">
          <span className="text-[10px] text-slate-400 font-mono">
            ActionMate • AI Financial Copilot
          </span>
        </div>
      </aside>
    </>
  );
};
