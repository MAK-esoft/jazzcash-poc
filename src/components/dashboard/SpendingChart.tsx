import {
  Area,
  AreaChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { monthlySpend, spendByCategory } from '../../data/dashboard';
import { formatPKR } from '../../utils/format';

const pieColors = ['#ED1C24', '#F6A51F', '#A80E14', '#6B7280', '#D1D5DB'];

export default function SpendingChart() {
  return (
    <div className="bg-white rounded-2xl shadow-card p-6 h-full">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <h2 className="font-display font-semibold text-base">Spending — last 6 months</h2>
        <div className="flex items-center gap-4 text-xs text-muted">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-brand" /> Money In
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-gold" /> Money Out
          </span>
        </div>
      </div>

      <div className="mt-4 grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 h-64 min-w-0">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={monthlySpend} margin={{ top: 8, right: 8, bottom: 0, left: 8 }}>
              <defs>
                <linearGradient id="gradIn" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#ED1C24" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="#ED1C24" stopOpacity={0.02} />
                </linearGradient>
                <linearGradient id="gradOut" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#F6A51F" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="#F6A51F" stopOpacity={0.02} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#ECECEC" vertical={false} />
              <XAxis dataKey="month" tickLine={false} axisLine={false} tick={{ fontSize: 12, fill: '#6B7280' }} />
              <YAxis
                tickLine={false}
                axisLine={false}
                width={44}
                tick={{ fontSize: 11, fill: '#6B7280' }}
                tickFormatter={(v: number) => `${Math.round(v / 1000)}k`}
              />
              <Tooltip
                formatter={(value: number, name: string) => [
                  formatPKR(value),
                  name === 'in' ? 'Money In' : 'Money Out',
                ]}
                contentStyle={{ borderRadius: 12, border: '1px solid #ECECEC', fontSize: 13 }}
              />
              <Area type="monotone" dataKey="in" stroke="#ED1C24" strokeWidth={2.5} fill="url(#gradIn)" />
              <Area type="monotone" dataKey="out" stroke="#F6A51F" strokeWidth={2.5} fill="url(#gradOut)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="h-64 min-w-0">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted text-center">By category</p>
          <ResponsiveContainer width="100%" height="92%">
            <PieChart>
              <Pie
                data={spendByCategory}
                dataKey="value"
                nameKey="name"
                innerRadius="52%"
                outerRadius="78%"
                paddingAngle={3}
                strokeWidth={0}
              >
                {spendByCategory.map((entry, i) => (
                  <Cell key={entry.name} fill={pieColors[i % pieColors.length]} />
                ))}
              </Pie>
              <Tooltip
                formatter={(value: number) => formatPKR(value)}
                contentStyle={{ borderRadius: 12, border: '1px solid #ECECEC', fontSize: 13 }}
              />
              <Legend
                verticalAlign="bottom"
                iconType="circle"
                iconSize={8}
                wrapperStyle={{ fontSize: 11, color: '#6B7280' }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
