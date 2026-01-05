import React, { useState } from "react";

interface WeatherResponse {
  city: string;
  condition: string;
  temperature: number;
  suggestion: string;
}

const WeatherSuggestion: React.FC = () => {
  const [city, setCity] = useState<string>("");
  const [weather, setWeather] = useState<WeatherResponse | null>(null);
  const [loading, setLoading] = useState<boolean>(false);

  const fetchWeather = async () => {
    try {
      setLoading(true);
      const response = await fetch(`http://localhost:5000/api/weather?city=${city}`);
      if (!response.ok) throw new Error("Failed to fetch weather");
      const data: WeatherResponse = await response.json();
      setWeather(data);
    } catch (err: unknown) {
      if (err instanceof Error) alert(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-4 border rounded-lg shadow-md bg-white">
      <h2 className="text-xl font-bold mb-2">🌦 Weather Suggestion</h2>
      <input
        type="text"
        placeholder="Enter city..."
        value={city}
        onChange={(e) => setCity(e.target.value)}
        className="border p-2 rounded mr-2"
      />
      <button
        onClick={fetchWeather}
        className="bg-blue-500 text-white px-4 py-2 rounded"
      >
        Get Weather
      </button>

      {loading && <p>Loading...</p>}
      {weather && (
        <div className="mt-3">
          <p><b>City:</b> {weather.city}</p>
          <p><b>Condition:</b> {weather.condition}</p>
          <p><b>Temperature:</b> {weather.temperature}°C</p>
          <p className="text-green-600"><b>Suggestion:</b> {weather.suggestion}</p>
        </div>
      )}
    </div>
  );
};

export default WeatherSuggestion;
