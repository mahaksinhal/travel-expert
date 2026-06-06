// C:\Users\mahak\.gemini\antigravity-ide\scratch\travel-expert\frontend\src\components\ThingsToDoPanel.tsx
import React, { useState } from "react";
import type { ToDoItem } from "../types";
import { Compass, Sparkles, MapPin } from "lucide-react";

interface ThingsToDoPanelProps {
  activities: ToDoItem[];
}

const CATEGORIES = [
  { value: "all", label: "All Things To Do" },
  { value: "adventure", label: "🧗 Adventure" },
  { value: "cultural", label: "🏛️ Cultural" },
  { value: "food", label: "🍛 Foodie" },
  { value: "nature", label: "🌿 Nature" },
  { value: "shopping", label: "🛍️ Shopping" },
  { value: "spiritual", label: "🕉️ Spiritual" }
];

export const ThingsToDoPanel: React.FC<ThingsToDoPanelProps> = ({ activities }) => {
  const [activeFilter, setActiveFilter] = useState<string>("all");

  const filteredActivities = activities.filter((act) => {
    if (activeFilter === "all") return true;
    return act.category.toLowerCase() === activeFilter.toLowerCase();
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col xl:flex-row justify-between xl:items-center gap-4 px-1">
        <div className="flex items-center gap-2">
          <Compass className="h-5 w-5 text-accent-saffron" />
          <h3 className="text-xl font-extrabold text-white tracking-tight">
            Recommended Experiences & Activities
          </h3>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap gap-1.5 rounded-xl bg-slate-800/40 p-1 border border-border w-fit max-w-full">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.value}
              onClick={() => setActiveFilter(cat.value)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all duration-300 ${
                activeFilter === cat.value
                  ? "bg-accent-indigo text-white shadow"
                  : "text-text-secondary hover:text-white hover:bg-slate-800"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Grid of activities */}
      {filteredActivities.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredActivities.map((item, idx) => (
            <div
              key={idx}
              className="rounded-2xl border border-border bg-background-card p-5 space-y-4 hover:border-slate-500 transition-all duration-300 flex flex-col justify-between"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] uppercase font-bold text-accent-saffron bg-accent-saffron/10 px-2 py-0.5 rounded">
                    {item.category}
                  </span>
                  {item.difficulty && (
                    <span className="text-[10px] text-text-secondary font-medium">
                      Difficulty: {item.difficulty}
                    </span>
                  )}
                </div>

                <h4 className="font-extrabold text-white text-base leading-snug line-clamp-2">
                  {item.activity}
                </h4>

                <p className="text-xs text-text-secondary flex items-center gap-1">
                  <MapPin className="h-3 w-3 text-slate-500 shrink-0" />
                  <span className="line-clamp-1">{item.location}</span>
                </p>

                <div className="flex justify-between items-center text-xs text-text-secondary pt-2 border-t border-slate-800/80">
                  <span>Duration: <strong className="text-white">{item.duration}</strong></span>
                  <span className="text-accent-emerald font-semibold">{item.cost}</span>
                </div>
              </div>

              {item.tip && (
                <div className="mt-2 text-xs bg-slate-900/60 p-3 rounded-xl border border-slate-800 text-text-secondary flex items-start gap-1.5">
                  <Sparkles className="h-3.5 w-3.5 text-accent-indigo shrink-0 mt-0.5" />
                  <p className="leading-relaxed">
                    <strong className="text-white">Tip:</strong> {item.tip}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-border bg-slate-900/10 p-12 text-center text-text-secondary">
          No activities found matching this category.
        </div>
      )}
    </div>
  );
};
