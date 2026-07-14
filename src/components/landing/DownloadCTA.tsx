import { QrCode, Send, Smartphone, Wallet } from 'lucide-react';
import StoreBadges from '../common/StoreBadges';
import { useReveal } from '../../hooks/useReveal';

export default function DownloadCTA() {
  const ref = useReveal();

  return (
    <section className="py-20 bg-white">
      <div ref={ref} className="reveal max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl bg-gradient-to-br from-ink via-charcoal to-charcoal text-white overflow-hidden shadow-cta">
          <div className="grid lg:grid-cols-2 items-center">
            <div className="p-10 sm:p-14">
              <p className="text-sm font-semibold uppercase tracking-widest text-gold">Get the app</p>
              <h2 className="font-display font-bold text-3xl sm:text-4xl mt-3 leading-snug">
                Your money, in your pocket. Download JazzCash today.
              </h2>
              <p className="mt-4 text-white/75 max-w-md">
                Open a free account in minutes with just your CNIC — then send, pay, save, and borrow from one app.
              </p>
              <div className="mt-8">
                <StoreBadges tone="light" />
              </div>
            </div>
            {/* Compact phone mock */}
            <div className="hidden lg:flex justify-center pb-0 pt-10 pr-10">
              <div className="w-[240px] rounded-t-[2.2rem] border-[8px] border-b-0 border-ink bg-soft p-4 pt-8 shadow-2xl">
                <div className="rounded-xl bg-white shadow-card p-4">
                  <p className="text-[10px] uppercase tracking-wider text-muted">Balance</p>
                  <p className="font-display font-bold text-lg text-ink">Rs. 84,250</p>
                </div>
                <div className="grid grid-cols-4 gap-2 mt-4">
                  {[Send, QrCode, Smartphone, Wallet].map((Icon, i) => (
                    <span
                      key={i}
                      className="h-11 rounded-lg bg-white shadow-card text-brand flex items-center justify-center"
                    >
                      <Icon size={16} />
                    </span>
                  ))}
                </div>
                <div className="mt-4 space-y-2">
                  <div className="h-2.5 rounded-full bg-brand-50 w-4/5" />
                  <div className="h-2.5 rounded-full bg-brand-50 w-3/5" />
                  <div className="h-2.5 rounded-full bg-brand-50 w-2/3" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
