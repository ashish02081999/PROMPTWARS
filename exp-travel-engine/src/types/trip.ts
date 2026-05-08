export type TripType = 'solo' | 'couple' | 'family' | 'group';

export type Pace = 'relaxed' | 'moderate' | 'packed';

export type Interest = 
  | 'Culture' 
  | 'Adventure' 
  | 'Food & Dining' 
  | 'Nature' 
  | 'Shopping' 
  | 'Nightlife' 
  | 'Relaxation' 
  | 'History';

export interface Location {
  id: string;
  name: string;
  lat: number;
  lng: number;
  formattedAddress?: string;
  placeId?: string;
}

export interface Preferences {
  tripType: TripType;
  travelerCount: number;
  interests: Interest[];
  pace: Pace;
  accessibilityNeeds: boolean;
  specialRequirements: string;
  budget: number;
  currency: string;
}

export interface DateRange {
  start: string | null; // ISO Date string
  end: string | null;   // ISO Date string
}

export interface TripConfig {
  id: string;
  destination: Location | null;
  dates: DateRange;
  preferences: Preferences;
}

export interface Activity {
  id: string;
  title: string;
  description: string;
  location: Location;
  durationMinutes: number;
  estimatedCost: number;
  category: Interest;
  rating?: number;
  imageUrl?: string;
  timeSlot?: {
    start: string; // HH:mm format
    end: string;
  };
}

export interface DayItinerary {
  id: string;
  date: string; // ISO Date string
  activities: Activity[];
}

export interface TripItinerary {
  id: string;
  tripConfigId: string;
  days: DayItinerary[];
  totalCost: number;
}
