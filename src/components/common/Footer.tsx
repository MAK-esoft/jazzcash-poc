import { Facebook, Instagram, Linkedin, Twitter, Youtube, Phone, MessageCircle, Store } from 'lucide-react';
import Logo from './Logo';
import { pillars } from '../../data/pillars';
import { contact } from '../../data/dashboard';

const socials = [
  { icon: Facebook, label: 'Facebook' },
  { icon: Twitter, label: 'Twitter' },
  { icon: Linkedin, label: 'LinkedIn' },
  { icon: Instagram, label: 'Instagram' },
  { icon: Youtube, label: 'YouTube' },
];

export default function Footer() {
  return (
    <footer className="bg-ink text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-8">
          {pillars.map((p) => (
            <div key={p.key}>
              <h4 className="font-display font-semibold text-sm mb-3">{p.title}</h4>
              <ul className="space-y-2">
                {p.items.map((item) => (
                  <li key={item}>
                    <a href="#" className="text-sm text-white/60 hover:text-white transition-colors">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div>
            <h4 className="font-display font-semibold text-sm mb-3">Contact</h4>
            <ul className="space-y-3 text-sm text-white/60">
              <li className="flex items-center gap-2">
                <Phone size={15} className="shrink-0" />
                Helpline {contact.helpline}
              </li>
              <li className="flex items-center gap-2">
                <Store size={15} className="shrink-0" />
                Retailer {contact.retailer}
              </li>
              <li className="flex items-center gap-2">
                <MessageCircle size={15} className="shrink-0" />
                WhatsApp {contact.whatsapp}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-6">
          <Logo tone="light" />
          <div className="flex items-center gap-3">
            {socials.map(({ icon: Icon, label }) => (
              <a
                key={label}
                href="#"
                aria-label={label}
                className="h-9 w-9 rounded-full bg-white/10 text-white/70 flex items-center justify-center hover:bg-brand hover:text-white transition-colors"
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>
        <p className="mt-6 text-center text-xs text-white/50">
          © {new Date().getFullYear()} JazzCash Clone — demo project. Not affiliated with JazzCash.
        </p>
      </div>
    </footer>
  );
}
