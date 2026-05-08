import React, { useId } from 'react';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  helperText?: string;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className = '', label, error, helperText, required, id: providedId, ...props }, ref) => {
    const generatedId = useId();
    const id = providedId || generatedId;
    const descriptionId = `${id}-description`;
    const errorId = `${id}-error`;

    const hasError = !!error;
    const describedBy = [
      helperText ? descriptionId : null,
      hasError ? errorId : null
    ].filter(Boolean).join(' ') || undefined;

    return (
      <div className="flex flex-col gap-1.5 w-full">
        <label 
          htmlFor={id} 
          className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 text-[hsl(var(--color-text))]"
        >
          {label} {required && <span className="text-[hsl(var(--color-error))]" aria-hidden="true">*</span>}
        </label>
        <input
          id={id}
          ref={ref}
          className={`flex min-h-[44px] w-full rounded-md border bg-transparent px-3 py-2 text-sm placeholder:text-[hsl(var(--color-text-muted))] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--color-primary))] disabled:cursor-not-allowed disabled:opacity-50 transition-colors ${
            hasError ? 'border-[hsl(var(--color-error))]' : 'border-[hsl(var(--color-border))]'
          } ${className}`}
          aria-invalid={hasError}
          aria-describedby={describedBy}
          required={required}
          {...props}
        />
        {helperText && !hasError && (
          <p id={descriptionId} className="text-sm text-[hsl(var(--color-text-muted))]">
            {helperText}
          </p>
        )}
        {hasError && (
          <p id={errorId} className="text-sm font-medium text-[hsl(var(--color-error))]" role="alert">
            {error}
          </p>
        )}
      </div>
    );
  }
);
Input.displayName = 'Input';
