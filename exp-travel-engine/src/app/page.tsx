import Link from "next/link";
import { Button } from "@/components/ui/Button";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 w-full relative">
      {/* Hero Section */}
      <section className="relative flex-1 flex flex-col items-center justify-center min-h-[80vh] px-4 py-20 overflow-hidden text-center">
        {/* Background Gradients */}
        <div className="absolute inset-0 z-0 bg-[hsl(var(--color-background))]">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-[hsla(var(--color-primary)/0.2)] blur-[100px] animate-pulse" style={{ animationDuration: '8s' }} />
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-[hsla(var(--color-accent)/0.15)] blur-[100px] animate-pulse" style={{ animationDuration: '10s' }} />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center gap-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[hsla(var(--color-primary)/0.1)] border border-[hsla(var(--color-primary)/0.2)] text-[hsl(var(--color-primary))] text-sm font-medium mb-4 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <span className="flex h-2 w-2 rounded-full bg-[hsl(var(--color-primary))] animate-pulse"></span>
            ExpEngine v1.0 is Live
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-[hsl(var(--color-text))] animate-in fade-in slide-in-from-bottom-6 duration-700 delay-150 fill-mode-both">
            Plan Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-[hsl(var(--color-primary))] to-[hsl(var(--color-accent))]">Perfect Journey</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-[hsl(var(--color-text-muted))] max-w-2xl leading-relaxed animate-in fade-in slide-in-from-bottom-6 duration-700 delay-300 fill-mode-both">
            AI-powered itinerary optimization, dynamic constraint handling, and real-time updates for the modern traveler.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 mt-8 animate-in fade-in slide-in-from-bottom-6 duration-700 delay-500 fill-mode-both">
            <Link href="/planner" tabIndex={-1}>
              <Button size="lg" className="w-full sm:w-auto h-14 px-8 text-lg shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all">
                Start Planning Free
              </Button>
            </Link>
            <Link href="/explore" tabIndex={-1}>
              <Button variant="secondary" size="lg" className="w-full sm:w-auto h-14 px-8 text-lg">
                Explore Destinations
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-[hsl(var(--color-surface))] relative z-10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">A New Standard in Travel</h2>
            <p className="text-[hsl(var(--color-text-muted))] max-w-2xl mx-auto">
              Everything you need to plan, organize, and experience your next adventure, built to the highest enterprise standards.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="glass p-8 rounded-2xl flex flex-col gap-4 hover:-translate-y-1 transition-transform duration-300">
              <div className="h-12 w-12 rounded-xl bg-[hsla(var(--color-primary)/0.1)] flex items-center justify-center text-[hsl(var(--color-primary))] mb-2">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 9.36l-7.1 7.1a1 1 0 0 1-1.4 0l-2.8-2.8a1 1 0 0 1 0-1.4l7.1-7.1a6 6 0 0 1 9.36-7.94l-3.77 3.77a1 1 0 0 0 0 1.4z"></path></svg>
              </div>
              <h3 className="text-xl font-semibold">Smart Planning</h3>
              <p className="text-[hsl(var(--color-text-muted))]">
                Our dynamic constraint engine optimizes your itinerary based on time, budget, and geographic proximity.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="glass p-8 rounded-2xl flex flex-col gap-4 hover:-translate-y-1 transition-transform duration-300">
              <div className="h-12 w-12 rounded-xl bg-[hsla(var(--color-accent)/0.1)] flex items-center justify-center text-[hsl(var(--color-accent))] mb-2">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg>
              </div>
              <h3 className="text-xl font-semibold">Real-Time Updates</h3>
              <p className="text-[hsl(var(--color-text-muted))]">
                Instantly recalculates travel times and updates recommendations when you drag-and-drop activities.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="glass p-8 rounded-2xl flex flex-col gap-4 hover:-translate-y-1 transition-transform duration-300">
              <div className="h-12 w-12 rounded-xl bg-[hsla(var(--color-success)/0.1)] flex items-center justify-center text-[hsl(var(--color-success))] mb-2">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
              </div>
              <h3 className="text-xl font-semibold">Personalized</h3>
              <p className="text-[hsl(var(--color-text-muted))]">
                Tailored to your specific interests, party size, pace preference, and accessibility requirements.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
