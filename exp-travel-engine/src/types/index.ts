import { z } from 'zod';

export const LocationSchema = z.object({
  lat: z.number(),
  lng: z.number(),
});

export const PlaceSchema = z.object({
  id: z.string(),
  name: z.string(),
  location: LocationSchema,
  address: z.string().optional(),
  rating: z.number().optional(),
  types: z.array(z.string()).optional(),
  photoUrl: z.string().optional(),
});

export const PreferenceSchema = z.object({
  origin: z.string().min(2, "Please enter an origin"),
  destination: z.string().min(2, "Please enter a destination"),
  startDate: z.string(), // ISO date string
  endDate: z.string(),   // ISO date string
  budget: z.enum(['low', 'medium', 'high']),
  interests: z.array(z.string()).min(1, "Select at least one interest"),
  accessibilityNeeds: z.array(z.string()).optional(),
});

export const ItineraryItemSchema = z.object({
  id: z.string(),
  place: PlaceSchema,
  startTime: z.string(), // ISO time or Date string
  endTime: z.string(),
  notes: z.string().optional(),
});

export const DayPlanSchema = z.object({
  date: z.string(), // ISO date string
  items: z.array(ItineraryItemSchema),
});

export const TripSchema = z.object({
  id: z.string(),
  preferences: PreferenceSchema,
  days: z.array(DayPlanSchema),
});

export type Location = z.infer<typeof LocationSchema>;
export type Place = z.infer<typeof PlaceSchema>;
export type Preferences = z.infer<typeof PreferenceSchema>;
export type ItineraryItem = z.infer<typeof ItineraryItemSchema>;
export type DayPlan = z.infer<typeof DayPlanSchema>;
export type Trip = z.infer<typeof TripSchema>;
