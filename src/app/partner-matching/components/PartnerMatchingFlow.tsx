'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import AppImage from '@/components/ui/AppImage';
import { saveRequest } from '@/lib/requestStorage';

interface Partner {
  id: number;
  name: string;
  firstName: string;
  photo: string;
  rating: number;
  helped: number;
  description: string;
  specialties: string[];
}

const allPartners: Partner[] = [
{
  id: 1,
  name: 'Sarah M.',
  firstName: 'Sarah',
  photo: 'https://img.rocket.new/generatedImages/rocket_gen_img_16152a558-1772903777829.png',
  rating: 4.9,
  helped: 127,
  description: 'Sarah enjoys helping seniors with appointments, shopping, and everyday activities. She is patient, kind, and always on time.',
  specialties: ['Driving Help', 'Appointment Help', 'Shopping Help']
},
{
  id: 2,
  name: 'James R.',
  firstName: 'James',
  photo: "https://img.rocket.new/generatedImages/rocket_gen_img_1a16afcbd-1772093332753.png",
  rating: 4.8,
  helped: 94,
  description: 'James is friendly and enjoys helping with driving, errands, and appointments. He is dependable and easy to talk to.',
  specialties: ['Driving Help', 'Appointment Help', 'Shopping Help']
},
{
  id: 3,
  name: 'Maria L.',
  firstName: 'Maria',
  photo: "https://img.rocket.new/generatedImages/rocket_gen_img_145a8e600-1766927022064.png",
  rating: 5.0,
  helped: 156,
  description: 'Maria loves helping people in her community with everyday activities and companionship. She brings warmth and positivity.',
  specialties: ['Companionship', 'Shopping Help', 'Home Help']
},
{
  id: 4,
  name: 'David K.',
  firstName: 'David',
  photo: "https://img.rocket.new/generatedImages/rocket_gen_img_43b88b8ed-1788495331026.png",
  rating: 4.9,
  helped: 82,
  description: 'David is happy to help with appointments, shopping, and getting around town. He is calm, patient, and reliable.',
  specialties: ['Driving Help', 'Appointment Help', 'Walking Companion']
},
{
  id: 5,
  name: 'Linda P.',
  firstName: 'Linda',
  photo: "https://img.rocket.new/generatedImages/rocket_gen_img_1a8c86607-1767605880749.png",
  rating: 4.8,
  helped: 113,
  description: 'Linda enjoys providing companionship and helping with everyday errands. She is a great listener and a caring presence.',
  specialties: ['Companionship', 'Shopping Help', 'Home Help']
},
{
  id: 6,
  name: 'Robert T.',
  firstName: 'Robert',
  photo: "https://img.rocket.new/generatedImages/rocket_gen_img_1c9c4e4eb-1768890106717.png",
  rating: 4.9,
  helped: 76,
  description: 'Robert is dependable and enjoys helping seniors get to appointments and activities. He takes pride in being on time.',
  specialties: ['Driving Help', 'Appointment Help', 'Technology Help']
}];


const categoryLabels: Record<string, string> = {
  'driving-help': 'Driving Help',
  'home-help': 'Home Help',
  'shopping-help': 'Shopping Help',
  'companionship': 'Companionship',
  'appointment-help': 'Appointment Help',
  'technology-help': 'Technology Help',
  'walking-companion': 'Walking Companion',
  'something-else': 'Assistance'
};

function getPartnersForCategory(categoryId: string): Partner[] {
  const label = categoryLabels[categoryId] || 'Assistance';
  const matched = allPartners.filter((p) => p.specialties.includes(label));
  const rest = allPartners.filter((p) => !p.specialties.includes(label));
  const combined = [...matched, ...rest];
  return combined.slice(0, 6);
}

function getMatchingReasons(partner: Partner, categoryId: string): string[] {
  const label = categoryId;

  const reasonsByCategory: Record<string, Record<number, string[]>> = {
    'driving-help': {
      1: ['Experienced with appointments', 'Available for your requested time', 'Helps with driving and transportation'],
      2: ['Experienced with driving and errands', 'Available for your requested time', 'Dependable for appointment trips'],
      3: ['Available for your requested time', 'Helps with transportation needs', 'Warm and caring presence'],
      4: ['Experienced with appointments', 'Available for your requested time', 'Calm and reliable driver'],
      5: ['Available for your requested time', 'Helps with errands and outings', 'Patient and caring companion'],
      6: ['Experienced with appointments', 'Available for your requested time', 'Always punctual and dependable'],
    },
    'appointment-help': {
      1: ['Experienced with appointments', 'Available for your requested time', 'Helps with driving and transportation'],
      2: ['Experienced with driving and appointments', 'Available for your requested time', 'Dependable and easy to talk to'],
      3: ['Available for your requested time', 'Helps with everyday activities', 'Warm and caring presence'],
      4: ['Experienced with appointments', 'Available for your requested time', 'Calm, patient, and reliable'],
      5: ['Available for your requested time', 'Helps with errands and appointments', 'Great listener and caring'],
      6: ['Experienced with appointments', 'Available for your requested time', 'Takes pride in being on time'],
    },
    'shopping-help': {
      1: ['Experienced with shopping and errands', 'Available for your requested time', 'Enjoys helping seniors with groceries'],
      2: ['Experienced with shopping and errands', 'Available for your requested time', 'Friendly and dependable helper'],
      3: ['Experienced with shopping and errands', 'Available for your requested time', 'Enjoys helping seniors with groceries'],
      4: ['Available for your requested time', 'Helps with shopping and errands', 'Calm and patient helper'],
      5: ['Experienced with shopping and errands', 'Available for your requested time', 'Enjoys helping with everyday tasks'],
      6: ['Available for your requested time', 'Helps with errands and outings', 'Dependable and on time'],
    },
    'companionship': {
      1: ['Available for your requested time', 'Experienced helping seniors', 'Patient and kind companion'],
      2: ['Available for your requested time', 'Friendly and easy to talk to', 'Experienced helping seniors'],
      3: ['Enjoys companionship and conversation', 'Available for your requested time', 'Experienced helping seniors'],
      4: ['Available for your requested time', 'Calm and patient companion', 'Experienced helping seniors'],
      5: ['Enjoys companionship and conversation', 'Available for your requested time', 'Great listener and caring presence'],
      6: ['Available for your requested time', 'Experienced helping seniors', 'Dependable and warm companion'],
    },
    'technology-help': {
      1: ['Available for your requested time', 'Experienced helping seniors', 'Patient with technology questions'],
      2: ['Available for your requested time', 'Experienced helping seniors', 'Friendly and easy to learn with'],
      3: ['Available for your requested time', 'Experienced helping seniors', 'Warm and encouraging teacher'],
      4: ['Available for your requested time', 'Experienced helping seniors', 'Calm and patient instructor'],
      5: ['Available for your requested time', 'Experienced helping seniors', 'Great listener for tech questions'],
      6: ['Experienced with phones and technology', 'Helps seniors with apps and video calls', 'Available for your requested time'],
    },
    'home-help': {
      1: ['Available for your requested time', 'Experienced helping seniors at home', 'Patient and reliable helper'],
      2: ['Available for your requested time', 'Experienced helping seniors at home', 'Dependable and friendly'],
      3: ['Experienced with home help', 'Available for your requested time', 'Warm and caring presence'],
      4: ['Available for your requested time', 'Experienced helping seniors at home', 'Calm and reliable helper'],
      5: ['Experienced with home help', 'Available for your requested time', 'Caring and attentive helper'],
      6: ['Available for your requested time', 'Experienced helping seniors at home', 'Dependable and punctual'],
    },
    'walking-companion': {
      1: ['Available for your requested time', 'Experienced helping seniors', 'Patient and kind companion'],
      2: ['Available for your requested time', 'Friendly walking companion', 'Dependable and easy to talk to'],
      3: ['Available for your requested time', 'Enjoys companionship outdoors', 'Warm and positive presence'],
      4: ['Experienced as a walking companion', 'Available for your requested time', 'Calm and patient helper'],
      5: ['Available for your requested time', 'Enjoys companionship and walks', 'Great listener and caring'],
      6: ['Available for your requested time', 'Experienced helping seniors', 'Dependable and punctual'],
    },
  };

  const categoryReasons = reasonsByCategory[label];
  if (categoryReasons && categoryReasons[partner.id]) {
    return categoryReasons[partner.id];
  }
  // Fallback generic reasons
  return ['Available for your requested time', 'Experienced helping seniors', 'Verified and trusted partner'];
}

function PartnerMatchingContent() {
  const searchParams = useSearchParams();
  const categoryId = searchParams.get('category') || 'driving-help';
  const option = searchParams.get('option') || "Doctor's appointment";
  const date = searchParams.get('date') || '2026-09-05';
  const time = searchParams.get('time') || '10:00 AM';

  const categoryLabel = categoryLabels[categoryId] || 'Help';
  const partners = getPartnersForCategory(categoryId);

  const [phase, setPhase] = useState<'loading' | 'found' | 'confirmed'>('loading');
  const [selectedPartner, setSelectedPartner] = useState<Partner | null>(null);
  const [loadingStep, setLoadingStep] = useState(0);
  const [showCall, setShowCall] = useState(false);

  const loadingMessages = [
  'Searching for partners near you…',
  'Checking availability and schedules…',
  'Verifying partner credentials…',
  'Found people who can help!'];


  useEffect(() => {
    if (phase !== 'loading') return;

    let step = 0;
    const interval = setInterval(() => {
      step += 1;
      setLoadingStep(step);
      if (step >= loadingMessages.length - 1) {
        clearInterval(interval);
        setTimeout(() => setPhase('found'), 600);
      }
    }, 900);

    return () => clearInterval(interval);
  }, [phase]);

  const handleChoosePartner = (partner: Partner) => {
    const formattedDate = formatDate(date);
    saveRequest({
      id: `req_${Date.now()}`,
      type: categoryLabel,
      purpose: option,
      date: formattedDate,
      time: time,
      destination: option.toLowerCase().includes('doctor') ? 'City Hospital' : option,
      partnerName: partner.name,
      partnerFirstName: partner.firstName,
      partnerRating: partner.rating,
      status: 'Confirmed',
      createdAt: new Date().toISOString()
    });
    setSelectedPartner(partner);
    setPhase('confirmed');
  };

  const handleCall = () => {
    setShowCall(true);
    setTimeout(() => setShowCall(false), 3000);
  };

  const formatDate = (dateStr: string) => {
    if (!dateStr) return 'Saturday, September 5';
    try {
      const d = new Date(dateStr + 'T00:00:00');
      return d.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });
    } catch {
      return dateStr;
    }
  };

  return (
    <div className="pt-28 pb-20 min-h-screen bg-background relative overflow-hidden">
      {/* Background blobs */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] blob-primary opacity-40 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] blob-accent opacity-30 pointer-events-none" />

      <div className="max-w-3xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Back link */}
        <Link
          href="/help-request"
          className="inline-flex items-center gap-2 text-primary font-bold text-base mb-8 hover:gap-3 transition-all">
          
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M19 12H5M12 19l-7-7 7-7" />
          </svg>
          Back to Request
        </Link>

        {/* LOADING PHASE */}
        {phase === 'loading' &&
        <div className="animate-fade-in max-w-xl mx-auto">
            <div className="bg-card rounded-4xl shadow-card border border-border overflow-hidden">
              <div className="bg-gradient-to-r from-primary to-accent p-8 text-white text-center">
                <div className="text-5xl mb-3">🔍</div>
                <h1 className="text-2xl font-extrabold">Finding the right partner for you…</h1>
              </div>

              <div className="p-10 text-center">
                {/* Spinner */}
                <div className="relative w-24 h-24 mx-auto mb-8">
                  <div className="absolute inset-0 rounded-full border-4 border-secondary" />
                  <div className="absolute inset-0 rounded-full border-4 border-primary border-t-transparent animate-spin-slow" />
                  <div className="absolute inset-0 flex items-center justify-center text-3xl">🤝</div>
                </div>

                {/* Loading steps */}
                <div className="flex flex-col gap-3 text-left max-w-sm mx-auto">
                  {loadingMessages.map((msg, i) =>
                <div
                  key={msg}
                  className={`flex items-center gap-3 transition-all duration-500 ${i <= loadingStep ? 'opacity-100' : 'opacity-20'}`}>
                  
                      <span
                    className={`w-6 h-6 rounded-full flex items-center justify-center text-sm flex-shrink-0 ${
                    i < loadingStep ?
                    'bg-success text-white' :
                    i === loadingStep ?
                    'bg-primary text-white animate-pulse-glow' : 'bg-border text-muted-foreground'}`
                    }>
                    
                        {i < loadingStep ? '✓' : i + 1}
                      </span>
                      <span className={`text-base font-semibold ${i <= loadingStep ? 'text-foreground' : 'text-muted-foreground'}`}>
                        {msg}
                      </span>
                    </div>
                )}
                </div>
              </div>
            </div>
          </div>
        }

        {/* FOUND PHASE */}
        {phase === 'found' &&
        <div className="animate-scale-in">
            <div className="text-center mb-8">
              <h1 className="text-3xl font-extrabold text-foreground mb-2">We found people who can help! 🎉</h1>
              <p className="text-lg text-muted-foreground font-medium">
                These partners were selected based on your help request.
              </p>
            </div>

            <div className="flex flex-col gap-6">
              {partners.map((partner, index) => {
                const isBestMatch = index === 0;
                const matchingReasons = getMatchingReasons(partner, categoryId);
                return (
                <div
                  key={partner.id}
                  className={`bg-card rounded-4xl shadow-card border overflow-hidden ${isBestMatch ? 'border-primary border-2' : 'border-border'}`}>
                  
                  {/* Best Match Banner */}
                  {isBestMatch && (
                    <div className="bg-gradient-to-r from-primary to-accent px-6 py-2 flex items-center gap-2">
                      <span className="text-yellow-300 text-base">⭐</span>
                      <span className="text-white text-sm font-extrabold tracking-wide uppercase">Best Match</span>
                    </div>
                  )}

                  {/* Partner Header */}
                  <div className="relative h-28 bg-gradient-to-br from-primary/20 to-accent/20">
                    <div className="absolute bottom-0 left-8 translate-y-1/2">
                      <div className="relative">
                        <div className="w-20 h-20 rounded-full overflow-hidden border-4 border-white shadow-card">
                          <AppImage
                        src={partner.photo}
                        alt={`${partner.name}, verified partner for oneclick.ai`}
                        width={80}
                        height={80}
                        className="w-full h-full object-cover" />
                      
                        </div>
                        <div className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full bg-success flex items-center justify-center text-white text-xs font-bold border-2 border-white">
                          ✓
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="pt-14 pb-6 px-8">
                    <div className="flex items-start justify-between flex-wrap gap-3 mb-3">
                      <div>
                        <h2 className="text-2xl font-extrabold text-foreground">{partner.name}</h2>
                        <span className="verified-badge text-sm">✓ Verified Partner</span>
                      </div>
                      <div className="flex flex-col items-end gap-1">
                        <div className="flex items-center gap-1">
                          <span className="text-yellow-400 text-xl">⭐</span>
                          <span className="text-xl font-extrabold text-foreground">{partner.rating}</span>
                        </div>
                        <span className="text-sm text-muted-foreground font-medium">{partner.helped} people helped</span>
                      </div>
                    </div>

                    <p className="text-base text-muted-foreground font-medium leading-relaxed mb-5">
                      &quot;{partner.description}&quot;
                    </p>

                    {/* Why this partner? */}
                    <div className="bg-secondary rounded-2xl px-5 py-4 mb-5 border border-primary/15">
                      <p className="text-sm font-extrabold text-primary uppercase tracking-wide mb-3">Why this partner?</p>
                      <ul className="flex flex-col gap-2">
                        {matchingReasons.map((reason, i) => (
                          <li key={i} className="flex items-center gap-2 text-sm font-semibold text-foreground">
                            <span className="w-5 h-5 rounded-full bg-success/15 flex items-center justify-center text-success text-xs font-bold flex-shrink-0">✓</span>
                            {reason}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <button
                  onClick={() => handleChoosePartner(partner)}
                  className="btn-primary w-full py-4 text-lg font-extrabold min-h-[56px]">
                  
                      Choose {partner.firstName} 🎉
                    </button>
                  </div>
                </div>
                );
              })}
            </div>
          </div>
        }

        {/* CONFIRMED PHASE */}
        {phase === 'confirmed' && selectedPartner &&
        <div className="animate-scale-in max-w-xl mx-auto">
            {/* Confetti-like header */}
            <div className="text-center mb-8">
              <div className="text-6xl mb-4 animate-float">🎉</div>
              <h1 className="text-3xl font-extrabold text-foreground mb-2">You are all set!</h1>
              <p className="text-lg text-muted-foreground font-medium">Your request has been confirmed</p>
            </div>

            <div className="bg-card rounded-4xl shadow-card border border-border overflow-hidden">
              {/* Confirmation header */}
              <div className="bg-gradient-to-r from-success to-accent p-6 text-white text-center">
                <div className="flex items-center justify-center gap-3">
                  <div className="w-14 h-14 rounded-full overflow-hidden border-3 border-white">
                    <AppImage
                    src={selectedPartner.photo}
                    alt={`${selectedPartner.name}, your confirmed partner`}
                    width={56}
                    height={56}
                    className="w-full h-full object-cover" />
                  
                  </div>
                  <div className="text-left">
                    <p className="text-lg font-extrabold">{selectedPartner.name} will help you!</p>
                    <p className="text-white/80 text-sm font-medium">with your {categoryLabel} request</p>
                  </div>
                </div>
              </div>

              <div className="p-8">
                {/* Details */}
                <div className="bg-secondary rounded-2xl p-6 mb-8 border-2 border-primary/20 flex flex-col gap-4">
                  <h3 className="text-lg font-extrabold text-primary uppercase tracking-wide">Booking Details</h3>
                  <div className="flex items-start gap-3">
                    <span className="text-2xl">🤝</span>
                    <div>
                      <p className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">Partner</p>
                      <p className="text-lg font-bold text-foreground">{selectedPartner.name}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-2xl">📍</span>
                    <div>
                      <p className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">Request</p>
                      <p className="text-lg font-bold text-foreground">{option}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-2xl">📅</span>
                    <div>
                      <p className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">Date</p>
                      <p className="text-lg font-bold text-foreground">{formatDate(date)}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-2xl">🕐</span>
                    <div>
                      <p className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">Time</p>
                      <p className="text-lg font-bold text-foreground">{time}</p>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col gap-4">
                  <button
                  onClick={handleCall}
                  className="btn-accent w-full py-5 text-xl font-extrabold inline-flex items-center justify-center gap-3 min-h-[64px]">
                  
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13.5a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 2.69h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 10.1a16 16 0 0 0 6 6l1.27-.95a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 17.42z" />
                    </svg>
                    Call {selectedPartner.firstName}
                  </button>
                  <Link
                  href="/my-requests"
                  className="btn-outline w-full py-5 text-xl font-bold inline-flex items-center justify-center gap-3 min-h-[64px]">
                  
                    View Request
                  </Link>
                  <Link
                  href="/"
                  className="text-center text-base text-muted-foreground font-semibold hover:text-foreground transition-colors py-2">
                  
                    Back to Home
                  </Link>
                </div>
              </div>
            </div>
          </div>
        }

        {/* Call simulation toast */}
        {showCall && selectedPartner &&
        <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 animate-slide-up">
            <div className="glass-warm rounded-2xl px-8 py-5 shadow-card border border-border flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center text-2xl animate-pulse-glow">
                📞
              </div>
              <div>
                <p className="font-extrabold text-foreground text-base">Calling {selectedPartner.firstName}…</p>
                <p className="text-sm text-muted-foreground font-medium">Prototype demo — call simulated</p>
              </div>
            </div>
          </div>
        }
      </div>
    </div>);

}

export default function PartnerMatchingFlow() {
  return (
    <Suspense
      fallback={
      <div className="pt-28 pb-20 flex items-center justify-center min-h-screen">
          <div className="text-center">
            <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin-slow mx-auto mb-4" />
            <p className="text-xl font-bold text-muted-foreground">Loading...</p>
          </div>
        </div>
      }>
      
      <PartnerMatchingContent />
    </Suspense>);

}