import React from 'react';
import Link from 'next/link';

export default function CTASection() {
  return (
    <section className="py-20 bg-white relative overflow-hidden">
      <div className="absolute inset-0 blob-primary pointer-events-none opacity-80" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="glass-warm rounded-4xl p-10 sm:p-16 text-center shadow-2xl border-2 border-primary/10 relative overflow-hidden">
          {/* Decorative corner blobs */}
          <div className="absolute top-0 right-0 w-64 h-64 blob-accent opacity-40 pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-64 h-64 blob-warm opacity-40 pointer-events-none" />

          <div className="relative z-10">
            <span className="text-5xl mb-6 block animate-float">🤝</span>
            <h2 className="text-section-title font-extrabold text-foreground mb-5">
              Your helping hand is{' '}
              <span className="gradient-text">one click away.</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-xl mx-auto mb-10 font-medium leading-relaxed">
              Join thousands of seniors who have found trusted help through oneclick.ai.
              Simple, safe, and always friendly.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link
                href="/help-request"
                className="btn-primary px-12 py-5 text-xl font-bold inline-flex items-center gap-3 min-h-[64px]"
              >
                Get Help Now
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </Link>
              <Link
                href="/#how-it-works"
                className="btn-outline px-12 py-5 text-xl font-bold inline-flex items-center gap-3 min-h-[64px]"
              >
                Learn More
              </Link>
            </div>

            <p className="text-base text-muted-foreground mt-8 font-medium">
              No credit card required · Free to get started · Cancel anytime
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}