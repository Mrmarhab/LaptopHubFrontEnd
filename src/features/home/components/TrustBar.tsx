import React from 'react';
import { BadgeCheck, Banknote, RotateCcw, ShieldCheck } from 'lucide-react';
import { PageContainer } from '@/shared/components/PageContainer';

const TRUST_ITEMS = [
  {
    icon: Banknote,
    title: 'Cash on Delivery',
    desc: 'Inspect your sealed box and pay in LKR upon delivery across all 25 districts.',
  },
  {
    icon: BadgeCheck,
    title: '100% Genuine Hardware',
    desc: 'Factory-sealed units with verified manufacturer serial numbers logged before dispatch.',
  },
  {
    icon: ShieldCheck,
    title: 'Official Warranty',
    desc: 'Authorized local Sri Lanka hardware warranty support on every laptop.',
  },
  {
    icon: RotateCcw,
    title: '7-Day Return Policy',
    desc: 'Hassle-free seller-fault returns with transparent refund inspection.',
  },
];

export const TrustBar: React.FC = () => {
  return (
    <section className="bg-surface border-b border-border-subtle">
      <PageContainer className="py-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {TRUST_ITEMS.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="flex items-start gap-3">
              <span className="w-10 h-10 rounded-lg bg-primary-tint text-primary flex items-center justify-center shrink-0">
                <Icon className="w-5 h-5" aria-hidden="true" />
              </span>
              <div>
                <h2 className="text-sm font-semibold text-navy">{title}</h2>
                <p className="text-xs text-muted mt-0.5 leading-relaxed">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </PageContainer>
    </section>
  );
};
