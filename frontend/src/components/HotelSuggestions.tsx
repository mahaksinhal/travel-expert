// C:\Users\mahak\.gemini\antigravity-ide\scratch\travel-expert\frontend\src\components\HotelSuggestions.tsx
import React, { useState } from "react";
import type { HotelOption } from "../types";
import { Hotel, Compass, Info, CheckCircle } from "lucide-react";

interface HotelSuggestionsProps {
  hotels: HotelOption[];
}

export const HotelSuggestions: React.FC<HotelSuggestionsProps> = ({ hotels }) => {
  const [activeTab, setActiveTab] = useState<"budget" | "mid-range" | "luxury">("mid-range");

  // Map input budget values properly (matching the backend structure)
  const filteredHotel = hotels.find(
    (h) => h.type.toLowerCase() === activeTab.toLowerCase()
  ) || hotels[0];

  const tabs: { value: typeof activeTab; label: string; icon: string }[] = [
    { value: "budget", label: "Budget", icon: "🎒" },
    { value: "mid-range", label: "Mid-Range", icon: "🏨" },
    { value: "luxury", label: "Luxury", icon: "✨" },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 px-1">
        <div className="flex items-center gap-2">
          <Hotel className="h-5 w-5 text-accent-indigo" />
          <h3 className="text-xl font-extrabold text-white tracking-tight">
            Where to Stay
          </h3>
        </div>

        {/* Tab Selectors */}
        <div className="flex rounded-xl bg-slate-800/60 p-1 border border-border w-fit">
          {tabs.map((tab) => (
            <button
              key={tab.value}
              onClick={() => setActiveTab(tab.value)}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-bold transition-all duration-300 ${
                activeTab === tab.value
                  ? "bg-accent-indigo text-white shadow"
                  : "text-text-secondary hover:text-white"
              }`}
            >
              <span>{tab.icon}</span>
              <span>{tab.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Selected Hotel Display Card */}
      {filteredHotel ? (
        <div className="rounded-3xl border border-border bg-background-card p-6 sm:p-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 h-32 w-32 translate-x-10 -translate-y-10 rounded-full bg-accent-indigo/5 blur-[50px] pointer-events-none" />
          
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 pb-6 border-b border-slate-800">
            <div className="space-y-1.5">
              <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border ${
                activeTab === "budget" 
                  ? "bg-accent-saffron/10 border-accent-saffron/20 text-accent-saffron" 
                  : activeTab === "luxury"
                  ? "bg-accent-emerald/10 border-accent-emerald/20 text-accent-emerald"
                  : "bg-accent-indigo/10 border-accent-indigo/20 text-accent-indigo"
              }`}>
                {activeTab === "budget" ? "🎒 Budget Backpacker Option" : activeTab === "luxury" ? "✨ Ultra Luxury Heritage Option" : "🏨 Comfortable Mid-Range Option"}
              </span>
              <h4 className="text-2xl font-black text-white tracking-tight">
                {filteredHotel.name}
              </h4>
              <p className="text-sm text-text-secondary font-medium flex items-center gap-1">
                <Compass className="h-4 w-4 text-slate-500" />
                {filteredHotel.area}
              </p>
            </div>

            <div className="text-left md:text-right">
              <span className="text-xs text-text-secondary block font-medium">Estimated Price</span>
              <span className="text-2xl font-extrabold text-accent-emerald">
                {filteredHotel.pricePerNight}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 text-xs sm:text-sm">
            <div className="space-y-2">
              <h5 className="font-bold text-white uppercase tracking-wider text-[11px] text-text-secondary flex items-center gap-1.5">
                <CheckCircle className="h-4 w-4 text-accent-indigo" />
                Why Recommended
              </h5>
              <p className="text-text-primary leading-relaxed">
                {filteredHotel.whyRecommended}
              </p>
            </div>

            <div className="space-y-2 bg-slate-900/30 p-4 rounded-2xl border border-slate-800/80">
              <h5 className="font-bold text-white uppercase tracking-wider text-[11px] text-text-secondary flex items-center gap-1.5">
                <Info className="h-4 w-4 text-accent-saffron" />
                Insider Booking Tip
              </h5>
              <p className="text-text-secondary leading-relaxed font-medium">
                {filteredHotel.bookingTip}
              </p>
            </div>
          </div>
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-border bg-slate-900/10 p-10 text-center text-text-secondary">
          No hotel recommendations generated for this tier.
        </div>
      )}
    </div>
  );
};
