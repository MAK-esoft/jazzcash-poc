import { Link } from 'react-router-dom';
import {
  ArrowLeftRight,
  CreditCard,
  HandCoins,
  LayoutDashboard,
  LogOut,
  PiggyBank,
  Receipt,
  Send,
  Settings,
  Smartphone,
  X,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import Logo from '../common/Logo';
import { user } from '../../data/dashboard';

const navItems: { icon: LucideIcon; label: string; active?: boolean }[] = [
  { icon: LayoutDashboard, label: 'Dashboard', active: true },
  { icon: Send, label: 'Send Money' },
  { icon: Receipt, label: 'Bill Payments' },
  { icon: Smartphone, label: 'Mobile Load' },
  { icon: CreditCard, label: 'Cards' },
  { icon: PiggyBank, label: 'Savings' },
  { icon: HandCoins, label: 'Loans' },
  { icon: ArrowLeftRight, label: 'Transactions' },
  { icon: Settings, label: 'Settings' },
];

interface SidebarProps {
  open: boolean;
  onClose: () => void;
}

export default function Sidebar({ open, onClose }: SidebarProps) {
  return (
    <>
      {/* Mobile overlay */}
      <div
        className={`fixed inset-0 z-40 bg-ink/40 lg:hidden transition-opacity duration-300 ${
          open ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={onClose}
      />

      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-charcoal text-white flex flex-col transition-transform duration-300 lg:translate-x-0 ${
          open ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="h-20 flex items-center justify-between px-5">
          <Link to="/">
            <Logo tone="light" />
          </Link>
          <button
            className="lg:hidden p-1.5 rounded-lg text-white/70 hover:bg-white/10"
            aria-label="Close sidebar"
            onClick={onClose}
          >
            <X size={20} />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
          {navItems.map(({ icon: Icon, label, active }) => (
            <a
              key={label}
              href="#"
              onClick={(e) => e.preventDefault()}
              className={`flex items-center gap-3 px-4 py-2.5 text-sm font-medium border-l-4 transition-colors ${
                active
                  ? 'border-brand bg-white/5 text-brand rounded-r-xl'
                  : 'border-transparent text-white/60 hover:bg-white/10 hover:text-white rounded-xl'
              }`}
            >
              <Icon size={18} />
              {label}
            </a>
          ))}
        </nav>

        <div className="p-4 border-t border-white/10">
          <div className="flex items-center gap-3">
            <span className="h-10 w-10 rounded-full bg-gradient-to-br from-brand to-gold flex items-center justify-center text-sm font-bold">
              {user.avatarInitials}
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold truncate">{user.name}</p>
              <p className="text-xs text-white/50">{user.phone}</p>
            </div>
          </div>
          <Link
            to="/"
            className="mt-4 flex items-center justify-center gap-2 rounded-xl border border-white/20 px-4 py-2 text-sm text-white/80 hover:bg-white/10 transition-colors"
          >
            <LogOut size={16} />
            Log out
          </Link>
        </div>
      </aside>
    </>
  );
}
