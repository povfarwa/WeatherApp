import { useState } from "react";
import axios from "axios";
import WeatherCard from "./WeatherCard";
import LoadingSpinner from "./LoadingSpinner";

function SearchBox() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const API_KEY = "c366008a713314a64f22f8527cfa7422"; // Your real API key

  const handleSearch = async () => {
    if (!city.trim()) return;
    
    setIsLoading(true);
    setError("");
    
    try {
      const response = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      );
      console.log("API Response:", response.data);
      setWeather(response.data);
      setError("");
    } catch (err) {
      console.log("Error:", err.response?.data);
      setError("City not found or invalid API key");
      setWeather(null);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-white/20 backdrop-blur-lg rounded-3xl p-6 sm:p-8 w-full mx-auto text-center shadow-2xl border border-white/20">
      <h1 className="text-2xl sm:text-3xl font-bold mb-4 sm:mb-6 text-white drop-shadow-lg">
        🌤️ Weather App
      </h1>

      <div className="flex flex-col sm:flex-row justify-center mb-4 sm:mb-6 gap-2 sm:gap-0">
        <div className="relative flex-1 max-w-xs mx-auto sm:mx-0">
          <input
            type="text"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
            placeholder="Enter city name..."
            className="w-full bg-white/90 backdrop-blur-sm border-0 p-3 sm:p-4 rounded-2xl sm:rounded-l-2xl sm:rounded-r-none text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white/50 transition-all duration-300 shadow-lg text-sm sm:text-base"
            disabled={isLoading}
          />
        </div>
        <button
          onClick={handleSearch}
          disabled={isLoading || !city.trim()}
          className="bg-white/90 hover:bg-white text-blue-600 px-4 sm:px-6 py-3 sm:py-4 rounded-2xl sm:rounded-l-none sm:rounded-r-2xl hover:scale-105 transition-all duration-300 shadow-lg font-semibold disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 text-sm sm:text-base"
        >
          {isLoading ? '🔍' : 'Search'}
        </button>
      </div>

      {error && (
        <div className="mb-4 p-3 bg-red-500/20 backdrop-blur-sm border border-red-300/20 rounded-xl">
          <p className="text-red-100 font-medium text-sm sm:text-base">{error}</p>
        </div>
      )}

      {isLoading && <LoadingSpinner />}

      {weather && !isLoading && <WeatherCard weather={weather} />}
    </div>
  );
}

export default SearchBox;
