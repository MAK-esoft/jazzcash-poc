import { useState } from 'react';
import { ArrowDownToLine, Eye, EyeOff, Plus, ShieldCheck } from 'lucide-react';
import { user } from '../../data/dashboard';
import { formatPKRExact } from '../../utils/format';

export default function BalanceCard() {
  const [visible, setVisible] = useState(true);

  return (
    <div className="rounded-2xl bg-gradient-to-br from-brand-700 to-brand text-white p-6 shadow-cta relative overflow-hidden h-full flex flex-col">
      <span
        className="absolute inset-0 opacity-25 [background:radial-gradient(circle_at_80%_10%,white,transparent_45%)]"
        aria-hidden
      />
      <div className="relative flex items-center justify-between">
        <p className="text-sm text-white/75">Available Balance</p>
        <button
          aria-label={visible ? 'Hide balance' : 'Show balance'}
          className="p-1.5 rounded-full hover:bg-white/15 transition-colors"
          onClick={() => setVisible((v) => !v)}
        >
          {visible ? <Eye size={17} /> : <EyeOff size={17} />}
        </button>
      </div>

      <p className="relative font-display font-bold text-3xl mt-2 tabular-nums">
        {visible ? formatPKRExact(user.balance) : 'Rs. ••••••'}
      </p>

      <div className="relative mt-3 flex items-center gap-2 text-xs text-white/70">
        <span>0300-XXXXXXX</span>
        <span className="inline-flex items-center gap-1 bg-white/15 rounded-full px-2 py-0.5">
          <ShieldCheck size={11} />
          Verified
        </span>
      </div>

      <div className="relative mt-auto pt-6 grid grid-cols-2 gap-3">
        <button className="flex items-center justify-center gap-1.5 rounded-full bg-white text-brand text-sm font-semibold py-2.5 hover:bg-brand-50 transition-colors">
          <Plus size={16} />
          Add Money
        </button>
        <button className="flex items-center justify-center gap-1.5 rounded-full border border-white/50 text-white text-sm font-semibold py-2.5 hover:bg-white/10 transition-colors">
          <ArrowDownToLine size={16} />
          Withdraw
        </button>
      </div>
    </div>
  );
}
