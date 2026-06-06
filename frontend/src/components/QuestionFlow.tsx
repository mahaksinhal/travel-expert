// C:\Users\mahak\.gemini\antigravity-ide\scratch\travel-expert\frontend\src\components\QuestionFlow.tsx
import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Sparkles } from "lucide-react";
import type { QuestionStep, UserPreferences } from "../types";
import { QuestionCard } from "./QuestionCard";

const STEPS: QuestionStep[] = [
  {
    id: "budget",
    question: "What's your travel budget per day?",
    subtitle: "Select the style that matches your pocket.",
    type: "single",
    options: [
      { value: "budget", label: "🎒 Budget", emoji: "🎒", description: "Hostels, dhabas, buses — max India, min spend" },
      { value: "mid-range", label: "🏨 Mid-Range", emoji: "🏨", description: "Comfortable stays, good food, some experiences" },
      { value: "luxury", label: "✨ Luxury", emoji: "✨", description: "Boutique hotels, fine dining, private transfers" }
    ]
  },
  {
    id: "duration",
    question: "How many days is your trip?",
    subtitle: "Select your trip length.",
    type: "single",
    options: [
      { value: "weekend", label: "🌅 Weekend", emoji: "🌅", description: "2–3 days" },
      { value: "week", label: "📅 One Week", emoji: "📅", description: "5–7 days" },
      { value: "twoWeeks", label: "🗓️ Two Weeks", emoji: "🗓️", description: "12–14 days" },
      { value: "month", label: "🌍 Long Trip", emoji: "🌍", description: "3–4 weeks" }
    ]
  },
  {
    id: "season",
    question: "When are you travelling?",
    subtitle: "Weather makes a huge difference in India.",
    type: "single",
    options: [
      { value: "summer", label: "☀️ Summer", emoji: "☀️", description: "March–June" },
      { value: "monsoon", label: "🌧️ Monsoon", emoji: "🌧️", description: "July–September" },
      { value: "winter", label: "❄️ Winter", emoji: "❄️", description: "October–February" },
      { value: "any", label: "📆 Flexible", emoji: "📆", description: "Any time" }
    ]
  },
  {
    id: "travelStyle",
    question: "What kind of traveller are you?",
    subtitle: "What is your main priority for this trip?",
    type: "single",
    options: [
      { value: "adventure", label: "🧗 Adventure", emoji: "🧗", description: "Treks, rafting, camping, biking" },
      { value: "cultural", label: "🏛️ Cultural", emoji: "🏛️", description: "Forts, temples, history, heritage" },
      { value: "relaxation", label: "🧘 Relaxation", emoji: "🧘", description: "Beaches, spas, slow travel" },
      { value: "spiritual", label: "🕉️ Spiritual", emoji: "🕉️", description: "Temples, ashrams, pilgrimages" },
      { value: "nature", label: "🌿 Nature", emoji: "🌿", description: "Wildlife, forests, mountains" },
      { value: "foodie", label: "🍛 Foodie", emoji: "🍛", description: "Street food trails, regional cuisine" }
    ]
  },
  {
    id: "companion",
    question: "Who are you travelling with?",
    subtitle: "Accommodations and pace will adjust accordingly.",
    type: "single",
    options: [
      { value: "solo", label: "🎒 Solo", emoji: "🎒", description: "Travelling alone" },
      { value: "couple", label: "💑 Couple", emoji: "💑", description: "Romantic getaway" },
      { value: "family", label: "👨‍👩‍👧 Family", emoji: "👨‍👩‍👧", description: "Family with kids" },
      { value: "friends", label: "👯 Friends", emoji: "👯", description: "Friends group" }
    ]
  },
  {
    id: "region",
    question: "Any preferred region of India?",
    subtitle: "Select the geography you wish to explore.",
    type: "single",
    options: [
      { value: "north", label: "🏔️ North", emoji: "🏔️", description: "Himalayas, Rajasthan, Delhi, UP" },
      { value: "south", label: "🌴 South", emoji: "🌴", description: "Kerala, Tamil Nadu, Karnataka, Andhra" },
      { value: "east", label: "🌊 East", emoji: "🌊", description: "Odisha, Bengal, Jharkhand, Bihar" },
      { value: "west", label: "🏜️ West", emoji: "🏜️", description: "Goa, Gujarat, Maharashtra" },
      { value: "northeast", label: "🍃 Northeast", emoji: "🍃", description: "Meghalaya, Sikkim, Assam, Arunachal" },
      { value: "any", label: "🗺️ Surprise me", emoji: "🗺️", description: "Show me anything" }
    ]
  },
  {
    id: "interests",
    question: "Select your top interests",
    subtitle: "Select up to 3 options to fine-tune your itinerary.",
    type: "multi",
    options: [
      { value: "Photography", label: "📸 Photography", emoji: "📸", description: "Scenic shots" },
      { value: "Wildlife", label: "🦁 Wildlife", emoji: "🦁", description: "National parks" },
      { value: "Beaches", label: "🏖️ Beaches", emoji: "🏖️", description: "Sandy shores" },
      { value: "Mountains", label: "⛰️ Mountains", emoji: "⛰️", description: "High valleys" },
      { value: "Forts & Palaces", label: "🏰 Forts & Palaces", emoji: "🏰", description: "Royal heritage" },
      { value: "Art & Craft", label: "🎨 Art & Craft", emoji: "🎨", description: "Local handloom" },
      { value: "Scenic Train Rides", label: "🚂 Scenic Train Rides", emoji: "🚂", description: "Historic rails" },
      { value: "Backwaters", label: "🛶 Backwaters", emoji: "🛶", description: "Lagoon cruises" },
      { value: "Festivals", label: "🎭 Festivals", emoji: "🎭", description: "Cultural events" },
      { value: "Trekking", label: "🧗 Trekking", emoji: "🧗", description: "Alpine trails" },
      { value: "Shopping", label: "🛍️ Shopping", emoji: "🛍️", description: "Traditional bazaars" },
      { value: "Sunsets", label: "🌅 Sunsets", emoji: "🌅", description: "Scenic viewpoints" }
    ]
  }
];

interface QuestionFlowProps {
  preferences: UserPreferences;
  setPreferences: React.Dispatch<React.SetStateAction<UserPreferences>>;
  onSubmit: (prefs: UserPreferences) => void;
}

export const QuestionFlow: React.FC<QuestionFlowProps> = ({
  preferences,
  setPreferences,
  onSubmit,
}) => {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const currentStep = STEPS[currentStepIndex];

  const handleSelect = (val: string) => {
    if (currentStep.type === "multi") {
      setPreferences((prev) => {
        const currentList = prev.interests || [];
        if (currentList.includes(val)) {
          return { ...prev, interests: currentList.filter((x) => x !== val) };
        } else {
          if (currentList.length >= 3) return prev; // Limit to 3 interests
          return { ...prev, interests: [...currentList, val] };
        }
      });
    } else {
      setPreferences((prev) => ({
        ...prev,
        [currentStep.id]: val,
      }));
    }
  };

  const handleNext = () => {
    // Validate that a value is selected before moving next
    const currentVal = currentStep.id === "interests" ? preferences.interests : preferences[currentStep.id as keyof Omit<UserPreferences, "interests">];
    if (currentStep.id === "interests") {
      if (!preferences.interests || preferences.interests.length === 0) {
        alert("Please select at least 1 interest to customize your recommendations.");
        return;
      }
    } else {
      if (!currentVal) {
        alert("Please make a selection to continue.");
        return;
      }
    }

    if (currentStepIndex < STEPS.length - 1) {
      setCurrentStepIndex((prev) => prev + 1);
    } else {
      onSubmit(preferences);
    }
  };

  const handleBack = () => {
    if (currentStepIndex > 0) {
      setCurrentStepIndex((prev) => prev - 1);
    }
  };

  const progressPercentage = ((currentStepIndex + 1) / STEPS.length) * 100;

  // Get active value for the step card
  const activeValue = currentStep.id === "interests" 
    ? (preferences.interests || []) 
    : (preferences[currentStep.id as keyof Omit<UserPreferences, "interests" | "destinationOverride">] || "");

  return (
    <div className="w-full max-w-5xl mx-auto px-4 py-8">
      {/* Progress Bar */}
      <div className="mb-10 w-full">
        <div className="flex justify-between items-center text-xs text-text-secondary mb-2 font-medium">
          <span>Step {currentStepIndex + 1} of {STEPS.length}</span>
          <span className="font-semibold text-accent-indigo">{Math.round(progressPercentage)}% Complete</span>
        </div>
        <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${progressPercentage}%` }}
            transition={{ duration: 0.3 }}
            className="h-full bg-gradient-to-r from-accent-saffron via-accent-indigo to-accent-emerald"
          />
        </div>
      </div>

      {/* Main Question Card with sliding transitions */}
      <div className="min-h-[400px] mb-8">
        <AnimatePresence mode="wait">
          <QuestionCard
            key={currentStep.id}
            step={currentStep}
            selectedValue={activeValue}
            onChange={handleSelect}
          />
        </AnimatePresence>
      </div>

      {/* Action Buttons */}
      <div className="flex justify-between items-center max-w-xl mx-auto mt-8 px-2">
        {currentStepIndex > 0 ? (
          <button
            type="button"
            onClick={handleBack}
            className="flex items-center gap-2 px-5 py-3 rounded-xl border border-border bg-slate-800/40 text-text-primary text-sm font-semibold transition-all hover:bg-slate-800 hover:border-slate-500"
          >
            <ArrowLeft className="h-4 w-4" />
            Back
          </button>
        ) : (
          <div /> // spacing placeholder
        )}

        <button
          type="button"
          onClick={handleNext}
          className="flex items-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-accent-indigo to-accent-emerald text-white text-sm font-bold shadow-lg shadow-accent-indigo/20 transition-all hover:scale-[1.02] hover:shadow-accent-indigo/30"
        >
          {currentStepIndex === STEPS.length - 1 ? (
            <>
              Get Recommendations
              <Sparkles className="h-4 w-4" />
            </>
          ) : (
            <>
              Next
              <ArrowRight className="h-4 w-4" />
            </>
          )}
        </button>
      </div>
    </div>
  );
};