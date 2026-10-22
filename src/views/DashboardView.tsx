import React from 'react';
import { 
  TrendingUp, 
  TrendingDown, 
  Wallet, 
  PiggyBank, 
  AlertTriangle, 
  ArrowUpRight, 
  Sparkles, 
  ChevronRight,
  ShieldCheck,
  Zap,
} from 'lucide-react';
import { useFinancial } from '../context/FinancialContext';
import { spendingCategoryBreakdown, monthlyCashflowTrend } from '../data/mockData';
import { 
  ResponsiveContainer, 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  Tooltip, 
  PieChart, 
  Pie, 
  Cell 
} from 'recharts';

export const DashboardView: React.FC = () => {
  const { profile, transactions, goals, setActiveTab, executePlanStep, activePlan } = useFinancial();

  const pendingSteps = activePlan.steps.filter(s => s.status === 'pending');

  return (
    <div className="space-y-6 pb-12">
      {/* Top Banner with Autonomous Agent callout */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-purple-700 via-indigo-700 to-purple-800 p-6 md:p-7 shadow-lg text-white">
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-[11px] font-bold text-white border border-white/30">
                <Sparkles className="w-3.5 h-3.5 text-yellow-300 animate-pulse" />
                Autonomous Copilot Active
              </span>
              <span className="text-xs text-purple-100 font-mono">
                Reserve Runway: {profile.safetyNetDays} Days
              </span>
            </div>
            <h2 className="text-2xl font-extrabold tracking-tight text-white">
              Financial Intelligence Dashboard
            </h2>
            <p className="text-sm text-purple-100 max-w-xl mt-1 leading-relaxed">
              Current monthly savings rate is <span className="font-bold text-emerald-300">{profile.savingsRate}%</span>. 
              ActionMate has identified potential optimizations yielding up to <span className="font-bold text-cyan-200">₹{activePlan.targetSavings.toLocaleString('en-IN')}</span> this month.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setActiveTab('action-agent')}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white text-purple-800 hover:bg-purple-50 font-bold text-xs md:text-sm shadow-md transition-all cursor-pointer"
            >
              <Zap className="w-4 h-4 fill-purple-700 text-purple-700" />
              <span>Review Action Plan ({pendingSteps.length})</span>
            </button>
            <button
              onClick={() => setActiveTab('copilot')}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-purple-900/40 hover:bg-purple-900/60 text-white border border-white/20 font-semibold text-xs md:text-sm transition cursor-pointer backdrop-blur-sm"
            >
              <span>Ask Copilot</span>
            </button>
          </div>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total Net Balance */}
        <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs relative overflow-hidden group hover:border-purple-300 transition">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider">Total Net Balance</span>
            <div className="p-2 rounded-xl bg-purple-100 text-purple-700">
              <Wallet className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-extrabold text-slate-900 tracking-tight font-mono">
            ₹{profile.totalBalance.toLocaleString('en-IN')}
          </div>
          <div className="flex items-center gap-1.5 mt-2 text-xs text-emerald-600 font-semibold">
            <TrendingUp className="w-3.5 h-3.5" />
            <span>+12.4% vs last month</span>
          </div>
          <div className="text-[11px] text-slate-400 mt-1">Across connected savings & UPI</div>
        </div>

        {/* Monthly Income */}
        <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs relative overflow-hidden group hover:border-emerald-300 transition">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider">Monthly Income</span>
            <div className="p-2 rounded-xl bg-emerald-100 text-emerald-700">
              <ArrowUpRight className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-extrabold text-slate-900 tracking-tight font-mono">
            ₹{profile.monthlyIncome.toLocaleString('en-IN')}
          </div>
          <div className="flex items-center gap-1.5 mt-2 text-xs text-emerald-600 font-semibold">
            <TrendingUp className="w-3.5 h-3.5" />
            <span>Stipends & Inflows</span>
          </div>
          <div className="text-[11px] text-slate-400 mt-1">100% realized for October</div>
        </div>

        {/* Monthly Expenses */}
        <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs relative overflow-hidden group hover:border-rose-300 transition">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider">Monthly Outflow</span>
            <div className="p-2 rounded-xl bg-rose-100 text-rose-700">
              <TrendingDown className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-extrabold text-slate-900 tracking-tight font-mono">
            ₹{profile.monthlyExpenses.toLocaleString('en-IN')}
          </div>
          <div className="flex items-center gap-1.5 mt-2 text-xs text-amber-600 font-semibold">
            <span>63% of monthly budget</span>
          </div>
          <div className="text-[11px] text-slate-400 mt-1">₹4,200 discretionary limit remaining</div>
        </div>

        {/* Monthly Savings */}
        <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs relative overflow-hidden group hover:border-cyan-300 transition">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider">Projected Savings</span>
            <div className="p-2 rounded-xl bg-cyan-100 text-cyan-700">
              <PiggyBank className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-extrabold text-purple-700 tracking-tight font-mono">
            ₹{profile.monthlySavings.toLocaleString('en-IN')}
          </div>
          <div className="flex items-center gap-1.5 mt-2 text-xs text-purple-600 font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Target: ₹20,000 via Action Agent</span>
          </div>
          <div className="text-[11px] text-slate-400 mt-1">Automated micro-allocations ready</div>
        </div>
      </div>

      {/* Main Charts & Analytics Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Cashflow Trend Chart */}
        <div className="lg:col-span-2 p-6 rounded-2xl bg-white border border-slate-200 shadow-xs flex flex-col justify-between">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
            <div>
              <h3 className="text-base font-bold text-slate-900">Cashflow & Savings Trajectory</h3>
              <p className="text-xs text-slate-500">6-Month historical income vs expenses trend in ₹</p>
            </div>
            <div className="flex items-center gap-4 text-xs font-semibold">
              <span className="flex items-center gap-1.5 text-slate-600">
                <span className="w-3 h-3 rounded-full bg-emerald-500 inline-block" /> Income
              </span>
              <span className="flex items-center gap-1.5 text-slate-600">
                <span className="w-3 h-3 rounded-full bg-indigo-500 inline-block" /> Outflow
              </span>
            </div>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={monthlyCashflowTrend} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorIncome" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.25}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorExpense" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.25}/>
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="month" stroke="#94a3b8" fontSize={11} tickLine={false} />
                <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} tickFormatter={(v) => `₹${v/1000}k`} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#ffffff', 
                    borderColor: '#e2e8f0', 
                    borderRadius: '12px', 
                    color: '#0f172a',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
                    fontSize: '12px' 
                  }}
                  formatter={(value: any) => [`₹${Number(value).toLocaleString('en-IN')}`, '']}
                />
                <Area type="monotone" dataKey="income" stroke="#10b981" strokeWidth={2.5} fillOpacity={1} fill="url(#colorIncome)" name="Income" />
                <Area type="monotone" dataKey="expense" stroke="#6366f1" strokeWidth={2.5} fillOpacity={1} fill="url(#colorExpense)" name="Expense" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Category Breakdown Donut */}
        <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs flex flex-col justify-between">
          <div>
            <h3 className="text-base font-bold text-slate-900">Spending Breakdown</h3>
            <p className="text-xs text-slate-500">Categorized expenses this month</p>
          </div>

          <div className="h-48 w-full my-2 flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={spendingCategoryBreakdown}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={75}
                  paddingAngle={3}
                  dataKey="amount"
                >
                  {spendingCategoryBreakdown.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#ffffff', 
                    borderColor: '#e2e8f0', 
                    borderRadius: '12px', 
                    boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
                    fontSize: '12px' 
                  }}
                  formatter={(value: any) => [`₹${Number(value).toLocaleString('en-IN')}`, 'Amount']}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="space-y-2 max-h-36 overflow-y-auto pr-1">
            {spendingCategoryBreakdown.slice(0, 4).map((cat, idx) => (
              <div key={idx} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-sm" style={{ backgroundColor: cat.color }} />
                  <span className="text-slate-700 font-medium">{cat.name}</span>
                </div>
                <span className="font-bold text-slate-900 font-mono">₹{cat.amount.toLocaleString('en-IN')}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Autonomous Action Agent Live Strip */}
      <div className="p-6 rounded-2xl bg-purple-50/60 border border-purple-200/80 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-purple-600 text-white shadow-xs">
              <Zap className="w-5 h-5 fill-current" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900">
                Action Agent Plan: <span className="text-purple-700">{activePlan.goalTitle}</span>
              </h3>
              <p className="text-xs text-slate-500">
                Automated optimization steps. Each action requires your confirmation before execution.
              </p>
            </div>
          </div>
          <button
            onClick={() => setActiveTab('action-agent')}
            className="flex items-center gap-1 text-xs text-purple-700 hover:text-purple-800 font-bold transition cursor-pointer"
          >
            <span>Open Planner</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {activePlan.steps.map((step) => (
            <div
              key={step.id}
              className={`p-4 rounded-xl border transition ${
                step.status === 'executed'
                  ? 'bg-emerald-50 border-emerald-200 text-slate-800'
                  : 'bg-white border-slate-200 hover:border-purple-300 text-slate-800 shadow-xs'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-purple-100 text-purple-700 border border-purple-200">
                  {step.impactBadge}
                </span>
                <span className="text-xs font-mono font-bold text-emerald-600">
                  +₹{step.estimatedSaving.toLocaleString('en-IN')}
                </span>
              </div>
              <h4 className="text-xs font-bold text-slate-900 mb-1 line-clamp-1">{step.title}</h4>
              <p className="text-[11px] text-slate-500 mb-3 line-clamp-2 leading-relaxed">{step.description}</p>
              
              {step.status === 'executed' ? (
                <div className="flex items-center gap-1.5 text-[11px] text-emerald-700 font-bold bg-emerald-100/70 px-2 py-1.5 rounded-lg border border-emerald-200">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>Approved & Live</span>
                </div>
              ) : (
                <button
                  onClick={() => executePlanStep(activePlan.id, step.id)}
                  className="w-full py-1.5 px-3 rounded-lg bg-purple-600 hover:bg-purple-700 text-white text-xs font-semibold transition cursor-pointer shadow-xs flex items-center justify-center gap-1.5"
                >
                  <Zap className="w-3 h-3 fill-current" />
                  <span>Approve & Execute</span>
                </button>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Two columns: Recent Transactions & Savings Goals */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Transactions */}
        <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-base font-bold text-slate-900">Recent Transactions</h3>
              <p className="text-xs text-slate-500">Audited with AI outlier detection</p>
            </div>
            <button
              onClick={() => setActiveTab('transactions')}
              className="text-xs text-purple-700 hover:text-purple-800 font-bold flex items-center gap-1 cursor-pointer"
            >
              <span>View All</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="space-y-2.5">
            {transactions.slice(0, 5).map((tx) => (
              <div
                key={tx.id}
                className="p-3 rounded-xl bg-slate-50/70 border border-slate-200 hover:border-slate-300 transition flex items-center justify-between gap-3"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div
                    className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 font-bold text-sm ${
                      tx.type === 'income'
                        ? 'bg-emerald-100 text-emerald-700'
                        : tx.isAnomaly
                        ? 'bg-amber-100 text-amber-700 border border-amber-300'
                        : 'bg-slate-200 text-slate-700'
                    }`}
                  >
                    {tx.type === 'income' ? '+' : '−'}
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-slate-800 truncate">{tx.title}</span>
                      {tx.isAnomaly && (
                        <span className="shrink-0 flex items-center gap-1 px-1.5 py-0.2 text-[9px] font-bold bg-amber-100 text-amber-800 border border-amber-300 rounded">
                          <AlertTriangle className="w-2.5 h-2.5" /> Anomaly
                        </span>
                      )}
                    </div>
                    <p className="text-[11px] text-slate-500 truncate">
                      {tx.category} • <span className="font-mono">{tx.date}</span> • {tx.account}
                    </p>
                  </div>
                </div>

                <div className="text-right shrink-0">
                  <div
                    className={`text-sm font-bold font-mono ${
                      tx.type === 'income' ? 'text-emerald-600' : 'text-slate-800'
                    }`}
                  >
                    {tx.type === 'income' ? '+' : '−'}₹{tx.amount.toLocaleString('en-IN')}
                  </div>
                  <span className="text-[10px] text-slate-400 capitalize">{tx.status}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Goal-Based Savings Progress */}
        <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-base font-bold text-slate-900">Savings Vaults & Targets</h3>
              <p className="text-xs text-slate-500">Track target deadlines and contributions</p>
            </div>
            <button
              onClick={() => setActiveTab('goals')}
              className="text-xs text-purple-700 hover:text-purple-800 font-bold flex items-center gap-1 cursor-pointer"
            >
              <span>Manage Goals</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="space-y-4">
            {goals.slice(0, 3).map((goal) => {
              const progressPct = Math.min(100, Math.round((goal.currentAmount / goal.targetAmount) * 100));
              return (
                <div key={goal.id} className="p-3.5 rounded-xl bg-slate-50/70 border border-slate-200">
                  <div className="flex items-center justify-between text-xs mb-2">
                    <span className="font-bold text-slate-800">{goal.name}</span>
                    <span className="font-mono text-purple-700 font-extrabold">{progressPct}%</span>
                  </div>
                  <div className="w-full bg-slate-200 rounded-full h-2.5 overflow-hidden mb-2">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{
                        width: `${progressPct}%`,
                        backgroundColor: goal.color,
                      }}
                    />
                  </div>
                  <div className="flex items-center justify-between text-[11px] text-slate-500 font-mono">
                    <span>₹{goal.currentAmount.toLocaleString('en-IN')} saved</span>
                    <span>Target: ₹{goal.targetAmount.toLocaleString('en-IN')}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
