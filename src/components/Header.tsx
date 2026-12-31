'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import AppLogo from '@/components/ui/AppLogo';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menu on scroll
  useEffect(() => {
    if (!menuOpen) return;
    const handleScroll = () => setMenuOpen(false);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [menuOpen]);

  return (
    <>
      <nav
        className={`fixed top-0 w-full z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-white/95 backdrop-blur-md shadow-card border-b border-border'
            : 'bg-white/80 backdrop-blur-md'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <AppLogo size={140} />
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            <Link
              href="/"
              className="text-base font-600 text-muted-foreground hover:text-foreground transition-colors"
            >
              Home
            </Link>
            <Link
              href="/#how-it-works"
              className="text-base font-semibold text-muted-foreground hover:text-foreground transition-colors"
            >
              How It Works
            </Link>
            <Link
              href="/my-requests"
              className="text-base font-semibold text-muted-foreground hover:text-foreground transition-colors"
            >
              My Requests
            </Link>
            <Link
              href="/partner-login"
              className="text-base font-semibold text-muted-foreground hover:text-foreground transition-colors"
            >
              Partner Login
            </Link>
            <Link
              href="/#help"
              className="text-base font-semibold text-muted-foreground hover:text-foreground transition-colors"
            >
              Help
            </Link>
            <Link
              href="/help-request"
              className="btn-primary px-7 py-3 text-base font-bold inline-flex items-center gap-2"
            >
              Get Help
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </Link>
          </div>

          {/* Mobile Hamburger */}
          <button
            className="md:hidden flex flex-col gap-1.5 p-3 rounded-xl hover:bg-muted transition-colors"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          >
            <span
              className={`block w-6 h-0.5 bg-foreground rounded-full transition-all duration-300 ${
                menuOpen ? 'rotate-45 translate-y-2' : ''
              }`}
            />
            <span
              className={`block w-6 h-0.5 bg-foreground rounded-full transition-all duration-300 ${
                menuOpen ? 'opacity-0' : ''
              }`}
            />
            <span
              className={`block w-6 h-0.5 bg-foreground rounded-full transition-all duration-300 ${
                menuOpen ? '-rotate-45 -translate-y-2' : ''
              }`}
            />
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {menuOpen && (
        <div className="fixed inset-0 z-40 bg-white/95 backdrop-blur-md flex flex-col pt-24 px-6 gap-4 animate-fade-in md:hidden">
          {[
            { href: '/', label: 'Home' },
            { href: '/#how-it-works', label: 'How It Works' },
            { href: '/my-requests', label: 'My Requests' },
            { href: '/partner-login', label: 'Partner Login' },
            { href: '/#help', label: 'Help' },
          ]?.map((item) => (
            <Link
              key={item?.href}
              href={item?.href}
              onClick={() => setMenuOpen(false)}
              className="text-2xl font-bold text-foreground hover:text-primary transition-colors py-3 border-b border-border"
            >
              {item?.label}
            </Link>
          ))}
          <Link
            href="/help-request"
            onClick={() => setMenuOpen(false)}
            className="btn-primary px-8 py-5 text-xl font-bold text-center mt-4 inline-flex items-center justify-center gap-3"
          >
            Get Help Now
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      )}
    </>
  );
}