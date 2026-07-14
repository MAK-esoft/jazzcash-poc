import { ArrowDownLeft, ArrowUpRight, Gift, PiggyBank, TrendingDown, TrendingUp } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { Line, LineChart, ResponsiveContainer } from 'recharts';
import { stats } from '../../data/dashboard';
import { formatPKR } from '../../utils/format';

const icons: Record<string, LucideIcon> = {
  in: ArrowDownLeft,
  out: ArrowUpRight,
  cashback: Gift,
  savings: PiggyBank,
};

export default function StatCards() {
  return (
    <>
      {stats.map((s) => {
        const Icon = icons[s.key] ?? TrendingUp;
        const up = s.dir === 'up';
        const sparkData = s.spark.map((v, i) => ({ i, v }));
        return (
          <div key={s.key} className="bg-white rounded-2xl shadow-card p-5">
            <div className="flex items-center justify-between">
              <span className="h-10 w-10 rounded-xl bg-brand-50 text-brand flex items-center justify-center">
                <Icon size={18} />
              </span>
              <span
                className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold ${
                  up ? 'bg-green-50 text-green-700' : 'bg-brand-50 text-brand'
                }`}
              >
                {up ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                {s.deltaPct.toFixed(1)}%
              </span>
            </div>
            <p className="mt-4 text-sm text-muted">
              {s.label}
              {(s.key === 'in' || s.key === 'out') && (
                <span className="text-xs text-muted/70"> (this month)</span>
              )}
            </p>
            <div className="flex items-end justify-between gap-2">
              <p className="font-display font-bold text-xl sm:text-2xl tabular-nums">{formatPKR(s.value)}</p>
              <div className="h-9 w-20 shrink-0">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={sparkData} margin={{ top: 2, right: 0, bottom: 2, left: 0 }}>
                    <Line
                      type="monotone"
                      dataKey="v"
                      stroke="#ED1C24"
                      strokeWidth={2}
                      dot={false}
                      isAnimationActive={false}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        );
      })}
    </>
  );
}
