'use client';

import { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Cloud, CloudRain, Wind, Droplets, AlertCircle } from 'lucide-react';
import { getWeatherData, generateFarmingAdvice, WeatherData } from '@/lib/services/weatherService';

const LOCATIONS = ['New Delhi', 'Mumbai', 'Bangalore', 'Punjab', 'Gujarat'];

export default function WeatherAdvisor() {
  const [selectedLocation, setSelectedLocation] = useState('New Delhi');
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [advice, setAdvice] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchWeather();
  }, []);

  const fetchWeather = async () => {
    setLoading(true);
    setError(null);

    try {
      const weatherData = await getWeatherData(selectedLocation);
      setWeather(weatherData);
      setAdvice(generateFarmingAdvice(weatherData));
    } catch (err) {
      setError('Failed to fetch weather data');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleLocationChange = (location: string) => {
    setSelectedLocation(location);
    // Fetch new data
    setLoading(true);
    setError(null);

    getWeatherData(location)
      .then((data) => {
        setWeather(data);
        setAdvice(generateFarmingAdvice(data));
      })
      .catch(() => {
        setError('Failed to fetch weather data');
      })
      .finally(() => {
        setLoading(false);
      });
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-foreground mb-2">Weather Advisor</h2>
        <p className="text-muted-foreground">
          Real-time weather data and farming recommendations based on current conditions
        </p>
      </div>

      <Card className="p-6">
        <div className="mb-6">
          <Label className="text-sm font-medium mb-4 block">Select Location</Label>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
            {LOCATIONS.map((location) => (
              <Button
                key={location}
                onClick={() => handleLocationChange(location)}
                variant={selectedLocation === location ? 'default' : 'outline'}
                className="text-sm"
              >
                {location}
              </Button>
            ))}
          </div>
        </div>
      </Card>

      {loading && (
        <Card className="p-12 text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading weather data...</p>
        </Card>
      )}

      {error && (
        <Card className="p-6 border-destructive/50 bg-destructive/5">
          <div className="flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-destructive mt-0.5 flex-shrink-0" />
            <p className="text-sm text-destructive">{error}</p>
          </div>
        </Card>
      )}

      {weather && !loading && (
        <div className="space-y-6">
          {/* Current Weather */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Card className="p-6 bg-gradient-to-br from-blue-500/10 to-cyan-500/10 border-blue-200/50">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-muted-foreground font-semibold mb-2">TEMPERATURE</p>
                  <p className="text-4xl font-bold text-foreground">{weather.temp}°C</p>
                </div>
                <Cloud className="w-12 h-12 text-blue-500 opacity-50" />
              </div>
            </Card>

            <Card className="p-6 bg-gradient-to-br from-green-500/10 to-emerald-500/10 border-green-200/50">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-muted-foreground font-semibold mb-2">HUMIDITY</p>
                  <p className="text-4xl font-bold text-foreground">{weather.humidity}%</p>
                </div>
                <Droplets className="w-12 h-12 text-green-500 opacity-50" />
              </div>
            </Card>

            <Card className="p-6 bg-gradient-to-br from-purple-500/10 to-pink-500/10 border-purple-200/50">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-muted-foreground font-semibold mb-2">RAIN PROBABILITY</p>
                  <p className="text-4xl font-bold text-foreground">{weather.rainProbability}%</p>
                </div>
                <CloudRain className="w-12 h-12 text-purple-500 opacity-50" />
              </div>
            </Card>

            <Card className="p-6 bg-gradient-to-br from-orange-500/10 to-red-500/10 border-orange-200/50">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-muted-foreground font-semibold mb-2">WIND SPEED</p>
                  <p className="text-4xl font-bold text-foreground">{weather.windSpeed} km/h</p>
                </div>
                <Wind className="w-12 h-12 text-orange-500 opacity-50" />
              </div>
            </Card>
          </div>

          {/* Forecast */}
          <Card className="p-6">
            <h4 className="font-semibold text-foreground mb-4">Weather Forecast</h4>
            <p className="text-lg text-foreground">{weather.forecast}</p>
          </Card>

          {/* Farming Advice */}
          <Card className="p-6 border-primary/50 bg-gradient-to-r from-primary/5 to-accent/5">
            <h4 className="font-semibold text-foreground mb-4">Farming Recommendations</h4>
            <p className="text-base text-foreground leading-relaxed">{advice}</p>
          </Card>

          {/* Detailed Advice */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="p-6">
              <h4 className="font-semibold text-foreground mb-4">Today's Activities</h4>
              <ul className="space-y-3">
                {weather.temp > 30 && (
                  <li className="flex items-start gap-3">
                    <span className="text-primary">•</span>
                    <span className="text-sm text-foreground">Increase irrigation frequency due to high temperature</span>
                  </li>
                )}
                {weather.rainProbability > 60 && (
                  <li className="flex items-start gap-3">
                    <span className="text-primary">•</span>
                    <span className="text-sm text-foreground">Avoid pesticide spraying due to high rain probability</span>
                  </li>
                )}
                {weather.humidity > 70 && (
                  <li className="flex items-start gap-3">
                    <span className="text-primary">•</span>
                    <span className="text-sm text-foreground">Monitor for disease with high humidity conditions</span>
                  </li>
                )}
                {weather.windSpeed > 20 && (
                  <li className="flex items-start gap-3">
                    <span className="text-primary">•</span>
                    <span className="text-sm text-foreground">High wind speeds - secure loose materials and plants</span>
                  </li>
                )}
                {weather.temp < 10 && (
                  <li className="flex items-start gap-3">
                    <span className="text-primary">•</span>
                    <span className="text-sm text-foreground">Low temperature - protect sensitive crops from frost</span>
                  </li>
                )}
                {weather.rainProbability < 20 && (
                  <li className="flex items-start gap-3">
                    <span className="text-primary">•</span>
                    <span className="text-sm text-foreground">Low rainfall expected - water your fields accordingly</span>
                  </li>
                )}
              </ul>
            </Card>

            <Card className="p-6">
              <h4 className="font-semibold text-foreground mb-4">Next 7 Days Alert</h4>
              <div className="space-y-3">
                <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                  <p className="text-sm font-medium text-blue-900">Favorable Conditions</p>
                  <p className="text-xs text-blue-700 mt-1">Good for planting and field operations</p>
                </div>
                <div className="p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                  <p className="text-sm font-medium text-yellow-900">Monitor Humidity</p>
                  <p className="text-xs text-yellow-700 mt-1">Keep watch for fungal diseases</p>
                </div>
                <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
                  <p className="text-sm font-medium text-green-900">Water Management</p>
                  <p className="text-xs text-green-700 mt-1">Plan irrigation based on rainfall forecast</p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      )}
    </div>
  );
}
