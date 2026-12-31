import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import PartnerMatchingFlow from '@/app/partner-matching/components/PartnerMatchingFlow';

export default function PartnerMatchingPage() {
  return (
    <main className="min-h-screen bg-background overflow-x-hidden">
      <Header />
      <PartnerMatchingFlow />
      <Footer />
    </main>
  );
}