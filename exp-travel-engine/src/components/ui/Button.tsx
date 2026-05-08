import React from 'react';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className = '', variant = 'primary', size = 'md', isLoading = false, children, disabled, ...props }, ref) => {
    
    // Base styles + dynamic styles would go here based on variant/size
    // Keeping it simple and extensible for the design system
    const baseStyles = 'inline-flex items-center justify-center rounded-md font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none ring-offset-background';
    
    const variants = {
      primary: 'bg-[hsl(var(--color-primary))] text-white hover:bg-[hsl(var(--color-primary-dark))]',
      secondary: 'bg-[hsl(var(--color-background))] text-[hsl(var(--color-text))] border border-[hsl(var(--color-border))] hover:bg-[hsl(var(--color-surface-hover))]',
      ghost: 'hover:bg-[hsl(var(--color-surface-hover))] text-[hsl(var(--color-text))]',
      danger: 'bg-[hsl(var(--color-error))] text-white hover:bg-red-600',
      outline: 'border border-[hsl(var(--color-primary))] text-[hsl(var(--color-primary))] hover:bg-[hsla(var(--color-primary)/0.1)]'
    };

    const sizes = {
      sm: 'h-9 px-3 text-sm min-h-[44px]', // ensure min touch target
      md: 'h-10 py-2 px-4 min-h-[44px]',
      lg: 'h-11 px-8 min-h-[44px] text-lg'
    };

    return (
      <button
        ref={ref}
        className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
        disabled={disabled || isLoading}
        aria-busy={isLoading}
        {...props}
      >
        {isLoading && (
          <svg className="animate-spin -ml-1 mr-2 h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
        )}
        {children}
      </button>
    );
  }
);

Button.displayName = 'Button';
