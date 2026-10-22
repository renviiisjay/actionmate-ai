import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import { FinancialProvider, useFinancial } from './context/FinancialContext';
import { Sidebar } from './components/Sidebar';
import { Navbar } from './components/Navbar';
import { DashboardView } from './views/DashboardView';
import { CopilotChatView } from './views/CopilotChatView';
import { ActionAgentView } from './views/ActionAgentView';
import { TransactionsView } from './views/TransactionsView';
import { GoalsView } from './views/GoalsView';
import { AlertsView } from './views/AlertsView';
import { AddTransactionModal } from './components/AddTransactionModal';
const AppContent = () => {
    const { activeTab } = useFinancial();
    const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
    const [quickAddOpen, setQuickAddOpen] = useState(false);
    return (_jsxs("div", { className: "min-h-screen bg-[#080d1a] text-slate-100 flex flex-col font-sans selection:bg-purple-600 selection:text-white", children: [_jsx("div", { className: "fixed top-0 left-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-[140px] pointer-events-none" }), _jsx("div", { className: "fixed bottom-0 right-1/4 w-96 h-96 bg-cyan-600/10 rounded-full blur-[140px] pointer-events-none" }), _jsx(Sidebar, { mobileOpen: mobileSidebarOpen, setMobileOpen: setMobileSidebarOpen }), _jsxs("div", { className: "flex-1 md:pl-72 flex flex-col min-h-screen", children: [_jsx(Navbar, { onOpenMobileMenu: () => setMobileSidebarOpen(true), onOpenQuickAdd: () => setQuickAddOpen(true) }), _jsxs("main", { className: "flex-1 p-4 md:p-8 max-w-7xl w-full mx-auto", children: [activeTab === 'dashboard' && _jsx(DashboardView, {}), activeTab === 'copilot' && _jsx(CopilotChatView, {}), activeTab === 'action-agent' && _jsx(ActionAgentView, {}), activeTab === 'transactions' && _jsx(TransactionsView, { onOpenAdd: () => setQuickAddOpen(true) }), activeTab === 'goals' && _jsx(GoalsView, {}), activeTab === 'alerts' && _jsx(AlertsView, {})] })] }), _jsx(AddTransactionModal, { isOpen: quickAddOpen, onClose: () => setQuickAddOpen(false) })] }));
};
export default function App() {
    return (_jsx(FinancialProvider, { children: _jsx(AppContent, {}) }));
}
