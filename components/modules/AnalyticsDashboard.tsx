'use client';

import { useState, useMemo } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { getAllCommodities, generatePricePredictions } from '@/lib/services/priceService';
import { BarChart3, TrendingUp } from 'lucide-react';

export default function AnalyticsDashboard() {
  const [selectedCrop, setSelectedCrop] = useState('Rice');
  const [timeRange, setTimeRange] = useState<'week' | 'month' | 'year'>('month');

  const commodities = useMemo(() => getAllCommodities(), []);

  const predictions = useMemo(() => {
    const days = timeRange === 'week' ? 7 : timeRange === 'month' ? 30 : 365;
    const data = generatePricePredictions(selectedCrop, days);
    return data.map((d) => ({
      ...d,
      date: d.date.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
      }),
    }));
  }, [selectedCrop, timeRange]);

  // Generate mock historical data
  const historicalData = useMemo(() => {
    const data = [];
    const now = new Date();
    for (let i = 30; i >= 0; i--) {
      const date = new Date(now);
      date.setDate(date.getDate() - i);
      data.push({
        date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        price: 2000 + Math.random() * 500 - 100 * (i / 30),
        volume: 1000 + Math.random() * 500,
      });
    }
    return data;
  }, []);

  // Generate yield comparison data
  const yieldData = useMemo(
    () => [
      { crop: 'Rice', yield: 50, average: 45 },
      { crop: 'Wheat', yield: 45, average: 42 },
      { crop: 'Maize', yield: 55, average: 50 },
      { crop: 'Cotton', yield: 20, average: 18 },
      { crop: 'Tomato', yield: 70, average: 65 },
    ],
    []
  );

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-foreground mb-2">Analytics Dashboard</h2>
        <p className="text-muted-foreground">
          View price trends, predictions, and market analysis
        </p>
      </div>

      {/* Controls */}
      <Card className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="text-sm font-medium text-foreground mb-3 block">Select Crop</label>
            <select
              value={selectedCrop}
              onChange={(e) => setSelectedCrop(e.target.value)}
              className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground text-sm"
            >
              {commodities.map((crop) => (
                <option key={crop} value={crop}>
                  {crop}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-sm font-medium text-foreground mb-3 block">Time Range</label>
            <div className="flex gap-2">
              {(['week', 'month', 'year'] as const).map((range) => (
                <Button
                  key={range}
                  onClick={() => setTimeRange(range)}
                  variant={timeRange === range ? 'default' : 'outline'}
                  className="flex-1 text-sm capitalize"
                >
                  {range}
                </Button>
              ))}
            </div>
          </div>
        </div>
      </Card>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="p-6 bg-gradient-to-br from-blue-500/10 to-cyan-500/10 border-blue-200/50">
          <p className="text-xs text-muted-foreground font-semibold mb-2">CURRENT PRICE</p>
          <p className="text-3xl font-bold text-foreground">
            ₹{predictions[predictions.length - 1]?.predictedPrice || 2000}
          </p>
          <p className="text-xs text-blue-600 mt-2">per quintal</p>
        </Card>

        <Card className="p-6 bg-gradient-to-br from-green-500/10 to-emerald-500/10 border-green-200/50">
          <p className="text-xs text-muted-foreground font-semibold mb-2">AVG TREND</p>
          <div className="flex items-center gap-2 mt-1">
            <TrendingUp className="w-5 h-5 text-green-600" />
            <p className="text-2xl font-bold text-green-600">+8.5%</p>
          </div>
          <p className="text-xs text-green-600 mt-2">last 30 days</p>
        </Card>

        <Card className="p-6 bg-gradient-to-br from-purple-500/10 to-pink-500/10 border-purple-200/50">
          <p className="text-xs text-muted-foreground font-semibold mb-2">CONFIDENCE</p>
          <p className="text-3xl font-bold text-foreground">85%</p>
          <p className="text-xs text-purple-600 mt-2">prediction accuracy</p>
        </Card>
      </div>

      {/* Historical Prices */}
      <Card className="p-6">
        <div className="flex items-center gap-3 mb-4">
          <BarChart3 className="w-5 h-5 text-primary" />
          <h4 className="font-semibold text-foreground">Price History (Last 30 Days)</h4>
        </div>
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={historicalData}>
            <defs>
              <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="var(--color-primary)" stopOpacity={0.3} />
                <stop offset="95%" stopColor="var(--color-primary)" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
            <XAxis dataKey="date" stroke="var(--color-muted-foreground)" />
            <YAxis stroke="var(--color-muted-foreground)" />
            <Tooltip
              contentStyle={{
                backgroundColor: 'var(--color-background)',
                border: `1px solid var(--color-border)`,
              }}
            />
            <Area
              type="monotone"
              dataKey="price"
              stroke="var(--color-primary)"
              fillOpacity={1}
              fill="url(#colorPrice)"
              name="Price (₹)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </Card>

      {/* Price Predictions */}
      <Card className="p-6">
        <div className="flex items-center gap-3 mb-4">
          <TrendingUp className="w-5 h-5 text-accent" />
          <h4 className="font-semibold text-foreground">Price Forecast</h4>
        </div>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={predictions.slice(-10)}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
            <XAxis dataKey="date" stroke="var(--color-muted-foreground)" />
            <YAxis stroke="var(--color-muted-foreground)" />
            <Tooltip
              contentStyle={{
                backgroundColor: 'var(--color-background)',
                border: `1px solid var(--color-border)`,
              }}
            />
            <Legend />
            <Line
              type="monotone"
              dataKey="predictedPrice"
              stroke="var(--color-accent)"
              name="Predicted Price (₹)"
              strokeWidth={2}
              dot={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </Card>

      {/* Yield Comparison */}
      <Card className="p-6">
        <h4 className="font-semibold text-foreground mb-4">Expected vs Average Yield</h4>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={yieldData}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
            <XAxis dataKey="crop" stroke="var(--color-muted-foreground)" />
            <YAxis stroke="var(--color-muted-foreground)" />
            <Tooltip
              contentStyle={{
                backgroundColor: 'var(--color-background)',
                border: `1px solid var(--color-border)`,
              }}
            />
            <Legend />
            <Bar dataKey="yield" fill="var(--color-primary)" name="Expected Yield (q/ha)" />
            <Bar dataKey="average" fill="var(--color-secondary)" name="Average Yield (q/ha)" />
          </BarChart>
        </ResponsiveContainer>
      </Card>

      {/* Insights */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="p-6 border-primary/50 bg-gradient-to-br from-primary/5 to-accent/5">
          <h4 className="font-semibold text-foreground mb-4">Key Insights</h4>
          <ul className="space-y-3">
            <li className="flex items-start gap-3">
              <span className="text-primary font-bold text-lg">→</span>
              <span className="text-sm text-foreground">
                Prices have shown an upward trend over the last month
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-primary font-bold text-lg">→</span>
              <span className="text-sm text-foreground">
                Expected yield is 5-10% above the 5-year average
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-primary font-bold text-lg">→</span>
              <span className="text-sm text-foreground">
                Optimal selling window is in the next 2 weeks
              </span>
            </li>
          </ul>
        </Card>

        <Card className="p-6 border-accent/50 bg-gradient-to-br from-accent/5 to-secondary/5">
          <h4 className="font-semibold text-foreground mb-4">Recommendations</h4>
          <ul className="space-y-3">
            <li className="flex items-start gap-3">
              <span className="text-accent font-bold text-lg">•</span>
              <span className="text-sm text-foreground">
                Consider harvesting within the next 2-3 weeks for best prices
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-accent font-bold text-lg">•</span>
              <span className="text-sm text-foreground">
                Monitor weather for optimal harvesting conditions
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-accent font-bold text-lg">•</span>
              <span className="text-sm text-foreground">
                Plan storage to capitalize on seasonal price increases
              </span>
            </li>
          </ul>
        </Card>
      </div>
    </div>
  );
}
