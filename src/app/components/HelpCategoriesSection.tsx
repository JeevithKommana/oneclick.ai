'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';

const helpCategories = [
  {
    id: 'home-help',
    emoji: '🏠',
    title: 'Home Help',
    description: 'Help with small household tasks like cleaning, organizing, or light repairs.',
    color: 'from-blue-50 to-blue-100',
    borderColor: 'border-blue-200',
    hoverBg: 'hover:from-blue-100 hover:to-blue-200',
    iconBg: 'bg-blue-100',
  },
  {
    id: 'driving-help',
    emoji: '🚗',
    title: 'Driving Help',
    description: 'A trusted partner to help you get to appointments, shopping, or other places.',
    color: 'from-teal-50 to-teal-100',
    borderColor: 'border-teal-200',
    hoverBg: 'hover:from-teal-100 hover:to-teal-200',
    iconBg: 'bg-teal-100',
  },
  {
    id: 'shopping-help',
    emoji: '🛒',
    title: 'Shopping Help',
    description: 'Someone to accompany you or help with groceries and errands.',
    color: 'from-orange-50 to-orange-100',
    borderColor: 'border-orange-200',
    hoverBg: 'hover:from-orange-100 hover:to-orange-200',
    iconBg: 'bg-orange-100',
  },
  {
    id: 'companionship',
    emoji: '💬',
    title: 'Companionship',
    description: 'Someone to talk to, spend time with, or accompany you on outings.',
    color: 'from-purple-50 to-purple-100',
    borderColor: 'border-purple-200',
    hoverBg: 'hover:from-purple-100 hover:to-purple-200',
    iconBg: 'bg-purple-100',
  },
  {
    id: 'appointment-help',
    emoji: '🏥',
    title: 'Appointment Help',
    description: 'Help getting to and attending medical or other appointments.',
    color: 'from-red-50 to-red-100',
    borderColor: 'border-red-200',
    hoverBg: 'hover:from-red-100 hover:to-red-200',
    iconBg: 'bg-red-100',
  },
  {
    id: 'technology-help',
    emoji: '📱',
    title: 'Technology Help',
    description: 'Help with phones, apps, video calls, or other technology.',
    color: 'from-indigo-50 to-indigo-100',
    borderColor: 'border-indigo-200',
    hoverBg: 'hover:from-indigo-100 hover:to-indigo-200',
    iconBg: 'bg-indigo-100',
  },
  {
    id: 'walking-companion',
    emoji: '🚶',
    title: 'Walking Companion',
    description: 'Someone to accompany you on walks or outdoor activities.',
    color: 'from-green-50 to-green-100',
    borderColor: 'border-green-200',
    hoverBg: 'hover:from-green-100 hover:to-green-200',
    iconBg: 'bg-green-100',
  },
  {
    id: 'something-else',
    emoji: '✨',
    title: 'Something Else',
    description: 'Request another type of assistance — we are here for you.',
    color: 'from-yellow-50 to-yellow-100',
    borderColor: 'border-yellow-200',
    hoverBg: 'hover:from-yellow-100 hover:to-yellow-200',
    iconBg: 'bg-yellow-100',
  },
];

export default function HelpCategoriesSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const cards = entry.target.querySelectorAll('.help-card-item');
            cards.forEach((card, i) => {
              (card as HTMLElement).style.animationDelay = `${i * 80}ms`;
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
      id="help"
      className="py-20 bg-muted relative overflow-hidden"
    >
      {/* Decorative blobs */}
      <div className="absolute top-0 left-0 w-96 h-96 blob-warm pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 blob-accent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-14">
          <span className="inline-block px-4 py-2 rounded-full bg-secondary text-primary text-sm font-bold uppercase tracking-wider mb-4">
            Choose Your Help
          </span>
          <h2 className="text-section-title font-extrabold text-foreground mb-4">
            What do you need help with?
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto font-medium">
            Just tap the type of help you need. It is that simple.
          </p>
        </div>

        {/* Help Cards Grid — 4 cols desktop, 2 cols tablet, 1 col mobile */}
        {/* BENTO AUDIT: 8 cards, 4-col grid */}
        {/* Row 1: [col-1: HomeHelp] [col-2: DrivingHelp] [col-3: ShoppingHelp] [col-4: Companionship] */}
        {/* Row 2: [col-1: AppointmentHelp] [col-2: TechHelp] [col-3: WalkingCompanion] [col-4: SomethingElse] */}
        {/* Placed 8/8 ✓ */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {helpCategories.map((category) => (
            <Link
              key={category.id}
              href={`/help-request?category=${category.id}`}
              className="help-card-item opacity-100 block group"
            >
              <div
                className={`relative rounded-3xl border-2 ${category.borderColor} bg-gradient-to-br ${category.color} ${category.hoverBg} p-7 h-full flex flex-col gap-4 card-lift cursor-pointer transition-all duration-300 min-h-[200px]`}
              >
                {/* Icon */}
                <div className={`w-16 h-16 ${category.iconBg} rounded-2xl flex items-center justify-center text-4xl flex-shrink-0 shadow-sm group-hover:scale-110 transition-transform duration-300`}>
                  {category.emoji}
                </div>

                {/* Content */}
                <div className="flex flex-col gap-2 flex-1">
                  <h3 className="text-xl font-extrabold text-foreground leading-tight">
                    {category.title}
                  </h3>
                  <p className="text-base text-muted-foreground leading-relaxed font-medium">
                    {category.description}
                  </p>
                </div>

                {/* Arrow */}
                <div className="flex items-center gap-2 text-primary font-bold text-sm mt-auto">
                  <span>Get this help</span>
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="group-hover:translate-x-1 transition-transform duration-200"
                  >
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Bottom note */}
        <p className="text-center text-muted-foreground text-base mt-10 font-medium">
          Not sure what to choose?{' '}
          <Link href="/help-request" className="text-primary font-bold hover:underline">
            Just click here and we will figure it out together.
          </Link>
        </p>
      </div>
    </section>
  );
}