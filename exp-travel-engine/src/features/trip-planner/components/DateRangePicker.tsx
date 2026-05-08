import React, { useId } from 'react';
import { useTrip } from '@/context/TripContext';
import { calculateDays } from '@/lib/utils';

export function DateRangePicker() {
  const { config, dispatch } = useTrip();
  const { start, end } = config.dates;
  const startId = useId();
  const endId = useId();

  const handleStartChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newStart = e.target.value;
    // Reset end date if it's before the new start date
    let newEnd = end;
    if (newStart && end && new Date(newStart) > new Date(end)) {
      newEnd = null;
    }
    
    dispatch({
      type: 'SET_DATES',
      payload: { start: newStart || null, end: newEnd }
    });
  };

  const handleEndChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    dispatch({
      type: 'SET_DATES',
      payload: { start, end: e.target.value || null }
    });
  };

  // Get today's date in YYYY-MM-DD format for min attributes
  const today = new Date().toISOString().split('T')[0];

  const totalDays = calculateDays(start, end);

  return (
    <div className="flex flex-col gap-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="flex flex-col gap-1.5">
          <label htmlFor={startId} className="text-sm font-medium text-[hsl(var(--color-text))]">
            Start Date
          </label>
          <input
            id={startId}
            type="date"
            min={today}
            value={start || ''}
            onChange={handleStartChange}
            className="flex h-10 w-full rounded-md border border-[hsl(var(--color-border))] bg-[hsl(var(--color-surface))] px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--color-primary))]"
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor={endId} className="text-sm font-medium text-[hsl(var(--color-text))]">
            End Date
          </label>
          <input
            id={endId}
            type="date"
            min={start || today}
            value={end || ''}
            disabled={!start}
            onChange={handleEndChange}
            className="flex h-10 w-full rounded-md border border-[hsl(var(--color-border))] bg-[hsl(var(--color-surface))] px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--color-primary))] disabled:opacity-50 disabled:cursor-not-allowed"
          />
        </div>
      </div>
      
      {totalDays > 0 && (
        <div className="text-sm text-[hsl(var(--color-text-muted))] flex items-center gap-2">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
          Trip duration: <span className="font-semibold text-[hsl(var(--color-text))]">{totalDays} days</span>
        </div>
      )}
    </div>
  );
}
