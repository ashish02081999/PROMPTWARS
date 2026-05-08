import React from 'react';
import { useTrip } from '@/context/TripContext';

export function TravelerCount() {
  const { config, dispatch } = useTrip();

  const handleDecrement = () => {
    if (config.preferences.travelerCount > 1) {
      dispatch({
        type: 'SET_PREFERENCES',
        payload: { travelerCount: config.preferences.travelerCount - 1 }
      });
    }
  };

  const handleIncrement = () => {
    if (config.preferences.travelerCount < 20) {
      dispatch({
        type: 'SET_PREFERENCES',
        payload: { travelerCount: config.preferences.travelerCount + 1 }
      });
    }
  };

  return (
    <div className="flex flex-col gap-2">
      <label className="text-sm font-medium text-[hsl(var(--color-text))]">Travelers</label>
      <div className="flex items-center gap-4 bg-[hsl(var(--color-background))] p-2 rounded-md border border-[hsl(var(--color-border))] w-fit">
        <button
          type="button"
          onClick={handleDecrement}
          disabled={config.preferences.travelerCount <= 1}
          className="h-8 w-8 rounded-md flex items-center justify-center text-[hsl(var(--color-text))] hover:bg-[hsl(var(--color-surface-hover))] disabled:opacity-50 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--color-primary))]"
          aria-label="Decrease travelers"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line></svg>
        </button>
        
        <span className="text-lg font-semibold w-8 text-center" aria-live="polite">
          {config.preferences.travelerCount}
        </span>
        
        <button
          type="button"
          onClick={handleIncrement}
          disabled={config.preferences.travelerCount >= 20}
          className="h-8 w-8 rounded-md flex items-center justify-center text-[hsl(var(--color-text))] hover:bg-[hsl(var(--color-surface-hover))] disabled:opacity-50 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--color-primary))]"
          aria-label="Increase travelers"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
        </button>
      </div>
    </div>
  );
}
