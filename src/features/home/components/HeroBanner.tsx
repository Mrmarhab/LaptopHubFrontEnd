import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ROUTE_PATHS } from '@/app/routePaths';
import { IMAGES } from '@/mocks/dataStore';
import { PageContainer } from '@/shared/components/PageContainer';
import { Button } from '@/shared/ui/Button';
import { Image } from '@/shared/ui/Image';

export const HeroBanner: React.FC = () => {
  return (
    <section className="bg-gradient-to-br from-navy via-[#1E293B] to-navy text-on-navy overflow-hidden">
      <PageContainer className="py-10 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-6 flex flex-col gap-5">
            <span className="inline-flex items-center self-start px-3 py-1 rounded-full bg-primary/20 border border-primary/40 text-xs font-semibold text-[#93C5FD]">
              Sri Lanka’s Trusted Laptop Store • Cash on Delivery
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.15]">
              Find the right laptop. Power your potential.
            </h1>
            <p className="text-sm sm:text-base text-on-navy-subtle/80 max-w-xl leading-relaxed">
              Explore serial-tracked laptops from ASUS, Lenovo, Apple, Dell, HP, Acer, and MSI
              with transparent LKR pricing and islandwide courier delivery.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link to={ROUTE_PATHS.products}>
                <Button size="lg">
                  Shop All Laptops
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
              <Link to={ROUTE_PATHS.compare}>
                <Button
                  variant="outline"
                  size="lg"
                  className="bg-transparent border-on-navy/25 text-on-navy hover:bg-on-navy/10"
                >
                  Compare Models
                </Button>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="bg-surface/10 border border-on-navy/15 rounded-2xl p-4 sm:p-6 backdrop-blur-xs">
              <Image
                src={IMAGES.hero}
                alt="Flagship laptops available at LapTopHub Sri Lanka"
                className="w-full aspect-[16/10] object-cover rounded-xl"
              />
            </div>
          </div>
        </div>
      </PageContainer>
    </section>
  );
};
