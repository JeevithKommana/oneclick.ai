'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import AppImage from '@/components/ui/AppImage';

const steps = [
{
  number: '1',
  title: 'Choose',
  description: 'Choose the type of help you need from our simple, friendly menu. No complicated forms.',
  emoji: '👆'
},
{
  number: '2',
  title: 'Match',
  description: 'We find a trusted, verified partner near you who can help — usually within minutes.',
  emoji: '🤝'
},
{
  number: '3',
  title: 'Connect',
  description: 'Meet or call your partner and get the help you need. Simple, safe, and friendly.',
  emoji: '📞'
}];


export default function HowItWorksSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const items = entry.target.querySelectorAll('.step-item');
            items.forEach((item, i) => {
              (item as HTMLElement).style.animationDelay = `${i * 150}ms`;
              item.classList.add('animate-reveal');
            });
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="how-it-works"
      className="py-20 bg-white relative overflow-hidden">
      
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] blob-primary pointer-events-none opacity-60" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Steps */}
          <div>
            <span className="inline-block px-4 py-2 rounded-full bg-secondary text-primary text-sm font-bold uppercase tracking-wider mb-6">
              How It Works
            </span>
            <h2 className="text-section-title font-extrabold text-foreground mb-4">
              Three simple steps to get help
            </h2>
            <p className="text-xl text-muted-foreground mb-12 font-medium leading-relaxed">
              We made it as easy as possible. No technology knowledge needed.
            </p>

            <div className="flex flex-col gap-10">
              {steps.map((step, i) =>
              <div
                key={step.number}
                className="step-item opacity-100 flex gap-6 items-start">
                
                  {/* Step number */}
                  <div className="step-number text-2xl flex-shrink-0">
                    {step.number}
                  </div>

                  {/* Content */}
                  <div className="flex-1 pt-1">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-3xl">{step.emoji}</span>
                      <h3 className="text-2xl font-extrabold text-foreground">
                        {step.title}
                      </h3>
                    </div>
                    <p className="text-lg text-muted-foreground font-medium leading-relaxed">
                      {step.description}
                    </p>
                  </div>

                  {/* Connector line (not last) */}
                  {i < steps.length - 1 &&
                <div className="absolute left-7 mt-14 w-0.5 h-10 bg-gradient-to-b from-primary/30 to-accent/30 hidden" />
                }
                </div>
              )}
            </div>

            {/* Tagline */}
            <div className="mt-12 p-6 rounded-3xl bg-secondary border-2 border-primary/20">
              <p className="text-2xl font-extrabold text-primary text-center">
                &quot;Help is One Click Away.&quot;
              </p>
            </div>

            <div className="mt-8">
              <Link
                href="/help-request"
                className="btn-primary px-10 py-5 text-xl font-bold inline-flex items-center gap-3">
                
                Get Help Now
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
          </div>

          {/* Right: Photo + floating card */}
          <div className="relative hidden lg:block">
            <div className="relative rounded-4xl overflow-hidden shadow-2xl aspect-[4/5]">
              <AppImage
                src="https://img.rocket.new/generatedImages/rocket_gen_img_137d7a8f4-1764671742989.png"
                alt="Senior man smiling warmly while a young female helper assists him with a tablet device, bright natural home environment, friendly and safe atmosphere"
                fill
                sizes="(max-width: 1024px) 0vw, 50vw"
                className="object-cover" />
              
            </div>

            {/* Floating stat card */}
            <div className="absolute -bottom-6 -left-8 glass-warm rounded-2xl p-5 shadow-card animate-float">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-success/20 flex items-center justify-center text-2xl">
                  ✅
                </div>
                <div>
                  <p className="text-lg font-extrabold text-foreground">Match found!</p>
                  <p className="text-sm text-muted-foreground font-medium">In under 8 minutes</p>
                </div>
              </div>
            </div>

            {/* Floating review card */}
            <div className="absolute -top-4 -right-6 glass-warm rounded-2xl p-4 shadow-card max-w-[200px]">
              <div className="flex gap-0.5 mb-1 star-rating text-lg">★★★★★</div>
              <p className="text-sm font-bold text-foreground">&quot;So easy to use!&quot;</p>
              <p className="text-xs text-muted-foreground mt-1 font-medium">— Margaret, 78</p>
            </div>
          </div>
        </div>
      </div>
    </section>);

}