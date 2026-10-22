import { Transaction, SavingsGoal, AlertNotification, UserFinancialProfile, ActionPlan } from '../types';

export const initialProfile: UserFinancialProfile = {
  name: 'My Account',
  collegeOrWork: 'Student & Creator Plan',
  totalBalance: 68450,
  monthlyIncome: 45000,
  monthlyExpenses: 28350,
  monthlySavings: 16650,
  savingsRate: 37,
  creditScore: 785,
  safetyNetDays: 72,
};


export const initialTransactions: Transaction[] = [
  {
    id: 'tx-1',
    title: 'Swiggy Gourmet Dinner & Desserts',
    category: 'Food & Dining',
    amount: 1450,
    type: 'expense',
    date: '2026-10-12',
    account: 'UPI / GPay',
    status: 'completed',
    isAnomaly: true,
    anomalyReason: '65% higher than your average food order',
  },
  {
    id: 'tx-2',
    title: 'Freelance UI/UX Design Stipend',
    category: 'Freelance / Income',
    amount: 25000,
    type: 'income',
    date: '2026-10-10',
    account: 'HDFC Bank',
    status: 'completed',
  },
  {
    id: 'tx-3',
    title: 'Hostel PG Rent & Maintenance',
    category: 'Housing & Rent',
    amount: 11500,
    type: 'expense',
    date: '2026-10-05',
    account: 'HDFC Bank',
    status: 'completed',
  },
  {
    id: 'tx-4',
    title: 'Blinkit Grocery & Midnight Munchies',
    category: 'Food & Dining',
    amount: 680,
    type: 'expense',
    date: '2026-10-08',
    account: 'UPI / GPay',
    status: 'completed',
  },
  {
    id: 'tx-5',
    title: 'Duplicate Netflix 4K Subscription',
    category: 'Entertainment',
    amount: 649,
    type: 'expense',
    date: '2026-10-06',
    account: 'ICICI Savings',
    status: 'flagged',
    isAnomaly: true,
    anomalyReason: 'Recurring charge detected with 0 watch hours this month',
  },
  {
    id: 'tx-6',
    title: 'Zomato Cafe Meetup',
    category: 'Food & Dining',
    amount: 520,
    type: 'expense',
    date: '2026-10-04',
    account: 'UPI / GPay',
    status: 'completed',
  },
  {
    id: 'tx-7',
    title: 'Amazon Tech Books & Arduino Kit',
    category: 'Education & Books',
    amount: 2190,
    type: 'expense',
    date: '2026-10-03',
    account: 'HDFC Bank',
    status: 'completed',
  },
  {
    id: 'tx-8',
    title: 'Metro Smart Card Auto-recharge',
    category: 'Transport',
    amount: 800,
    type: 'expense',
    date: '2026-10-02',
    account: 'UPI / GPay',
    status: 'completed',
  },
  {
    id: 'tx-9',
    title: 'College Research Grant Disbursement',
    category: 'Freelance / Income',
    amount: 20000,
    type: 'income',
    date: '2026-10-01',
    account: 'HDFC Bank',
    status: 'completed',
  },
  {
    id: 'tx-10',
    title: 'Gym & Protein Supplement Membership',
    category: 'Health & Fitness',
    amount: 2400,
    type: 'expense',
    date: '2026-09-28',
    account: 'ICICI Savings',
    status: 'completed',
  },
  {
    id: 'tx-11',
    title: 'Zara Festive Sale Jacket',
    category: 'Shopping',
    amount: 4890,
    type: 'expense',
    date: '2026-09-25',
    account: 'HDFC Bank',
    status: 'completed',
    isAnomaly: true,
    anomalyReason: 'Unplanned impulse shopping surge',
  },
  {
    id: 'tx-12',
    title: 'Zerodha Nifty 50 Index Fund SIP',
    category: 'Investments',
    amount: 3500,
    type: 'expense',
    date: '2026-09-20',
    account: 'HDFC Bank',
    status: 'completed',
  }
];

export const initialGoals: SavingsGoal[] = [
  {
    id: 'goal-1',
    name: 'MacBook M3 Pro for Hackathons',
    targetAmount: 140000,
    currentAmount: 92000,
    deadline: '2026-12-31',
    category: 'Hardware',
    icon: 'Laptop',
    color: '#8b5cf6', // purple
    monthlyContributionTarget: 15000,
  },
  {
    id: 'goal-2',
    name: 'Emergency Buffer Fund (3 Months)',
    targetAmount: 60000,
    currentAmount: 48500,
    deadline: '2026-11-30',
    category: 'Security',
    icon: 'ShieldCheck',
    color: '#06b6d4', // cyan
    monthlyContributionTarget: 6000,
  },
  {
    id: 'goal-3',
    name: 'Goa Tech Retreat with Batchmates',
    targetAmount: 25000,
    currentAmount: 11200,
    deadline: '2027-01-15',
    category: 'Travel',
    icon: 'Palmtree',
    color: '#f59e0b', // amber
    monthlyContributionTarget: 4500,
  },
  {
    id: 'goal-4',
    name: 'AWS Solutions Architect Certifications',
    targetAmount: 16000,
    currentAmount: 14000,
    deadline: '2026-10-30',
    category: 'Career',
    icon: 'GraduationCap',
    color: '#10b981', // emerald
    monthlyContributionTarget: 2000,
  }
];

export const initialAlerts: AlertNotification[] = [
  {
    id: 'alert-1',
    title: 'Food & Dining Limit Warning',
    message: 'You have exhausted 82% of your monthly dining budget in just 12 days.',
    type: 'warning',
    timestamp: '2 hours ago',
    read: false,
    actionLabel: 'Cap Dining to ₹250/day',
  },
  {
    id: 'alert-2',
    title: 'Unused Subscription Detected',
    message: 'Netflix 4K (₹649/mo) has been charged, but 0 streams logged. Cancel or downgrade?',
    type: 'alert',
    timestamp: 'Yesterday',
    read: false,
    actionLabel: 'Freeze Subscription',
  },
  {
    id: 'alert-3',
    title: 'Upcoming Bill: PG Room Electricity',
    message: '₹1,420 due on Oct 16th. Auto-reserve is ready.',
    type: 'info',
    timestamp: '1 day ago',
    read: true,
  },
  {
    id: 'alert-4',
    title: 'High Savings Momentum!',
    message: 'Great job! You saved ₹3,200 more than last month. Consider boosting your SIP.',
    type: 'tip',
    timestamp: '3 days ago',
    read: true,
  }
];

export const samplePrebuiltPlans: ActionPlan[] = [
  {
    id: 'plan-save-5000',
    goalTitle: 'Save ₹5,000 Extra This Month',
    targetSavings: 5000,
    timeframe: 'Next 20 Days',
    summary: 'Autonomous Agent calculated 3 high-impact behavioral optimizations across dining, unused streaming, and coffee runs.',
    status: 'in_progress',
    createdAt: '2026-10-13',
    steps: [
      {
        id: 'step-1',
        title: 'Pause Unused Netflix 4K Subscription',
        description: 'Freeze automatic debit for the unused 4K plan. You can switch to student tier or pause for 30 days.',
        estimatedSaving: 649,
        category: 'Entertainment',
        status: 'pending',
        actionType: 'freeze_subscription',
        impactBadge: 'Quick Win',
      },
      {
        id: 'step-2',
        title: 'Impose ₹350/day Swiggy/Zomato Smart Cap',
        description: 'Auto-notify UPI gateway to prompt a confirmation alert if a single dining order exceeds ₹350.',
        estimatedSaving: 2850,
        category: 'Food & Dining',
        status: 'pending',
        actionType: 'set_budget_cap',
        impactBadge: 'High',
      },
      {
        id: 'step-3',
        title: 'Smart Micro-sweep to Liquid Emergency Fund',
        description: 'Round up every UPI purchase to the nearest ₹50 and auto-sweep the difference into liquid savings.',
        estimatedSaving: 1550,
        category: 'Investments',
        status: 'pending',
        actionType: 'auto_transfer',
        impactBadge: 'Medium',
      }
    ]
  }
];

export const spendingCategoryBreakdown = [
  { name: 'Housing & Rent', amount: 11500, color: '#6366f1' },
  { name: 'Food & Dining', amount: 7200, color: '#ec4899' },
  { name: 'Shopping', amount: 4890, color: '#f59e0b' },
  { name: 'Investments & SIP', amount: 3500, color: '#10b981' },
  { name: 'Education & Books', amount: 2190, color: '#8b5cf6' },
  { name: 'Health & Fitness', amount: 2400, color: '#06b6d4' },
  { name: 'Transport', amount: 1400, color: '#64748b' },
  { name: 'Entertainment', amount: 1200, color: '#e11d48' },
];

export const monthlyCashflowTrend = [
  { month: 'May', income: 38000, expense: 26000, savings: 12000 },
  { month: 'Jun', income: 42000, expense: 29000, savings: 13000 },
  { month: 'Jul', income: 40000, expense: 31000, savings: 9000 },
  { month: 'Aug', income: 46000, expense: 27500, savings: 18500 },
  { month: 'Sep', income: 44000, expense: 32000, savings: 12000 },
  { month: 'Oct (Est.)', income: 45000, expense: 28350, savings: 16650 },
];
