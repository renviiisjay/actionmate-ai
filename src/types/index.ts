export type TransactionCategory = 
  | 'Food & Dining' 
  | 'Shopping' 
  | 'Education & Books' 
  | 'Housing & Rent' 
  | 'Entertainment' 
  | 'Transport' 
  | 'Utilities' 
  | 'Freelance / Income' 
  | 'Investments'
  | 'Health & Fitness';

export interface Transaction {
  id: string;
  title: string;
  category: TransactionCategory;
  amount: number;
  type: 'income' | 'expense';
  date: string; // ISO string or readable format
  account: 'HDFC Bank' | 'UPI / GPay' | 'ICICI Savings' | 'Cash / Pocket';
  status: 'completed' | 'pending' | 'flagged';
  isAnomaly?: boolean;
  anomalyReason?: string;
}

export interface SavingsGoal {
  id: string;
  name: string;
  targetAmount: number;
  currentAmount: number;
  deadline: string;
  category: string;
  icon: string;
  color: string;
  monthlyContributionTarget: number;
}

export interface ActionPlanStep {
  id: string;
  title: string;
  description: string;
  estimatedSaving: number;
  category: TransactionCategory | 'General';
  status: 'pending' | 'approved' | 'executed' | 'dismissed';
  actionType: 'freeze_subscription' | 'set_budget_cap' | 'auto_transfer' | 'negotiate_bill' | 'swap_expense';
  impactBadge: 'High' | 'Medium' | 'Quick Win';
}

export interface ActionPlan {
  id: string;
  goalTitle: string;
  targetSavings: number;
  timeframe: string;
  summary: string;
  steps: ActionPlanStep[];
  createdAt: string;
  status: 'active' | 'completed' | 'in_progress';
}

export interface AlertNotification {
  id: string;
  title: string;
  message: string;
  type: 'warning' | 'alert' | 'tip' | 'info';
  timestamp: string;
  read: boolean;
  actionLabel?: string;
  actionId?: string;
}

export interface UserFinancialProfile {
  name: string;
  collegeOrWork: string;
  totalBalance: number;
  monthlyIncome: number;
  monthlyExpenses: number;
  monthlySavings: number;
  savingsRate: number; // percentage
  creditScore: number;
  safetyNetDays: number;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'copilot';
  text: string;
  timestamp: string;
  suggestedPrompts?: string[];
  actionPlanTrigger?: ActionPlan;
  dataCard?: {
    type: 'breakdown' | 'anomaly' | 'projection';
    title: string;
    details: Array<{ label: string; value: string }>;
  };
}
