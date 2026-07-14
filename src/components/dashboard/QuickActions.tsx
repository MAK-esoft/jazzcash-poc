import {
  CreditCard,
  HandCoins,
  PiggyBank,
  QrCode,
  Receipt,
  Send,
  ShoppingBag,
  Smartphone,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

const actions: { icon: LucideIcon; label: string }[] = [
  { icon: Send, label: 'Send Money' },
  { icon: Smartphone, label: 'Mobile Load' },
  { icon: Receipt, label: 'Pay Bills' },
  { icon: QrCode, label: 'Scan QR' },
  { icon: HandCoins, label: 'Request' },
  { icon: CreditCard, label: 'Cards' },
  { icon: PiggyBank, label: 'Savings' },
  { icon: ShoppingBag, label: 'Marketplace' },
];

export default function QuickActions() {
  return (
    <div className="bg-white rounded-2xl shadow-card p-6 h-full">
      <h2 className="font-display font-semibold text-base">Quick Actions</h2>
      <div className="mt-4 grid grid-cols-4 gap-3 sm:gap-4">
        {actions.map(({ icon: Icon, label }) => (
          <button
            key={label}
            className="group flex flex-col items-center gap-2 rounded-xl p-3 hover:bg-soft transition-colors"
          >
            <span className="h-11 w-11 sm:h-12 sm:w-12 rounded-xl bg-brand-50 text-brand flex items-center justify-center group-hover:bg-brand group-hover:text-white group-hover:shadow-cta transition-all">
              <Icon size={20} />
            </span>
            <span className="text-[11px] sm:text-xs font-medium text-ink text-center leading-tight">
              {label}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
