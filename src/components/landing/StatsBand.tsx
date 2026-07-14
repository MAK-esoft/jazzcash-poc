import { Download } from 'lucide-react';
import Button from '../common/Button';
import StoreBadges from '../common/StoreBadges';
import { useCountUp } from '../../hooks/useCountUp';

function CountStat({ target, label }: { target: number; label: string }) {
  const { ref, value } = useCountUp(target);
  return (
    <div ref={ref} className="text-center lg:text-left">
      <p className="font-display font-extrabold text-4xl sm:text-5xl text-white tabular-nums">
        {value.toLocaleString('en-PK')}+
      </p>
      <span className="inline-block h-1 w-14 rounded-full bg-gold mt-3" aria-hidden />
      <p className="mt-2 text-sm uppercase tracking-widest text-white/80">{label}</p>
    </div>
  );
}

export default function StatsBand() {
  return (
    <section className="bg-brand py-16 relative overflow-hidden">
      <div
        className="absolute inset-0 opacity-25 [background:radial-gradient(circle_at_15%_20%,#F6A51F,transparent_45%),radial-gradient(circle_at_85%_80%,#A80E14,transparent_50%)]"
        aria-hidden
      />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-3 items-center gap-10">
        <CountStat target={1500000} label="Businesses" />
        <CountStat target={300000} label="Agents" />
        <div className="flex flex-col items-center lg:items-end gap-4">
          <Button variant="white" size="lg">
            <Download size={18} />
            Download Now
          </Button>
          <StoreBadges tone="light" />
        </div>
      </div>
    </section>
  );
}
