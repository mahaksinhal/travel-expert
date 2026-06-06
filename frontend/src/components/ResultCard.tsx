// C:\Users\mahak\.gemini\antigravity-ide\scratch\travel-expert\frontend\src\components\ResultCard.tsx
import React from "react";
import type { Destination } from "../types";
import { MapPin, Award, CheckCircle2, ChevronRight } from "lucide-react";

interface ResultCardProps {
  destinations: Destination[];
  selectedDest: Destination;
  onSelectDest: (destName: string) => void;
  budgetBreakdownTotal: string;
}

export const ResultCard: React.FC<ResultCardProps> = ({
  destinations,
  selectedDest,
  onSelectDest,
  budgetBreakdownTotal,
}) => {
  return (
    <div className="w-full space-y-8">
      {/* Section A: Top Destination Hero Card */}
      <div className="relative overflow-hidden rounded-3xl border border-border bg-gradient-to-br from-[#1e293b] to-[#0f172a] p-6 sm:p-8 shadow-2xl">
        {/* Saffron/indigo glow */}
        <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-accent-saffron/10 blur-[80px]" />
        <div className="absolute -left-20 -bottom-20 h-64 w-64 rounded-full bg-accent-indigo/15 blur-[80px]" />

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-8">
          {/* Destination Details */}
          <div className="space-y-4 max-w-2xl">
            <div className="flex items-center gap-2 text-accent-saffron text-xs font-bold uppercase tracking-wider">
              <Award className="h-4 w-4" />
              Top Recommended Destination
            </div>
            
            <div>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight flex items-center gap-3">
                {selectedDest.name}
              </h1>
              <p className="flex items-center gap-1.5 mt-1.5 text-sm sm:text-base text-text-secondary font-medium">
                <MapPin className="h-4 w-4 text-accent-emerald" />
                {selectedDest.state}, India
              </p>
            </div>

            <p className="text-base sm:text-lg text-white font-semibold leading-relaxed border-l-2 border-accent-indigo pl-4 italic">
              "{selectedDest.tagline}"
            </p>

            <div className="flex flex-wrap gap-2 pt-2">
              {selectedDest.highlights.map((h, i) => (
                <span
                  key={i}
                  className="rounded-full bg-slate-800/80 border border-slate-700/50 px-3.5 py-1 text-xs text-text-primary font-medium flex items-center gap-1"
                >
                  <CheckCircle2 className="h-3 w-3 text-accent-indigo" />
                  {h}
                </span>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 text-xs sm:text-sm">
              <div className="rounded-xl bg-slate-900/40 border border-slate-800 p-3.5">
                <span className="text-text-secondary block font-medium mb-1">Best For</span>
                <span className="text-white font-semibold">{selectedDest.bestFor}</span>
              </div>
              <div className="rounded-xl bg-slate-900/40 border border-slate-800 p-3.5">
                <span className="text-text-secondary block font-medium mb-1">Estimated Budget</span>
                <span className="text-accent-emerald font-bold text-sm sm:text-base">{budgetBreakdownTotal || "Calculating..."}</span>
              </div>
            </div>
          </div>

          {/* Match Score Ring (Circular) */}
          <div className="flex shrink-0 items-center justify-center md:self-center">
            <div className="relative flex h-36 w-36 sm:h-40 sm:w-40 items-center justify-center rounded-full bg-slate-900/60 p-4 border border-slate-800 shadow-inner">
              {/* SVG circular track */}
              <svg className="absolute inset-0 h-full w-full -rotate-90 p-1">
                <circle
                  cx="50%"
                  cy="50%"
                  r="44%"
                  stroke="#1e293b"
                  strokeWidth="8"
                  fill="transparent"
                />
                <circle
                  cx="50%"
                  cy="50%"
                  r="44%"
                  stroke="url(#matchGradient)"
                  strokeWidth="8"
                  fill="transparent"
                  strokeDasharray="276"
                  strokeDashoffset={276 - (276 * selectedDest.matchScore) / 100}
                  strokeLinecap="round"
                  className="transition-all duration-1000 ease-out"
                />
                <defs>
                  <linearGradient id="matchGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#f97316" />
                    <stop offset="50%" stopColor="#6366f1" />
                    <stop offset="100%" stopColor="#10b981" />
                  </linearGradient>
                </defs>
              </svg>
              <div className="text-center">
                <span className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                  {selectedDest.matchScore}%
                </span>
                <span className="block text-[10px] sm:text-xs uppercase tracking-wider text-text-secondary mt-0.5">
                  Match Score
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Section B: 5 Destination Cards (Horizontal Carousel) */}
      <div className="space-y-3">
        <h3 className="text-sm font-bold uppercase tracking-wider text-text-secondary px-1">
          Explore Alternate Matches
        </h3>
        
        <div className="custom-scrollbar flex gap-4 overflow-x-auto pb-4 scroll-smooth">
          {destinations.map((dest) => {
            const isSelected = dest.name === selectedDest.name;
            return (
              <button
                key={dest.name}
                onClick={() => onSelectDest(dest.name)}
                className={`flex w-72 shrink-0 flex-col justify-between rounded-2xl border p-5 text-left transition-all duration-300 ${
                  isSelected
                    ? "border-accent-indigo bg-accent-indigo/10 shadow-lg shadow-accent-indigo/10 ring-1 ring-accent-indigo"
                    : "border-border bg-background-card hover:border-slate-500 hover:bg-slate-800/60"
                }`}
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-text-secondary flex items-center gap-1">
                      <MapPin className="h-3 w-3 text-accent-saffron" />
                      {dest.state}
                    </span>
                    <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                      isSelected ? "bg-accent-indigo text-white" : "bg-slate-800 text-text-secondary"
                    }`}>
                      {dest.matchScore}% Match
                    </span>
                  </div>
                  
                  <div>
                    <h4 className="font-bold text-white text-base sm:text-lg flex items-center justify-between">
                      {dest.name}
                      <ChevronRight className="h-4 w-4 text-text-secondary" />
                    </h4>
                    <p className="text-[11px] sm:text-xs text-text-secondary line-clamp-1 mt-0.5">
                      {dest.tagline}
                    </p>
                  </div>

                  {/* Top 3 Highlights */}
                  <div className="flex flex-wrap gap-1.5 pt-1.5">
                    {dest.highlights.slice(0, 3).map((h, idx) => (
                      <span
                        key={idx}
                        className="rounded bg-slate-900/60 px-1.5 py-0.5 text-[9px] sm:text-[10px] text-text-secondary font-medium"
                      >
                        {h}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Score bar */}
                <div className="mt-4 w-full bg-slate-800 h-1 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-accent-saffron to-accent-indigo"
                    style={{ width: `${dest.matchScore}%` }}
                  />
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};