import type { CategorySpend, MonthlySpend, Stat, Transaction, User } from '../types';

export const user: User = {
  name: 'Muhtashim Ali',
  firstName: 'Muhtashim',
  phone: '0300-1234567',
  level: 'Level 2 · Verified',
  avatarInitials: 'MA',
  balance: 84250.0,
};

export const stats: Stat[] = [
  {
    key: 'in',
    label: 'Money In',
    value: 142300,
    deltaPct: 12.4,
    dir: 'up',
    spark: [118, 126.5, 134.2, 129.9, 151, 142.3],
  },
  {
    key: 'out',
    label: 'Money Out',
    value: 98650,
    deltaPct: 3.1,
    dir: 'down',
    spark: [92, 88.4, 101.3, 95.6, 110.2, 98.65],
  },
  {
    key: 'cashback',
    label: 'Cashback Earned',
    value: 1240,
    deltaPct: 8.0,
    dir: 'up',
    spark: [0.8, 0.95, 1.1, 1.02, 1.18, 1.24],
  },
  {
    key: 'savings',
    label: 'Savings Balance',
    value: 25000,
    deltaPct: 5.5,
    dir: 'up',
    spark: [18, 19.5, 21, 22.4, 23.7, 25],
  },
];

export const monthlySpend: MonthlySpend[] = [
  { month: 'Feb', in: 118000, out: 92000 },
  { month: 'Mar', in: 126500, out: 88400 },
  { month: 'Apr', in: 134200, out: 101300 },
  { month: 'May', in: 129900, out: 95600 },
  { month: 'Jun', in: 151000, out: 110200 },
  { month: 'Jul', in: 142300, out: 98650 },
];

export const spendByCategory: CategorySpend[] = [
  { name: 'Bills', value: 34200 },
  { name: 'Transfers', value: 28900 },
  { name: 'Shopping', value: 18450 },
  { name: 'Mobile', value: 9800 },
  { name: 'Other', value: 7300 },
];

export const transactions: Transaction[] = [
  { id: 'TX-90231', party: 'K-Electric Bill', type: 'Bill Payment', date: '12 Jul 2026', status: 'Completed', amount: -4820, dir: 'debit' },
  { id: 'TX-90228', party: 'Ayesha Khan', type: 'Money Transfer', date: '12 Jul 2026', status: 'Completed', amount: -6000, dir: 'debit' },
  { id: 'TX-90224', party: 'Jazz Load — 0301...', type: 'Mobile Load', date: '11 Jul 2026', status: 'Completed', amount: -500, dir: 'debit' },
  { id: 'TX-90219', party: 'Salary — ESoftSols', type: 'Received', date: '10 Jul 2026', status: 'Completed', amount: 120000, dir: 'credit' },
  { id: 'TX-90215', party: 'Daraz Wallet', type: 'Marketplace', date: '09 Jul 2026', status: 'Completed', amount: -3299, dir: 'debit' },
  { id: 'TX-90211', party: 'SNGPL Gas Bill', type: 'Bill Payment', date: '08 Jul 2026', status: 'Pending', amount: -2140, dir: 'debit' },
  { id: 'TX-90208', party: 'Raast — Bilal Ahmed', type: 'Received', date: '07 Jul 2026', status: 'Completed', amount: 8500, dir: 'credit' },
  { id: 'TX-90204', party: 'ReadyCash Repayment', type: 'Loan', date: '06 Jul 2026', status: 'Completed', amount: -5250, dir: 'debit' },
  { id: 'TX-90201', party: 'Foodpanda', type: 'Marketplace', date: '05 Jul 2026', status: 'Failed', amount: -1450, dir: 'debit' },
  { id: 'TX-90198', party: 'Savings Plan Top-up', type: 'Savings', date: '04 Jul 2026', status: 'Completed', amount: -10000, dir: 'debit' },
];

export const contact = {
  helpline: '111-124-444',
  retailer: '1344',
  whatsapp: '111-124-444',
};
