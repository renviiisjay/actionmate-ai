import { jsx as _jsx } from "react/jsx-runtime";
import { createContext, useContext, useState } from 'react';
import { initialProfile, initialTransactions, initialGoals, initialAlerts, samplePrebuiltPlans } from '../data/mockData';
import confetti from 'canvas-confetti';
const FinancialContext = createContext(undefined);
export const FinancialProvider = ({ children }) => {
    const [profile, setProfile] = useState(initialProfile);
    const [transactions, setTransactions] = useState(initialTransactions);
    const [goals, setGoals] = useState(initialGoals);
    const [alerts, setAlerts] = useState(initialAlerts);
    const [actionPlans, setActionPlans] = useState(samplePrebuiltPlans);
    const [activeTab, setActiveTab] = useState('dashboard');
    const triggerCelebration = () => {
        confetti({
            particleCount: 80,
            spread: 70,
            origin: { y: 0.6 },
            colors: ['#a855f7', '#06b6d4', '#10b981', '#f59e0b'],
        });
    };
    const addTransaction = (newTxData) => {
        const newTx = {
            ...newTxData,
            id: `tx-${Date.now()}`,
        };
        setTransactions(prev => [newTx, ...prev]);
        // Recalculate profile
        setProfile(prev => {
            const isExpense = newTx.type === 'expense';
            const newTotalBalance = isExpense ? prev.totalBalance - newTx.amount : prev.totalBalance + newTx.amount;
            const newMonthlyExpenses = isExpense ? prev.monthlyExpenses + newTx.amount : prev.monthlyExpenses;
            const newMonthlyIncome = !isExpense ? prev.monthlyIncome + newTx.amount : prev.monthlyIncome;
            const newMonthlySavings = newMonthlyIncome - newMonthlyExpenses;
            const newSavingsRate = Math.max(0, Math.round((newMonthlySavings / newMonthlyIncome) * 100));
            return {
                ...prev,
                totalBalance: newTotalBalance,
                monthlyIncome: newMonthlyIncome,
                monthlyExpenses: newMonthlyExpenses,
                monthlySavings: newMonthlySavings,
                savingsRate: newSavingsRate,
            };
        });
    };
    const deleteTransaction = (id) => {
        const target = transactions.find(t => t.id === id);
        if (!target)
            return;
        setTransactions(prev => prev.filter(t => t.id !== id));
        // adjust profile back
        setProfile(prev => {
            const isExpense = target.type === 'expense';
            return {
                ...prev,
                totalBalance: isExpense ? prev.totalBalance + target.amount : prev.totalBalance - target.amount,
                monthlyExpenses: isExpense ? prev.monthlyExpenses - target.amount : prev.monthlyExpenses,
                monthlyIncome: !isExpense ? prev.monthlyIncome - target.amount : prev.monthlyIncome,
            };
        });
    };
    const addGoal = (newGoalData) => {
        const newGoal = {
            ...newGoalData,
            id: `goal-${Date.now()}`,
            currentAmount: 0,
        };
        setGoals(prev => [newGoal, ...prev]);
    };
    const contributeToGoal = (id, amount) => {
        setGoals(prev => prev.map(g => {
            if (g.id === id) {
                const updated = g.currentAmount + amount;
                if (updated >= g.targetAmount) {
                    triggerCelebration();
                }
                return { ...g, currentAmount: updated };
            }
            return g;
        }));
        // deduct from balance as a savings transfer
        setProfile(prev => ({
            ...prev,
            totalBalance: prev.totalBalance - amount,
        }));
    };
    const executePlanStep = (planId, stepId) => {
        setActionPlans(prev => prev.map(plan => {
            if (plan.id === planId) {
                const updatedSteps = plan.steps.map(s => {
                    if (s.id === stepId) {
                        return { ...s, status: 'executed' };
                    }
                    return s;
                });
                const allDone = updatedSteps.every(s => s.status === 'executed' || s.status === 'dismissed');
                return {
                    ...plan,
                    steps: updatedSteps,
                    status: allDone ? 'completed' : 'in_progress',
                };
            }
            return plan;
        }));
        // Give visual reward
        triggerCelebration();
        // Add alert log
        setAlerts(prev => [
            {
                id: `alert-exec-${Date.now()}`,
                title: 'Action Executed Successfully',
                message: 'ActionMate agent has applied your approved optimization.',
                type: 'info',
                timestamp: 'Just now',
                read: false,
            },
            ...prev,
        ]);
    };
    const dismissPlanStep = (planId, stepId) => {
        setActionPlans(prev => prev.map(plan => {
            if (plan.id === planId) {
                return {
                    ...plan,
                    steps: plan.steps.map(s => (s.id === stepId ? { ...s, status: 'dismissed' } : s)),
                };
            }
            return plan;
        }));
    };
    const markAlertRead = (id) => {
        setAlerts(prev => prev.map(a => (a.id === id ? { ...a, read: true } : a)));
    };
    const generateAutonomousPlan = (userPrompt) => {
        // Intelligently parse user request to synthesize tailored action steps
        const lower = userPrompt.toLowerCase();
        let target = 5000;
        const numberMatch = userPrompt.match(/(\d+[\d,]*)/);
        if (numberMatch) {
            target = parseInt(numberMatch[1].replace(/,/g, ''), 10);
            if (isNaN(target) || target <= 0)
                target = 5000;
        }
        let steps = [];
        if (lower.includes('food') || lower.includes('swiggy') || lower.includes('zomato') || lower.includes('dining')) {
            steps = [
                {
                    id: `step-${Date.now()}-1`,
                    title: 'Implement 4-Meal Weekly Cooking Routine',
                    description: 'Replace 4 restaurant takeouts per week with hostel/PG pantry bulk prep or mess dining.',
                    estimatedSaving: Math.round(target * 0.55),
                    category: 'Food & Dining',
                    status: 'pending',
                    actionType: 'set_budget_cap',
                    impactBadge: 'High',
                },
                {
                    id: `step-${Date.now()}-2`,
                    title: 'Disable Late-Night Food Delivery Passes',
                    description: 'Pause quick-commerce surge delivery subscriptions after 11 PM to prevent impulsive midnight ordering.',
                    estimatedSaving: Math.round(target * 0.25),
                    category: 'Food & Dining',
                    status: 'pending',
                    actionType: 'freeze_subscription',
                    impactBadge: 'Quick Win',
                },
                {
                    id: `step-${Date.now()}-3`,
                    title: 'Switch Coffee Runs to College Canteen',
                    description: 'Reallocate premium artisanal coffee purchases to campus brew station.',
                    estimatedSaving: Math.round(target * 0.2),
                    category: 'Food & Dining',
                    status: 'pending',
                    actionType: 'swap_expense',
                    impactBadge: 'Medium',
                },
            ];
        }
        else if (lower.includes('travel') || lower.includes('trip') || lower.includes('vacation')) {
            steps = [
                {
                    id: `step-${Date.now()}-1`,
                    title: 'Enable Travel Micro-Vault Auto-Deduction',
                    description: 'Set a weekly auto-sweep of ₹1,250 directly into the high-yield travel buffer account.',
                    estimatedSaving: Math.round(target * 0.5),
                    category: 'Investments',
                    status: 'pending',
                    actionType: 'auto_transfer',
                    impactBadge: 'High',
                },
                {
                    id: `step-${Date.now()}-2`,
                    title: 'Carpool & Metro Pass Switch',
                    description: 'Shift cab rides (Uber/Ola) to monthly student metro pass + shared campus shuttles.',
                    estimatedSaving: Math.round(target * 0.35),
                    category: 'Transport',
                    status: 'pending',
                    actionType: 'swap_expense',
                    impactBadge: 'Medium',
                },
                {
                    id: `step-${Date.now()}-3`,
                    title: 'Pause Premium Cloud & Streaming Tiers',
                    description: 'Freeze unutilized digital subscriptions during the travel month.',
                    estimatedSaving: Math.round(target * 0.15),
                    category: 'Entertainment',
                    status: 'pending',
                    actionType: 'freeze_subscription',
                    impactBadge: 'Quick Win',
                },
            ];
        }
        else {
            // Default versatile financial roadmap
            steps = [
                {
                    id: `step-${Date.now()}-1`,
                    title: `Smart Budget Cap: Discretionary Spending`,
                    description: `Place an intelligent daily UPI spend ceiling of ₹400 for the next 25 days across lifestyle and dining.`,
                    estimatedSaving: Math.round(target * 0.5),
                    category: 'Food & Dining',
                    status: 'pending',
                    actionType: 'set_budget_cap',
                    impactBadge: 'High',
                },
                {
                    id: `step-${Date.now()}-2`,
                    title: 'Freeze Underutilized Subscriptions',
                    description: 'Audit shows Netflix 4K and Prime are duplicate video sources. Temporarily suspend Netflix.',
                    estimatedSaving: 649,
                    category: 'Entertainment',
                    status: 'pending',
                    actionType: 'freeze_subscription',
                    impactBadge: 'Quick Win',
                },
                {
                    id: `step-${Date.now()}-3`,
                    title: 'Auto-Sweep Spare Change SIP',
                    description: 'Autonomous transfer of ₹300/week into instant liquid mutual fund wallet.',
                    estimatedSaving: Math.max(1200, Math.round(target * 0.3)),
                    category: 'Investments',
                    status: 'pending',
                    actionType: 'auto_transfer',
                    impactBadge: 'Medium',
                },
            ];
        }
        const newPlan = {
            id: `plan-${Date.now()}`,
            goalTitle: userPrompt,
            targetSavings: target,
            timeframe: 'Next 30 Days',
            summary: `Autonomous Action Agent synthesized ${steps.length} verified steps yielding an estimated ₹${steps.reduce((acc, s) => acc + s.estimatedSaving, 0).toLocaleString('en-IN')}. Requires your explicit authorization before any debit or lock.`,
            steps,
            createdAt: new Date().toISOString().split('T')[0],
            status: 'active',
        };
        setActionPlans(prev => [newPlan, ...prev]);
        return newPlan;
    };
    return (_jsx(FinancialContext.Provider, { value: {
            profile,
            transactions,
            goals,
            alerts,
            actionPlans,
            activePlan: actionPlans[0] || samplePrebuiltPlans[0],
            activeTab,
            setActiveTab,
            addTransaction,
            deleteTransaction,
            addGoal,
            contributeToGoal,
            executePlanStep,
            dismissPlanStep,
            markAlertRead,
            generateAutonomousPlan,
            triggerCelebration,
        }, children: children }));
};
export const useFinancial = () => {
    const context = useContext(FinancialContext);
    if (!context) {
        throw new Error('useFinancial must be used within a FinancialProvider');
    }
    return context;
};
