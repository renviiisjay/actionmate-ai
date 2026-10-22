import React, { useState } from 'react';
import { 
  Target, 
  Plus, 
  Calendar, 
  X,
  Coins
} from 'lucide-react';
import { useFinancial } from '../context/FinancialContext';

export const GoalsView: React.FC = () => {
  const { goals, addGoal, contributeToGoal, profile } = useFinancial();
  const [showAddModal, setShowAddModal] = useState(false);
  const [contributeGoalId, setContributeGoalId] = useState<string | null>(null);
  const [contributeAmount, setContributeAmount] = useState('1000');

  const [name, setName] = useState('');
  const [targetAmount, setTargetAmount] = useState('');
  const [deadline, setDeadline] = useState('2026-12-31');
  const [color, setColor] = useState('#8b5cf6');

  const handleCreateGoal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !targetAmount) return;

    addGoal({
      name,
      targetAmount: parseFloat(targetAmount),
      deadline,
      category: 'Target Asset',
      icon: 'Target',
      color,
      monthlyContributionTarget: Math.round(parseFloat(targetAmount) / 4),
    });

    setName('');
    setTargetAmount('');
    setShowAddModal(false);
  };

  const handleContribute = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contributeGoalId || !contributeAmount) return;
    contributeToGoal(contributeGoalId, parseFloat(contributeAmount));
    setContributeGoalId(null);
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl md:text-2xl font-bold text-slate-900 tracking-tight flex items-center gap-2">
            <Target className="w-6 h-6 text-purple-600" />
            <span>Goal-Based Savings & Micro-SIP Vaults</span>
          </h2>
          <p className="text-xs md:text-sm text-slate-500">
            Set and track savings goals with automated deadline monitoring
          </p>
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className="px-4 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs md:text-sm font-bold flex items-center gap-2 shadow-xs transition cursor-pointer self-start md:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Create New Goal</span>
        </button>
      </div>

      {/* Goal Summary Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-4 rounded-xl bg-white border border-slate-200 shadow-xs">
          <p className="text-xs font-semibold text-slate-500">Total Goals Active</p>
          <p className="text-xl font-bold text-slate-900 mt-1">{goals.length} Vaults</p>
          <p className="text-[11px] text-purple-600 font-medium mt-1">Autonomous sweep monitored</p>
        </div>
        <div className="p-4 rounded-xl bg-white border border-slate-200 shadow-xs">
          <p className="text-xs font-semibold text-slate-500">Total Saved Across Vaults</p>
          <p className="text-xl font-bold text-emerald-600 font-mono mt-1">
            ₹{goals.reduce((acc, g) => acc + g.currentAmount, 0).toLocaleString('en-IN')}
          </p>
          <p className="text-[11px] text-slate-400 mt-1">Liquid fund yields ~7.1% p.a.</p>
        </div>
        <div className="p-4 rounded-xl bg-white border border-slate-200 shadow-xs">
          <p className="text-xs font-semibold text-slate-500">Target Capital Needed</p>
          <p className="text-xl font-bold text-slate-900 font-mono mt-1">
            ₹{goals.reduce((acc, g) => acc + g.targetAmount, 0).toLocaleString('en-IN')}
          </p>
          <p className="text-[11px] text-slate-400 mt-1">Average deadline: Dec 2026</p>
        </div>
      </div>

      {/* Goals Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {goals.map((goal) => {
          const progress = Math.min(100, Math.round((goal.currentAmount / goal.targetAmount) * 100));
          const remaining = Math.max(0, goal.targetAmount - goal.currentAmount);

          return (
            <div
              key={goal.id}
              className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-purple-300 transition flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-start justify-between gap-3 mb-4">
                  <div className="flex items-center gap-3">
                    <div
                      className="w-12 h-12 rounded-2xl flex items-center justify-center font-bold text-white shadow-xs"
                      style={{ backgroundColor: `${goal.color}15`, borderColor: `${goal.color}35`, borderWidth: 1 }}
                    >
                      <Target className="w-6 h-6" style={{ color: goal.color }} />
                    </div>
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                        {goal.category}
                      </span>
                      <h3 className="text-base font-bold text-slate-900 group-hover:text-purple-700 transition">
                        {goal.name}
                      </h3>
                    </div>
                  </div>

                  <span
                    className="text-xs font-bold font-mono px-2.5 py-1 rounded-full"
                    style={{ backgroundColor: `${goal.color}15`, color: goal.color }}
                  >
                    {progress}%
                  </span>
                </div>

                {/* Progress Bar */}
                <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden mb-3">
                  <div
                    className="h-full rounded-full transition-all duration-700 ease-out"
                    style={{
                      width: `${progress}%`,
                      backgroundColor: goal.color,
                    }}
                  />
                </div>

                {/* Metrics */}
                <div className="grid grid-cols-2 gap-2 text-xs mb-4">
                  <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-100">
                    <span className="text-slate-500 text-[11px]">Saved So Far</span>
                    <p className="font-bold font-mono text-emerald-600 text-sm mt-0.5">
                      ₹{goal.currentAmount.toLocaleString('en-IN')}
                    </p>
                  </div>
                  <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-100">
                    <span className="text-slate-500 text-[11px]">Target Required</span>
                    <p className="font-bold font-mono text-slate-900 text-sm mt-0.5">
                      ₹{goal.targetAmount.toLocaleString('en-IN')}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between text-xs text-slate-500 mb-4">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-slate-400" /> Deadline: {goal.deadline}
                  </span>
                  <span className="text-purple-700 font-mono font-semibold">
                    ₹{goal.monthlyContributionTarget.toLocaleString('en-IN')}/mo target
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-3">
                <span className="text-[11px] text-slate-500">
                  {remaining === 0 ? '🎉 Target achieved!' : `₹${remaining.toLocaleString('en-IN')} remaining`}
                </span>

                <button
                  onClick={() => setContributeGoalId(goal.id)}
                  className="px-3.5 py-1.5 rounded-lg bg-slate-100 hover:bg-purple-100 text-purple-700 font-semibold text-xs flex items-center gap-1.5 transition cursor-pointer"
                >
                  <Coins className="w-3.5 h-3.5" />
                  <span>Deposit Funds</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Add Goal Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white border border-slate-200 rounded-2xl w-full max-w-md p-6 shadow-xl relative">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <Target className="w-5 h-5 text-purple-600" />
                <span>Create New Savings Target</span>
              </h3>
              <button
                onClick={() => setShowAddModal(false)}
                className="text-slate-400 hover:text-slate-700 p-1 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateGoal} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Goal Name</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Device Upgrade, Emergency Buffer"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-sm text-slate-900 focus:outline-none focus:border-purple-600 focus:bg-white"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Target Amount (₹)</label>
                <input
                  type="number"
                  required
                  min="100"
                  value={targetAmount}
                  onChange={(e) => setTargetAmount(e.target.value)}
                  placeholder="e.g. 25000"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-sm text-slate-900 focus:outline-none focus:border-purple-600 focus:bg-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Target Date</label>
                  <input
                    type="date"
                    required
                    value={deadline}
                    onChange={(e) => setDeadline(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-900 focus:outline-none focus:border-purple-600 focus:bg-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Color Theme</label>
                  <select
                    value={color}
                    onChange={(e) => setColor(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-900 focus:outline-none focus:border-purple-600 cursor-pointer"
                  >
                    <option value="#8b5cf6">Purple Accent</option>
                    <option value="#06b6d4">Cyan Accent</option>
                    <option value="#10b981">Emerald Accent</option>
                    <option value="#f59e0b">Amber Accent</option>
                  </select>
                </div>
              </div>

              <div className="pt-2 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 rounded-xl text-xs text-slate-600 hover:text-slate-900 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs transition shadow-xs cursor-pointer"
                >
                  Save Goal
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Deposit Modal */}
      {contributeGoalId && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white border border-slate-200 rounded-2xl w-full max-w-sm p-6 shadow-xl relative">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <Coins className="w-5 h-5 text-emerald-600" />
                <span>Deposit Funds</span>
              </h3>
              <button
                onClick={() => setContributeGoalId(null)}
                className="text-slate-400 hover:text-slate-700 p-1 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-xs text-slate-500 mb-4">
              Allocate funds from your general account into this dedicated target vault.
            </p>

            <form onSubmit={handleContribute} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Deposit Amount (₹)</label>
                <input
                  type="number"
                  min="50"
                  max={profile.totalBalance}
                  value={contributeAmount}
                  onChange={(e) => setContributeAmount(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-sm text-slate-900 font-mono focus:outline-none focus:border-purple-600"
                />
                <span className="text-[10px] text-slate-400 mt-1 block">
                  Available balance: ₹{profile.totalBalance.toLocaleString('en-IN')}
                </span>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setContributeGoalId(null)}
                  className="px-3 py-1.5 text-xs text-slate-600 hover:text-slate-900 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold shadow-xs cursor-pointer"
                >
                  Confirm Allocation
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
