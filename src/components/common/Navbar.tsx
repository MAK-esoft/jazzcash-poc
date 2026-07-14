import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ChevronDown, Menu, Search, X } from 'lucide-react';
import Logo from './Logo';
import Button from './Button';
import { pillars } from '../../data/pillars';

interface NavbarProps {
  variant?: 'landing' | 'app';
}

const personalMenu = pillars.map((p) => ({ label: p.title, items: p.items }));
const businessMenu = [
  { label: 'Business Account', items: ['Merchant QR', 'Payment Gateway', 'Bulk Payments'] },
  { label: 'Partner Solutions', items: ['Agent Network', 'API Integrations'] },
];

function PillDropdown({
  label,
  groups,
  active = false,
}: {
  label: string;
  groups: { label: string; items: string[] }[];
  active?: boolean;
}) {
  return (
    <div className="relative group">
      <button
        className={`flex items-center gap-1.5 rounded-full px-5 py-2 text-sm font-display font-bold uppercase tracking-wide transition-colors ${
          active ? 'bg-white text-brand shadow-sm' : 'text-ink hover:text-brand'
        }`}
      >
        {label}
        <ChevronDown size={14} className="transition-transform group-hover:rotate-180" />
      </button>
      <div className="absolute left-1/2 -translate-x-1/2 top-full pt-3 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
        <div className="bg-white rounded-2xl shadow-card border border-line p-6 grid grid-cols-2 gap-6 w-[480px]">
          {groups.map((g) => (
            <div key={g.label}>
              <p className="text-xs font-display font-bold uppercase tracking-wider text-brand mb-2">
                {g.label}
              </p>
              <ul className="space-y-1">
                {g.items.map((item) => (
                  <li key={item}>
                    <a href="#" className="text-sm text-muted hover:text-brand transition-colors">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Navbar({ variant = 'landing' }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (variant === 'app') {
    return (
      <header className="h-14 bg-white border-b border-line flex items-center px-4">
        <Link to="/">
          <Logo />
        </Link>
      </header>
    );
  }

  return (
    <header
      className={`sticky top-0 z-50 bg-white transition-shadow duration-300 ${
        scrolled ? 'shadow-card' : 'shadow-none'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center gap-6">
        <Link to="/" aria-label="JazzCash Clone home" className="shrink-0">
          <Logo stacked />
        </Link>

        {/* Pill nav */}
        <div className="hidden lg:flex items-center bg-soft rounded-full p-1.5">
          <PillDropdown label="Personal" groups={personalMenu.slice(0, 4)} active />
          <PillDropdown label="Business" groups={businessMenu} />
        </div>

        <div className="hidden lg:flex items-center gap-6 ml-auto">
          <a href="#why" className="text-sm font-medium text-ink hover:text-brand transition-colors">
            About Us
          </a>
          <a href="#" className="text-sm font-medium text-ink hover:text-brand transition-colors">
            Careers
          </a>
          <button className="flex items-center gap-2 rounded-full bg-ink text-white px-5 py-2.5 text-sm font-semibold hover:bg-charcoal transition-colors">
            Search
            <Search size={15} />
          </button>
          <Button onClick={() => navigate('/dashboard')}>Login</Button>
        </div>

        {/* Mobile hamburger */}
        <button
          className="lg:hidden ml-auto p-2 rounded-lg text-ink hover:bg-brand-50"
          aria-label="Open menu"
          onClick={() => setDrawerOpen(true)}
        >
          <Menu size={24} />
        </button>
      </nav>

      {/* Mobile drawer */}
      <div
        className={`fixed inset-0 z-50 lg:hidden transition-opacity duration-300 ${
          drawerOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="absolute inset-0 bg-ink/40" onClick={() => setDrawerOpen(false)} />
        <div
          className={`absolute right-0 top-0 h-full w-80 max-w-[85vw] bg-white shadow-2xl p-6 overflow-y-auto transition-transform duration-300 ${
            drawerOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className="flex items-center justify-between mb-8">
            <Logo />
            <button
              aria-label="Close menu"
              className="p-2 rounded-lg hover:bg-brand-50"
              onClick={() => setDrawerOpen(false)}
            >
              <X size={22} />
            </button>
          </div>
          <div className="space-y-6">
            <div>
              <p className="text-xs font-display font-bold uppercase tracking-wider text-brand mb-3">Personal</p>
              <ul className="space-y-2">
                {pillars.map((p) => (
                  <li key={p.key}>
                    <a href="#pillars" onClick={() => setDrawerOpen(false)} className="text-sm text-ink hover:text-brand">
                      {p.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-xs font-display font-bold uppercase tracking-wider text-brand mb-3">Company</p>
              <ul className="space-y-2">
                <li><a href="#why" onClick={() => setDrawerOpen(false)} className="text-sm text-ink hover:text-brand">About Us</a></li>
                <li><a href="#" className="text-sm text-ink hover:text-brand">Careers</a></li>
              </ul>
            </div>
            <Button className="w-full" onClick={() => navigate('/dashboard')}>
              Login
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
