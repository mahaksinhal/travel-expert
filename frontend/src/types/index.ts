// C:\Users\mahak\.gemini\antigravity-ide\scratch\travel-expert\frontend\src\types\index.ts

export interface UserPreferences {
  budget: "budget" | "mid-range" | "luxury";
  duration: "weekend" | "week" | "twoWeeks" | "month";
  season: "summer" | "monsoon" | "winter" | "any";
  travelStyle: "adventure" | "cultural" | "relaxation" | "spiritual" | "nature" | "foodie";
  companion: "solo" | "couple" | "family" | "friends";
  region: "north" | "south" | "east" | "west" | "northeast" | "any";
  interests: string[];
  destinationOverride?: string; // Optional field for alternative picks override
}

export interface Destination {
  name: string;
  state: string;
  tagline: string;
  matchScore: number;
  highlights: string[];
  mustVisitPlaces: string[];       // specific named locations
  hiddenGems: string[];            // lesser-known spots
  bestFor: string;
  avoidIf: string;
  nearbyAttractions: string[];     // places within 50-100km
}

export interface DayPlan {
  day: number;
  title: string;
  morning: ActivityBlock;
  afternoon: ActivityBlock;
  evening: ActivityBlock;
  meals: MealSuggestion;
  accommodation: string;
  travelTip: string;
  estimatedDailySpend: BudgetRange;
}

export interface BudgetRange {
  accommodation: string;
  food: string;
  transport: string;
  activities: string;
  total: string;
}

export interface ActivityBlock {
  placeName: string;              // EXACT named place
  description: string;
  duration: string;               // e.g. "2-3 hours"
  entryFee: string;               // e.g. "₹200 for Indians"
  timingNote: string;             // e.g. "Opens 8AM"
  howToReach: string;             // e.g. "Auto from station"
}

export interface MealSuggestion {
  breakfast: string;
  lunch: string;
  dinner: string;
}

export interface HotelOption {
  name: string;
  type: "budget" | "mid-range" | "luxury";
  area: string;
  pricePerNight: string;
  whyRecommended: string;
  bookingTip: string;
}

export interface BudgetBreakdown {
  totalEstimate: string;
  perDayEstimate: string;
  accommodation: string;          // total for trip
  food: string;
  transport: string;
  activities: string;
  shopping: string;
  tips: string[];                 // money-saving tips
}

export interface TravelRecommendation {
  destinations: Destination[];
  topPick: Destination;
  itinerary: DayPlan[];
  hotelOptions: HotelOption[];    // 3 options per budget type
  budgetBreakdown: BudgetBreakdown;
  foodSuggestions: FoodItem[];
  thingsToDo: ToDoItem[];
  mustVisitPlaces: MustVisitPlace[];
  hiddenGems: HiddenGem[];
  packingTips: string[];
  culturalTips: string[];
  bestTimeToVisit: string;
  howToReach: TransportInfo;
  aiInsight: string;
}

export interface MustVisitPlace {
  name: string;
  whyFamous: string;
  bestTime: string;
  timeNeeded: string;
  entryFee: string;
  insiderTip: string;
}

export interface HiddenGem {
  name: string;
  why: string;
  howToFind: string;
  bestTime: string;
  cost: string;
}

export interface FoodItem {
  dish: string;
  whereTo: string;                // exact restaurant/stall name
  price: string;                  // approx cost
  mustTry: boolean;
}

export interface ToDoItem {
  activity: string;
  category: "adventure" | "cultural" | "food" | "nature" | "shopping" | "spiritual";
  location: string;
  duration: string;
  cost: string;
  difficulty?: string;
  tip: string;
}

export interface TransportInfo {
  byAir: string;
  byTrain: string;
  byBus: string;
  localTransport: string;
}

export interface QuestionStep {
  id: keyof Omit<UserPreferences, "interests" | "destinationOverride"> | "interests";
  question: string;
  subtitle: string;
  type: "single" | "multi";
  options: OptionItem[];
}

export interface OptionItem {
  value: string;
  label: string;
  emoji: string;
  description: string;
}
