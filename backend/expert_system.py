# C:\Users\mahak\.gemini\antigravity-ide\scratch\travel-expert\backend\expert_system.py
from rules.travel_rules import ALL_RULES, DESTINATION_METADATA

def matches_conditions(preferences: dict, conditions: dict) -> bool:
    """
    Evaluates if user preferences satisfy a rule's conditions.
    Conditions is a dictionary of list values. A match occurs if:
    - The preference value is in the condition list
    - OR the condition list contains 'any'
    - If user preference is a list (e.g., interests), they must overlap or condition has 'any'.
    """
    for cond_key, cond_values in conditions.items():
        if cond_key not in preferences:
            continue
        
        user_val = preferences[cond_key]
        
        # If user val is a list (e.g. interests)
        if isinstance(user_val, list):
            # Check overlap
            if not any(v.lower() == cv.lower() for v in user_val for cv in cond_values) and "any" not in [cv.lower() for cv in cond_values]:
                return False
        else:
            # Single value check
            if user_val.lower() not in [cv.lower() for cv in cond_values] and "any" not in [cv.lower() for cv in cond_values]:
                return False
                
    return True

def get_recommendations(preferences: dict) -> list:
    """
    Evaluates rules against preferences and returns top 5 destinations.
    Each returned destination is hydrated with metadata and a match score percentage.
    """
    # 1. Initialize all known destinations with a small base score (e.g., 5)
    # to ensure we always have candidates even if rules are very restrictive.
    scores = {dest: 5 for dest in DESTINATION_METADATA.keys()}
    
    # 2. Add rule weights
    for rule in ALL_RULES:
        if matches_conditions(preferences, rule["conditions"]):
            for dest in rule["destinations"]:
                if dest in scores:
                    scores[dest] += rule["weight"]
                    
    # 3. Sort by score descending
    sorted_scores = sorted(scores.items(), key=lambda x: x[1], reverse=True)
    
    # Normalize scores to look like realistic match percentages (e.g., between 65% and 98%)
    max_score = sorted_scores[0][1] if sorted_scores else 5
    min_score = sorted_scores[-1][1] if sorted_scores else 5
    
    recommendations = []
    for dest_name, raw_score in sorted_scores[:5]:
        meta = DESTINATION_METADATA.get(dest_name, {})
        
        # Calculate a realistic percentage based on raw scores
        if max_score == min_score:
            match_percentage = 85
        else:
            # Map score to range [70, 98]
            match_percentage = int(70 + (raw_score - min_score) / (max_score - min_score) * 28)
            
        recommendations.append({
            "name": dest_name,
            "state": meta.get("state", "India"),
            "tagline": meta.get("tagline", "Discover the magic of India"),
            "matchScore": match_percentage,
            "highlights": meta.get("highlights", []),
            "mustVisitPlaces": meta.get("mustVisitPlaces", []),
            "hiddenGems": meta.get("hiddenGems", []),
            "bestFor": meta.get("bestFor", ""),
            "avoidIf": meta.get("avoidIf", ""),
            "nearbyAttractions": meta.get("nearbyAttractions", [])
        })
        
    return recommendations

if __name__ == "__main__":
    # Test execution
    test_prefs = {
        "budget": "budget",
        "duration": "week",
        "season": "winter",
        "travelStyle": "adventure",
        "companion": "solo",
        "region": "northeast",
        "interests": ["Mountains", "Trekking"]
    }
    recs = get_recommendations(test_prefs)
    print("Test Recommendations:")
    for r in recs:
        print(f"- {r['name']} ({r['state']}): {r['matchScore']}% match. Highlights: {r['highlights']}")