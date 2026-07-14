import { useNavigate } from 'react-router-dom';
import { Apple, ArrowUpRight, Play, Receipt, Send, ShieldCheck, Smartphone } from 'lucide-react';
import { formatPKRExact } from '../../utils/format';

function PhoneMock() {
  return (
    <div className="relative mx-auto w-[260px] sm:w-[300px]">
      <div className="relative rounded-[2.6rem] border-[10px] border-ink bg-white shadow-2xl overflow-hidden">
        {/* Notch */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 h-6 w-32 bg-ink rounded-b-2xl z-10" />
        <div className="pt-10 pb-6 px-5 bg-soft min-h-[520px]">
          {/* Wallet header — brand red */}
          <div className="rounded-2xl bg-gradient-to-br from-brand-700 to-brand text-white p-5 shadow-cta">
            <p className="text-[11px] uppercase tracking-wider text-white/70">Available Balance</p>
            <p className="font-display text-2xl font-bold mt-1">{formatPKRExact(84250)}</p>
            <div className="mt-4 flex items-center justify-between text-[11px] text-white/80">
              <span>0300-XXXXXXX</span>
              <span className="inline-flex items-center gap-1 bg-white/15 rounded-full px-2 py-0.5">
                <ShieldCheck size={11} /> Verified
              </span>
            </div>
          </div>
          {/* Action tiles */}
          <div className="grid grid-cols-3 gap-3 mt-5">
            {[
              { icon: Send, label: 'Send', chip: 'bg-brand-50 text-brand' },
              { icon: Receipt, label: 'Bills', chip: 'bg-gold-soft text-gold-600' },
              { icon: Smartphone, label: 'Load', chip: 'bg-brand-50 text-brand' },
            ].map(({ icon: Icon, label, chip }) => (
              <div key={label} className="rounded-xl bg-white shadow-card p-3 flex flex-col items-center gap-1.5">
                <span className={`h-9 w-9 rounded-full flex items-center justify-center ${chip}`}>
                  <Icon size={16} />
                </span>
                <span className="text-[11px] font-medium text-ink">{label}</span>
              </div>
            ))}
          </div>
          {/* Recent list */}
          <div className="mt-5 rounded-2xl bg-white shadow-card p-4 space-y-3">
            <p className="text-xs font-semibold text-ink">Recent</p>
            {[
              { name: 'Ayesha K.', amt: '-Rs. 6,000', color: 'text-brand' },
              { name: 'Salary', amt: '+Rs. 120,000', color: 'text-green-600' },
              { name: 'K-Electric', amt: '-Rs. 4,820', color: 'text-brand' },
            ].map((row) => (
              <div key={row.name} className="flex items-center justify-between">
                <span className="flex items-center gap-2">
                  <span className="h-7 w-7 rounded-full bg-brand-50 text-brand text-[10px] font-bold flex items-center justify-center">
                    {row.name.charAt(0)}
                  </span>
                  <span className="text-xs text-ink">{row.name}</span>
                </span>
                <span className={`text-xs font-semibold ${row.color}`}>{row.amt}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Hero() {
  const navigate = useNavigate();

  return (
    <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-2 pb-10">
      <div className="rounded-3xl overflow-hidden grid lg:grid-cols-2 shadow-card">
        {/* Left — flat brand red, all-caps headline */}
        <div className="bg-brand flex items-center justify-center px-6 sm:px-12 py-16 lg:py-24">
          <div className="max-w-xl text-center">
            <h1 className="font-display font-extrabold uppercase text-white text-5xl sm:text-6xl lg:text-7xl leading-[0.95] tracking-tight">
              Pay
              <br />
              Anyone
              <br />
              Anytime
            </h1>
            <p className="font-display font-bold uppercase text-gold-bright text-lg sm:text-2xl leading-snug mt-6">
              Send, pay, and manage your money all in one place
            </p>
            <div className="mt-10 flex flex-col items-center gap-4">
              <a
                href="#"
                className="inline-flex items-center gap-3 rounded-full bg-ink text-white pl-6 pr-5 py-3 ring-2 ring-white/90 hover:bg-black transition-colors"
              >
                <span className="font-display font-bold text-sm sm:text-base leading-tight text-left">
                  Download
                  <br />
                  The App
                </span>
                <span className="flex items-center gap-2 pl-3 border-l border-white/30">
                  <Apple size={20} />
                  <Play size={17} />
                </span>
              </a>
              <button
                onClick={() => navigate('/dashboard')}
                className="inline-flex items-center gap-2 rounded-full border-2 border-white/80 text-white px-7 py-2.5 text-sm font-semibold hover:bg-white hover:text-brand transition-colors"
              >
                Go to Dashboard
                <ArrowUpRight size={16} />
              </button>
            </div>
          </div>
        </div>

        {/* Right — flat marigold with phone mock */}
        <div className="relative bg-gold flex items-center justify-center px-6 py-14 lg:py-16 min-h-[420px]">
          <div
            className="absolute inset-0 opacity-25 [background:radial-gradient(circle_at_75%_25%,#FFCB05,transparent_55%)]"
            aria-hidden
          />
          <div className="relative">
            <PhoneMock />
          </div>
        </div>
      </div>

      {/* Trust row */}
      <p className="mt-5 flex items-center justify-center gap-2 text-sm text-muted">
        <ShieldCheck size={16} className="text-green-600" />
        Regulated by the State Bank of Pakistan
      </p>
    </section>
  );
}
