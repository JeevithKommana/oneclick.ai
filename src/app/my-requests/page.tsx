'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { getRequest, DemoRequest } from '@/lib/requestStorage';

export default function MyRequestsPage() {
  const [request, setRequest] = useState<DemoRequest | null>(null);
  const [showCallToast, setShowCallToast] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setRequest(getRequest());
  }, []);

  // Re-read on focus (so status updates from partner dashboard are reflected)
  useEffect(() => {
    const onFocus = () => setRequest(getRequest());
    window.addEventListener('focus', onFocus);
    return () => window.removeEventListener('focus', onFocus);
  }, []);

  const handleCall = () => {
    setShowCallToast(true);
    setTimeout(() => setShowCallToast(false), 3000);
  };

  const statusColor = (status: string) => {
    if (status === 'Accepted') return 'bg-green-100 text-green-700 border border-green-300';
    if (status === 'Declined') return 'bg-red-100 text-red-700 border border-red-300';
    return 'bg-blue-100 text-blue-700 border border-blue-300';
  };

  const statusIcon = (status: string) => {
    if (status === 'Accepted') return '✓';
    if (status === 'Declined') return '✗';
    return '●';
  };

  if (!mounted) {
    return (
      <main className="min-h-screen bg-background overflow-x-hidden">
        <Header />
        <div className="pt-28 pb-20 flex items-center justify-center min-h-screen">
          <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin-slow" />
        </div>
        <Footer />
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-background overflow-x-hidden">
      <Header />

      <section className="pt-32 pb-20 min-h-screen relative overflow-hidden">
        {/* Background blobs */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] blob-primary opacity-30 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] blob-accent opacity-20 pointer-events-none" />

        <div className="max-w-2xl mx-auto px-4 sm:px-6 relative z-10">
          {/* Page Header */}
          <div className="mb-10">
            <h1 className="text-4xl sm:text-5xl font-extrabold text-foreground mb-3">My Requests</h1>
            <p className="text-xl text-muted-foreground font-medium">Here are the requests you&apos;ve made.</p>
          </div>

          {/* No requests state */}
          {!request && (
            <div className="bg-card rounded-4xl shadow-card border border-border p-12 text-center">
              <div className="text-6xl mb-6">📋</div>
              <h2 className="text-2xl font-extrabold text-foreground mb-3">You don&apos;t have any requests yet.</h2>
              <p className="text-lg text-muted-foreground font-medium mb-8">
                When you request help, it will appear here.
              </p>
              <Link
                href="/help-request"
                className="btn-primary px-10 py-5 text-xl font-extrabold inline-flex items-center gap-3 min-h-[64px]"
              >
                Get Help
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
          )}

          {/* Request card */}
          {request && (
            <div className="bg-card rounded-4xl shadow-card border border-border overflow-hidden">
              {/* Card header */}
              <div className="bg-gradient-to-r from-primary to-accent p-6 text-white">
                <div className="flex items-center justify-between flex-wrap gap-3">
                  <div>
                    <p className="text-white/70 text-sm font-semibold uppercase tracking-wide mb-1">Request Type</p>
                    <h2 className="text-2xl font-extrabold">{request.type}</h2>
                  </div>
                  <span className={`px-4 py-2 rounded-full text-base font-extrabold ${statusColor(request.status)} bg-white/90`}>
                    {statusIcon(request.status)} {request.status}
                    {request.status === 'Accepted' && ' ✓'}
                  </span>
                </div>
              </div>

              <div className="p-8">
                {/* Purpose */}
                <p className="text-xl font-bold text-foreground mb-6">{request.purpose}</p>

                {/* Details */}
                <div className="flex flex-col gap-4 mb-8">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">📅</span>
                    <span className="text-lg font-semibold text-foreground">{request.date}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">🕙</span>
                    <span className="text-lg font-semibold text-foreground">{request.time}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">📍</span>
                    <span className="text-lg font-semibold text-foreground">{request.destination}</span>
                  </div>
                </div>

                {/* Partner info */}
                <div className="bg-secondary rounded-2xl p-5 mb-8 border border-border">
                  <div className="flex items-center justify-between flex-wrap gap-3">
                    <div>
                      <p className="text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-1">Partner</p>
                      <p className="text-xl font-extrabold text-foreground">{request.partnerName}</p>
                    </div>
                    <div className="flex flex-col items-end gap-1">
                      <div className="flex items-center gap-1">
                        <span className="text-yellow-400 text-xl">⭐</span>
                        <span className="text-lg font-extrabold text-foreground">{request.partnerRating}</span>
                      </div>
                      <span className="text-sm font-bold text-green-600">✓ Verified Partner</span>
                    </div>
                  </div>
                </div>

                {/* Action buttons */}
                <div className="flex flex-col gap-4">
                  <Link
                    href={`/partner-matching?category=driving-help&option=${encodeURIComponent(request.purpose)}&date=${request.date}&time=${encodeURIComponent(request.time)}`}
                    className="btn-primary w-full py-5 text-xl font-extrabold inline-flex items-center justify-center gap-3 min-h-[64px]"
                  >
                    View Request
                  </Link>
                  <button
                    onClick={handleCall}
                    className="btn-outline w-full py-5 text-xl font-bold inline-flex items-center justify-center gap-3 min-h-[64px]"
                  >
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13.5a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 2.69h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 10.1a16 16 0 0 0 6 6l1.27-.95a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 17.42z" />
                    </svg>
                    Call {request.partnerFirstName}
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Call toast */}
      {showCallToast && (
        <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 animate-slide-up">
          <div className="glass-warm rounded-2xl px-8 py-5 shadow-card border border-border flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center text-2xl animate-pulse-glow">
              📞
            </div>
            <div>
              <p className="font-extrabold text-foreground text-base">Calling {request?.partnerFirstName}…</p>
              <p className="text-sm text-muted-foreground font-medium">Prototype demo — call simulated</p>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </main>
  );
}
