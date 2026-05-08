import React, { useId } from 'react';

export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  error?: string;
  helperText?: string;
  options: { value: string; label: string }[];
}

export const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
  ({ className = '', label, error, helperText, required, id: providedId, options, ...props }, ref) => {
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
        <div className="relative">
          <select
            id={id}
            ref={ref}
            className={`flex min-h-[44px] w-full appearance-none rounded-md border bg-transparent px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--color-primary))] disabled:cursor-not-allowed disabled:opacity-50 transition-colors ${
              hasError ? 'border-[hsl(var(--color-error))]' : 'border-[hsl(var(--color-border))]'
            } ${className}`}
            aria-invalid={hasError}
            aria-describedby={describedBy}
            required={required}
            {...props}
          >
            {options.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-[hsl(var(--color-text-muted))]">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="6 9 12 15 18 9"></polyline>
            </svg>
          </div>
        </div>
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
Select.displayName = 'Select';
