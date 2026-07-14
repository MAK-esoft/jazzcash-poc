import { ArrowRight, HandCoins, Zap } from 'lucide-react';
import { formatPKR } from '../../utils/format';

export default function PromoCard() {
  return (
    <div className="rounded-2xl bg-gradient-to-br from-brand-700 via-brand to-gold text-white p-6 shadow-cta relative overflow-hidden h-full flex flex-col">
      <span
        className="absolute inset-0 opacity-20 [background:radial-gradient(circle_at_85%_15%,white,transparent_50%)]"
        aria-hidden
      />
      <span className="relative inline-flex items-center gap-1.5 self-start rounded-full bg-white/15 border border-white/25 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider">
        <Zap size={12} />
        ReadyCash
      </span>

      <div className="relative mt-5 flex items-start gap-4">
        <span className="h-12 w-12 shrink-0 rounded-2xl bg-white/15 flex items-center justify-center">
          <HandCoins size={24} />
        </span>
        <h2 className="font-display font-bold text-xl leading-snug">
          Get ReadyCash up to {formatPKR(50000)} instantly
        </h2>
      </div>
      <p className="relative mt-3 text-sm text-white/75">
        No paperwork, no guarantor — apply from the app and receive funds in your wallet within minutes.
      </p>

      <a
        href="#"
        className="relative mt-auto pt-6 inline-flex items-center gap-2 self-start rounded-full bg-white text-brand px-5 py-2.5 text-sm font-semibold hover:bg-brand-50 transition-colors"
      >
        Apply Now
        <ArrowRight size={16} />
      </a>
    </div>
  );
}
