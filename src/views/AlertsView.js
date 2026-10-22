import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Bell, AlertTriangle, AlertCircle, Info, Sparkles, Check, Zap } from 'lucide-react';
import { useFinancial } from '../context/FinancialContext';
export const AlertsView = () => {
    const { alerts, markAlertRead, setActiveTab } = useFinancial();
    const getAlertIcon = (type) => {
        switch (type) {
            case 'warning':
                return _jsx(AlertTriangle, { className: "w-5 h-5 text-amber-400" });
            case 'alert':
                return _jsx(AlertCircle, { className: "w-5 h-5 text-rose-400" });
            case 'tip':
                return _jsx(Sparkles, { className: "w-5 h-5 text-purple-400" });
            case 'info':
            default:
                return _jsx(Info, { className: "w-5 h-5 text-cyan-400" });
        }
    };
    const getAlertBorder = (type) => {
        switch (type) {
            case 'warning':
                return 'border-amber-500/30 bg-amber-950/10';
            case 'alert':
                return 'border-rose-500/30 bg-rose-950/10';
            case 'tip':
                return 'border-purple-500/30 bg-purple-950/10';
            case 'info':
            default:
                return 'border-cyan-500/30 bg-cyan-950/10';
        }
    };
    return (_jsxs("div", { className: "space-y-6 pb-12", children: [_jsxs("div", { children: [_jsxs("h2", { className: "text-xl md:text-2xl font-bold text-white tracking-tight flex items-center gap-2", children: [_jsx(Bell, { className: "w-6 h-6 text-purple-400" }), _jsx("span", { children: "Smart Alerts & Sentinel Notifications" })] }), _jsx("p", { className: "text-xs md:text-sm text-slate-400", children: "Automated warnings for runaway dining, inactive auto-debits, bill due dates, and budget headroom" })] }), _jsx("div", { className: "space-y-3", children: alerts.map((alert) => (_jsxs("div", { className: `p-5 rounded-2xl border transition-all flex flex-col sm:flex-row items-start justify-between gap-4 ${getAlertBorder(alert.type)} ${alert.read ? 'opacity-70' : 'shadow-lg'}`, children: [_jsxs("div", { className: "flex items-start gap-4", children: [_jsx("div", { className: "p-2.5 rounded-xl bg-slate-900/80 border border-slate-800 shrink-0 mt-0.5", children: getAlertIcon(alert.type) }), _jsxs("div", { children: [_jsxs("div", { className: "flex items-center gap-2", children: [_jsx("h3", { className: "text-sm md:text-base font-bold text-white", children: alert.title }), !alert.read && (_jsx("span", { className: "w-2 h-2 rounded-full bg-purple-400 animate-pulse" }))] }), _jsx("p", { className: "text-xs md:text-sm text-slate-300 mt-1 max-w-2xl leading-relaxed", children: alert.message }), _jsxs("span", { className: "text-[11px] text-slate-500 font-mono mt-2 block", children: ["Detected ", alert.timestamp, " \u2022 ActionMate Sentinel Engine"] })] })] }), _jsxs("div", { className: "flex flex-row sm:flex-col items-center sm:items-end justify-between w-full sm:w-auto gap-2 shrink-0 self-end sm:self-center", children: [alert.actionLabel && (_jsxs("button", { onClick: () => setActiveTab('action-agent'), className: "px-3 py-1.5 rounded-lg bg-purple-600 hover:bg-purple-500 text-white text-xs font-semibold flex items-center gap-1.5 transition shadow-sm cursor-pointer", children: [_jsx(Zap, { className: "w-3.5 h-3.5 fill-current" }), _jsx("span", { children: alert.actionLabel })] })), !alert.read && (_jsxs("button", { onClick: () => markAlertRead(alert.id), className: "px-2.5 py-1 text-slate-400 hover:text-slate-200 text-xs flex items-center gap-1 transition cursor-pointer", children: [_jsx(Check, { className: "w-3.5 h-3.5" }), _jsx("span", { children: "Mark as read" })] }))] })] }, alert.id))) })] }));
};
