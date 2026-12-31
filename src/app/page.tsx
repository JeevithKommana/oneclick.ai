import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import HeroSection from '@/app/components/HeroSection';
import HelpCategoriesSection from '@/app/components/HelpCategoriesSection';
import HowItWorksSection from '@/app/components/HowItWorksSection';
import CTASection from '@/app/components/CTASection';

export default function HomePage() {
  return (
    <main className="min-h-screen bg-background overflow-x-hidden">
      <Header />
      <HeroSection />
      <HelpCategoriesSection />
      <HowItWorksSection />
      <CTASection />
      <Footer />
    </main>
  );
}