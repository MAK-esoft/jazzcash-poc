import { useState } from 'react';
import {
  ArrowDownLeft,
  ArrowUpRight,
  HandCoins,
  PiggyBank,
  Receipt,
  Send,
  ShoppingBag,
  Smartphone,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { transactions } from '../../data/dashboard';
import type { Transaction, TxStatus } from '../../types';
import { formatPKRSigned } from '../../utils/format';

type Filter = 'All' | 'Sent' | 'Received' | 'Bills';
const filters: Filter[] = ['All', 'Sent', 'Received', 'Bills'];

const typeIcons: Record<string, LucideIcon> = {
  'Bill Payment': Receipt,
  'Money Transfer': Send,
  'Mobile Load': Smartphone,
  Received: ArrowDownLeft,
  Marketplace: ShoppingBag,
  Loan: HandCoins,
  Savings: PiggyBank,
};

const statusStyles: Record<TxStatus, string> = {
  Completed: 'bg-green-50 text-green-700 border-green-200',
  Pending: 'bg-gold-soft text-amber-700 border-amber-200',
  Failed: 'bg-brand-50 text-brand border-brand-100',
};

function matchesFilter(tx: Transaction, filter: Filter): boolean {
  switch (filter) {
    case 'All':
      return true;
    case 'Sent':
      return tx.dir === 'debit' && tx.type !== 'Bill Payment';
    case 'Received':
      return tx.dir === 'credit';
    case 'Bills':
      return tx.type === 'Bill Payment';
  }
}

export default function TransactionsTable() {
  const [filter, setFilter] = useState<Filter>('All');
  const rows = transactions.filter((tx) => matchesFilter(tx, filter));

  return (
    <div className="bg-white rounded-2xl shadow-card p-6">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <h2 className="font-display font-semibold text-base">Recent Transactions</h2>
        <div className="flex items-center gap-2">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                filter === f
                  ? 'bg-brand text-white shadow-cta'
                  : 'bg-soft text-muted hover:text-brand'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-4 overflow-x-auto -mx-6 px-6">
        <table className="w-full min-w-[640px] text-sm">
          <thead>
            <tr className="text-left text-xs uppercase tracking-wider text-muted border-b border-line">
              <th className="py-3 pr-4 font-semibold">Merchant / Party</th>
              <th className="py-3 pr-4 font-semibold">Type</th>
              <th className="py-3 pr-4 font-semibold">Date</th>
              <th className="py-3 pr-4 font-semibold">Status</th>
              <th className="py-3 text-right font-semibold">Amount</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((tx) => {
              const Icon = typeIcons[tx.type] ?? ArrowUpRight;
              return (
                <tr key={tx.id} className="border-b border-line last:border-0 hover:bg-soft/60 transition-colors">
                  <td className="py-3.5 pr-4">
                    <span className="flex items-center gap-3">
                      <span
                        className={`h-9 w-9 shrink-0 rounded-full flex items-center justify-center ${
                          tx.dir === 'credit' ? 'bg-green-50 text-green-600' : 'bg-brand-50 text-brand'
                        }`}
                      >
                        <Icon size={16} />
                      </span>
                      <span>
                        <span className="block font-medium text-ink">{tx.party}</span>
                        <span className="block text-xs text-muted">{tx.id}</span>
                      </span>
                    </span>
                  </td>
                  <td className="py-3.5 pr-4 text-muted">{tx.type}</td>
                  <td className="py-3.5 pr-4 text-muted whitespace-nowrap">{tx.date}</td>
                  <td className="py-3.5 pr-4">
                    <span
                      className={`inline-flex rounded-full border px-2.5 py-1 text-xs font-semibold ${statusStyles[tx.status]}`}
                    >
                      {tx.status}
                    </span>
                  </td>
                  <td
                    className={`py-3.5 text-right font-semibold tabular-nums whitespace-nowrap ${
                      tx.dir === 'credit' ? 'text-green-600' : 'text-brand'
                    }`}
                  >
                    {formatPKRSigned(tx.amount)}
                  </td>
                </tr>
              );
            })}
            {rows.length === 0 && (
              <tr>
                <td colSpan={5} className="py-10 text-center text-muted">
                  No transactions match this filter.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
