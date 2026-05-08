'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useTrip } from '@/context/TripContext';
import { Button } from '@/components/ui/Button';
import { Card, CardContent } from '@/components/ui/Card';
import { DateRangePicker } from './DateRangePicker';
import { TravelerCount } from './TravelerCount';
import { PreferenceSelector } from './PreferenceSelector';
import { BudgetSlider } from './BudgetSlider';
// import { PlaceSearch } from '@/features/map/components/PlaceSearch';

const STEPS = [
  { id: 1, title: 'Destination' },
  { id: 2, title: 'Dates & Travelers' },
  { id: 3, title: 'Preferences' },
  { id: 4, title: 'Budget' },
];

export function TripWizard() {
  const [currentStep, setCurrentStep] = useState(1);
  const [isGenerating, setIsGenerating] = useState(false);
  const { config, dispatch, isComplete } = useTrip();
  const router = useRouter();

  const handleNext = () => {
    if (currentStep < STEPS.length) {
      setCurrentStep(prev => prev + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      handleGenerate();
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(prev => prev - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleGenerate = async () => {
    setIsGenerating(true);
    // Simulate API delay for generation
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // In a real app, we'd save the trip to DB here and get the ID
    const tripId = config.id || crypto.randomUUID();
    router.push(`/itinerary/${tripId}`);
  };

  // Mock destination search for now
  const handleDestinationMock = () => {
    dispatch({
      type: 'SET_DESTINATION',
      payload: { id: 'l1', name: 'Paris, France', lat: 48.8566, lng: 2.3522 }
    });
  };

  const isStepValid = () => {
    switch (currentStep) {
      case 1:
        return !!config.destination;
      case 2:
        return !!(config.dates.start && config.dates.end);
      case 3:
        return config.preferences.interests.length > 0;
      case 4:
        return true; // Budget always has a default
      default:
        return false;
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto flex flex-col gap-8">
      {/* Progress Indicator */}
      <div className="flex items-center justify-between relative mb-8">
        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-1 bg-[hsl(var(--color-border))] z-0 rounded-full" />
        <div 
          className="absolute left-0 top-1/2 -translate-y-1/2 h-1 bg-[hsl(var(--color-primary))] z-0 transition-all duration-500 ease-in-out rounded-full" 
          style={{ width: `${((currentStep - 1) / (STEPS.length - 1)) * 100}%` }}
        />
        
        {STEPS.map((step) => (
          <div key={step.id} className="relative z-10 flex flex-col items-center gap-2">
            <div 
              className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-colors duration-300 ${
                currentStep > step.id 
                  ? 'bg-[hsl(var(--color-primary))] text-white' 
                  : currentStep === step.id
                    ? 'bg-[hsl(var(--color-primary))] text-white ring-4 ring-[hsla(var(--color-primary)/0.2)]'
                    : 'bg-[hsl(var(--color-surface))] border-2 border-[hsl(var(--color-border))] text-[hsl(var(--color-text-muted))]'
              }`}
            >
              {currentStep > step.id ? (
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
              ) : (
                step.id
              )}
            </div>
            <span className={`text-sm hidden sm:block font-medium ${currentStep >= step.id ? 'text-[hsl(var(--color-text))]' : 'text-[hsl(var(--color-text-muted))]'}`}>
              {step.title}
            </span>
          </div>
        ))}
      </div>

      {/* Main Content Area */}
      <Card className="min-h-[400px] flex flex-col" glass>
        <div className="p-8 border-b border-[hsl(var(--color-border))]">
          <h2 className="text-2xl font-bold text-[hsl(var(--color-text))]">
            {STEPS[currentStep - 1].title}
          </h2>
        </div>
        
        <CardContent className="flex-1 p-8">
          <div className="animate-in fade-in slide-in-from-right-4 duration-300 fill-mode-both" key={currentStep}>
            
            {/* Step 1: Destination */}
            {currentStep === 1 && (
              <div className="space-y-6 max-w-2xl">
                <p className="text-[hsl(var(--color-text-muted))] mb-4">Where would you like to go?</p>
                {/* <PlaceSearch /> */}
                <div className="flex flex-col gap-4">
                  <div className="p-4 border-2 border-dashed border-[hsl(var(--color-border))] rounded-xl text-center">
                    <p className="text-sm text-[hsl(var(--color-text-muted))] mb-4">Google Places API integration placeholder.</p>
                    <Button onClick={handleDestinationMock} variant={config.destination ? "primary" : "secondary"}>
                      {config.destination ? `Selected: ${config.destination.name}` : 'Click to Select "Paris, France"'}
                    </Button>
                  </div>
                </div>
              </div>
            )}

            {/* Step 2: Dates & Travelers */}
            {currentStep === 2 && (
              <div className="space-y-10 max-w-2xl">
                <div>
                  <h3 className="text-lg font-medium mb-4">When are you traveling?</h3>
                  <DateRangePicker />
                </div>
                
                <hr className="border-[hsl(var(--color-border))]" />
                
                <div>
                  <h3 className="text-lg font-medium mb-4">Who is traveling?</h3>
                  <div className="flex flex-col sm:flex-row gap-8">
                    <TravelerCount />
                    
                    <div className="flex flex-col gap-2">
                      <label className="text-sm font-medium text-[hsl(var(--color-text))]">Trip Type</label>
                      <select 
                        value={config.preferences.tripType}
                        onChange={(e) => dispatch({ type: 'SET_PREFERENCES', payload: { tripType: e.target.value as any } })}
                        className="flex h-10 w-full sm:w-48 rounded-md border border-[hsl(var(--color-border))] bg-[hsl(var(--color-surface))] px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--color-primary))]"
                      >
                        <option value="solo">Solo</option>
                        <option value="couple">Couple</option>
                        <option value="family">Family</option>
                        <option value="group">Group of Friends</option>
                      </select>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Step 3: Preferences */}
            {currentStep === 3 && (
              <PreferenceSelector />
            )}

            {/* Step 4: Budget */}
            {currentStep === 4 && (
              <BudgetSlider />
            )}

          </div>
        </CardContent>
        
        {/* Navigation Footer */}
        <div className="p-6 bg-[hsl(var(--color-surface-hover))]/50 border-t border-[hsl(var(--color-border))] flex items-center justify-between rounded-b-xl">
          <Button 
            variant="ghost" 
            onClick={handleBack} 
            disabled={currentStep === 1 || isGenerating}
            className="flex items-center gap-2"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
            Back
          </Button>
          
          <Button 
            variant="primary" 
            onClick={handleNext} 
            disabled={!isStepValid() || isGenerating}
            isLoading={isGenerating}
            className="flex items-center gap-2 min-w-[120px]"
          >
            {currentStep === STEPS.length ? 'Generate Itinerary' : 'Next'}
            {currentStep < STEPS.length && (
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            )}
          </Button>
        </div>
      </Card>
    </div>
  );
}
