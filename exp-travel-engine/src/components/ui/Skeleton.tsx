import React from 'react';

export function Skeleton({
  className = '',
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={`animate-pulse rounded-md bg-[hsl(var(--color-border))] ${className}`}
      aria-hidden="true"
      {...props}
    />
  )
}
