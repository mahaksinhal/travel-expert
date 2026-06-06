import { useState } from "react";
import axios from "axios";
import type { UserPreferences, TravelRecommendation, Destination } from "../types";

const DEFAULT_API_URL = "http://localhost:5000";

export const useRecommendation = () => {
  const [recommendation, setRecommendation] = useState<TravelRecommendation | null>(null);
  const [selectedDest, setSelectedDest] = useState<Destination | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const fetchRecommendation = async (prefs: UserPreferences) => {
    setLoading(true);
    setError(null);
    setRecommendation(null);
    setSelectedDest(null);

    const apiUrl = import.meta.env.VITE_API_URL || DEFAULT_API_URL;
    
    try {
      const response = await axios.post<TravelRecommendation>(
        `${apiUrl}/api/recommend`,
        prefs,
        {
          headers: {
            "Content-Type": "application/json",
          },
          timeout: 75000, // 75 seconds timeout to accommodate Render free-tier cold starts + Gemini API calls
        }
      );
      
      setRecommendation(response.data);
      setSelectedDest(response.data.topPick);
      setLoading(false);
      return response.data;
    } catch (err: any) {
      console.error("Error fetching recommendations:", err);
      let errMsg = "Unable to connect to the backend server. Make sure it is running locally on port 5000.";
      
      if (err.response && err.response.data && err.response.data.error) {
        errMsg = err.response.data.error;
      } else if (err.message) {
        errMsg = err.message;
      }
      
      setError(errMsg);
      setLoading(false);
      return null;
    }
  };

  const resetAll = () => {
    setRecommendation(null);
    setSelectedDest(null);
    setError(null);
    setLoading(false);
  };

  return {
    recommendation,
    selectedDest,
    setSelectedDest,
    loading,
    error,
    fetchRecommendation,
    resetAll,
  };
};
