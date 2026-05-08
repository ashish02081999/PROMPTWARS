'use client';

import React, { createContext, useContext, useReducer, ReactNode } from 'react';
import { TripConfig, Location, DateRange, Preferences, Interest, Pace, TripType } from '@/types/trip';

// Initial state
const initialPreferences: Preferences = {
  tripType: 'couple',
  travelerCount: 2,
  interests: ['Culture', 'Food & Dining'],
  pace: 'moderate',
  accessibilityNeeds: false,
  specialRequirements: '',
  budget: 2000,
  currency: 'USD'
};

const initialTripConfig: TripConfig = {
  id: '',
  destination: null,
  dates: { start: null, end: null },
  preferences: initialPreferences,
};

// Actions
type Action =
  | { type: 'SET_DESTINATION'; payload: Location | null }
  | { type: 'SET_DATES'; payload: DateRange }
  | { type: 'SET_PREFERENCES'; payload: Partial<Preferences> }
  | { type: 'RESET_TRIP' }
  | { type: 'LOAD_TRIP'; payload: TripConfig };

// Reducer
function tripReducer(state: TripConfig, action: Action): TripConfig {
  switch (action.type) {
    case 'SET_DESTINATION':
      return { ...state, destination: action.payload };
    case 'SET_DATES':
      return { ...state, dates: action.payload };
    case 'SET_PREFERENCES':
      return { 
        ...state, 
        preferences: { ...state.preferences, ...action.payload } 
      };
    case 'RESET_TRIP':
      return { ...initialTripConfig, id: crypto.randomUUID() };
    case 'LOAD_TRIP':
      return action.payload;
    default:
      return state;
  }
}

// Context
interface TripContextType {
  config: TripConfig;
  dispatch: React.Dispatch<Action>;
  isComplete: boolean;
}

const TripContext = createContext<TripContextType | undefined>(undefined);

export function TripProvider({ children }: { children: ReactNode }) {
  const [config, dispatch] = useReducer(tripReducer, { 
    ...initialTripConfig, 
    id: typeof crypto !== 'undefined' ? crypto.randomUUID() : 'temp-id' 
  });

  // Check if all required config is present to generate an itinerary
  const isComplete = Boolean(
    config.destination && 
    config.dates.start && 
    config.dates.end && 
    config.preferences.interests.length > 0
  );

  return (
    <TripContext.Provider value={{ config, dispatch, isComplete }}>
      {children}
    </TripContext.Provider>
  );
}

export function useTrip() {
  const context = useContext(TripContext);
  if (context === undefined) {
    throw new Error('useTrip must be used within a TripProvider');
  }
  return context;
}
