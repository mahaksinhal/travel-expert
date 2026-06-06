// C:\Users\mahak\.gemini\antigravity-ide\scratch\travel-expert\frontend\src\components\LoadingScreen.tsx
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Compass, Sparkles } from "lucide-react";

const LOADING_MESSAGES = [
  "Analysing your travel style...",
  "Consulting the rule-based expert system...",
  "Matching 500+ Indian destinations...",
  "Building your day-by-day itinerary...",
  "Finding the best hotels for your budget...",
  "Adding local food and hidden gems...",
  "Querying Google Gemini AI for customized insights..."
];

export const LoadingScreen: React.FC = () => {
  const [messageIndex, setMessageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setMessageIndex((prev) => (prev + 1) % LOADING_MESSAGES.length);
    }, 2800);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative flex min-h-[calc(100vh-4rem)] w-full flex-col items-center justify-center bg-[#070b19] px-4 overflow-hidden text-center">
      {/* Background gradients */}
      <div className="absolute top-1/4 left-1/4 h-72 w-72 -translate-x-1/2 rounded-full bg-accent-saffron/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 h-72 w-72 translate-x-1/2 rounded-full bg-accent-indigo/15 blur-[120px] pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent-emerald/10 blur-[120px] pointer-events-none" />

      {/* Main loading element */}
      <div className="relative z-10 flex flex-col items-center max-w-md">
        <div className="relative mb-8">
          {/* Animated glow ring */}
          <motion.div
            animate={{ scale: [1, 1.15, 1], rotate: 360 }}
            transition={{ repeat: Infinity, duration: 10, ease: "linear" }}
            className="absolute -inset-4 rounded-full bg-gradient-to-r from-accent-saffron via-accent-indigo to-accent-emerald opacity-20 blur-md"
          />
          {/* Central spinner base */}
          <div className="relative flex h-20 w-20 items-center justify-center rounded-2xl bg-slate-900 border border-slate-700/50 shadow-2xl">
            <Compass className="h-10 w-10 text-accent-indigo animate-spin" style={{ animationDuration: "3s" }} />
          </div>
        </div>

        {/* Text transition container */}
        <div className="h-20 flex flex-col items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={messageIndex}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35 }}
              className="flex flex-col items-center gap-2"
            >
              <div className="flex items-center gap-1.5 text-accent-saffron text-sm font-semibold tracking-wider uppercase">
                <Sparkles className="h-4 w-4 animate-bounce" />
                Planning Your Trip
              </div>
              <p className="text-lg font-bold text-white leading-normal">
                {LOADING_MESSAGES[messageIndex]}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Loading Progress Bar Dots */}
        <div className="flex gap-1.5 mt-8 justify-center">
          {LOADING_MESSAGES.map((_, idx) => (
            <div
              key={idx}
              className={`h-1.5 w-1.5 rounded-full transition-all duration-300 ${
                idx === messageIndex ? "w-6 bg-accent-indigo" : "bg-slate-800"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};