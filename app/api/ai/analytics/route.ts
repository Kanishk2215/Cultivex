import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const timeframe = searchParams.get('timeframe') || 'week'; // day, week, month

    // Mock analytics data
    const mockDailyData = [
      { date: '2024-03-04', messages: 5, voiceQueries: 2, uniqueUsers: 1 },
      { date: '2024-03-05', messages: 8, voiceQueries: 3, uniqueUsers: 2 },
      { date: '2024-03-06', messages: 12, voiceQueries: 5, uniqueUsers: 3 },
      { date: '2024-03-07', messages: 15, voiceQueries: 7, uniqueUsers: 4 },
      { date: '2024-03-08', messages: 18, voiceQueries: 8, uniqueUsers: 4 },
      { date: '2024-03-09', messages: 22, voiceQueries: 9, uniqueUsers: 5 },
      { date: '2024-03-10', messages: 25, voiceQueries: 11, uniqueUsers: 5 },
    ];

    const mockTopQuestions = [
      {
        question: 'What crop should I grow?',
        count: 12,
        category: 'crop_recommendation',
      },
      {
        question: 'How to treat tomato leaf disease?',
        count: 8,
        category: 'disease_management',
      },
      {
        question: 'What is the current mandi price of rice?',
        count: 7,
        category: 'market_prices',
      },
      {
        question: 'When is the best time to plant wheat?',
        count: 6,
        category: 'seasonal_advice',
      },
      {
        question: 'What fertilizer is best for cotton?',
        count: 5,
        category: 'fertilizer_management',
      },
    ];

    const mockCategoryBreakdown = [
      { category: 'crop_recommendation', percentage: 35, color: '#10b981' },
      { category: 'disease_management', percentage: 25, color: '#f59e0b' },
      { category: 'market_prices', percentage: 20, color: '#3b82f6' },
      { category: 'seasonal_advice', percentage: 12, color: '#8b5cf6' },
      { category: 'fertilizer_management', percentage: 8, color: '#ec4899' },
    ];

    const analyticsData = {
      timeframe,
      totalMessages: mockDailyData.reduce((sum, d) => sum + d.messages, 0),
      totalVoiceQueries: mockDailyData.reduce(
        (sum, d) => sum + d.voiceQueries,
        0
      ),
      totalUniqueUsers: Math.max(...mockDailyData.map((d) => d.uniqueUsers)),
      averageMessagesPerDay: Math.round(
        mockDailyData.reduce((sum, d) => sum + d.messages, 0) /
          mockDailyData.length
      ),
      voiceQueryPercentage: Math.round(
        (mockDailyData.reduce((sum, d) => sum + d.voiceQueries, 0) /
          mockDailyData.reduce((sum, d) => sum + d.messages, 0)) *
          100
      ),
      dailyTrend: mockDailyData,
      topQuestions: mockTopQuestions,
      categoryBreakdown: mockCategoryBreakdown,
    };

    return NextResponse.json(analyticsData);
  } catch (error) {
    console.error('[v0] Analytics API error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch analytics' },
      { status: 500 }
    );
  }
}
