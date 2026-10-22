import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { LayoutDashboard, Bot, Zap, ReceiptIndianRupee, Target, Bell, ShieldCheck, Sparkles, ChevronRight, TrendingUp, X } from 'lucide-react';
import { useFinancial } from '../context/FinancialContext';
export const Sidebar = ({ mobileOpen, setMobileOpen }) => {
    const { activeTab, setActiveTab, alerts, profile } = useFinancial();
    const unreadAlerts = alerts.filter(a => !a.read).length;
    const navItems = [
        {
            id: 'dashboard',
            label: 'Financial Dashboard',
            icon: LayoutDashboard,
            badge: null,
            desc: 'Net worth & cashflow',
        },
        {
            id: 'action-agent',
            label: 'Action Agent',
            icon: Zap,
            badge: 'Autonomous',
            desc: 'Goal executor & plan steps',
            glow: true,
        },
        {
            id: 'copilot',
            label: 'AI Copilot Chat',
            icon: Bot,
            badge: 'GPT-4o / Gemini',
            desc: 'Advisory & spending Q&A',
        },
        {
            id: 'transactions',
            label: 'Transactions & Anomaly',
            icon: ReceiptIndianRupee,
            badge: null,
            desc: 'Categorization & audit',
        },
        {
            id: 'goals',
            label: 'Savings Goals',
            icon: Target,
            badge: null,
            desc: 'Target tracking & micro-SIP',
        },
        {
            id: 'alerts',
            label: 'Smart Alerts',
            icon: Bell,
            badge: unreadAlerts > 0 ? `${unreadAlerts} new` : null,
            desc: 'Overspend & leak warnings',
        },
    ];
    return (_jsxs(_Fragment, { children: [mobileOpen && (_jsx("div", { className: "fixed inset-0 bg-black/60 backdrop-blur-sm z-40 md:hidden", onClick: () => setMobileOpen(false) })), _jsxs("aside", { className: `fixed top-0 left-0 h-screen w-72 bg-[#0c1222] border-r border-slate-800/80 z-50 flex flex-col transition-transform duration-300 md:translate-x-0 ${mobileOpen ? 'translate-x-0' : '-translate-x-full'}`, children: [_jsxs("div", { className: "p-6 border-b border-slate-800/60 flex items-center justify-between", children: [_jsxs("div", { className: "flex items-center gap-3", children: [_jsxs("div", { className: "relative", children: [_jsx("div", { className: "w-10 h-10 rounded-xl bg-gradient-to-tr from-purple-600 via-indigo-600 to-cyan-400 p-[2px] shadow-lg shadow-purple-500/20", children: _jsx("div", { className: "w-full h-full bg-[#0b0f19] rounded-[10px] flex items-center justify-center", children: _jsx(Zap, { className: "w-5 h-5 text-cyan-400" }) }) }), _jsxs("span", { className: "absolute -top-1 -right-1 flex h-3 w-3", children: [_jsx("span", { className: "animate-ping absolute inline-flex h-full w-full rounded-full bg-purple-400 opacity-75" }), _jsx("span", { className: "relative inline-flex rounded-full h-3 w-3 bg-purple-500" })] })] }), _jsxs("div", { children: [_jsxs("div", { className: "flex items-center gap-1.5", children: [_jsx("span", { className: "font-bold text-lg tracking-tight text-white font-sans", children: "ActionMate" }), _jsx("span", { className: "text-[10px] font-semibold uppercase tracking-wider bg-purple-500/20 text-purple-300 px-1.5 py-0.5 rounded border border-purple-500/30", children: "AI 2.0" })] }), _jsx("p", { className: "text-[11px] text-slate-400 font-medium", children: "Think Smarter. Act Financially." })] })] }), _jsx("button", { className: "md:hidden text-slate-400 hover:text-white p-1", onClick: () => setMobileOpen(false), children: _jsx(X, { className: "w-5 h-5" }) })] }), _jsxs("div", { className: "px-4 py-4 mx-3 my-3 rounded-xl bg-slate-900/60 border border-slate-800/70 flex items-center gap-3", children: [_jsx("div", { className: "w-9 h-9 rounded-full bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center font-bold text-sm text-white shadow-inner", children: profile.name.charAt(0) }), _jsxs("div", { className: "min-w-0 flex-1", children: [_jsx("p", { className: "text-xs font-semibold text-slate-200 truncate", children: profile.name }), _jsx("p", { className: "text-[10px] text-purple-400/90 truncate font-mono", children: profile.collegeOrWork })] }), _jsxs("div", { className: "flex items-center gap-1 bg-emerald-500/10 text-emerald-400 px-1.5 py-0.5 rounded text-[10px] font-medium border border-emerald-500/20", children: [_jsx(ShieldCheck, { className: "w-3 h-3" }), _jsx("span", { children: "785" })] })] }), _jsxs("nav", { className: "flex-1 px-3 space-y-1.5 overflow-y-auto py-2", children: [_jsx("div", { className: "px-3 pb-1 text-[11px] font-semibold uppercase tracking-wider text-slate-500", children: "Navigation Menu" }), navItems.map((item) => {
                                const Icon = item.icon;
                                const isActive = activeTab === item.id;
                                return (_jsxs("button", { onClick: () => {
                                        setActiveTab(item.id);
                                        setMobileOpen(false);
                                    }, className: `w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-left transition-all group relative ${isActive
                                        ? 'bg-gradient-to-r from-purple-600/20 to-indigo-600/10 text-white font-medium border border-purple-500/40 shadow-sm shadow-purple-500/10'
                                        : 'text-slate-400 hover:text-slate-200 hover:bg-slate-850/50 hover:bg-slate-900/40'}`, children: [_jsx("div", { className: `p-1.5 rounded-lg transition-colors ${isActive
                                                ? 'bg-purple-600 text-white shadow-md shadow-purple-600/30'
                                                : 'bg-slate-800/60 text-slate-400 group-hover:text-slate-200'}`, children: _jsx(Icon, { className: "w-4 h-4" }) }), _jsxs("div", { className: "flex-1 min-w-0", children: [_jsxs("div", { className: "flex items-center justify-between", children: [_jsx("span", { className: "text-sm truncate", children: item.label }), item.badge && (_jsx("span", { className: `text-[10px] px-1.5 py-0.5 rounded-full font-semibold border ${item.badge.includes('new')
                                                                ? 'bg-amber-500/20 text-amber-300 border-amber-500/30 animate-pulse'
                                                                : 'bg-cyan-500/20 text-cyan-300 border-cyan-500/30'}`, children: item.badge }))] }), _jsx("p", { className: "text-[11px] text-slate-500 truncate group-hover:text-slate-400", children: item.desc })] }), isActive && _jsx(ChevronRight, { className: "w-4 h-4 text-purple-400 shrink-0" })] }, item.id));
                            })] }), _jsxs("div", { className: "p-4 m-3 rounded-xl bg-gradient-to-br from-purple-950/40 via-indigo-950/30 to-slate-900 border border-purple-500/20 relative overflow-hidden", children: [_jsx("div", { className: "absolute top-0 right-0 w-24 h-24 bg-purple-500/10 rounded-full blur-2xl pointer-events-none" }), _jsxs("div", { className: "flex items-center gap-2 mb-1.5", children: [_jsx(Sparkles, { className: "w-4 h-4 text-purple-400" }), _jsx("span", { className: "text-xs font-semibold text-purple-200", children: "Zero-Risk Safety Lock" })] }), _jsx("p", { className: "text-[11px] text-slate-400 leading-relaxed mb-3", children: "ActionMate will never move or debit funds automatically. Every action requires your explicit biometric or PIN approval." }), _jsxs("div", { className: "flex items-center gap-1.5 text-[10px] text-cyan-400 font-mono", children: [_jsx(TrendingUp, { className: "w-3.5 h-3.5" }), _jsx("span", { children: "\u20B95,000 extra potential detected" })] })] }), _jsx("div", { className: "p-3 border-t border-slate-800/60 text-center", children: _jsx("span", { className: "text-[10px] text-slate-500 font-mono", children: "ActionMate v1.2.0 \u2022 Student FinTech Lab" }) })] })] }));
};
