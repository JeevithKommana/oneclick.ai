import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import HelpRequestFlow from '@/app/help-request/components/HelpRequestFlow';

export default function HelpRequestPage() {
  return (
    <main className="min-h-screen bg-background overflow-x-hidden">
      <Header />
      <HelpRequestFlow />
      <Footer />
    </main>
  );
}