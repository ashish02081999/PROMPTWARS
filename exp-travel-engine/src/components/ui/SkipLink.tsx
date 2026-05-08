import React from 'react';

export function SkipLink() {
  return (
    <a
      href="#main-content"
      className="sr-only focus:not-sr-only focus:absolute focus:z-[100] focus:top-4 focus:left-4 focus:px-4 focus:py-2 focus:bg-[hsl(var(--color-surface))] focus:text-[hsl(var(--color-primary))] focus:rounded-md focus:shadow-md focus:outline-none focus:ring-2 focus:ring-[hsl(var(--color-primary))]"
    >
      Skip to main content
    </a>
  );
}
