# BharatExplore 🗺️ — AI-Powered India Travel Expert System

BharatExplore is a premium, full-stack travel recommendation web application for India that combines a custom rule-based expert system engine with Google Gemini AI. Users respond to 7 interactive questions about budget, length, weather, travel style, companion, region, and top interests to get a highly customized, day-by-day travel plan, local food suggestions, packing checklists, and cultural insights.

---

## 🎨 Application Mockup
![BharatExplore App UI Mockup](bharatexplore_mockup.png)

---

## 🛠️ Tech Stack

- **React 18** (Vite build, TypeScript Strict Mode)
- **Tailwind CSS v4** (Modern utility-first styling)
- **Framer Motion** (Smooth slider onboarding transitions)
- **Flask (Python)** (API routes & rule-based scoring engine)
- **Google Gemini 1.5 Flash API** (Generates rich daily itineraries & local suggestions)

---

## 🧠 How It Works

```mermaid
graph TD
    User([User Onboarding Questionnaire]) --> |7 Preference Choices| Engine[Rule-Based Expert System Engine]
    Engine --> |Forward-Chaining Matching & Scoring| Destinations[Top 5 Indian Destinations]
    Destinations --> |Select Top Match| Gemini[Google Gemini 1.5 Flash API]
    Gemini --> |Construct Custom Local Advice| Output[Personalized Itinerary + Food, Packing, & Cultural Lists]
    Output --> UI([Dashboard Results Screen])
```

1. **Preference Collection**: The interactive frontend questionnaire gathers traveler preferences: budget, duration, season, companion, travel style, and interests.
2. **Rule-Based Scoring**: The custom forward-chaining inference engine compares preferences against a database of 50+ rules and 52 target destinations across all Indian territories. It computes matching weights to return the top 5 candidates.
3. **Generative Enrichment**: The backend queries the Google Gemini API (`gemini-1.5-flash`) with a structured prompt, feeding it the selected destination. Gemini acts as an expert local friend, returning a structured JSON response with detailed sights, real eateries, specific budgets, and hotels.
4. **Interactive Dashboard**: The frontend renders the JSON payloads into responsive tabs, day-by-day collapsible schedules, budget categories, and lets the user dynamically toggle between any of the 5 recommendations to refresh the itinerary.

---

## ✨ Key Features

- **Rule Engine & AI Hybrid**: Dynamic match scoring (60%-98%) for 52 destinations combined with Gemini generated content.
- **Specific Named Places**: Explicit morning/afternoon/evening activity lists specifying real landmarks, timings, entry prices, and how to reach details.
- **Real Hotels Suggestions**: Displays Budget, Mid-Range, and Luxury hotel choices with real area locations, prices, and booking tips.
- **Realistic Budgeting**: Daily averages and category splits (stays, eats, transport, sightseeing) that sum up perfectly.
- **Alternative Match Selector**: A horizontal scroll carousel that lets you switch between the top 5 matches to instantly fetch a different plan.
- **Local Food Guide**: Highlighted regional specialties showing where to eat (exact stall or restaurant names) and approximate costs.
- **Itinerary Export**: Copy formatted Markdown/Plain-Text travel itineraries directly to your clipboard in one click.

---

## 🚀 Local Setup Instructions

### 1. Backend Setup (Flask)
From the project root:
```bash
cd backend
python -m venv venv

# Activate Virtual Environment:
# On Windows:
.\venv\Scripts\activate
# On macOS/Linux:
source venv/bin/activate

# Install Dependencies:
pip install -r requirements.txt

# Create .env File:
echo GEMINI_API_KEY=your_key_here > .env
# Open the .env file and paste your Gemini API key from Google AI Studio.

# Run Server:
python app.py
```
The backend server will launch at `http://localhost:5000`.

### 2. Frontend Setup (React)
Open a new terminal window from the project root:
```bash
cd frontend
npm install
npm run dev
```
Open your browser and navigate to `http://localhost:5173`.

---

## 🔗 Live Demo
Visit the production deploy: [https://bharatexplore.vercel.app](https://bharatexplore.vercel.app)

---

## ⚠️ Disclaimer
*This is an educational project. Local guidelines, safety warnings, and prices (monument ticket fees, taxi tariffs, hotel booking rates) vary by season and are subject to change. Always verify information with official local tourist bureaus before traveling.*