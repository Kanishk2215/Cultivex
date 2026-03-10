import { WEATHER_ADVICE } from '@/lib/constants';

// Mock weather data for demonstration
const MOCK_WEATHER_DATA = {
  'New Delhi': {
    temp: 28,
    humidity: 65,
    rainProbability: 30,
    windSpeed: 15,
    forecast: 'Clear skies with moderate wind',
  },
  'Mumbai': {
    temp: 32,
    humidity: 70,
    rainProbability: 20,
    windSpeed: 12,
    forecast: 'Hot and humid, clear skies',
  },
  'Bangalore': {
    temp: 26,
    humidity: 75,
    rainProbability: 40,
    windSpeed: 10,
    forecast: 'Partly cloudy, isolated showers expected',
  },
  'Punjab': {
    temp: 25,
    humidity: 60,
    rainProbability: 15,
    windSpeed: 18,
    forecast: 'Clear and cool',
  },
  'Gujarat': {
    temp: 30,
    humidity: 55,
    rainProbability: 10,
    windSpeed: 20,
    forecast: 'Dry and hot',
  },
};

export interface WeatherData {
  temp: number;
  humidity: number;
  rainProbability: number;
  windSpeed: number;
  forecast: string;
}

export async function getWeatherData(location: string = 'New Delhi'): Promise<WeatherData> {
  try {
    // Try to fetch real data from OpenWeather API if key is available
    if (process.env.WEATHER_API_KEY && process.env.WEATHER_API_KEY !== 'YOUR_KEY') {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${location}&appid=${process.env.WEATHER_API_KEY}&units=metric`
      );

      if (response.ok) {
        const data = await response.json();
        return {
          temp: Math.round(data.main.temp),
          humidity: data.main.humidity,
          rainProbability: data.clouds.all || 0,
          windSpeed: Math.round(data.wind.speed),
          forecast: data.weather[0].main,
        };
      }
    }

    // Fallback to mock data
    return MOCK_WEATHER_DATA[location as keyof typeof MOCK_WEATHER_DATA] || MOCK_WEATHER_DATA['New Delhi'];
  } catch (error) {
    console.error('Weather fetch error:', error);
    return MOCK_WEATHER_DATA['New Delhi'];
  }
}

export function generateFarmingAdvice(weather: WeatherData): string {
  const { temp, rainProbability, humidity } = weather;

  if (temp > 35) {
    return WEATHER_ADVICE.extreme_heat;
  } else if (temp < 5) {
    return WEATHER_ADVICE.extreme_cold;
  } else if (rainProbability > 70) {
    return WEATHER_ADVICE.heavy_rain;
  } else if (rainProbability < 10 && humidity < 40) {
    return WEATHER_ADVICE.drought;
  }

  return WEATHER_ADVICE.optimal;
}
