import { NextRequest, NextResponse } from 'next/server';
import { getGeminiResponse } from '@/lib/services/geminiService';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { message, history = [], language = 'en' } = body;

    if (!message || typeof message !== 'string') {
      return NextResponse.json(
        { error: 'Message is required and must be a string' },
        { status: 400 }
      );
    }

    console.log('[v0] Processing chat message:', message.substring(0, 50));

    // Get response from Gemini
    const response = await getGeminiResponse(message, history, language);

    // Here you would save to database if needed
    // For now, we'll just return the response
    const newMessage = {
      role: 'user',
      content: message,
      timestamp: new Date(),
    };

    const assistantMessage = {
      role: 'assistant',
      content: response,
      timestamp: new Date(),
    };

    return NextResponse.json({
      userMessage: newMessage,
      assistantMessage: assistantMessage,
      success: true,
    });
  } catch (error) {
    console.error('[v0] Chat API error:', error);
    return NextResponse.json(
      { error: 'Failed to process chat request' },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const limit = parseInt(searchParams.get('limit') || '50');
    const offset = parseInt(searchParams.get('offset') || '0');

    // Mock history data
    const mockHistory = [
      {
        id: '1',
        userMessage: 'What crop should I grow?',
        assistantMessage:
          "Based on your soil conditions, I'd recommend growing Rice or Wheat.",
        timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
      },
      {
        id: '2',
        userMessage: 'How to treat tomato leaf disease?',
        assistantMessage:
          'For tomato leaf diseases, remove infected leaves and apply copper fungicide.',
        timestamp: new Date(Date.now() - 1 * 60 * 60 * 1000),
      },
    ];

    return NextResponse.json({
      messages: mockHistory.slice(offset, offset + limit),
      total: mockHistory.length,
      limit,
      offset,
    });
  } catch (error) {
    console.error('[v0] Get chat history error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch chat history' },
      { status: 500 }
    );
  }
}
