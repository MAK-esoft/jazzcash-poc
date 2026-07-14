import { Apple, Play } from 'lucide-react';

/** Original placeholder app-store badges (no real store artwork). */
export default function StoreBadges({ tone = 'dark' }: { tone?: 'dark' | 'light' }) {
  const base =
    tone === 'light'
      ? 'bg-white/10 border-white/25 text-white hover:bg-white/20'
      : 'bg-ink border-ink text-white hover:bg-black';

  return (
    <div className="flex flex-wrap items-center gap-3">
      {[
        { icon: Apple, top: 'Download on the', store: 'App Store' },
        { icon: Play, top: 'Get it on', store: 'Google Play' },
      ].map(({ icon: Icon, top, store }) => (
        <a
          key={store}
          href="#"
          className={`flex items-center gap-2.5 rounded-xl border px-4 py-2 transition-colors ${base}`}
        >
          <Icon size={22} />
          <span className="leading-tight text-left">
            <span className="block text-[10px] opacity-75">{top}</span>
            <span className="block text-sm font-semibold">{store}</span>
          </span>
        </a>
      ))}
    </div>
  );
}
