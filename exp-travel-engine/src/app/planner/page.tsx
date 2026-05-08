import { TripWizard } from "@/features/trip-planner/components/TripWizard";

export default function PlannerPage() {
  return (
    <div className="flex flex-col flex-1 w-full bg-[hsl(var(--color-background))]">
      <div className="container mx-auto px-4 py-12 md:py-20 flex-1 flex flex-col">
        <div className="text-center mb-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <h1 className="text-3xl md:text-5xl font-bold mb-4 tracking-tight">Design Your Perfect Trip</h1>
          <p className="text-[hsl(var(--color-text-muted))] max-w-2xl mx-auto text-lg">
            Tell us about your travel style, and our AI will build a personalized, optimized itinerary just for you.
          </p>
        </div>
        
        <div className="flex-1 flex flex-col w-full items-center">
          <TripWizard />
        </div>
      </div>
    </div>
  );
}
