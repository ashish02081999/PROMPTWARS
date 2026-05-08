import React from 'react';
import Link from 'next/link';

export function Footer() {
  return (
    <footer className="w-full border-t border-[hsl(var(--color-border))] bg-[hsl(var(--color-surface))] py-8 text-[hsl(var(--color-text-muted))]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3 lg:grid-cols-4">
          <div className="space-y-4">
            <Link 
              href="/" 
              className="flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--color-primary))] rounded-md w-fit"
            >
              <div className="flex h-6 w-6 items-center justify-center rounded-md bg-[hsl(var(--color-primary))] text-white">
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
                </svg>
              </div>
              <span className="text-lg font-bold tracking-tight text-[hsl(var(--color-text))]">ExpEngine</span>
            </Link>
            <p className="text-sm">
              Your premium travel planning experience. Smart, dynamic, and tailored to your preferences.
            </p>
          </div>
          
          <div>
            <h3 className="mb-4 text-sm font-semibold text-[hsl(var(--color-text))]">Product</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/planner" className="hover:text-[hsl(var(--color-primary))] transition-colors">
                  Trip Planner
                </Link>
              </li>
              <li>
                <Link href="/explore" className="hover:text-[hsl(var(--color-primary))] transition-colors">
                  Explore Destinations
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="hover:text-[hsl(var(--color-primary))] transition-colors">
                  Pricing
                </Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="mb-4 text-sm font-semibold text-[hsl(var(--color-text))]">Resources</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/blog" className="hover:text-[hsl(var(--color-primary))] transition-colors">
                  Travel Blog
                </Link>
              </li>
              <li>
                <Link href="/guides" className="hover:text-[hsl(var(--color-primary))] transition-colors">
                  Destination Guides
                </Link>
              </li>
              <li>
                <Link href="/support" className="hover:text-[hsl(var(--color-primary))] transition-colors">
                  Help Center
                </Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="mb-4 text-sm font-semibold text-[hsl(var(--color-text))]">Legal</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/privacy" className="hover:text-[hsl(var(--color-primary))] transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-[hsl(var(--color-primary))] transition-colors">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/accessibility" className="hover:text-[hsl(var(--color-primary))] transition-colors">
                  Accessibility Statement
                </Link>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="mt-8 border-t border-[hsl(var(--color-border))] pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-[hsl(var(--color-text-muted))]">
            &copy; {new Date().getFullYear()} Exp Travel Engine. All rights reserved.
          </p>
          <div className="flex gap-4">
             {/* Social Links would go here */}
          </div>
        </div>
      </div>
    </footer>
  );
}
