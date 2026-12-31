'use client';

import React, { useEffect, useRef } from 'react';
import AppImage from '@/components/ui/AppImage';

const testimonials = [
{
  name: 'Margaret Thompson',
  age: 78,
  location: 'Portland, OR',
  photo: "https://img.rocket.new/generatedImages/rocket_gen_img_176423d6e-1767016713463.png",
  quote: 'I was nervous about asking for help, but oneclick.ai made it so easy. My partner Sarah drove me to three doctor appointments last month. I feel so much more independent now.',
  helpType: 'Driving Help',
  stars: 5
},
{
  name: 'Robert Nakamura',
  age: 82,
  location: 'Seattle, WA',
  photo: "https://img.rocket.new/generatedImages/rocket_gen_img_12a5e6872-1772098999162.png",
  quote: 'My son set this up for me. Now I can call for help with groceries any time. The people are always kind and patient. It has changed my life.',
  helpType: 'Shopping Help',
  stars: 5
},
{
  name: 'Dorothy Okafor',
  age: 75,
  location: 'Chicago, IL',
  photo: "https://img.rocket.new/generatedImages/rocket_gen_img_18e5e98df-1768320403742.png",
  quote: 'Since my husband passed, the loneliness was hard. My companion James visits twice a week. We play cards and talk. I look forward to it every time.',
  helpType: 'Companionship',
  stars: 5
}];


export default function TestimonialsSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const cards = entry.target.querySelectorAll('.testimonial-card');
            cards.forEach((card, i) => {
              (card as HTMLElement).style.animationDelay = `${i * 120}ms`;
              card.classList.add('animate-reveal');
            });
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-20 bg-muted relative overflow-hidden">
      
      <div className="absolute top-0 right-0 w-[500px] h-[500px] blob-primary pointer-events-none opacity-50" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-14">
          <span className="inline-block px-4 py-2 rounded-full bg-secondary text-primary text-sm font-bold uppercase tracking-wider mb-4">
            Real Stories
          </span>
          <h2 className="text-section-title font-extrabold text-foreground mb-4">
            Seniors who found their helping hand
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto font-medium">
            Real people. Real help. Real difference.
          </p>
        </div>

        {/* Testimonial Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {testimonials.map((t) =>
          <div
            key={t.name}
            className="testimonial-card opacity-100 bg-card rounded-3xl p-8 shadow-card hover:shadow-card-hover transition-all duration-300 flex flex-col gap-5 border border-border">
            
              {/* Stars */}
              <div className="flex gap-1 star-rating text-2xl">
                {'★'.repeat(t.stars)}
              </div>

              {/* Quote */}
              <p className="text-lg text-foreground leading-relaxed font-medium flex-1">
                &quot;{t.quote}&quot;
              </p>

              {/* Help type badge */}
              <span className="inline-block px-3 py-1 rounded-full bg-secondary text-primary text-sm font-bold self-start">
                {t.helpType}
              </span>

              {/* Person */}
              <div className="flex items-center gap-4 pt-2 border-t border-border">
                <div className="w-14 h-14 rounded-full overflow-hidden flex-shrink-0">
                  <AppImage
                  src={t.photo}
                  alt={`${t.name}, age ${t.age}, from ${t.location}`}
                  width={56}
                  height={56}
                  className="w-full h-full object-cover" />
                
                </div>
                <div>
                  <p className="font-extrabold text-foreground text-base">{t.name}</p>
                  <p className="text-sm text-muted-foreground font-medium">
                    Age {t.age} · {t.location}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Trust bar */}
        <div className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
          { value: '12,847+', label: 'Seniors Helped', emoji: '❤️' },
          { value: '4.9 ⭐', label: 'Average Rating', emoji: '' },
          { value: '347', label: 'Verified Partners', emoji: '✅' },
          { value: '50+', label: 'Cities Covered', emoji: '🏙️' }].
          map((stat) =>
          <div
            key={stat.label}
            className="bg-card rounded-2xl p-6 text-center shadow-card border border-border">
            
              <div className="text-3xl font-extrabold text-primary mb-1">
                {stat.value}
              </div>
              <div className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">
                {stat.label}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>);

}