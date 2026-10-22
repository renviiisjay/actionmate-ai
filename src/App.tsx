import React, { useState } from 'react';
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

const AppContent: React.FC = () => {
  const { activeTab } = useFinancial();
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [quickAddOpen, setQuickAddOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-800 flex flex-col font-sans selection:bg-purple-100 selection:text-purple-900">
      {/* Background ambient lighting effects for light theme */}
      <div className="fixed top-0 left-1/4 w-[32rem] h-[32rem] bg-purple-200/40 rounded-full blur-[140px] pointer-events-none" />
      <div className="fixed bottom-0 right-1/4 w-[32rem] h-[32rem] bg-cyan-200/40 rounded-full blur-[140px] pointer-events-none" />

      {/* Sidebar Navigation */}
      <Sidebar mobileOpen={mobileSidebarOpen} setMobileOpen={setMobileSidebarOpen} />

      {/* Main App Workspace */}
      <div className="flex-1 md:pl-72 flex flex-col min-h-screen">
        <Navbar 
          onOpenMobileMenu={() => setMobileSidebarOpen(true)} 
          onOpenQuickAdd={() => setQuickAddOpen(true)}
        />

        <main className="flex-1 p-4 md:p-8 max-w-7xl w-full mx-auto">
          {activeTab === 'dashboard' && <DashboardView />}
          {activeTab === 'copilot' && <CopilotChatView />}
          {activeTab === 'action-agent' && <ActionAgentView />}
          {activeTab === 'transactions' && <TransactionsView onOpenAdd={() => setQuickAddOpen(true)} />}
          {activeTab === 'goals' && <GoalsView />}
          {activeTab === 'alerts' && <AlertsView />}
        </main>
      </div>

      {/* Add Transaction Dialog */}
      <AddTransactionModal 
        isOpen={quickAddOpen} 
        onClose={() => setQuickAddOpen(false)} 
      />
    </div>
  );
};

export default function App() {
  return (
    <FinancialProvider>
      <AppContent />
    </FinancialProvider>
  );
}
