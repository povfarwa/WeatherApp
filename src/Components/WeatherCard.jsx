function WeatherCard({ weather }) {
  return (
    <div className="mt-4 p-4 bg-gray-100 rounded shadow-md">
      <h2 className="text-xl font-semibold">{weather.name}</h2>
      <p>🌡️ Temperature: {weather.main.temp}°C</p>
      <p>💧 Humidity: {weather.main.humidity}%</p>
      <p>🌬️ Wind Speed: {weather.wind.speed} m/s</p>
      <p>☁️ Condition: {weather.weather[0].description}</p>
    </div>
  );
}

export default WeatherCard;
