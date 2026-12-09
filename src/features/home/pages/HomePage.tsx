import React from 'react';
import { useDocumentTitle } from '@/shared/hooks/useDocumentTitle';
import { BrandStrip } from '../components/BrandStrip';
import { FeaturedProducts } from '../components/FeaturedProducts';
import { HeroBanner } from '../components/HeroBanner';
import { ShopByPurpose } from '../components/ShopByPurpose';
import { TrustBar } from '../components/TrustBar';

export const HomePage: React.FC = () => {
  useDocumentTitle('Find the right laptop');

  return (
    <div className="flex flex-col">
      <HeroBanner />
      <TrustBar />
      <ShopByPurpose />
      <FeaturedProducts />
      <BrandStrip />
    </div>
  );
};
export default HomePage;
