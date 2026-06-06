# C:\Users\mahak\.gemini\antigravity-ide\scratch\travel-expert\backend\app.py
import os
from flask import Flask, request, jsonify
from flask_cors import CORS
import expert_system
import gemini_service

app = Flask(__name__)
# Enable CORS for all routes (to allow request from Vite frontend running locally)
CORS(app, resources={r"/api/*": {"origins": "*"}})

@app.route("/api/health", methods=["GET"])
def health():
    return jsonify({
        "status": "ok",
        "message": "Travel Expert System running"
    }), 200

@app.route("/api/recommend", methods=["POST"])
def recommend():
    try:
        data = request.get_json()
        if not data:
            return jsonify({"error": "Missing request body"}), 400

        # Validate required preferences
        required_fields = ["budget", "duration", "season", "travelStyle", "companion", "region", "interests"]
        missing = [f for f in required_fields if f not in data]
        if missing:
            return jsonify({"error": f"Missing required preference field(s): {', '.join(missing)}"}), 400

        # Validate budget value
        if data["budget"] not in ["budget", "mid-range", "luxury"]:
            return jsonify({"error": "Invalid budget value"}), 400
            
        # Validate duration value
        if data["duration"] not in ["weekend", "week", "twoWeeks", "month"]:
            return jsonify({"error": "Invalid duration value"}), 400

        # Validate season value
        if data["season"] not in ["summer", "monsoon", "winter", "any"]:
            return jsonify({"error": "Invalid season value"}), 400

        # Validate travelStyle value
        if data["travelStyle"] not in ["adventure", "cultural", "relaxation", "spiritual", "nature", "foodie"]:
            return jsonify({"error": "Invalid travelStyle value"}), 400

        # Validate companion value
        if data["companion"] not in ["solo", "couple", "family", "friends"]:
            return jsonify({"error": "Invalid companion value"}), 400

        # Validate region value
        if data["region"] not in ["north", "south", "east", "west", "northeast", "any"]:
            return jsonify({"error": "Invalid region value"}), 400

        # Run Rule-Based Expert System to get top 5 recommended destinations
        destinations = expert_system.get_recommendations(data)
        if not destinations:
            return jsonify({"error": "No destinations found matching your criteria. Try adjusting your preferences."}), 404

        # Check for destination override request from the client
        destination_override = data.get("destinationOverride")
        top_pick = destinations[0]
        
        if destination_override:
            found_override = next((d for d in destinations if d["name"].lower() == destination_override.lower()), None)
            if found_override:
                top_pick = found_override
            else:
                # Fallback build from rules metadata if it is not in the top 5
                from rules.travel_rules import DESTINATION_METADATA
                meta = DESTINATION_METADATA.get(destination_override, {})
                top_pick = {
                    "name": destination_override,
                    "state": meta.get("state", "India"),
                    "tagline": meta.get("tagline", "Discover the magic of India"),
                    "matchScore": 85,
                    "highlights": meta.get("highlights", []),
                    "mustVisitPlaces": meta.get("mustVisitPlaces", []),
                    "hiddenGems": meta.get("hiddenGems", []),
                    "bestFor": meta.get("bestFor", ""),
                    "avoidIf": meta.get("avoidIf", ""),
                    "nearbyAttractions": meta.get("nearbyAttractions", [])
                }

        # Call Gemini AI Service to generate personalized itinerary & tips for the selected target pick
        ai_plan = gemini_service.generate_travel_plan(data, top_pick["name"])

        # Merge results into final TravelRecommendation response object
        response_payload = {
            "destinations": destinations,
            "topPick": top_pick,
            "itinerary": ai_plan.get("itinerary", []),
            "hotelOptions": ai_plan.get("hotelOptions", []),
            "budgetBreakdown": ai_plan.get("budgetBreakdown", {}),
            "foodSuggestions": ai_plan.get("foodSuggestions", []),
            "thingsToDo": ai_plan.get("thingsToDo", []),
            "mustVisitPlaces": ai_plan.get("mustVisitPlaces", []),
            "hiddenGems": ai_plan.get("hiddenGems", []),
            "howToReach": ai_plan.get("howToReach", {}),
            "packingTips": ai_plan.get("packingTips", []),
            "culturalTips": ai_plan.get("culturalTips", []),
            "bestTimeToVisit": ai_plan.get("bestTimeToVisit", ""),
            "aiInsight": ai_plan.get("aiInsight", "")
        }

        return jsonify(response_payload), 200

    except Exception as e:
        print(f"Error handling recommendation request: {e}")
        return jsonify({"error": "An internal server error occurred while generating your recommendations. Please try again."}), 500

if __name__ == "__main__":
    port = int(os.environ.get("PORT", 5000))
    debug_mode = os.environ.get("FLASK_ENV") == "development" or os.environ.get("DEBUG") == "True"
    app.run(host="0.0.0.0", port=port, debug=debug_mode)