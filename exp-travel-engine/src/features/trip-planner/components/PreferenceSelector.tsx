import React from 'react';
import { useTrip } from '@/context/TripContext';
import { Interest, Pace } from '@/types/trip';

const INTEREST_OPTIONS: { value: Interest; label: string; icon: React.ReactNode }[] = [
  { value: 'Culture', label: 'Culture & Arts', icon: '🏛️' },
  { value: 'Adventure', label: 'Adventure', icon: '🏃' },
  { value: 'Food & Dining', label: 'Food & Dining', icon: '🍽️' },
  { value: 'Nature', label: 'Nature', icon: '🌲' },
  { value: 'Shopping', label: 'Shopping', icon: '🛍️' },
  { value: 'Nightlife', label: 'Nightlife', icon: '🍸' },
  { value: 'Relaxation', label: 'Relaxation', icon: '💆' },
  { value: 'History', label: 'History', icon: '📜' },
];

const PACE_OPTIONS: { value: Pace; label: string; description: string }[] = [
  { value: 'relaxed', label: 'Relaxed', description: 'Take it easy, max 1-2 activities per day' },
  { value: 'moderate', label: 'Moderate', description: 'Balanced schedule, 3-4 activities per day' },
  { value: 'packed', label: 'Packed', description: 'See everything, 5+ activities per day' },
];

export function PreferenceSelector() {
  const { config, dispatch } = useTrip();
  const { preferences } = config;

  const toggleInterest = (interest: Interest) => {
    const current = preferences.interests;
    const updated = current.includes(interest)
      ? current.filter(i => i !== interest)
      : [...current, interest];
      
    dispatch({
      type: 'SET_PREFERENCES',
      payload: { interests: updated }
    });
  };

  const setPace = (pace: Pace) => {
    dispatch({
      type: 'SET_PREFERENCES',
      payload: { pace }
    });
  };

  return (
    <div className="space-y-8">
      {/* Interests */}
      <div>
        <label className="text-base font-medium text-[hsl(var(--color-text))] mb-3 block">
          What are you interested in? (Select all that apply)
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {INTEREST_OPTIONS.map((option) => {
            const isSelected = preferences.interests.includes(option.value);
            return (
              <button
                key={option.value}
                type="button"
                onClick={() => toggleInterest(option.value)}
                className={`flex flex-col items-center justify-center p-4 rounded-xl border-2 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--color-primary))] focus-visible:ring-offset-2 ${
                  isSelected 
                    ? 'border-[hsl(var(--color-primary))] bg-[hsla(var(--color-primary)/0.1)] text-[hsl(var(--color-primary))]' 
                    : 'border-[hsl(var(--color-border))] bg-[hsl(var(--color-surface))] hover:border-[hsl(var(--color-border-hover))] text-[hsl(var(--color-text-muted))]'
                }`}
                aria-pressed={isSelected}
              >
                <span className="text-2xl mb-2" aria-hidden="true">{option.icon}</span>
                <span className="text-sm font-medium text-center">{option.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Pace */}
      <div>
        <label className="text-base font-medium text-[hsl(var(--color-text))] mb-3 block">
          How do you like to travel?
        </label>
        <div className="flex flex-col gap-3">
          {PACE_OPTIONS.map((option) => {
            const isSelected = preferences.pace === option.value;
            return (
              <label 
                key={option.value}
                className={`flex items-start p-4 rounded-xl border-2 cursor-pointer transition-all focus-within:ring-2 focus-within:ring-[hsl(var(--color-primary))] focus-within:ring-offset-2 ${
                  isSelected
                    ? 'border-[hsl(var(--color-primary))] bg-[hsla(var(--color-primary)/0.05)]'
                    : 'border-[hsl(var(--color-border))] bg-[hsl(var(--color-surface))] hover:border-[hsl(var(--color-border-hover))]'
                }`}
              >
                <input
                  type="radio"
                  name="pace"
                  value={option.value}
                  checked={isSelected}
                  onChange={() => setPace(option.value)}
                  className="sr-only"
                />
                <div className="flex-1">
                  <div className={`font-medium ${isSelected ? 'text-[hsl(var(--color-primary))]' : 'text-[hsl(var(--color-text))]'}`}>
                    {option.label}
                  </div>
                  <div className="text-sm text-[hsl(var(--color-text-muted))] mt-1">
                    {option.description}
                  </div>
                </div>
                <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center mt-0.5 ${
                  isSelected ? 'border-[hsl(var(--color-primary))]' : 'border-[hsl(var(--color-border))]'
                }`}>
                  {isSelected && <div className="w-2.5 h-2.5 rounded-full bg-[hsl(var(--color-primary))]" />}
                </div>
              </label>
            );
          })}
        </div>
      </div>

      {/* Accessibility */}
      <div>
        <label className="flex items-center gap-3 p-4 rounded-xl border border-[hsl(var(--color-border))] bg-[hsl(var(--color-surface))] cursor-pointer hover:bg-[hsl(var(--color-surface-hover))] transition-colors">
          <div className="relative flex items-center justify-center w-5 h-5">
            <input
              type="checkbox"
              checked={preferences.accessibilityNeeds}
              onChange={(e) => dispatch({
                type: 'SET_PREFERENCES',
                payload: { accessibilityNeeds: e.target.checked }
              })}
              className="peer sr-only"
            />
            <div className="w-5 h-5 border-2 border-[hsl(var(--color-border))] rounded peer-checked:bg-[hsl(var(--color-primary))] peer-checked:border-[hsl(var(--color-primary))] peer-focus-visible:ring-2 peer-focus-visible:ring-[hsl(var(--color-primary))] peer-focus-visible:ring-offset-2 transition-all"></div>
            <svg 
              className={`absolute w-3.5 h-3.5 text-white pointer-events-none ${preferences.accessibilityNeeds ? 'opacity-100' : 'opacity-0'}`} 
              xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"
            >
              <polyline points="20 6 9 17 4 12"></polyline>
            </svg>
          </div>
          <div>
            <div className="font-medium text-[hsl(var(--color-text))]">Require accessible venues</div>
            <div className="text-sm text-[hsl(var(--color-text-muted))]">Prioritize wheelchair-friendly locations and activities</div>
          </div>
        </label>
      </div>
    </div>
  );
}
