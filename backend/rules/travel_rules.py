# C:\Users\mahak\.gemini\antigravity-ide\scratch\travel-expert\backend\rules\travel_rules.py
from destination_data import DESTINATIONS as DESTINATION_METADATA

ALL_RULES = [
    # --- NORTH INDIA RULES ---
    {
        "id": "R001",
        "conditions": {"budget": ["budget", "mid-range"], "travelStyle": ["adventure"], "season": ["winter", "any"], "region": ["north", "any"], "companion": ["solo", "friends"]},
        "destinations": ["Spiti Valley", "Kasol", "Manali"],
        "weight": 20
    },
    {
        "id": "R002",
        "conditions": {"budget": ["luxury", "mid-range"], "travelStyle": ["relaxation", "cultural"], "season": ["winter", "any"], "region": ["north", "any"], "companion": ["couple", "family"]},
        "destinations": ["Udaipur", "Jaipur", "Jodhpur"],
        "weight": 20
    },
    {
        "id": "R003",
        "conditions": {"budget": ["budget", "mid-range"], "travelStyle": ["spiritual"], "region": ["north", "any"]},
        "destinations": ["Varanasi", "Rishikesh", "Haridwar"],
        "weight": 25
    },
    {
        "id": "R004",
        "conditions": {"budget": ["luxury"], "travelStyle": ["cultural"], "season": ["winter", "any"], "region": ["north", "any"]},
        "destinations": ["Jaipur", "Udaipur", "Agra"],
        "weight": 25
    },
    {
        "id": "R005",
        "conditions": {"budget": ["budget", "mid-range"], "travelStyle": ["nature", "relaxation"], "season": ["summer", "any"], "region": ["north", "any"]},
        "destinations": ["Mussoorie", "Nainital", "McLeod Ganj"],
        "weight": 18
    },
    {
        "id": "R006",
        "conditions": {"budget": ["luxury", "mid-range"], "travelStyle": ["adventure"], "season": ["summer", "any"], "region": ["north", "any"]},
        "destinations": ["Leh-Ladakh", "Manali"],
        "weight": 22
    },
    {
        "id": "R007",
        "conditions": {"travelStyle": ["foodie"], "region": ["north", "any"]},
        "destinations": ["Delhi", "Amritsar", "Jaipur"],
        "weight": 20
    },
    {
        "id": "R008",
        "conditions": {"companion": ["solo", "friends"], "travelStyle": ["adventure"], "region": ["north", "any"]},
        "destinations": ["Kasol", "Rishikesh", "Spiti Valley"],
        "weight": 15
    },
    {
        "id": "R009",
        "conditions": {"companion": ["family"], "travelStyle": ["cultural", "relaxation"], "region": ["north", "any"]},
        "destinations": ["Mathura-Vrindavan", "Agra", "Nainital"],
        "weight": 18
    },
    {
        "id": "R010",
        "conditions": {"season": ["monsoon"], "region": ["north", "any"], "travelStyle": ["spiritual"]},
        "destinations": ["Haridwar", "Rishikesh", "Varanasi"],
        "weight": 12
    },

    # --- SOUTH INDIA RULES ---
    {
        "id": "R011",
        "conditions": {"budget": ["budget", "mid-range"], "travelStyle": ["relaxation"], "season": ["winter", "any"], "region": ["south", "any"], "companion": ["solo", "couple", "friends"]},
        "destinations": ["Varkala", "Alleppey"],
        "weight": 20
    },
    {
        "id": "R012",
        "conditions": {"budget": ["luxury", "mid-range"], "travelStyle": ["nature", "relaxation"], "season": ["winter", "any"], "region": ["south", "any"], "companion": ["couple", "family"]},
        "destinations": ["Munnar", "Coorg"],
        "weight": 20
    },
    {
        "id": "R013",
        "conditions": {"budget": ["budget", "mid-range"], "travelStyle": ["cultural", "adventure"], "region": ["south", "any"], "companion": ["solo", "friends"]},
        "destinations": ["Hampi", "Mysore"],
        "weight": 22
    },
    {
        "id": "R014",
        "conditions": {"budget": ["luxury", "mid-range"], "travelStyle": ["relaxation", "cultural"], "region": ["south", "any"]},
        "destinations": ["Pondicherry", "Mysore"],
        "weight": 18
    },
    {
        "id": "R015",
        "conditions": {"travelStyle": ["nature", "adventure"], "season": ["summer", "any"], "region": ["south", "any"]},
        "destinations": ["Wayanad", "Chikmagalur", "Ooty"],
        "weight": 18
    },
    {
        "id": "R016",
        "conditions": {"travelStyle": ["spiritual"], "region": ["south", "any"]},
        "destinations": ["Madurai", "Hampi"],
        "weight": 25
    },
    {
        "id": "R017",
        "conditions": {"budget": ["budget", "mid-range"], "travelStyle": ["nature"], "region": ["south", "any"]},
        "destinations": ["Araku Valley", "Wayanad"],
        "weight": 18
    },
    {
        "id": "R018",
        "conditions": {"budget": ["luxury", "mid-range"], "travelStyle": ["relaxation"], "region": ["south", "any"], "companion": ["family", "couple"]},
        "destinations": ["Vizag", "Pondicherry", "Munnar"],
        "weight": 15
    },
    {
        "id": "R019",
        "conditions": {"season": ["monsoon"], "region": ["south", "any"]},
        "destinations": ["Munnar", "Coorg", "Wayanad"],
        "weight": 22
    },
    {
        "id": "R020",
        "conditions": {"travelStyle": ["relaxation"], "season": ["summer", "any"], "region": ["south", "any"]},
        "destinations": ["Kodaikanal", "Ooty"],
        "weight": 20
    },

    # --- WEST INDIA RULES ---
    {
        "id": "R021",
        "conditions": {"budget": ["budget", "mid-range", "luxury"], "travelStyle": ["relaxation"], "season": ["winter", "any"], "region": ["west", "any"], "companion": ["solo", "couple", "friends"]},
        "destinations": ["Goa"],
        "weight": 25
    },
    {
        "id": "R022",
        "conditions": {"budget": ["luxury", "mid-range"], "travelStyle": ["cultural", "foodie"], "region": ["west", "any"]},
        "destinations": ["Mumbai", "Ahmedabad"],
        "weight": 18
    },
    {
        "id": "R023",
        "conditions": {"season": ["monsoon", "any"], "travelStyle": ["nature", "adventure"], "region": ["west", "any"]},
        "destinations": ["Lonavala", "Mahabaleshwar"],
        "weight": 25
    },
    {
        "id": "R024",
        "conditions": {"budget": ["mid-range", "luxury"], "travelStyle": ["cultural", "nature"], "season": ["winter", "any"], "region": ["west", "any"]},
        "destinations": ["Rann of Kutch", "Ajanta-Ellora"],
        "weight": 22
    },
    {
        "id": "R025",
        "conditions": {"travelStyle": ["foodie"], "region": ["west", "any"]},
        "destinations": ["Ahmedabad", "Mumbai"],
        "weight": 15
    },
    {
        "id": "R026",
        "conditions": {"companion": ["family"], "travelStyle": ["cultural", "relaxation"], "region": ["west", "any"]},
        "destinations": ["Ahmedabad", "Mahabaleshwar"],
        "weight": 15
    },
    {
        "id": "R027",
        "conditions": {"budget": ["budget"], "travelStyle": ["adventure", "cultural"], "region": ["west", "any"]},
        "destinations": ["Ajanta-Ellora", "Goa"],
        "weight": 15
    },

    # --- EAST INDIA RULES ---
    {
        "id": "R028",
        "conditions": {"budget": ["budget", "mid-range"], "travelStyle": ["nature", "relaxation"], "season": ["summer", "any"], "region": ["east", "any"]},
        "destinations": ["Darjeeling", "Gangtok"],
        "weight": 22
    },
    {
        "id": "R029",
        "conditions": {"budget": ["budget", "mid-range"], "travelStyle": ["spiritual", "relaxation"], "region": ["east", "any"]},
        "destinations": ["Puri", "Konark"],
        "weight": 22
    },
    {
        "id": "R030",
        "conditions": {"budget": ["luxury", "mid-range"], "travelStyle": ["cultural", "foodie"], "region": ["east", "any"]},
        "destinations": ["Kolkata"],
        "weight": 20
    },
    {
        "id": "R031",
        "conditions": {"budget": ["mid-range", "luxury"], "travelStyle": ["nature", "adventure"], "region": ["east", "any"]},
        "destinations": ["Sundarbans", "Gangtok"],
        "weight": 18
    },
    {
        "id": "R032",
        "conditions": {"travelStyle": ["cultural"], "region": ["east", "any"]},
        "destinations": ["Bhubaneswar", "Kolkata", "Konark"],
        "weight": 18
    },
    {
        "id": "R033",
        "conditions": {"companion": ["family"], "travelStyle": ["relaxation"], "region": ["east", "any"]},
        "destinations": ["Puri", "Darjeeling"],
        "weight": 15
    },
    {
        "id": "R034",
        "conditions": {"season": ["winter"], "region": ["east", "any"]},
        "destinations": ["Sundarbans", "Kolkata", "Puri"],
        "weight": 15
    },

    # --- NORTHEAST RULES ---
    {
        "id": "R035",
        "conditions": {"budget": ["budget", "mid-range"], "travelStyle": ["adventure", "nature"], "season": ["winter", "monsoon", "any"], "region": ["northeast", "any"], "companion": ["solo", "friends"]},
        "destinations": ["Meghalaya", "Dzukou Valley"],
        "weight": 25
    },
    {
        "id": "R036",
        "conditions": {"budget": ["luxury", "mid-range"], "travelStyle": ["nature"], "season": ["winter", "any"], "region": ["northeast", "any"]},
        "destinations": ["Kaziranga", "Tawang"],
        "weight": 22
    },
    {
        "id": "R037",
        "conditions": {"budget": ["budget", "mid-range"], "travelStyle": ["cultural", "adventure"], "region": ["northeast", "any"]},
        "destinations": ["Ziro Valley", "Meghalaya"],
        "weight": 20
    },
    {
        "id": "R038",
        "conditions": {"travelStyle": ["adventure", "nature"], "season": ["summer", "any"], "region": ["northeast", "any"]},
        "destinations": ["Tawang", "Dzukou Valley"],
        "weight": 22
    },
    {
        "id": "R039",
        "conditions": {"companion": ["friends", "solo"], "travelStyle": ["cultural", "relaxation"], "region": ["northeast", "any"]},
        "destinations": ["Ziro Valley", "Meghalaya"],
        "weight": 15
    },
    {
        "id": "R040",
        "conditions": {"season": ["winter"], "region": ["northeast", "any"]},
        "destinations": ["Kaziranga", "Tawang", "Meghalaya"],
        "weight": 15
    },

    # --- INTEREST SPECIFIC RULES ---
    {
        "id": "R041",
        "conditions": {"interests": ["Beaches"]},
        "destinations": ["Goa", "Varkala", "Puri", "Vizag"],
        "weight": 25
    },
    {
        "id": "R042",
        "conditions": {"interests": ["Mountains"]},
        "destinations": ["Leh-Ladakh", "Spiti Valley", "Tawang", "Darjeeling", "Gangtok", "Manali", "McLeod Ganj"],
        "weight": 25
    },
    {
        "id": "R043",
        "conditions": {"interests": ["Forts & Palaces"]},
        "destinations": ["Jaipur", "Udaipur", "Jodhpur", "Jaisalmer", "Agra", "Mysore", "Hampi"],
        "weight": 25
    },
    {
        "id": "R044",
        "conditions": {"interests": ["Wildlife"]},
        "destinations": ["Kaziranga", "Sundarbans", "Wayanad", "Leh-Ladakh"],
        "weight": 25
    },
    {
        "id": "R045",
        "conditions": {"interests": ["Spiritual"]},
        "destinations": ["Varanasi", "Mathura-Vrindavan", "Rishikesh", "Haridwar", "Amritsar", "Madurai", "Puri"],
        "weight": 25
    },
    {
        "id": "R046",
        "conditions": {"interests": ["Scenic Train Rides"]},
        "destinations": ["Ooty", "Darjeeling", "Araku Valley", "Shimla"],
        "weight": 25
    },
    {
        "id": "R047",
        "conditions": {"interests": ["Backwaters"]},
        "destinations": ["Alleppey", "Munnar"],
        "weight": 25
    },
    {
        "id": "R048",
        "conditions": {"interests": ["Trekking"]},
        "destinations": ["Dzukou Valley", "Kasol", "McLeod Ganj", "Spiti Valley", "Leh-Ladakh", "Munnar", "Kodaikanal"],
        "weight": 25
    },
    {
        "id": "R049",
        "conditions": {"interests": ["Photography"]},
        "destinations": ["Udaipur", "Jodhpur", "Rann of Kutch", "Hampi", "Kolkata", "Meghalaya"],
        "weight": 15
    },
    {
        "id": "R050",
        "conditions": {"interests": ["Art & Craft"]},
        "destinations": ["Puri", "Ahmedabad", "Jaipur", "Ziro Valley", "Kolkata"],
        "weight": 15
    },
    {
        "id": "R051",
        "conditions": {"interests": ["Shopping"]},
        "destinations": ["Delhi", "Mumbai", "Jaipur", "Kolkata"],
        "weight": 15
    },
    {
        "id": "R052",
        "conditions": {"interests": ["Sunsets"]},
        "destinations": ["Varkala", "Goa", "Udaipur", "Jodhpur", "Kodaikanal", "Konark"],
        "weight": 15
    }
]