import { ArrowUpRight } from 'lucide-react';
import { pillars } from '../../data/pillars';
import { useReveal } from '../../hooks/useReveal';

/* Card colour rotation matching the real site's pillar strip: red / gold / black */
const cardColors: Record<string, string> = {
  store: 'bg-brand',
  move: 'bg-gold',
  grow: 'bg-ink',
  borrow: 'bg-gradient-to-b from-brand to-brand-700',
  spend: 'bg-gradient-to-b from-gold to-gold-600',
  vibes: 'bg-charcoal',
};

export default function PillarsGrid() {
  const ref = useReveal();

  return (
    <section id="pillars" className="bg-white py-16 sm:py-20">
      <div ref={ref} className="reveal max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="font-display font-extrabold uppercase text-2xl sm:text-3xl text-center text-ink tracking-tight">
          What you can do
          <br className="sm:hidden" /> with <span className="text-brand">JazzCash</span>
        </h2>

        <div className="mt-10 grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4">
          {pillars.map((p) => (
            <a
              key={p.key}
              href="#"
              className={`group relative rounded-2xl p-5 min-h-[250px] flex flex-col text-white transition-all duration-300 hover:-translate-y-1.5 hover:shadow-cta ${cardColors[p.key]}`}
            >
              <div className="flex items-start justify-between gap-2">
                <h3 className="font-display font-extrabold uppercase text-sm leading-tight">
                  {p.title}
                </h3>
                <span className="h-6 w-6 shrink-0 rounded-md bg-white/20 flex items-center justify-center group-hover:bg-white group-hover:text-ink transition-colors">
                  <ArrowUpRight size={13} />
                </span>
              </div>

              <ul className="mt-4 space-y-1.5">
                {p.items.map((item) => (
                  <li key={item} className="text-xs text-white/85 leading-snug">
                    {item}
                  </li>
                ))}
              </ul>

              <p className="mt-auto pt-4 text-[9px] font-bold uppercase tracking-widest text-white/60 leading-snug">
                {p.tag}
              </p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
