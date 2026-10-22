import React, { useState } from 'react';
import { 
  Zap, 
  Sparkles, 
  CheckCircle2, 
  XCircle, 
  Lock, 
  RefreshCw,
} from 'lucide-react';
import { useFinancial } from '../context/FinancialContext';

export const ActionAgentView: React.FC = () => {
  const { actionPlans, activePlan, executePlanStep, dismissPlanStep, generateAutonomousPlan } = useFinancial();
  const [customGoalInput, setCustomGoalInput] = useState('');
  const [selectedPlanId, setSelectedPlanId] = useState(activePlan?.id || actionPlans[0]?.id);
  const [executingStepId, setExecutingStepId] = useState<string | null>(null);

  const currentPlan = actionPlans.find(p => p.id === selectedPlanId) || actionPlans[0];

  const handleGenerateCustom = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customGoalInput.trim()) return;
    const plan = generateAutonomousPlan(customGoalInput);
    setSelectedPlanId(plan.id);
    setCustomGoalInput('');
  };

  const handleExecuteWithConfirmation = (planId: string, stepId: string) => {
    setExecutingStepId(stepId);
    setTimeout(() => {
      executePlanStep(planId, stepId);
      setExecutingStepId(null);
    }, 600);
  };

  const completedStepsCount = currentPlan?.steps.filter(s => s.status === 'executed').length || 0;
  const totalStepsCount = currentPlan?.steps.length || 1;
  const progressPercent = Math.round((completedStepsCount / totalStepsCount) * 100);

  const totalExecutedSavings = currentPlan?.steps
    .filter(s => s.status === 'executed')
    .reduce((sum, s) => sum + s.estimatedSaving, 0) || 0;

  return (
    <div className="space-y-6 pb-12">
      {/* Header Banner */}
      <div className="relative overflow-hidden rounded-2xl bg-white border border-slate-200 p-6 md:p-8 shadow-xs">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 mb-2">
              <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-100 border border-purple-200 text-xs font-bold text-purple-700">
                <Zap className="w-4 h-4 fill-current text-purple-700" />
                Autonomous Action Agent
              </span>
              <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200 flex items-center gap-1">
                <Lock className="w-3 h-3" /> Safe Human-in-the-Loop Protocol
              </span>
            </div>
            <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">
              Describe a Financial Goal. Generate an Action Plan.
            </h2>
            <p className="text-sm text-slate-600 mt-2 leading-relaxed">
              ActionMate turns natural language objectives into concrete, manageable micro-actions. 
              Review the projected savings, then approve or customize steps individually.
            </p>
          </div>

          {/* Quick Stats Pill */}
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex items-center gap-6 shrink-0">
            <div>
              <p className="text-[11px] text-slate-500 font-bold uppercase">Realized Savings</p>
              <p className="text-xl font-bold font-mono text-emerald-600">
                ₹{totalExecutedSavings.toLocaleString('en-IN')}
              </p>
            </div>
            <div className="h-8 w-px bg-slate-200" />
            <div>
              <p className="text-[11px] text-slate-500 font-bold uppercase">Plan Progress</p>
              <p className="text-xl font-bold font-mono text-purple-700">
                {progressPercent}%
              </p>
            </div>
          </div>
        </div>

        {/* Natural Language Prompt Input Bar */}
        <form onSubmit={handleGenerateCustom} className="mt-6">
          <div className="flex flex-col sm:flex-row gap-2">
            <div className="relative flex-1">
              <input
                type="text"
                value={customGoalInput}
                onChange={(e) => setCustomGoalInput(e.target.value)}
                placeholder="Try: 'Help me save ₹5,000 this month' or 'Optimize dining & food delivery spending'..."
                className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-3 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-purple-600 focus:bg-white"
              />
            </div>
            <button
              type="submit"
              disabled={!customGoalInput.trim()}
              className="px-6 py-3 bg-purple-600 hover:bg-purple-700 text-white font-bold text-sm rounded-xl transition shadow-xs flex items-center justify-center gap-2 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer shrink-0"
            >
              <Sparkles className="w-4 h-4" />
              <span>Generate Plan</span>
            </button>
          </div>
          <div className="flex flex-wrap gap-2 mt-2.5">
            <span className="text-[11px] text-slate-500">Quick suggestions:</span>
            {['Help me save ₹5,000 this month', 'Optimize takeout & dining delivery', 'Save ₹10,000 for upcoming purchases'].map((preset, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setCustomGoalInput(preset)}
                className="text-[11px] text-purple-700 bg-purple-50 hover:bg-purple-100 border border-purple-200 px-2.5 py-0.5 rounded-lg cursor-pointer transition font-medium"
              >
                {preset}
              </button>
            ))}
          </div>
        </form>
      </div>

      {/* Plan Selector tabs */}
      {actionPlans.length > 1 && (
        <div className="flex gap-2 overflow-x-auto pb-1">
          {actionPlans.map(plan => (
            <button
              key={plan.id}
              onClick={() => setSelectedPlanId(plan.id)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition cursor-pointer border ${
                plan.id === selectedPlanId
                  ? 'bg-purple-600 text-white border-purple-600 shadow-xs'
                  : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
              }`}
            >
              {plan.goalTitle} (₹{plan.targetSavings.toLocaleString('en-IN')})
            </button>
          ))}
        </div>
      )}

      {/* Plan Detail & Step Cards */}
      {currentPlan && (
        <div className="space-y-4">
          <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-lg font-bold text-slate-900">{currentPlan.goalTitle}</h3>
                  <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded border ${
                    currentPlan.status === 'completed' 
                      ? 'bg-emerald-50 text-emerald-700 border-emerald-200' 
                      : 'bg-purple-50 text-purple-700 border-purple-200'
                  }`}>
                    {currentPlan.status}
                  </span>
                </div>
                <p className="text-xs text-slate-600 mt-1 max-w-3xl leading-relaxed">
                  {currentPlan.summary}
                </p>
              </div>

              <div className="text-right">
                <span className="text-xs text-slate-500">Estimated Target</span>
                <p className="text-xl font-bold font-mono text-purple-700">
                  ₹{currentPlan.targetSavings.toLocaleString('en-IN')}
                </p>
                <span className="text-[10px] text-slate-400 font-mono">Timeframe: {currentPlan.timeframe}</span>
              </div>
            </div>

            {/* Overall Progress Meter */}
            <div className="mt-4 pt-4 border-t border-slate-100">
              <div className="flex items-center justify-between text-xs text-slate-500 mb-1.5">
                <span>Execution Progress ({completedStepsCount} of {totalStepsCount} actions confirmed)</span>
                <span className="font-mono text-purple-700 font-bold">{progressPercent}%</span>
              </div>
              <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                <div 
                  className="bg-purple-600 h-full rounded-full transition-all duration-500"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>
          </div>

          {/* Action Step Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {currentPlan.steps.map((step, idx) => {
              const isExecuting = executingStepId === step.id;
              const isExecuted = step.status === 'executed';
              const isDismissed = step.status === 'dismissed';

              return (
                <div
                  key={step.id}
                  className={`p-5 rounded-2xl border transition-all relative flex flex-col justify-between ${
                    isExecuted
                      ? 'bg-emerald-50/60 border-emerald-200'
                      : isDismissed
                      ? 'bg-slate-50 border-slate-200 opacity-60'
                      : 'bg-white border-slate-200 hover:border-purple-300 shadow-xs'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-1.5">
                        <span className="w-5 h-5 rounded-full bg-slate-100 flex items-center justify-center text-[10px] font-bold text-slate-700 font-mono">
                          {idx + 1}
                        </span>
                        <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-purple-100 text-purple-700 border border-purple-200">
                          {step.impactBadge}
                        </span>
                      </div>
                      <span className="text-sm font-bold font-mono text-emerald-600">
                        +₹{step.estimatedSaving.toLocaleString('en-IN')}
                      </span>
                    </div>

                    <h4 className="text-sm font-bold text-slate-900 mb-1.5">{step.title}</h4>
                    <p className="text-xs text-slate-600 leading-relaxed mb-4">
                      {step.description}
                    </p>

                    <div className="flex items-center gap-2 mb-4 text-[11px] text-slate-500 font-mono">
                      <span className="px-2 py-0.5 rounded bg-slate-100 border border-slate-200">
                        Category: {step.category}
                      </span>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="pt-3 border-t border-slate-100">
                    {isExecuted ? (
                      <div className="flex items-center justify-between py-1.5 px-2.5 rounded-lg bg-emerald-100/70 text-emerald-800 text-xs font-bold border border-emerald-200">
                        <span className="flex items-center gap-1.5">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600" /> Action Confirmed & Live
                        </span>
                        <span className="text-[10px] font-mono">Verified</span>
                      </div>
                    ) : isDismissed ? (
                      <div className="flex items-center justify-between py-1.5 px-2.5 rounded-lg bg-slate-100 text-slate-500 text-xs font-medium">
                        <span className="flex items-center gap-1.5">
                          <XCircle className="w-4 h-4" /> Skipped by User
                        </span>
                      </div>
                    ) : (
                      <div className="space-y-2">
                        <button
                          onClick={() => handleExecuteWithConfirmation(currentPlan.id, step.id)}
                          disabled={isExecuting}
                          className="w-full py-2.5 px-4 bg-purple-600 hover:bg-purple-700 text-white rounded-xl text-xs font-bold shadow-xs flex items-center justify-center gap-2 transition cursor-pointer disabled:opacity-50"
                        >
                          {isExecuting ? (
                            <>
                              <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                              <span>Confirming...</span>
                            </>
                          ) : (
                            <>
                              <Zap className="w-3.5 h-3.5 fill-current" />
                              <span>Authorize & Execute</span>
                            </>
                          )}
                        </button>
                        <button
                          onClick={() => dismissPlanStep(currentPlan.id, step.id)}
                          className="w-full py-1 text-[11px] text-slate-400 hover:text-slate-600 transition cursor-pointer text-center"
                        >
                          Skip recommendation
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Compliance Card */}
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex items-start gap-3 text-xs text-slate-600">
            <Lock className="w-4 h-4 text-purple-600 shrink-0 mt-0.5" />
            <div>
              <p className="font-bold text-slate-800">ActionMate Zero-Unilateral-Debit Guarantee</p>
              <p className="mt-0.5">
                Our autonomous agent cannot alter bank debits, cancel third-party contracts, or transfer funds without explicit confirmation from the account holder.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
