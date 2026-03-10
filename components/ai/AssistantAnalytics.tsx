'use client';

import { useEffect, useState } from 'react';
import { Card } from '@/components/ui/card';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import { Loader, MessageCircle, Mic, Users, TrendingUp } from 'lucide-react';

interface AnalyticsData {
  timeframe: string;
  totalMessages: number;
  totalVoiceQueries: number;
  totalUniqueUsers: number;
  averageMessagesPerDay: number;
  voiceQueryPercentage: number;
  dailyTrend: Array<{
    date: string;
    messages: number;
    voiceQueries: number;
    uniqueUsers: number;
  }>;
  topQuestions: Array<{
    question: string;
    count: number;
    category: string;
  }>;
  categoryBreakdown: Array<{
    category: string;
    percentage: number;
    color: string;
  }>;
}

export function AssistantAnalytics() {
  const [analytics, setAnalytics] = useState<AnalyticsData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [timeframe, setTimeframe] = useState<'day' | 'week' | 'month'>('week');

  useEffect(() => {
    fetchAnalytics();
  }, [timeframe]);

  const fetchAnalytics = async () => {
    setIsLoading(true);
    try {
      const response = await fetch(
        `/api/ai/analytics?timeframe=${timeframe}`
      );
      if (!response.ok) throw new Error('Failed to fetch analytics');
      const data = await response.json();
      setAnalytics(data);
    } catch (error) {
      console.error('[v0] Analytics fetch error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center p-8">
        <Loader className="w-6 h-6 animate-spin text-primary" />
      </div>
    );
  }

  if (!analytics) {
    return (
      <Card className="p-6 bg-card border border-border">
        <p className="text-muted-foreground">Failed to load analytics</p>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      {/* Timeframe Selector */}
      <div className="flex gap-2">
        {(['day', 'week', 'month'] as const).map((tf) => (
          <button
            key={tf}
            onClick={() => setTimeframe(tf)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors capitalize ${
              timeframe === tf
                ? 'bg-primary text-primary-foreground'
                : 'bg-muted text-muted-foreground hover:bg-muted/80'
            }`}
          >
            {tf}
          </button>
        ))}
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <KPICard
          icon={<MessageCircle className="w-5 h-5" />}
          label="Total Messages"
          value={analytics.totalMessages}
          change={`+${Math.floor(analytics.totalMessages * 0.15)}`}
        />
        <KPICard
          icon={<Mic className="w-5 h-5" />}
          label="Voice Queries"
          value={analytics.totalVoiceQueries}
          change={`${analytics.voiceQueryPercentage}%`}
        />
        <KPICard
          icon={<Users className="w-5 h-5" />}
          label="Unique Users"
          value={analytics.totalUniqueUsers}
          change="+2 this week"
        />
        <KPICard
          icon={<TrendingUp className="w-5 h-5" />}
          label="Avg Messages/Day"
          value={analytics.averageMessagesPerDay}
          change="↑ 8% trend"
        />
      </div>

      {/* Daily Trend Chart */}
      <Card className="p-6 bg-card border border-border">
        <h3 className="text-lg font-semibold mb-4">Daily Activity Trend</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={analytics.dailyTrend}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
            <XAxis dataKey="date" stroke="var(--muted-foreground)" />
            <YAxis stroke="var(--muted-foreground)" />
            <Tooltip
              contentStyle={{
                backgroundColor: 'var(--card)',
                border: '1px solid var(--border)',
              }}
            />
            <Legend />
            <Line
              type="monotone"
              dataKey="messages"
              stroke="var(--primary)"
              strokeWidth={2}
              dot={{ fill: 'var(--primary)' }}
            />
            <Line
              type="monotone"
              dataKey="voiceQueries"
              stroke="var(--accent)"
              strokeWidth={2}
              dot={{ fill: 'var(--accent)' }}
            />
          </LineChart>
        </ResponsiveContainer>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Top Questions */}
        <Card className="p-6 bg-card border border-border">
          <h3 className="text-lg font-semibold mb-4">Top Questions</h3>
          <div className="space-y-3">
            {analytics.topQuestions.map((q, index) => (
              <div key={index} className="flex items-start justify-between gap-2">
                <div className="flex-1">
                  <p className="text-sm font-medium text-foreground">
                    {q.question}
                  </p>
                  <p className="text-xs text-muted-foreground capitalize">
                    {q.category.replace(/_/g, ' ')}
                  </p>
                </div>
                <span className="text-sm font-semibold text-primary">
                  {q.count}
                </span>
              </div>
            ))}
          </div>
        </Card>

        {/* Category Breakdown */}
        <Card className="p-6 bg-card border border-border">
          <h3 className="text-lg font-semibold mb-4">Question Categories</h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={analytics.categoryBreakdown}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ category, percentage }) => `${percentage}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="percentage"
              >
                {analytics.categoryBreakdown.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                formatter={(value) => `${value}%`}
                contentStyle={{
                  backgroundColor: 'var(--card)',
                  border: '1px solid var(--border)',
                }}
              />
            </PieChart>
          </ResponsiveContainer>

          <div className="mt-4 space-y-2 text-xs">
            {analytics.categoryBreakdown.map((cat) => (
              <div key={cat.category} className="flex items-center gap-2">
                <div
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: cat.color }}
                />
                <span className="text-muted-foreground capitalize">
                  {cat.category.replace(/_/g, ' ')}: {cat.percentage}%
                </span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}

function KPICard({
  icon,
  label,
  value,
  change,
}: {
  icon: React.ReactNode;
  label: string;
  value: number | string;
  change: string;
}) {
  return (
    <Card className="p-4 bg-card border border-border">
      <div className="flex items-start justify-between mb-2">
        <div className="p-2 bg-primary/10 rounded-lg text-primary">{icon}</div>
        <span className="text-xs font-medium text-accent">{change}</span>
      </div>
      <p className="text-xs text-muted-foreground mb-1">{label}</p>
      <p className="text-2xl font-bold text-foreground">{value}</p>
    </Card>
  );
}
