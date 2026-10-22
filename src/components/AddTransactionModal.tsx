import React, { useState } from 'react';
import { X } from 'lucide-react';
import { useFinancial } from '../context/FinancialContext';
import { TransactionCategory } from '../types';

interface AddTransactionModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AddTransactionModal: React.FC<AddTransactionModalProps> = ({ isOpen, onClose }) => {
  const { addTransaction } = useFinancial();

  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [type, setType] = useState<'expense' | 'income'>('expense');
  const [category, setCategory] = useState<TransactionCategory>('Food & Dining');
  const [account, setAccount] = useState<'HDFC Bank' | 'UPI / GPay' | 'ICICI Savings' | 'Cash / Pocket'>('UPI / GPay');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !amount) return;

    const parsedAmount = parseFloat(amount);
    let isAnomaly = false;
    let anomalyReason = '';
    if (category === 'Food & Dining' && parsedAmount > 1200) {
      isAnomaly = true;
      anomalyReason = 'High single meal ticket size (> ₹1,200)';
    } else if (category === 'Shopping' && parsedAmount > 4000) {
      isAnomaly = true;
      anomalyReason = 'Significant shopping expenditure flagged for review';
    }

    addTransaction({
      title,
      amount: parsedAmount,
      type,
      category,
      account,
      date: new Date().toISOString().split('T')[0],
      status: 'completed',
      isAnomaly,
      anomalyReason,
    });

    onClose();
    setTitle('');
    setAmount('');
  };

  return (
    <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs z-50 flex items-center justify-center p-4">
      <div className="bg-white border border-slate-200 rounded-2xl w-full max-w-md p-6 shadow-xl relative">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-base font-bold text-slate-900">Log New Transaction</h3>
            <p className="text-xs text-slate-500">ActionMate Sentinel audits every entry for anomalies</p>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-700 p-1 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Type Toggle */}
          <div className="flex rounded-xl bg-slate-100 p-1">
            <button
              type="button"
              onClick={() => setType('expense')}
              className={`flex-1 py-1.5 text-xs font-bold rounded-lg transition cursor-pointer ${
                type === 'expense'
                  ? 'bg-white text-rose-700 shadow-xs'
                  : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              Outflow / Expense
            </button>
            <button
              type="button"
              onClick={() => setType('income')}
              className={`flex-1 py-1.5 text-xs font-bold rounded-lg transition cursor-pointer ${
                type === 'income'
                  ? 'bg-white text-emerald-700 shadow-xs'
                  : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              Inflow / Income
            </button>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Title / Description</label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Coffee Roasters, Project Stipend"
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-sm text-slate-900 focus:outline-none focus:border-purple-600 focus:bg-white"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Amount (₹)</label>
              <input
                type="number"
                required
                min="1"
                step="any"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="450"
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-sm text-slate-900 font-mono focus:outline-none focus:border-purple-600 focus:bg-white"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Account</label>
              <select
                value={account}
                onChange={(e) => setAccount(e.target.value as any)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-medium text-slate-700 focus:outline-none focus:border-purple-600 cursor-pointer"
              >
                <option value="UPI / GPay">UPI / GPay</option>
                <option value="HDFC Bank">HDFC Bank</option>
                <option value="ICICI Savings">ICICI Savings</option>
                <option value="Cash / Pocket">Cash / Pocket</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Category</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as any)}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-medium text-slate-700 focus:outline-none focus:border-purple-600 cursor-pointer"
            >
              <option value="Food & Dining">Food & Dining</option>
              <option value="Housing & Rent">Housing & Rent</option>
              <option value="Shopping">Shopping</option>
              <option value="Education & Books">Education & Books</option>
              <option value="Entertainment">Entertainment</option>
              <option value="Transport">Transport</option>
              <option value="Health & Fitness">Health & Fitness</option>
              <option value="Investments">Investments</option>
              <option value="Freelance / Income">Freelance / Income</option>
            </select>
          </div>

          <div className="pt-2 flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-semibold text-slate-600 hover:text-slate-900 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs transition shadow-xs cursor-pointer"
            >
              Log Record
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
