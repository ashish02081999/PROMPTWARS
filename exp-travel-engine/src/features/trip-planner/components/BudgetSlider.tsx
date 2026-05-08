import React, { useId } from 'react';
import { useTrip } from '@/context/TripContext';

export function BudgetSlider() {
  const { config, dispatch } = useTrip();
  const { budget, currency, travelerCount } = config.preferences;
  const id = useId();

  const handleBudgetChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    dispatch({
      type: 'SET_PREFERENCES',
      payload: { budget: parseInt(e.target.value, 10) }
    });
  };

  const handleCurrencyChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    dispatch({
      type: 'SET_PREFERENCES',
      payload: { currency: e.target.value }
    });
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currency,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  // Calculate estimated breakdown (dummy logic for visual)
  const breakdown = {
    accommodation: budget * 0.4,
    food: budget * 0.25,
    activities: budget * 0.2,
    transport: budget * 0.15,
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row gap-4 items-end">
        <div className="flex-1 w-full">
          <div className="flex justify-between items-end mb-4">
            <label htmlFor={`budget-${id}`} className="text-base font-medium text-[hsl(var(--color-text))]">
              Total Trip Budget
            </label>
            <span className="text-2xl font-bold text-[hsl(var(--color-primary))]">
              {formatCurrency(budget)}
            </span>
          </div>
          <input
            id={`budget-${id}`}
            type="range"
            min="500"
            max="20000"
            step="100"
            value={budget}
            onChange={handleBudgetChange}
            className="w-full h-2 bg-[hsl(var(--color-border))] rounded-lg appearance-none cursor-pointer accent-[hsl(var(--color-primary))] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--color-primary))] focus-visible:ring-offset-2"
          />
          <div className="flex justify-between text-xs text-[hsl(var(--color-text-muted))] mt-2">
            <span>{formatCurrency(500)}</span>
            <span>{formatCurrency(20000)}+</span>
          </div>
        </div>

        <div className="w-full sm:w-32">
          <label htmlFor={`currency-${id}`} className="sr-only">Currency</label>
          <select
            id={`currency-${id}`}
            value={currency}
            onChange={handleCurrencyChange}
            className="w-full h-10 px-3 rounded-md border border-[hsl(var(--color-border))] bg-[hsl(var(--color-surface))] text-[hsl(var(--color-text))] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--color-primary))]"
          >
            <option value="USD">USD ($)</option>
            <option value="EUR">EUR (€)</option>
            <option value="GBP">GBP (£)</option>
            <option value="JPY">JPY (¥)</option>
            <option value="AUD">AUD ($)</option>
          </select>
        </div>
      </div>

      <div className="bg-[hsl(var(--color-surface))] border border-[hsl(var(--color-border))] rounded-xl p-6">
        <h4 className="text-sm font-medium text-[hsl(var(--color-text))] mb-4 flex items-center justify-between">
          Estimated Budget Breakdown
          <span className="text-xs font-normal text-[hsl(var(--color-text-muted))]">For {travelerCount} traveler{travelerCount > 1 ? 's' : ''}</span>
        </h4>
        
        {/* Visual Bar */}
        <div className="w-full h-4 rounded-full overflow-hidden flex mb-6">
          <div className="bg-indigo-500" style={{ width: '40%' }} title={`Accommodation: ${formatCurrency(breakdown.accommodation)}`} />
          <div className="bg-orange-400" style={{ width: '25%' }} title={`Food & Dining: ${formatCurrency(breakdown.food)}`} />
          <div className="bg-green-500" style={{ width: '20%' }} title={`Activities: ${formatCurrency(breakdown.activities)}`} />
          <div className="bg-blue-400" style={{ width: '15%' }} title={`Transport: ${formatCurrency(breakdown.transport)}`} />
        </div>

        {/* Legend */}
        <div className="grid grid-cols-2 gap-4">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-indigo-500" />
            <div className="flex flex-col">
              <span className="text-xs text-[hsl(var(--color-text-muted))]">Accommodation (40%)</span>
              <span className="text-sm font-medium">{formatCurrency(breakdown.accommodation)}</span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-orange-400" />
            <div className="flex flex-col">
              <span className="text-xs text-[hsl(var(--color-text-muted))]">Food & Dining (25%)</span>
              <span className="text-sm font-medium">{formatCurrency(breakdown.food)}</span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-green-500" />
            <div className="flex flex-col">
              <span className="text-xs text-[hsl(var(--color-text-muted))]">Activities (20%)</span>
              <span className="text-sm font-medium">{formatCurrency(breakdown.activities)}</span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-blue-400" />
            <div className="flex flex-col">
              <span className="text-xs text-[hsl(var(--color-text-muted))]">Transport (15%)</span>
              <span className="text-sm font-medium">{formatCurrency(breakdown.transport)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
