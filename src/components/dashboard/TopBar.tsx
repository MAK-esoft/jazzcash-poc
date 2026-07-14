import { Bell, Menu, Search, ShieldCheck } from 'lucide-react';
import { user } from '../../data/dashboard';

interface TopBarProps {
  onMenuClick: () => void;
}

export default function TopBar({ onMenuClick }: TopBarProps) {
  return (
    <header className="sticky top-0 z-30 bg-white/80 backdrop-blur border-b border-line">
      <div className="flex items-center gap-4 px-4 sm:px-6 lg:px-8 h-16 sm:h-20">
        <button
          className="lg:hidden p-2 -ml-2 rounded-lg text-ink hover:bg-brand-50"
          aria-label="Open sidebar"
          onClick={onMenuClick}
        >
          <Menu size={22} />
        </button>

        <div className="min-w-0">
          <h1 className="font-display font-bold text-lg sm:text-xl leading-tight">Dashboard</h1>
          <p className="text-xs sm:text-sm text-muted truncate">
            Assalam-o-Alaikum, {user.firstName} 👋
          </p>
        </div>

        <div className="ml-auto flex items-center gap-2 sm:gap-3">
          <div className="hidden md:flex items-center gap-2 bg-white rounded-full border border-line px-4 py-2 w-64">
            <Search size={16} className="text-muted shrink-0" />
            <input
              type="text"
              placeholder="Search transactions..."
              className="bg-transparent text-sm outline-none w-full placeholder:text-muted"
            />
          </div>

          <button
            aria-label="Notifications"
            className="relative p-2.5 rounded-full bg-white border border-line text-muted hover:text-brand transition-colors"
          >
            <Bell size={18} />
            <span className="absolute top-2 right-2.5 h-2 w-2 rounded-full bg-brand ring-2 ring-white" />
          </button>

          <span className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-brand-50 text-brand border border-brand-100 px-3 py-1.5 text-xs font-semibold">
            <ShieldCheck size={13} />
            {user.level}
          </span>

          <span className="h-10 w-10 rounded-full bg-gradient-to-br from-brand to-gold text-white flex items-center justify-center text-sm font-bold">
            {user.avatarInitials}
          </span>
        </div>
      </div>
    </header>
  );
}
