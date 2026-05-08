import { TripConfig, DayItinerary, Activity, Location } from '@/types/trip';

// Mock database of activities for the demo
const MOCK_ACTIVITIES: Activity[] = [
  { id: 'a1', title: 'Louvre Museum', description: 'World\'s largest art museum', location: { id: 'l1', name: 'Louvre', lat: 48.8606, lng: 2.3376 }, durationMinutes: 180, estimatedCost: 20, category: 'Culture', rating: 4.8 },
  { id: 'a2', title: 'Eiffel Tower', description: 'Iconic wrought-iron lattice tower', location: { id: 'l2', name: 'Eiffel Tower', lat: 48.8584, lng: 2.2945 }, durationMinutes: 120, estimatedCost: 30, category: 'Culture', rating: 4.7 },
  { id: 'a3', title: 'Seine River Cruise', description: 'Sightseeing cruise along the Seine', location: { id: 'l3', name: 'Seine', lat: 48.8566, lng: 2.3522 }, durationMinutes: 90, estimatedCost: 15, category: 'Relaxation', rating: 4.5 },
  { id: 'a4', title: 'Montmartre Tour', description: 'Walking tour of the historic district', location: { id: 'l4', name: 'Montmartre', lat: 48.8867, lng: 2.3331 }, durationMinutes: 150, estimatedCost: 0, category: 'History', rating: 4.6 },
  { id: 'a5', title: 'Local Food Market', description: 'Tasting local cheese and wine', location: { id: 'l5', name: 'Le Marais', lat: 48.8575, lng: 2.3588 }, durationMinutes: 120, estimatedCost: 50, category: 'Food & Dining', rating: 4.9 },
  { id: 'a6', title: 'Versailles Palace', description: 'Opulent royal chateau', location: { id: 'l6', name: 'Versailles', lat: 48.8049, lng: 2.1204 }, durationMinutes: 240, estimatedCost: 40, category: 'History', rating: 4.8 },
  { id: 'a7', title: 'Catacombs of Paris', description: 'Underground ossuaries', location: { id: 'l7', name: 'Catacombs', lat: 48.8338, lng: 2.3324 }, durationMinutes: 90, estimatedCost: 25, category: 'History', rating: 4.6 },
  { id: 'a8', title: 'Shopping at Champs-Élysées', description: 'Luxury shopping avenue', location: { id: 'l8', name: 'Champs-Élysées', lat: 48.8698, lng: 2.3075 }, durationMinutes: 180, estimatedCost: 200, category: 'Shopping', rating: 4.4 },
];

/**
 * Optimizes an itinerary based on user constraints
 */
export function generateOptimizedItinerary(config: TripConfig): DayItinerary[] {
  if (!config.dates.start || !config.dates.end || !config.destination) {
    return [];
  }

  const startDate = new Date(config.dates.start);
  const endDate = new Date(config.dates.end);
  const diffTime = Math.abs(endDate.getTime() - startDate.getTime());
  const numDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;

  const { pace, interests, budget } = config.preferences;
  
  // Determine activities per day based on pace
  let activitiesPerDay = 3;
  if (pace === 'relaxed') activitiesPerDay = 2;
  if (pace === 'packed') activitiesPerDay = 5;

  // Filter and score activities
  let availableActivities = MOCK_ACTIVITIES.map(activity => {
    let score = 0;
    // Boost score if it matches user interests
    if (interests.includes(activity.category)) {
      score += 10;
    }
    // Add rating to score
    if (activity.rating) {
      score += activity.rating;
    }
    return { ...activity, score };
  });

  // Sort by score descending
  availableActivities.sort((a, b) => b.score - a.score);

  const itinerary: DayItinerary[] = [];
  let currentActivityIndex = 0;

  // Allocate activities to days
  for (let i = 0; i < numDays; i++) {
    const currentDate = new Date(startDate);
    currentDate.setDate(startDate.getDate() + i);

    const dailyActivities: Activity[] = [];
    let currentHour = 9; // Start day at 9 AM

    for (let j = 0; j < activitiesPerDay; j++) {
      if (currentActivityIndex < availableActivities.length) {
        const activity = availableActivities[currentActivityIndex];
        
        // Simple time slot assignment
        const startHour = Math.floor(currentHour);
        const startMin = Math.round((currentHour - startHour) * 60);
        const startStr = `${startHour.toString().padStart(2, '0')}:${startMin.toString().padStart(2, '0')}`;
        
        currentHour += activity.durationMinutes / 60;
        
        const endHour = Math.floor(currentHour);
        const endMin = Math.round((currentHour - endHour) * 60);
        const endStr = `${endHour.toString().padStart(2, '0')}:${endMin.toString().padStart(2, '0')}`;

        // Add travel buffer
        currentHour += 0.5; // 30 mins travel time

        dailyActivities.push({
          ...activity,
          timeSlot: { start: startStr, end: endStr }
        });
        
        currentActivityIndex++;
      }
    }

    itinerary.push({
      id: `day-${i + 1}`,
      date: currentDate.toISOString(),
      activities: dailyActivities,
    });
  }

  return itinerary;
}
