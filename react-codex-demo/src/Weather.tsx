import { useState, useEffect } from 'react';

interface WeatherForecast {
  date: string;
  temperatureC: number;
  temperatureF: number;
  summary: string;
}

const weatherIcons: Record<string, string> = {
  'Freezing': '❄️',
  'Bracing': '🌬️',
  'Chilly': '🥶',
  'Cool': '🌤️',
  'Mild': '🌥️',
  'Warm': '☀️',
  'Balmy': '🌴',
  'Hot': '🔥',
  'Sweltering': '🥵',
  'Scorching': '🌡️',
};

export default function Weather() {
  const [forecasts, setForecasts] = useState<WeatherForecast[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchWeather = async () => {
      try {
        setLoading(true);
        const response = await fetch('http://localhost:8080/api/weather');
        if (!response.ok) {
          throw new Error(`API error: ${response.statusText}`);
        }
        const data = await response.json();
        setForecasts(data);
        setError(null);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch weather data');
        console.error('Weather fetch error:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchWeather();
  }, []);

  if (loading) {
    return (
      <div className="w-full px-4 py-12 text-center">
        <div className="inline-block animate-spin text-4xl">🌤️</div>
        <p className="text-gray-600 text-lg mt-4">Loading weather data...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="w-full px-4 py-12">
        <div className="bg-red-50 border-l-4 border-red-500 rounded-lg p-6">
          <p className="text-red-700 font-bold text-lg">Unable to Load Weather</p>
          <p className="text-red-600 mt-2">{error}</p>
          <p className="text-red-600 text-sm mt-3">💡 Make sure the API is running on http://localhost:5000</p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full px-4 py-8">
      <h2 className="text-3xl font-bold text-gray-900 mb-6">5-Day Forecast</h2>
      
      <div className="overflow-x-auto">
        <table className="w-full border-collapse bg-white rounded-lg shadow-sm overflow-hidden">
          <thead>
            <tr className="bg-gray-100 border-b-2 border-gray-300">
              <th className="px-4 py-3 text-left text-sm font-bold text-gray-700">Day</th>
              <th className="px-4 py-3 text-center text-sm font-bold text-gray-700">Icon</th>
              <th className="px-4 py-3 text-left text-sm font-bold text-gray-700">Condition</th>
              <th className="px-4 py-3 text-center text-sm font-bold text-gray-700">High</th>
              <th className="px-4 py-3 text-center text-sm font-bold text-gray-700">Low</th>
              <th className="px-4 py-3 text-left text-sm font-bold text-gray-700">Notes</th>
            </tr>
          </thead>
          <tbody>
            {forecasts.map((forecast, index) => (
              <tr key={index} className="border-b border-gray-200 hover:bg-blue-50 transition-colors">
                <td className="px-4 py-3 text-sm font-semibold text-gray-900">
                  {new Date(forecast.date).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}
                </td>
                <td className="px-4 py-3 text-center text-2xl">
                  {weatherIcons[forecast.summary] || '🌤️'}
                </td>
                <td className="px-4 py-3 text-sm text-gray-800">
                  {forecast.summary}
                </td>
                <td className="px-4 py-3 text-sm font-bold text-blue-600 text-center">
                  {forecast.temperatureF}°F
                </td>
                <td className="px-4 py-3 text-sm text-gray-600 text-center">
                  {Math.round(forecast.temperatureF * 0.8)}°F
                </td>
                <td className="px-4 py-3 text-sm text-gray-600">
                  Precip: 20% | Wind: 8mph
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
