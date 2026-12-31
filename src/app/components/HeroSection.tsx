'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import AppImage from '@/components/ui/AppImage';

export default function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const cards = heroRef.current?.querySelectorAll('.stat-card');
    cards?.forEach((card, i) => {
      (card as HTMLElement).style.animationDelay = `${0.3 + i * 0.15}s`;
      card.classList.add('animate-slide-up');
    });
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen flex flex-col justify-center overflow-hidden pt-20">
      
      {/* Background Image with cinematic overlay */}
      <div className="absolute inset-0 z-0">
        <AppImage
          src="https://img.rocket.new/generatedImages/rocket_gen_img_1dcb1831b-1772145968337.png"
          alt="Warm sunlit living room with a senior woman smiling while a friendly caregiver companion sits beside her, bright airy environment, natural light through large windows"
          fill
          priority
          sizes="100vw"
          className="object-cover" />
        
        {/* Gradient scrim — ensures all text is readable */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/50 to-black/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />
      </div>

      {/* Decorative blobs */}
      <div className="absolute top-1/4 right-1/4 w-96 h-96 blob-primary pointer-events-none z-0" />
      <div className="absolute bottom-1/3 right-10 w-80 h-80 blob-accent pointer-events-none z-0" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 w-full pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left: Main Content */}
          <div className="lg:col-span-7 animate-reveal">
            {/* Trust pill */}
            

            <h1 className="text-hero-xl font-extrabold text-white mb-6 leading-tight">
              Need a{' '}
              <span className="relative inline-block">
                <span
                  className="relative z-10"
                  style={{
                    background: 'linear-gradient(135deg, #F6AD55 0%, #38B2AC 100%)',
                    WebkitBackgroundClip: 'text',
                    backgroundClip: 'text',
                    WebkitTextFillColor: 'transparent'
                  }}>
                  
                  Helping Hand?
                </span>
              </span>
            </h1>

            <p className="text-xl sm:text-2xl text-white/90 max-w-xl leading-relaxed mb-10 font-medium border-l-4 border-accent pl-5">
              With oneclick.ai, help is just{' '}
              <strong className="text-white">one click away.</strong>
              <br />
              Simple, safe, and friendly — always.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/help-request"
                className="btn-primary px-10 py-5 text-xl font-bold inline-flex items-center justify-center gap-3 min-h-[64px]">
                
                Get Help Now
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </Link>
              <Link
                href="/#how-it-works"
                className="btn-outline px-10 py-5 text-xl font-bold inline-flex items-center justify-center gap-3 min-h-[64px] border-white/60 text-white hover:bg-white/10 hover:border-white">
                
                How It Works
              </Link>
            </div>
          </div>

          {/* Right: Floating Stat Cards */}
          <div className="lg:col-span-5 flex flex-col gap-5 lg:items-end">
            <div className="stat-card opacity-0 glass-warm rounded-2xl p-6 w-full max-w-sm shadow-card hover:shadow-card-hover transition-all duration-300 cursor-default">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Partners Available</span>
                <span className="text-2xl">🤝</span>
              </div>
              <div className="text-4xl font-extrabold text-primary">347</div>
              <div className="text-sm text-muted-foreground mt-1 font-medium">Ready to help near you right now</div>
            </div>

            <div className="stat-card opacity-0 glass-warm rounded-2xl p-6 w-full max-w-sm shadow-card hover:shadow-card-hover transition-all duration-300 cursor-default">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Seniors Helped</span>
                <span className="text-2xl">❤️</span>
              </div>
              <div className="text-4xl font-extrabold text-primary">12,847</div>
              <div className="text-sm text-muted-foreground mt-1 font-medium">Across 50 cities this year</div>
            </div>

            <div className="stat-card opacity-0 glass-warm rounded-2xl p-6 w-full max-w-sm shadow-card hover:shadow-card-hover transition-all duration-300 cursor-default">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Avg. Response</span>
                <span className="text-2xl">⚡</span>
              </div>
              <div className="text-4xl font-extrabold text-primary">8 min</div>
              <div className="text-sm text-muted-foreground mt-1 font-medium">Average time to find a partner</div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-float">
        <div className="w-8 h-12 rounded-full border-2 border-white/50 flex items-start justify-center pt-2">
          <div className="w-1.5 h-3 rounded-full bg-white/70 animate-bounce" />
        </div>
      </div>
    </section>);

}