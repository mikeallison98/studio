import type { LucideIcon } from 'lucide-react';

export type Debt = {
  id: string;
  name: string;
  balance: number;
  interestRate: number;
  minPayment: number;
};

export type Expense = {
  id: string;
  name: string;
  amount: number;
  category: 'Housing' | 'Food' | 'Transport' | 'Utilities' | 'Entertainment' | 'Other';
  date: string;
};

export type NavItem = {
  href: string;
  title: string;
  icon: LucideIcon;
};

export type PayoffStrategy = 'avalanche' | 'snowball';
