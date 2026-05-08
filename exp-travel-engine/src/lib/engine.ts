import { Preferences, Trip, DayPlan, ItineraryItem, Place } from '../types';

/**
 * Mock data for places
 */
const mockPlaces: Record<string, Place[]> = {
  museums: [
    { id: 'p1', name: 'National Museum', location: { lat: 40.7128, lng: -74.0060 }, types: ['museum'], rating: 4.8 },
    { id: 'p2', name: 'Modern Art Gallery', location: { lat: 40.7138, lng: -74.0050 }, types: ['museum'], rating: 4.5 },
  ],
  food: [
    { id: 'p3', name: 'Local Eats Bistro', location: { lat: 40.7148, lng: -74.0040 }, types: ['restaurant'], rating: 4.6 },
    { id: 'p4', name: 'Gourmet Kitchen', location: { lat: 40.7158, lng: -74.0030 }, types: ['restaurant'], rating: 4.9 },
  ],
  parks: [
    { id: 'p5', name: 'City Central Park', location: { lat: 40.7168, lng: -74.0020 }, types: ['park'], rating: 4.7 },
  ],
};

/**
 * Dynamic trip planning engine mock
 * In a real application, this would call Google Places API, OpenAI for logic mapping, or a custom algorithm.
 */
export async function generateTrip(preferences: Preferences): Promise<Trip> {
  // Simulate network delay and processing time
  await new Promise(resolve => setTimeout(resolve, 1500));

  const start = new Date(preferences.startDate);
  const end = new Date(preferences.endDate);
  const daysDiff = Math.ceil((end.getTime() - start.getTime()) / (1000 * 3600 * 24)) + 1;
  const numDays = Math.max(1, Math.min(daysDiff, 7)); // limit to 7 days for mock

  const days: DayPlan[] = [];

  for (let i = 0; i < numDays; i++) {
    const currentDate = new Date(start);
    currentDate.setDate(currentDate.getDate() + i);
    
    const items: ItineraryItem[] = [];
    
    // Morning activity (10:00 - 12:30)
    let morningPlace = mockPlaces.museums[i % mockPlaces.museums.length];
    if (preferences.interests.includes('outdoors')) {
        morningPlace = mockPlaces.parks[0];
    }
    
    items.push({
      id: `m-${i}`,
      place: morningPlace,
      startTime: '10:00',
      endTime: '12:30',
      notes: 'Morning exploration',
    });

    // Lunch (13:00 - 14:00)
    items.push({
      id: `l-${i}`,
      place: mockPlaces.food[0],
      startTime: '13:00',
      endTime: '14:00',
      notes: 'Lunch break based on budget',
    });

    // Afternoon activity (14:30 - 17:00)
    const afternoonPlace = mockPlaces.museums[(i + 1) % mockPlaces.museums.length];
    items.push({
      id: `a-${i}`,
      place: afternoonPlace,
      startTime: '14:30',
      endTime: '17:00',
      notes: 'Afternoon activity',
    });
    
    // Dinner (18:30 - 20:00)
    items.push({
      id: `d-${i}`,
      place: mockPlaces.food[1],
      startTime: '18:30',
      endTime: '20:00',
      notes: 'Dinner reservations recommended',
    });

    days.push({
      date: currentDate.toISOString(),
      items,
    });
  }

  return {
    id: `trip-${Date.now()}`,
    preferences,
    days,
  };
}
