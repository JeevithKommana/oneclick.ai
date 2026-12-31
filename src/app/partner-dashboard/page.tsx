'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { getRequest, updateRequestStatus, clearRequest, DemoRequest } from '@/lib/requestStorage';

export default function PartnerDashboardPage() {
  const router = useRouter();
  const [request, setRequest] = useState<DemoRequest | null>(null);
  const [mounted, setMounted] = useState(false);
  const [actionDone, setActionDone] = useState<'accepted' | 'declined' | null>(null);
  const [showResetConfirm, setShowResetConfirm] = useState(false);
  const [partnerName, setPartnerName] = useState('Admin');

  useEffect(() => {
    setMounted(true);
    // Check partner session
    const loggedIn = sessionStorage.getItem('partner_logged_in');
    if (!loggedIn) {
      router?.replace('/partner-login');
      return;
    }
    const name = sessionStorage.getItem('partner_name') || 'Admin';
    setPartnerName(name);
    setRequest(getRequest());
  }, [router]);

  const handleAccept = () => {
    updateRequestStatus('Accepted');
    setRequest(getRequest());
    setActionDone('accepted');
  };

  const handleDecline = () => {
    updateRequestStatus('Declined');
    setRequest(getRequest());
    setActionDone('declined');
  };

  const handleResetConfirm = () => {
    clearRequest();
    sessionStorage.removeItem('partner_logged_in');
    sessionStorage.removeItem('partner_name');
    setShowResetConfirm(false);
    router?.push('/');
  };

  const handleLogout = () => {
    sessionStorage.removeItem('partner_logged_in');
    sessionStorage.removeItem('partner_name');
    router?.push('/partner-login');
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
          {/* Header row */}
          <div className="flex items-start justify-between flex-wrap gap-4 mb-10">
            <div>
              <h1 className="text-4xl sm:text-5xl font-extrabold text-foreground mb-2">
                Welcome, {partnerName}! 👋
              </h1>
              <p className="text-xl text-muted-foreground font-medium">Here are people who need your help.</p>
            </div>
            <button
              onClick={handleLogout}
              className="btn-outline px-5 py-3 text-base font-bold"
            >
              Log Out
            </button>
          </div>

          {/* No requests state */}
          {!request && (
            <div className="bg-card rounded-4xl shadow-card border border-border p-12 text-center">
              <div className="text-6xl mb-6">🎉</div>
              <h2 className="text-2xl font-extrabold text-foreground mb-3">No pending requests right now.</h2>
              <p className="text-lg text-muted-foreground font-medium mb-8">
                When a senior creates a help request, it will appear here.
              </p>
              <Link href="/" className="btn-outline px-8 py-4 text-lg font-bold inline-flex items-center gap-2">
                ← Back to Home
              </Link>
            </div>
          )}

          {/* Request card */}
          {request && (
            <>
              {/* Success message after action */}
              {actionDone === 'accepted' && (
                <div className="bg-green-50 border-2 border-green-300 rounded-3xl p-6 mb-6 flex items-center gap-4 animate-fade-in">
                  <span className="text-4xl">🎉</span>
                  <div>
                    <p className="text-xl font-extrabold text-green-700">Request accepted!</p>
                    <p className="text-base font-semibold text-green-600">You are now helping this person.</p>
                  </div>
                </div>
              )}
              {actionDone === 'declined' && (
                <div className="bg-red-50 border-2 border-red-200 rounded-3xl p-6 mb-6 flex items-center gap-4 animate-fade-in">
                  <span className="text-4xl">👋</span>
                  <div>
                    <p className="text-xl font-extrabold text-red-700">Request declined.</p>
                    <p className="text-base font-semibold text-red-600">The senior will be notified.</p>
                  </div>
                </div>
              )}

              <div className="bg-card rounded-4xl shadow-card border border-border overflow-hidden">
                {/* Card header */}
                <div className="bg-gradient-to-r from-primary to-accent p-6 text-white">
                  <div className="flex items-center justify-between flex-wrap gap-3">
                    <div>
                      <p className="text-white/70 text-sm font-semibold uppercase tracking-wide mb-1">New Help Request</p>
                      <h2 className="text-2xl font-extrabold">{request?.type}</h2>
                    </div>
                    <span className={`px-4 py-2 rounded-full text-sm font-extrabold ${
                      request?.status === 'Accepted' ?'bg-green-100 text-green-700'
                        : request?.status === 'Declined' ?'bg-red-100 text-red-700' :'bg-white/90 text-primary'
                    }`}>
                      {request?.status === 'Accepted' ? '✓ Accepted' : request?.status === 'Declined' ? '✗ Declined' : '● Pending'}
                    </span>
                  </div>
                </div>

                <div className="p-8">
                  {/* Purpose */}
                  <p className="text-xl font-bold text-foreground mb-6">{request?.purpose}</p>

                  {/* Details */}
                  <div className="flex flex-col gap-4 mb-8">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">📅</span>
                      <span className="text-lg font-semibold text-foreground">{request?.date}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">🕙</span>
                      <span className="text-lg font-semibold text-foreground">{request?.time}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">📍</span>
                      <span className="text-lg font-semibold text-foreground">{request?.destination}</span>
                    </div>
                  </div>

                  {/* Requested by */}
                  <div className="bg-secondary rounded-2xl p-5 mb-8 border border-border">
                    <p className="text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-1">Requested by</p>
                    <p className="text-xl font-extrabold text-foreground">Demo User</p>
                  </div>

                  {/* Action buttons — only show if not yet acted */}
                  {!actionDone && request?.status === 'Confirmed' && (
                    <div className="flex flex-col gap-4">
                      <button
                        onClick={handleAccept}
                        className="btn-primary w-full py-5 text-xl font-extrabold min-h-[64px] flex items-center justify-center gap-3"
                      >
                        <span className="text-2xl">✓</span>
                        Accept Request
                      </button>
                      <button
                        onClick={handleDecline}
                        className="btn-outline w-full py-5 text-xl font-bold min-h-[64px] flex items-center justify-center gap-3"
                      >
                        Decline
                      </button>
                    </div>
                  )}

                  {/* Already acted */}
                  {(actionDone || request?.status !== 'Confirmed') && (
                    <div className="flex flex-col gap-4">
                      <Link
                        href="/"
                        className="btn-outline w-full py-5 text-xl font-bold inline-flex items-center justify-center gap-3 min-h-[64px]"
                      >
                        ← Back to Home
                      </Link>
                    </div>
                  )}
                </div>
              </div>
            </>
          )}

          {/* Reset Demo */}
          <div className="mt-12 text-center">
            <button
              onClick={() => setShowResetConfirm(true)}
              className="text-sm font-semibold text-muted-foreground hover:text-red-500 transition-colors underline underline-offset-2"
            >
              Reset Demo
            </button>
          </div>
        </div>
      </section>

      {/* Reset confirmation modal */}
      {showResetConfirm && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center px-4">
          <div className="bg-card rounded-4xl shadow-card border border-border p-8 max-w-sm w-full text-center animate-scale-in">
            <div className="text-5xl mb-4">⚠️</div>
            <h2 className="text-2xl font-extrabold text-foreground mb-3">Reset demo data?</h2>
            <p className="text-base text-muted-foreground font-medium mb-8">
              This will clear all saved requests and return the prototype to its initial state.
            </p>
            <div className="flex gap-4">
              <button
                onClick={() => setShowResetConfirm(false)}
                className="btn-outline flex-1 py-4 text-lg font-bold"
              >
                Cancel
              </button>
              <button
                onClick={handleResetConfirm}
                className="flex-1 py-4 text-lg font-bold rounded-2xl bg-red-500 hover:bg-red-600 text-white transition-colors"
              >
                Reset
              </button>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </main>
  );
}
