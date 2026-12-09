import React from 'react';
import { Briefcase, Gamepad2, GraduationCap, Laptop, Palette } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ROUTE_PATHS } from '@/app/routePaths';
import { PageContainer } from '@/shared/components/PageContainer';
import type { LaptopPurpose } from '@/shared/types/common.types';

const PURPOSE_CARDS: {
  purpose: LaptopPurpose;
  label: string;
  caption: string;
  icon: React.FC<{ className?: string }>;
}[] = [
  {
    purpose: 'Gaming',
    label: 'Gaming Rigs',
    caption: 'RTX 4050–4070 • High-Hz IPS',
    icon: Gamepad2,
  },
  {
    purpose: 'Business',
    label: 'Business Pro',
    caption: 'Ultra-light vPro & ProMotion',
    icon: Briefcase,
  },
  {
    purpose: 'Student',
    label: 'University & Study',
    caption: 'All-day battery • Value LKR',
    icon: GraduationCap,
  },
  {
    purpose: 'Creator',
    label: 'Creator Studio',
    caption: 'Color-accurate OLED & XDR',
    icon: Palette,
  },
  {
    purpose: 'Everyday',
    label: 'Everyday Essential',
    caption: 'Reliable home & office tasks',
    icon: Laptop,
  },
];

export const ShopByPurpose: React.FC = () => {
  return (
    <section className="py-12">
      <PageContainer>
        <div className="flex items-end justify-between gap-4 mb-6">
          <div>
            <h2 className="text-2xl font-bold text-navy">Shop by Purpose</h2>
            <p className="text-sm text-muted mt-1">
              Curated laptop tiers tailored for your workflow in Sri Lanka
            </p>
          </div>
          <Link to={ROUTE_PATHS.products} className="text-sm font-semibold text-primary hover:underline">
            View all →
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {PURPOSE_CARDS.map(({ purpose, label, caption, icon: Icon }) => (
            <Link
              key={purpose}
              to={`${ROUTE_PATHS.products}?purpose=${encodeURIComponent(purpose)}`}
              className="bg-surface border border-border-subtle rounded-xl p-5 flex flex-col gap-3 hover:border-primary hover:bg-primary-tint/20 transition-colors"
            >
              <span className="w-10 h-10 rounded-lg bg-primary-tint text-primary flex items-center justify-center">
                <Icon className="w-5 h-5" aria-hidden="true" />
              </span>
              <div>
                <p className="text-sm font-bold text-navy">{label}</p>
                <p className="text-xs text-muted mt-0.5">{caption}</p>
              </div>
            </Link>
          ))}
        </div>
      </PageContainer>
    </section>
  );
};
