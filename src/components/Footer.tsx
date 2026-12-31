import React from 'react';
import Link from 'next/link';
import AppLogo from '@/components/ui/AppLogo';

export default function Footer() {
  return (
    <footer className="border-t border-border bg-white py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-6">
        {/* Logo + Brand */}
        <Link href="/" className="flex items-center gap-3">
          <AppLogo size={120} />
        </Link>

        {/* Links */}
        <div className="flex items-center gap-6 flex-wrap justify-center">
          <Link href="/" className="text-sm font-semibold text-muted-foreground hover:text-foreground transition-colors min-h-[44px] flex items-center">
            Home
          </Link>
          <Link href="/#how-it-works" className="text-sm font-semibold text-muted-foreground hover:text-foreground transition-colors min-h-[44px] flex items-center">
            How It Works
          </Link>
          <Link href="/help-request" className="text-sm font-semibold text-muted-foreground hover:text-foreground transition-colors min-h-[44px] flex items-center">
            Get Help
          </Link>
          <Link href="#" className="text-sm font-semibold text-muted-foreground hover:text-foreground transition-colors min-h-[44px] flex items-center">
            Privacy
          </Link>
          <Link href="#" className="text-sm font-semibold text-muted-foreground hover:text-foreground transition-colors min-h-[44px] flex items-center">
            Terms
          </Link>
        </div>

        {/* Copyright */}
        <p className="text-sm text-muted-foreground font-medium">
          © 2026 oneclick.ai
        </p>
      </div>
    </footer>
  );
}