'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import AppLogo from '@/components/ui/AppLogo';

export default function PartnerLoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    // Simulate a brief loading state
    setTimeout(() => {
      if (username === 'admin' && password === 'admin') {
        // Store partner session in sessionStorage
        sessionStorage.setItem('partner_logged_in', 'true');
        sessionStorage.setItem('partner_name', 'Admin');
        router.push('/partner-dashboard');
      } else {
        setError('Please check your username and password.');
        setLoading(false);
      }
    }, 800);
  };

  return (
    <main className="min-h-screen bg-background overflow-x-hidden">
      <Header />

      <section className="pt-32 pb-20 min-h-screen relative overflow-hidden flex items-center">
        {/* Background blobs */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] blob-primary opacity-30 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] blob-accent opacity-20 pointer-events-none" />

        <div className="max-w-md mx-auto px-4 sm:px-6 w-full relative z-10">
          {/* Logo & heading */}
          <div className="text-center mb-10">
            <div className="flex items-center justify-center gap-3 mb-6">
              <AppLogo size={160} />
            </div>
            <h1 className="text-4xl font-extrabold text-foreground mb-3">Partner Login</h1>
            <p className="text-xl text-muted-foreground font-medium">Help seniors. Make a difference.</p>
          </div>

          {/* Login card */}
          <div className="bg-card rounded-4xl shadow-card border border-border p-8 sm:p-10">
            <form onSubmit={handleLogin} className="flex flex-col gap-6">
              {/* Username */}
              <div className="flex flex-col gap-2">
                <label htmlFor="username" className="text-lg font-bold text-foreground">
                  Username
                </label>
                <input
                  id="username"
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Enter your username"
                  required
                  autoComplete="username"
                  className="w-full px-5 py-4 text-lg rounded-2xl border-2 border-border bg-background text-foreground font-semibold focus:outline-none focus:border-primary transition-colors placeholder:text-muted-foreground/60"
                />
              </div>

              {/* Password */}
              <div className="flex flex-col gap-2">
                <label htmlFor="password" className="text-lg font-bold text-foreground">
                  Password
                </label>
                <input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  required
                  autoComplete="current-password"
                  className="w-full px-5 py-4 text-lg rounded-2xl border-2 border-border bg-background text-foreground font-semibold focus:outline-none focus:border-primary transition-colors placeholder:text-muted-foreground/60"
                />
              </div>

              {/* Error message */}
              {error && (
                <div className="bg-red-50 border border-red-200 rounded-2xl px-5 py-4 flex items-center gap-3">
                  <span className="text-2xl">⚠️</span>
                  <p className="text-base font-semibold text-red-700">{error}</p>
                </div>
              )}

              {/* Submit */}
              <button
                type="submit"
                disabled={loading}
                className="btn-primary w-full py-5 text-xl font-extrabold min-h-[64px] flex items-center justify-center gap-3 disabled:opacity-70"
              >
                {loading ? (
                  <>
                    <div className="w-6 h-6 border-3 border-white border-t-transparent rounded-full animate-spin-slow" />
                    Logging in…
                  </>
                ) : (
                  'Log In'
                )}
              </button>
            </form>

            {/* Demo hint */}
            <div className="mt-6 p-4 bg-secondary rounded-2xl border border-border text-center">
              <p className="text-sm font-semibold text-muted-foreground">
                Demo credentials: <span className="text-primary font-bold">admin / admin</span>
              </p>
            </div>
          </div>

          <div className="text-center mt-6">
            <Link href="/" className="text-base font-semibold text-muted-foreground hover:text-foreground transition-colors">
              ← Back to Home
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
