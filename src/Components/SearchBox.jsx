import { useState } from "react";
import axios from "axios";
import WeatherCard from "./WeatherCard";

function SearchBox() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");

  const API_KEY = "c366008a713314a64f22f8527cfa7422"; // Your real API key

  const handleSearch = async () => {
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
    }
  };

  return (
    <div className="p-6 max-w-md mx-auto text-center">
      <h1 className="text-2xl font-bold mb-4 text-blue-600">🌤️ Weather App</h1>

      <div className="flex justify-center mb-4">
        <input
          type="text"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="Enter city name..."
          className="border border-gray-400 p-2 rounded-l w-2/3"
        />
        <button
          onClick={handleSearch}
          className="bg-blue-500 text-white px-4 rounded-r hover:bg-blue-600"
        >
          Search
        </button>
      </div>

      {error && <p className="text-red-500">{error}</p>}

      {weather && <WeatherCard weather={weather} />}
    </div>
  );
}

export default SearchBox;
