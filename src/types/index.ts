/**
 * Type definitions for Zasker platform
 * These types define the structure of data used throughout the app
 */

// User role - either a solver or a company
export type UserRole = 'solver' | 'company';

// User object structure
// User object structure
export interface PaymentMethod {
  id: string;
  type: 'paypal' | 'bank_transfer' | 'crypto';
  details: string; // Email for PayPal, Account Number for Bank, Wallet Address for Crypto
  isDefault: boolean;
}

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  avatar?: string;
  bio?: string;
  githubProfile?: string;
  linkedInProfile?: string;
  totalEarnings?: number;
  solvedCount?: number;
  paymentMethods?: PaymentMethod[];
}

export interface SolverAnalytics {
  userId: string;
  totalEarnings: number;
  problemsSolved: number;
  successRate: number;
  earningsHistory: { date: string; amount: number }[];
  categoryPerformance: { name: string; solved: number }[];
}

// Problem difficulty levels
export type Difficulty = 'easy' | 'medium' | 'hard';

// Problem categories
export type Category =
  | 'Web Development'
  | 'Data Science'
  | 'Machine Learning'
  | 'Mobile Development'
  | 'DevOps'
  | 'Security'
  | 'Other';

// Problem object posted by companies
export interface Problem {
  id: string;
  title: string;
  description: string;
  category: Category;
  difficulty: Difficulty;
  reward: number; // 10-100
  companyId: string;
  companyName: string;
  createdAt: string;
  status: 'open' | 'closed';
}

// Solution submitted by solvers
export interface Solution {
  id: string;
  problemId: string;
  solverId: string;
  solverName: string;
  content: string;
  submittedAt: string;
  status: 'pending' | 'accepted' | 'rejected';
  isBestSolution?: boolean;
}

// Filter options for problem listing
export interface ProblemFilters {
  category: Category | 'all';
  difficulty: Difficulty | 'all';
  minReward: number;
  maxReward: number;
}

// Analytics data for company dashboard
export interface DailyStats {
  date: string;
  views: number;
  submissions: number;
}

export interface ProblemAnalytics {
  problemId: string;
  totalViews: number;
  totalSubmissions: number;
  avgTimeSpent: number; // in minutes
  dailyStats: DailyStats[];
}

export interface CompanyAnalytics {
  companyId: string;
  totalViews: number;
  totalSubmissions: number;
  activeProblems: number;
  acceptanceRate: number;
  viewsOverTime: DailyStats[];
  categoryDistribution: { name: string; value: number }[];
}
