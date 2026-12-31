'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';

const categoryData: Record<string, { title: string; emoji: string; options: string[] }> = {
  'driving-help': {
    title: 'Driving Help',
    emoji: '🚗',
    options: ["Doctor's appointment", 'Grocery shopping', 'Visit a friend', 'Pharmacy run', 'Other'],
  },
  'home-help': {
    title: 'Home Help',
    emoji: '🏠',
    options: ['Light cleaning', 'Organizing rooms', 'Small repairs', 'Laundry help', 'Other'],
  },
  'shopping-help': {
    title: 'Shopping Help',
    emoji: '🛒',
    options: ['Grocery shopping', 'Pharmacy pickup', 'Clothing shopping', 'General errands', 'Other'],
  },
  'companionship': {
    title: 'Companionship',
    emoji: '💬',
    options: ['Chat and conversation', 'Watch TV together', 'Play cards or games', 'Go for a walk', 'Other'],
  },
  'appointment-help': {
    title: 'Appointment Help',
    emoji: '🏥',
    options: ["Doctor's visit", 'Dentist appointment', 'Physical therapy', 'Specialist visit', 'Other'],
  },
  'technology-help': {
    title: 'Technology Help',
    emoji: '📱',
    options: ['Set up video calls', 'Help with phone', 'Email assistance', 'Tablet or computer help', 'Other'],
  },
  'walking-companion': {
    title: 'Walking Companion',
    emoji: '🚶',
    options: ['Morning walk', 'Park stroll', 'Neighborhood walk', 'Light exercise', 'Other'],
  },
  'something-else': {
    title: 'Something Else',
    emoji: '✨',
    options: ['Tell us what you need', 'Surprise us', 'General assistance', 'Other'],
  },
};

const defaultCategory = {
  title: 'Get Help',
  emoji: '🤝',
  options: ["Doctor\'s appointment", 'Grocery shopping', 'Visit a friend', 'Other'],
};

function HelpRequestContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const categoryId = searchParams.get('category') || '';
  const category = categoryData[categoryId] || defaultCategory;

  const [step, setStep] = useState(1);
  const [selectedOption, setSelectedOption] = useState('');
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');

  const timeSlots = [
    '8:00 AM', '9:00 AM', '10:00 AM', '11:00 AM',
    '12:00 PM', '1:00 PM', '2:00 PM', '3:00 PM',
    '4:00 PM', '5:00 PM',
  ];

  const handleFindPartner = () => {
    const params = new URLSearchParams({
      category: categoryId || 'driving-help',
      option: selectedOption,
      date: selectedDate,
      time: selectedTime,
    });
    router.push(`/partner-matching?${params.toString()}`);
  };

  return (
    <div className="pt-28 pb-20 min-h-screen bg-background relative overflow-hidden">
      {/* Background blobs */}
      <div className="absolute top-0 left-0 w-[600px] h-[600px] blob-primary opacity-50 pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] blob-accent opacity-40 pointer-events-none" />

      <div className="max-w-2xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Back link */}
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-primary font-bold text-base mb-8 hover:gap-3 transition-all"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M19 12H5M12 19l-7-7 7-7" />
          </svg>
          Back to Home
        </Link>

        {/* Progress indicator */}
        <div className="flex items-center gap-3 mb-10">
          {[1, 2, 3].map((s) => (
            <React.Fragment key={s}>
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center text-base font-extrabold transition-all duration-300 ${
                  step >= s
                    ? 'bg-primary text-white shadow-blue'
                    : 'bg-border text-muted-foreground'
                }`}
              >
                {step > s ? '✓' : s}
              </div>
              {s < 3 && (
                <div
                  className={`flex-1 h-1.5 rounded-full transition-all duration-500 ${
                    step > s ? 'bg-primary' : 'bg-border'
                  }`}
                />
              )}
            </React.Fragment>
          ))}
        </div>

        {/* Card */}
        <div className="bg-card rounded-4xl shadow-card border border-border overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-primary to-accent p-8 text-white">
            <div className="flex items-center gap-4">
              <span className="text-5xl">{category.emoji}</span>
              <div>
                <h1 className="text-3xl font-extrabold">{category.title}</h1>
                <p className="text-white/80 text-lg font-medium">
                  Step {step} of 3 — {step === 1 ? 'What do you need?' : step === 2 ? 'When do you need help?' : 'Ready to find your partner!'}
                </p>
              </div>
            </div>
          </div>

          <div className="p-8 sm:p-10">
            {/* Step 1: Choose specific need */}
            {step === 1 && (
              <div className="animate-fade-in">
                <h2 className="text-2xl font-extrabold text-foreground mb-6">
                  {categoryId === 'driving-help' ?'Where would you like to go?' :'What exactly do you need?'}
                </h2>
                <div className="flex flex-col gap-3">
                  {category.options.map((option) => (
                    <button
                      key={option}
                      onClick={() => setSelectedOption(option)}
                      className={`w-full text-left px-6 py-5 rounded-2xl border-2 font-bold text-lg transition-all duration-200 min-h-[64px] ${
                        selectedOption === option
                          ? 'help-card-active' :'border-border bg-muted hover:border-primary/40 hover:bg-secondary/50 text-foreground'
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <span className={`w-5 h-5 rounded-full border-2 flex-shrink-0 flex items-center justify-center ${
                          selectedOption === option ? 'border-primary bg-primary' : 'border-muted-foreground'
                        }`}>
                          {selectedOption === option && (
                            <span className="w-2.5 h-2.5 rounded-full bg-white" />
                          )}
                        </span>
                        {option}
                      </span>
                    </button>
                  ))}
                </div>

                <button
                  onClick={() => selectedOption && setStep(2)}
                  disabled={!selectedOption}
                  className={`mt-8 w-full py-5 rounded-2xl text-xl font-extrabold transition-all duration-200 min-h-[64px] ${
                    selectedOption
                      ? 'btn-primary' :'bg-border text-muted-foreground cursor-not-allowed'
                  }`}
                >
                  Next: Choose Time →
                </button>
              </div>
            )}

            {/* Step 2: Date & Time */}
            {step === 2 && (
              <div className="animate-fade-in">
                <h2 className="text-2xl font-extrabold text-foreground mb-6">
                  When do you need help?
                </h2>

                {/* Date picker */}
                <div className="mb-7">
                  <label className="block text-lg font-bold text-foreground mb-3">
                    📅 Choose a date
                  </label>
                  <input
                    type="date"
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    min={new Date().toISOString().split('T')[0]}
                    className="w-full border-2 border-border rounded-2xl px-5 py-4 text-lg font-semibold text-foreground bg-muted focus:outline-none focus:border-primary transition-colors min-h-[64px]"
                  />
                </div>

                {/* Time slots */}
                <div className="mb-8">
                  <label className="block text-lg font-bold text-foreground mb-3">
                    🕐 Choose a time
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    {timeSlots.map((time) => (
                      <button
                        key={time}
                        onClick={() => setSelectedTime(time)}
                        className={`py-4 rounded-xl border-2 font-bold text-lg transition-all duration-200 min-h-[56px] ${
                          selectedTime === time
                            ? 'help-card-active' :'border-border bg-muted hover:border-primary/40 text-foreground'
                        }`}
                      >
                        {time}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex gap-4">
                  <button
                    onClick={() => setStep(1)}
                    className="flex-1 py-5 rounded-2xl border-2 border-border text-xl font-bold text-muted-foreground hover:bg-muted transition-colors min-h-[64px]"
                  >
                    ← Back
                  </button>
                  <button
                    onClick={() => selectedDate && selectedTime && setStep(3)}
                    disabled={!selectedDate || !selectedTime}
                    className={`flex-2 flex-grow py-5 rounded-2xl text-xl font-extrabold transition-all duration-200 min-h-[64px] ${
                      selectedDate && selectedTime
                        ? 'btn-primary' :'bg-border text-muted-foreground cursor-not-allowed'
                    }`}
                  >
                    Next →
                  </button>
                </div>
              </div>
            )}

            {/* Step 3: Confirm & Find */}
            {step === 3 && (
              <div className="animate-fade-in">
                <h2 className="text-2xl font-extrabold text-foreground mb-6">
                  You are all set! Ready to find your partner?
                </h2>

                {/* Summary */}
                <div className="bg-secondary rounded-2xl p-6 mb-8 border-2 border-primary/20">
                  <h3 className="text-lg font-extrabold text-primary mb-4 uppercase tracking-wide">
                    Your Request Summary
                  </h3>
                  <div className="flex flex-col gap-3">
                    <div className="flex items-start gap-3">
                      <span className="text-2xl">{category.emoji}</span>
                      <div>
                        <p className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">Help Type</p>
                        <p className="text-lg font-bold text-foreground">{category.title}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <span className="text-2xl">📍</span>
                      <div>
                        <p className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">Specific Need</p>
                        <p className="text-lg font-bold text-foreground">{selectedOption}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <span className="text-2xl">📅</span>
                      <div>
                        <p className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">Date & Time</p>
                        <p className="text-lg font-bold text-foreground">{selectedDate} at {selectedTime}</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex gap-4">
                  <button
                    onClick={() => setStep(2)}
                    className="flex-1 py-5 rounded-2xl border-2 border-border text-xl font-bold text-muted-foreground hover:bg-muted transition-colors min-h-[64px]"
                  >
                    ← Back
                  </button>
                  <button
                    onClick={handleFindPartner}
                    className="btn-primary flex-grow py-5 rounded-2xl text-xl font-extrabold inline-flex items-center justify-center gap-3 min-h-[64px]"
                  >
                    Find Me a Partner →
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Reassurance note */}
        <div className="mt-8 text-center">
          <p className="text-lg text-muted-foreground font-medium">
            🔒 All partners are background-checked and verified.
          </p>
        </div>
      </div>
    </div>
  );
}

export default function HelpRequestFlow() {
  return (
    <Suspense fallback={
      <div className="pt-28 pb-20 flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin-slow mx-auto mb-4" />
          <p className="text-xl font-bold text-muted-foreground">Loading...</p>
        </div>
      </div>
    }>
      <HelpRequestContent />
    </Suspense>
  );
}