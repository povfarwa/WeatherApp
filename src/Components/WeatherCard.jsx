function WeatherCard({ weather }) {
  const getWeatherIcon = (condition) => {
    const iconMap = {
      'clear': '☀️',
      'clouds': '☁️',
      'rain': '🌧️',
      'snow': '❄️',
      'thunderstorm': '⛈️',
      'drizzle': '🌦️',
      'mist': '🌫️',
      'fog': '🌫️',
      'haze': '🌫️'
    };
    
    const mainCondition = condition.toLowerCase();
    return iconMap[mainCondition] || '🌤️';
  };

  const formatTemp = (temp) => Math.round(temp);

  return (
    <div className="mt-6 bg-white/30 backdrop-blur-lg rounded-2xl p-6 shadow-xl border border-white/20 animate-fade-in">
      {/* Header with city name and main icon */}
      <div className="text-center mb-4 sm:mb-6">
        <h2 className="text-xl sm:text-2xl font-bold text-white mb-2">{weather.name}</h2>
        <div className="text-4xl sm:text-6xl mb-2">{getWeatherIcon(weather.weather[0].main)}</div>
        <p className="text-white/90 text-base sm:text-lg capitalize font-medium">
          {weather.weather[0].description}
        </p>
      </div>

      {/* Main temperature */}
      <div className="text-center mb-4 sm:mb-6">
        <div className="text-4xl sm:text-5xl font-bold text-white mb-2">
          {formatTemp(weather.main.temp)}°C
        </div>
        <div className="text-white/80 text-xs sm:text-sm">
          Feels like {formatTemp(weather.main.feels_like)}°C
        </div>
      </div>

      {/* Weather details grid */}
      <div className="grid grid-cols-2 gap-3 sm:gap-4">
        <div className="bg-white/20 backdrop-blur-sm rounded-xl p-3 sm:p-4 text-center">
          <div className="text-xl sm:text-2xl mb-1">💧</div>
          <div className="text-white/90 text-xs sm:text-sm font-medium">Humidity</div>
          <div className="text-white text-base sm:text-lg font-bold">{weather.main.humidity}%</div>
        </div>

        <div className="bg-white/20 backdrop-blur-sm rounded-xl p-3 sm:p-4 text-center">
          <div className="text-xl sm:text-2xl mb-1">🌬️</div>
          <div className="text-white/90 text-xs sm:text-sm font-medium">Wind Speed</div>
          <div className="text-white text-base sm:text-lg font-bold">{weather.wind.speed} m/s</div>
        </div>

        <div className="bg-white/20 backdrop-blur-sm rounded-xl p-3 sm:p-4 text-center">
          <div className="text-xl sm:text-2xl mb-1">🌡️</div>
          <div className="text-white/90 text-xs sm:text-sm font-medium">Min Temp</div>
          <div className="text-white text-base sm:text-lg font-bold">{formatTemp(weather.main.temp_min)}°C</div>
        </div>

        <div className="bg-white/20 backdrop-blur-sm rounded-xl p-3 sm:p-4 text-center">
          <div className="text-xl sm:text-2xl mb-1">🔥</div>
          <div className="text-white/90 text-xs sm:text-sm font-medium">Max Temp</div>
          <div className="text-white text-base sm:text-lg font-bold">{formatTemp(weather.main.temp_max)}°C</div>
        </div>
      </div>

      {/* Additional info */}
      <div className="mt-4 pt-4 border-t border-white/20">
        <div className="flex flex-col sm:flex-row justify-between text-white/80 text-xs sm:text-sm gap-1 sm:gap-0">
          <span>Pressure: {weather.main.pressure} hPa</span>
          <span>Visibility: {weather.visibility ? `${weather.visibility/1000} km` : 'N/A'}</span>
        </div>
      </div>
    </div>
  );
}

export default WeatherCard;
