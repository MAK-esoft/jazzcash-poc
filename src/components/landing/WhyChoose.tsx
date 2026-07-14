import { CreditCard, Globe2, ShieldCheck } from 'lucide-react';
import { useReveal } from '../../hooks/useReveal';

const features = [
  {
    icon: CreditCard,
    title: 'Cards that suit your style',
    copy: 'Virtual, Women, Mastercard and PayPak debit cards — pick the one that fits how you spend, and manage it right from the app.',
  },
  {
    icon: Globe2,
    title: 'Send or receive from anywhere',
    copy: 'Move money across Pakistan in seconds, or receive international remittance straight into your wallet — no branch visits.',
  },
  {
    icon: ShieldCheck,
    title: 'Fully secure & regulated',
    copy: 'Licensed and regulated by the State Bank of Pakistan, with MPIN and device-level protection guarding every transaction.',
  },
];

export default function WhyChoose() {
  const ref = useReveal();

  return (
    <section id="why" className="py-20 bg-white">
      <div ref={ref} className="reveal max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="font-display font-bold text-3xl sm:text-4xl text-center max-w-3xl mx-auto leading-snug">
          Choose <span className="text-brand">JazzCash</span> — because when it comes to money, trust matters.
        </h2>
        <div className="mt-14 grid md:grid-cols-3 gap-8">
          {features.map(({ icon: Icon, title, copy }) => (
            <div key={title} className="text-center px-4">
              <span className="mx-auto h-16 w-16 rounded-2xl bg-gradient-to-br from-brand to-brand-700 text-white flex items-center justify-center shadow-cta">
                <Icon size={28} />
              </span>
              <h3 className="font-display font-semibold text-lg mt-6">{title}</h3>
              <p className="text-sm text-muted mt-3 leading-relaxed">{copy}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
