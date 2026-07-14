export type Direction = 'up' | 'down';
export type TxDirection = 'debit' | 'credit';
export type TxStatus = 'Completed' | 'Pending' | 'Failed';

export interface Pillar {
  key: string;
  title: string;
  tag: string;
  icon: string;
  items: string[];
}

export interface User {
  name: string;
  firstName: string;
  phone: string;
  level: string;
  avatarInitials: string;
  balance: number;
}

export interface Stat {
  key: string;
  label: string;
  value: number;
  deltaPct: number;
  dir: Direction;
  spark: number[];
}

export interface MonthlySpend {
  month: string;
  in: number;
  out: number;
}

export interface CategorySpend {
  name: string;
  value: number;
}

export interface Transaction {
  id: string;
  party: string;
  type: string;
  date: string;
  status: TxStatus;
  amount: number;
  dir: TxDirection;
}
