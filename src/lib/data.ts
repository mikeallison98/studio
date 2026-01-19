import type { Debt, Expense } from './types';

export const debts: Debt[] = [
  { id: '1', name: 'Chase Sapphire', balance: 4350.21, interestRate: 23.99, minPayment: 150 },
  { id: '2', name: 'Student Loan', balance: 25802.44, interestRate: 5.8, minPayment: 260 },
  { id: '3', name: 'Car Loan', balance: 12105.9, interestRate: 4.5, minPayment: 300 },
  { id: '4', name: 'Personal Loan', balance: 8000.0, interestRate: 11.2, minPayment: 200 },
];

export const expenses: Expense[] = [
  { id: '1', name: 'Rent', amount: 1500, category: 'Housing', date: '2024-07-01' },
  { id: '2', name: 'Groceries (Costco)', amount: 430.55, category: 'Food', date: '2024-07-05' },
  { id: '3', name: 'Gasoline', amount: 55.78, category: 'Transport', date: '2024-07-10' },
  { id: '4', name: 'Internet Bill', amount: 75.00, category: 'Utilities', date: '2024-07-15' },
  { id: '5', name: 'Movie Night', amount: 45.00, category: 'Entertainment', date: '2024-07-18' },
];

export const chartData = [
  { month: "Jan", creditCard: 4500, studentLoan: 25000, carLoan: 12000, personalLoan: 8000 },
  { month: "Feb", creditCard: 4300, studentLoan: 24800, carLoan: 11700, personalLoan: 7800 },
  { month: "Mar", creditCard: 4100, studentLoan: 24600, carLoan: 11400, personalLoan: 7600 },
  { month: "Apr", creditCard: 3900, studentLoan: 24400, carLoan: 11100, personalLoan: 7400 },
  { month: "May", creditCard: 3700, studentLoan: 24200, carLoan: 10800, personalLoan: 7200 },
  { month: "Jun", creditCard: 3500, studentLoan: 24000, carLoan: 10500, personalLoan: 7000 },
];
