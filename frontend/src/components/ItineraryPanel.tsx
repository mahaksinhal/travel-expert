// C:\Users\mahak\.gemini\antigravity-ide\scratch\travel-expert\frontend\src\components\ItineraryPanel.tsx
import React, { useState } from "react";
import type { DayPlan } from "../types";
import { ChevronDown, ChevronUp, Clock, Info, HelpCircle, Utensils, Home, Banknote } from "lucide-react";

interface ItineraryPanelProps {
  itinerary: DayPlan[];
}

export const ItineraryPanel: React.FC<ItineraryPanelProps> = ({ itinerary }) => {
  // Track expanded days (defaults to first day open)
  const [expandedDays, setExpandedDays] = useState<Record<number, boolean>>({ 1: true });

  const toggleDay = (dayNum: number) => {
    setExpandedDays((prev) => ({
      ...prev,
      [dayNum]: !prev[dayNum],
    }));
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center px-1">
        <h3 className="text-xl font-extrabold text-white tracking-tight">
          Your Customized Day-by-Day Itinerary
        </h3>
        <button
          onClick={() => {
            const allExpanded = itinerary.reduce((acc, curr) => {
              acc[curr.day] = true;
              return acc;
            }, {} as Record<number, boolean>);
            setExpandedDays(allExpanded);
          }}
          className="text-xs text-accent-indigo font-bold hover:underline"
        >
          Expand All Days
        </button>
      </div>

      <div className="space-y-4">
        {itinerary.map((dayPlan) => {
          const isExpanded = !!expandedDays[dayPlan.day];
          return (
            <div
              key={dayPlan.day}
              className="rounded-2xl border border-border bg-background-card overflow-hidden transition-all duration-300"
            >
              {/* Day Header Trigger */}
              <button
                onClick={() => toggleDay(dayPlan.day)}
                className="w-full flex items-center justify-between p-5 text-left transition-colors hover:bg-slate-800/40"
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent-indigo/10 text-accent-indigo font-bold border border-accent-indigo/20">
                    Day {dayPlan.day}
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-base sm:text-lg">
                      {dayPlan.title}
                    </h4>
                    <p className="text-xs text-text-secondary mt-0.5">
                      Daily Spend Estimate: <span className="text-accent-emerald font-semibold">{dayPlan.estimatedDailySpend?.total || "₹1,200"}</span>
                    </p>
                  </div>
                </div>

                <div className="text-text-secondary">
                  {isExpanded ? <ChevronUp className="h-5 w-5" /> : <ChevronDown className="h-5 w-5" />}
                </div>
              </button>

              {/* Day Expandable Body */}
              {isExpanded && (
                <div className="border-t border-border p-5 space-y-6 bg-slate-900/10">
                  {/* Timeline Slots */}
                  <div className="space-y-6 relative border-l border-slate-800 pl-6 ml-4">
                    {/* Morning Slot */}
                    {dayPlan.morning && (
                      <div className="relative">
                        <span className="absolute -left-9 top-1.5 flex h-6 w-6 items-center justify-center rounded-full bg-accent-saffron text-white text-[10px] font-bold">
                          🌅
                        </span>
                        <div className="space-y-1.5">
                          <h5 className="font-bold text-white text-base">
                            Morning: <span className="text-accent-saffron">{dayPlan.morning.placeName}</span>
                          </h5>
                          <p className="text-sm text-text-secondary leading-relaxed">
                            {dayPlan.morning.description}
                          </p>
                          <div className="flex flex-wrap gap-x-4 gap-y-1.5 pt-1 text-xs text-text-secondary">
                            <span className="flex items-center gap-1">
                              <Clock className="h-3.5 w-3.5 text-slate-500" />
                              {dayPlan.morning.duration}
                            </span>
                            <span className="flex items-center gap-1">
                              <Info className="h-3.5 w-3.5 text-slate-500" />
                              Entry: {dayPlan.morning.entryFee}
                            </span>
                            <span className="flex items-center gap-1">
                              <HelpCircle className="h-3.5 w-3.5 text-slate-500" />
                              {dayPlan.morning.howToReach}
                            </span>
                          </div>
                          {dayPlan.morning.timingNote && (
                            <p className="text-[11px] font-medium text-accent-saffron bg-accent-saffron/10 px-2 py-0.5 rounded w-fit mt-1">
                              💡 Note: {dayPlan.morning.timingNote}
                            </p>
                          )}
                        </div>
                      </div>
                    )}

                    {/* Afternoon Slot */}
                    {dayPlan.afternoon && (
                      <div className="relative">
                        <span className="absolute -left-9 top-1.5 flex h-6 w-6 items-center justify-center rounded-full bg-accent-indigo text-white text-[10px] font-bold">
                          ☀️
                        </span>
                        <div className="space-y-1.5">
                          <h5 className="font-bold text-white text-base">
                            Afternoon: <span className="text-accent-indigo">{dayPlan.afternoon.placeName}</span>
                          </h5>
                          <p className="text-sm text-text-secondary leading-relaxed">
                            {dayPlan.afternoon.description}
                          </p>
                          <div className="flex flex-wrap gap-x-4 gap-y-1.5 pt-1 text-xs text-text-secondary">
                            <span className="flex items-center gap-1">
                              <Clock className="h-3.5 w-3.5 text-slate-500" />
                              {dayPlan.afternoon.duration}
                            </span>
                            <span className="flex items-center gap-1">
                              <Info className="h-3.5 w-3.5 text-slate-500" />
                              Entry: {dayPlan.afternoon.entryFee}
                            </span>
                            <span className="flex items-center gap-1">
                              <HelpCircle className="h-3.5 w-3.5 text-slate-500" />
                              {dayPlan.afternoon.howToReach}
                            </span>
                          </div>
                          {dayPlan.afternoon.timingNote && (
                            <p className="text-[11px] font-medium text-accent-indigo bg-accent-indigo/10 px-2 py-0.5 rounded w-fit mt-1">
                              💡 Note: {dayPlan.afternoon.timingNote}
                            </p>
                          )}
                        </div>
                      </div>
                    )}

                    {/* Evening Slot */}
                    {dayPlan.evening && (
                      <div className="relative">
                        <span className="absolute -left-9 top-1.5 flex h-6 w-6 items-center justify-center rounded-full bg-accent-emerald text-white text-[10px] font-bold">
                          🌙
                        </span>
                        <div className="space-y-1.5">
                          <h5 className="font-bold text-white text-base">
                            Evening: <span className="text-accent-emerald">{dayPlan.evening.placeName}</span>
                          </h5>
                          <p className="text-sm text-text-secondary leading-relaxed">
                            {dayPlan.evening.description}
                          </p>
                          <div className="flex flex-wrap gap-x-4 gap-y-1.5 pt-1 text-xs text-text-secondary">
                            <span className="flex items-center gap-1">
                              <Clock className="h-3.5 w-3.5 text-slate-500" />
                              {dayPlan.evening.duration}
                            </span>
                            <span className="flex items-center gap-1">
                              <Info className="h-3.5 w-3.5 text-slate-500" />
                              Entry: {dayPlan.evening.entryFee}
                            </span>
                            <span className="flex items-center gap-1">
                              <HelpCircle className="h-3.5 w-3.5 text-slate-500" />
                              {dayPlan.evening.howToReach}
                            </span>
                          </div>
                          {dayPlan.evening.timingNote && (
                            <p className="text-[11px] font-medium text-accent-emerald bg-accent-emerald/10 px-2 py-0.5 rounded w-fit mt-1">
                              💡 Note: {dayPlan.evening.timingNote}
                            </p>
                          )}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Meals Section */}
                  <div className="border-t border-border pt-4">
                    <h5 className="text-xs font-bold uppercase tracking-wider text-text-secondary flex items-center gap-1.5 mb-3">
                      <Utensils className="h-4 w-4 text-accent-indigo" />
                      Meal Suggestions
                    </h5>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs sm:text-sm">
                      <div className="bg-slate-900/40 p-3 rounded-xl border border-slate-800">
                        <span className="text-accent-saffron font-bold block mb-1">🌄 Breakfast</span>
                        <span className="text-text-primary block leading-relaxed">{dayPlan.meals.breakfast}</span>
                      </div>
                      <div className="bg-slate-900/40 p-3 rounded-xl border border-slate-800">
                        <span className="text-accent-indigo font-bold block mb-1">🍽️ Lunch</span>
                        <span className="text-text-primary block leading-relaxed">{dayPlan.meals.lunch}</span>
                      </div>
                      <div className="bg-slate-900/40 p-3 rounded-xl border border-slate-800">
                        <span className="text-accent-emerald font-bold block mb-1">🌙 Dinner</span>
                        <span className="text-text-primary block leading-relaxed">{dayPlan.meals.dinner}</span>
                      </div>
                    </div>
                  </div>

                  {/* Stay & Spend Summary */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 border-t border-border pt-4 text-xs sm:text-sm">
                    {/* Accommodation */}
                    <div className="flex items-start gap-2.5 bg-slate-900/40 border border-slate-800 rounded-xl p-3.5">
                      <Home className="h-4 w-4 shrink-0 text-accent-indigo mt-0.5" />
                      <div>
                        <span className="font-bold text-white block mb-0.5">Stay Recommendation</span>
                        <span className="text-text-secondary leading-normal">{dayPlan.accommodation}</span>
                      </div>
                    </div>

                    {/* Spend breakdown */}
                    <div className="flex items-start gap-2.5 bg-slate-900/40 border border-slate-800 rounded-xl p-3.5">
                      <Banknote className="h-4 w-4 shrink-0 text-accent-emerald mt-0.5" />
                      <div className="w-full">
                        <span className="font-bold text-white block mb-1">Daily Budget Allocation</span>
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-text-secondary text-[11px] sm:text-xs">
                          <div>Stay: <span className="text-text-primary font-medium">{dayPlan.estimatedDailySpend?.accommodation || "₹0"}</span></div>
                          <div>Food: <span className="text-text-primary font-medium">{dayPlan.estimatedDailySpend?.food || "₹0"}</span></div>
                          <div>Ride: <span className="text-text-primary font-medium">{dayPlan.estimatedDailySpend?.transport || "₹0"}</span></div>
                          <div>Sight: <span className="text-text-primary font-medium">{dayPlan.estimatedDailySpend?.activities || "₹0"}</span></div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Insider Tip Box */}
                  {dayPlan.travelTip && (
                    <div className="rounded-xl bg-amber-500/10 border border-amber-500/20 p-4 text-xs sm:text-sm text-amber-200">
                      <span className="font-bold text-amber-500 block mb-1">💡 Local Insider Tip</span>
                      <p className="leading-relaxed">{dayPlan.travelTip}</p>
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};