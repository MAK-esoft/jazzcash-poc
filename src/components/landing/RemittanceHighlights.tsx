import { ArrowRight, Banknote, Globe2, Landmark, Receipt } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { useReveal } from '../../hooks/useReveal';

interface Tile {
  icon: LucideIcon;
  title: string;
  copy: string;
  gradient: string;
}

const tiles: Tile[] = [
  {
    icon: Globe2,
    title: 'International Remittance',
    copy: 'Receive money from family abroad, straight into your wallet.',
    gradient: 'from-brand-700 to-brand',
  },
  {
    icon: Banknote,
    title: 'Money Transfer',
    copy: 'Send to any wallet, bank account, or CNIC across Pakistan.',
    gradient: 'from-brand to-brand-600',
  },
  {
    icon: Receipt,
    title: 'Bill Payments',
    copy: 'Electricity, gas, water, and internet — cleared in seconds.',
    gradient: 'from-gold to-brand',
  },
  {
    icon: Landmark,
    title: 'Government Payments',
    copy: 'Pay challans, fees, and taxes without standing in line.',
    gradient: 'from-charcoal to-brand-700',
  },
];

export default function RemittanceHighlights() {
  const ref = useReveal();

  return (
    <section className="py-20 bg-soft">
      <div ref={ref} className="reveal max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-brand">Move money</p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl mt-3">Payments, made effortless</h2>
          </div>
          <p className="text-muted max-w-sm text-sm">
            From remittance to utility bills — the payments you make every month, handled in a few taps.
          </p>
        </div>

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {tiles.map(({ icon: Icon, title, copy, gradient }) => (
            <div
              key={title}
              className="group bg-white rounded-2xl shadow-card overflow-hidden transition-all duration-300 hover:-translate-y-1.5 hover:shadow-cta"
            >
              {/* Placeholder image block */}
              <div className={`h-36 bg-gradient-to-br ${gradient} relative flex items-center justify-center`}>
                <span className="absolute inset-0 opacity-20 [background:radial-gradient(circle_at_70%_20%,white,transparent_55%)]" />
                <Icon size={44} className="text-white/90" />
              </div>
              <div className="p-6">
                <h3 className="font-display font-semibold text-lg">{title}</h3>
                <p className="text-sm text-muted mt-2 leading-relaxed">{copy}</p>
                <a
                  href="#"
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand group-hover:gap-2.5 transition-all"
                >
                  Learn More <ArrowRight size={15} />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
