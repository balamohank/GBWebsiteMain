import React from 'react';
import HeroSection from '../components/home/HeroSection';
import PartnersSection from '../components/home/PartnersSection';
import ProductsSection from '../components/home/ProductsSection';
import ServicesSection from '../components/home/ServicesSection';
import FeaturesSection from '../components/home/FeaturesSection';
import StatsSection from '../components/home/StatsSection';
import CTASection from '../components/home/CTASection';

const HomePage = () => {
  return (
    <main>
      <HeroSection />
      {/* <PartnersSection /> */}
      <ProductsSection />
      <ServicesSection />
      <StatsSection />
      <FeaturesSection />
      <CTASection />
    </main>
  );
};

export default HomePage;
