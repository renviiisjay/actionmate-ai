import React, { useState } from 'react';
import { 
  Search, 
  AlertTriangle, 
  Trash2, 
  Plus, 
  TrendingDown, 
  TrendingUp, 
  Receipt 
} from 'lucide-react';
import { useFinancial } from '../context/FinancialContext';

export const TransactionsView: React.FC<{ onOpenAdd: () => void }> = ({ onOpenAdd }) => {
  const { transactions, deleteTransaction } = useFinancial();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedType, setSelectedType] = useState<'All' | 'income' | 'expense'>('All');
  const [onlyAnomalies, setOnlyAnomalies] = useState(false);

  const categories: string[] = [
    'All',
    'Food & Dining',
    'Housing & Rent',
    'Freelance / Income',
    'Shopping',
    'Education & Books',
    'Entertainment',
    'Transport',
    'Investments',
    'Health & Fitness'
  ];

  const filteredTransactions = transactions.filter((tx) => {
    const matchesSearch = 
      tx.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tx.account.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tx.category.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesCategory = selectedCategory === 'All' || tx.category === selectedCategory;
    const matchesType = selectedType === 'All' || tx.type === selectedType;
    const matchesAnomaly = !onlyAnomalies || tx.isAnomaly === true;

    return matchesSearch && matchesCategory && matchesType && matchesAnomaly;
  });

  const totalFilteredExpense = filteredTransactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);

  const totalFilteredIncome = filteredTransactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);

  return (
    <div className="space-y-6 pb-12">
      {/* Header and Controls */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl md:text-2xl font-bold text-slate-900 tracking-tight flex items-center gap-2">
            <Receipt className="w-6 h-6 text-purple-600" />
            <span>Transaction Management & Anomaly Audit</span>
          </h2>
          <p className="text-xs md:text-sm text-slate-500">
            Multi-account ledger with automated outlier flagging and category tagging
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={() => setOnlyAnomalies(!onlyAnomalies)}
            className={`px-3 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition cursor-pointer border ${
              onlyAnomalies
                ? 'bg-amber-100 text-amber-900 border-amber-300'
                : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
            }`}
          >
            <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />
            <span>Only Anomalies ({transactions.filter(t => t.isAnomaly).length})</span>
          </button>

          <button
            onClick={onOpenAdd}
            className="px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold flex items-center gap-1.5 shadow-xs transition cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Log Transaction</span>
          </button>
        </div>
      </div>

      {/* Filter Toolbar */}
      <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-xs flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search by vendor, account, or category..."
            className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-4 py-2 text-xs md:text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-purple-600 focus:bg-white"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Category Dropdown */}
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs font-medium text-slate-700 focus:outline-none focus:border-purple-600 cursor-pointer"
          >
            {categories.map((c) => (
              <option key={c} value={c}>
                {c === 'All' ? 'All Categories' : c}
              </option>
            ))}
          </select>

          {/* Type Selector */}
          <div className="flex rounded-xl bg-slate-100 p-0.5 text-xs">
            {(['All', 'expense', 'income'] as const).map((type) => (
              <button
                key={type}
                onClick={() => setSelectedType(type)}
                className={`px-3 py-1.5 rounded-lg font-semibold capitalize transition cursor-pointer ${
                  selectedType === type
                    ? 'bg-white text-purple-800 shadow-xs'
                    : 'text-slate-500 hover:text-slate-900'
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Summary Chips */}
      <div className="flex items-center gap-4 text-xs font-mono text-slate-500 px-1">
        <span>Showing <strong className="text-slate-900">{filteredTransactions.length}</strong> records</span>
        <span>•</span>
        <span className="text-emerald-600 font-semibold">Inflow: +₹{totalFilteredIncome.toLocaleString('en-IN')}</span>
        <span>•</span>
        <span className="text-rose-600 font-semibold">Outflow: -₹{totalFilteredExpense.toLocaleString('en-IN')}</span>
      </div>

      {/* Transactions Table */}
      <div className="rounded-2xl bg-white border border-slate-200 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs md:text-sm">
            <thead className="bg-slate-50 border-b border-slate-200 text-[11px] font-bold uppercase tracking-wider text-slate-500">
              <tr>
                <th className="py-3 px-4">Transaction / Vendor</th>
                <th className="py-3 px-4">Category</th>
                <th className="py-3 px-4">Account / Rail</th>
                <th className="py-3 px-4">Date</th>
                <th className="py-3 px-4 text-right">Amount (₹)</th>
                <th className="py-3 px-4 text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredTransactions.length === 0 ? (
                <tr>
                  <td colSpan={6} className="text-center py-12 text-slate-400 text-sm">
                    No transactions match the selected filter.
                  </td>
                </tr>
              ) : (
                filteredTransactions.map((tx) => (
                  <tr
                    key={tx.id}
                    className={`hover:bg-slate-50/80 transition group ${
                      tx.isAnomaly ? 'bg-amber-50/40' : ''
                    }`}
                  >
                    <td className="py-3.5 px-4">
                      <div className="flex items-start gap-3">
                        <div
                          className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 font-bold text-sm mt-0.5 ${
                            tx.type === 'income'
                              ? 'bg-emerald-100 text-emerald-700'
                              : tx.isAnomaly
                              ? 'bg-amber-100 text-amber-700'
                              : 'bg-slate-100 text-slate-600'
                          }`}
                        >
                          {tx.type === 'income' ? (
                            <TrendingUp className="w-4 h-4" />
                          ) : (
                            <TrendingDown className="w-4 h-4" />
                          )}
                        </div>
                        <div>
                          <p className="font-bold text-slate-900 group-hover:text-purple-700 transition">
                            {tx.title}
                          </p>
                          {tx.isAnomaly && (
                            <div className="flex items-center gap-1.5 mt-1 text-[11px] text-amber-800 bg-amber-100 px-2 py-0.5 rounded border border-amber-200 max-w-fit font-medium">
                              <AlertTriangle className="w-3 h-3 shrink-0 text-amber-600" />
                              <span>{tx.anomalyReason || 'Anomaly detected'}</span>
                            </div>
                          )}
                        </div>
                      </div>
                    </td>

                    <td className="py-3.5 px-4">
                      <span className="px-2.5 py-1 rounded-md bg-slate-100 text-slate-700 text-xs font-medium">
                        {tx.category}
                      </span>
                    </td>

                    <td className="py-3.5 px-4 text-slate-600 font-mono text-xs">
                      {tx.account}
                    </td>

                    <td className="py-3.5 px-4 text-slate-500 font-mono text-xs">
                      {tx.date}
                    </td>

                    <td className="py-3.5 px-4 text-right font-mono font-bold">
                      <span
                        className={
                          tx.type === 'income' ? 'text-emerald-600' : 'text-slate-900'
                        }
                      >
                        {tx.type === 'income' ? '+' : '−'}₹{tx.amount.toLocaleString('en-IN')}
                      </span>
                    </td>

                    <td className="py-3.5 px-4 text-center">
                      <button
                        onClick={() => deleteTransaction(tx.id)}
                        className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition cursor-pointer"
                        title="Delete transaction"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
