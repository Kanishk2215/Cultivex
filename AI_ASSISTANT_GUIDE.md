# AI Farming Assistant Guide

## Overview

The AI Farming Assistant is a powerful new module in the Smart Crop Advisory System that combines conversational AI with voice interaction capabilities. It uses Google Gemini API to provide instant, context-aware responses to farming questions in multiple languages.

## Features

### 1. Chat Interface
- **Real-time Conversation**: Ask questions and get instant AI responses
- **Conversation History**: All messages are displayed in a scrollable chat window
- **Auto-scroll**: New messages automatically scroll into view
- **Loading States**: Visual feedback while AI is processing your question
- **Error Handling**: Graceful error messages if the AI service is unavailable

### 2. Voice Assistant
- **Multi-language Support**: English, Hindi, and Tamil
- **Speech Recognition**: Click the microphone button to start recording
- **Real-time Transcription**: Speech is automatically converted to text
- **Voice Feedback**: See what the AI recognized you saying
- **Text-to-Speech**: Listen to AI responses in your selected language

### 3. Usage Analytics
- **Daily Activity Trends**: Track chat usage over time
- **Top Questions**: See the most frequently asked farming questions
- **Question Categories**: Understand what topics farmers ask about most
- **Voice Usage Stats**: Monitor voice vs text query ratios
- **User Metrics**: Track unique users and engagement

## Getting Started

### Setup

1. **API Key Configuration**
   ```
   GEMINI_API_KEY=your_api_key_here
   ```
   - Get a free API key from [Google AI Studio](https://aistudio.google.com/)
   - Add it to your `.env.local` file
   - The app works with mock data if no API key is provided

2. **Access the Feature**
   - Navigate to the dashboard
   - Click "AI Farming Assistant" module, or
   - Use the sidebar link to go to `/ai-assistant`

### Using the Chat

1. **Ask a Question**
   - Type your farming question in the chat input box
   - Press Enter or click the Send button
   - The AI responds within seconds

2. **Example Questions**
   - "What crop should I grow in my farm?"
   - "How do I treat tomato leaf disease?"
   - "What is the current mandi price of rice?"
   - "What fertilizer is best for wheat?"
   - "When should I plant my crops?"

### Using Voice Assistant

1. **Select Language**
   - Click one of the language buttons (English, Hindi, or Tamil)

2. **Start Recording**
   - Click the large circular microphone button
   - Speak your question clearly
   - The button shows "Stop" while recording

3. **Automatic Conversion**
   - Your speech is converted to text automatically
   - You'll see the transcribed text below the microphone button

4. **Send to Chat**
   - Click "Send to Chat" button to process your voice query
   - The AI response appears in the main chat window
   - The response is automatically read aloud in your selected language

## Supported Questions

The AI Assistant can help with:

### Crop Recommendations
- "What crop should I grow?"
- "Is my land suitable for rice cultivation?"
- "What are the best crops for monsoon season?"

### Disease Management
- "How do I treat tomato leaf disease?"
- "What are the symptoms of wheat rust?"
- "How to prevent crop diseases?"

### Market Prices
- "What is the mandi price of rice?"
- "Where can I get the best price for cotton?"
- "How are vegetable prices trending?"

### Fertilizer & Nutrients
- "What fertilizer is best for wheat?"
- "How much NPK should I use?"
- "When should I apply fertilizer?"

### General Farming
- "When should I plant my crops?"
- "How much water does rice need?"
- "What is the best time to harvest?"

## Technical Details

### Components

#### ChatInterface.tsx
- Main chat component with message display and input
- Auto-scroll to latest messages
- Loading animations
- Error handling
- Integration with Gemini API

#### VoiceAssistant.tsx
- Web Speech API integration
- Microphone UI with visual feedback
- Language selector
- Listening indicator animation
- Browser compatibility checks

#### ChatMessage.tsx
- Individual message bubble component
- User and assistant message styling
- Timestamp display
- Text-to-speech button for assistant messages

#### VoiceIndicator.tsx
- Animated listening indicator
- Visual feedback during speech recognition
- Real-time transcript display

#### AssistantAnalytics.tsx
- KPI cards showing key metrics
- Daily activity trend charts
- Top questions list
- Question category breakdown pie chart
- Timeframe selector (day, week, month)

### API Routes

#### POST /api/ai/chat
Send a message and get an AI response
```javascript
{
  message: "What crop should I grow?",
  history: [], // Previous messages for context
  language: "en" // en, hi, or ta
}
```

Response:
```javascript
{
  userMessage: { role: "user", content: "...", timestamp: Date },
  assistantMessage: { role: "assistant", content: "...", timestamp: Date },
  success: true
}
```

#### GET /api/ai/chat
Fetch conversation history with pagination
```
?limit=50&offset=0
```

#### GET /api/ai/analytics
Get usage analytics data
```
?timeframe=week // day, week, or month
```

### Services

#### geminiService.ts
- `getGeminiResponse()` - Main function to get AI responses
- Handles both real API and mock responses
- Supports multi-language responses
- Includes conversation history for context
- Automatic fallback to mock data on error

#### voiceService.ts
- `VoiceRecognitionService` - Speech-to-text
- `TextToSpeechService` - Text-to-speech
- `SUPPORTED_LANGUAGES` - Language definitions
- Browser compatibility checks

## Multi-language Support

The AI Assistant supports three languages:

### English (en-US)
- Chat UI in English
- Voice recognition for English
- AI responses in English
- Text-to-speech in English

### Hindi (hi-IN)
- Chat UI in English (labels)
- Voice recognition for Hindi
- AI responses in Hindi
- Text-to-speech in Hindi

### Tamil (ta-IN)
- Chat UI in English (labels)
- Voice recognition for Tamil
- AI responses in Tamil
- Text-to-speech in Tamil

## Configuration

### Environment Variables

```bash
# Required for real API
GEMINI_API_KEY=your_google_ai_key

# Optional - MongoDB for persistence
MONGODB_URI=your_mongodb_connection_string
```

### Feature Flags

You can control features by modifying the components:

```typescript
// Disable voice for specific browsers
const isVoiceSupported = voiceService.isSupported();

// Enable/disable text-to-speech
showVoiceButton={message.role === 'assistant'}
```

## Database Integration (Optional)

The system can optionally store conversations in MongoDB:

```typescript
// Chat model already supports storage
import { ChatHistory } from '@/lib/models/Chat';

// Save conversation
await ChatHistory.create({
  userId: 'farmer-123',
  messages: [/* array of messages */],
  session: 'session-id'
});
```

## Error Handling

### No API Key
- The app uses mock responses automatically
- All features work normally with simulated AI

### Unsupported Browser
- Voice features show a browser compatibility message
- Chat still works normally
- Fallback to voice input not available

### Network Error
- Graceful error message displayed
- Suggestion to try again later
- Fallback to mock response if configured

### Rate Limiting
- Google Gemini API has free tier limits
- Consider rate limiting if using in production
- Implement request queuing for high-traffic scenarios

## Performance Tips

1. **Optimize API Calls**
   - Use conversation history for context
   - Batch similar questions
   - Cache frequent questions

2. **Improve Voice Recognition**
   - Speak clearly and at normal pace
   - Use appropriate language setting
   - Ensure good microphone quality

3. **Better AI Responses**
   - Include context in questions
   - Ask specific questions rather than vague ones
   - Provide field conditions for crop recommendations

## Troubleshooting

### Voice Not Working
- Check browser compatibility (Chrome, Edge, Safari)
- Ensure microphone permissions are granted
- Try refreshing the page
- Check language is correctly selected

### AI Responses Not Appearing
- Check internet connection
- Verify GEMINI_API_KEY is set (if using real API)
- Check browser console for errors
- Ensure API key is valid and not expired

### Text-to-Speech Not Working
- Browser may have speech synthesis disabled
- Try with a different browser
- Check volume settings
- Some browsers require user gesture to start

### Analytics Not Loading
- Check if API endpoint is accessible
- Verify database connection (if using MongoDB)
- Check browser network tab for errors

## Future Enhancements

1. **Conversation Export**
   - Export chat history as PDF
   - Share conversations with other farmers

2. **Advanced Analytics**
   - Conversation topic classification
   - Sentiment analysis
   - Prediction accuracy tracking

3. **Integration Features**
   - Link recommendations to crop module
   - Auto-populate crop parameters from chat
   - Suggest weather-based actions

4. **Voice Features**
   - Call-in phone support
   - WhatsApp integration
   - Video tutorials in voice responses

5. **Personalization**
   - Remember farmer profile
   - Customized recommendations
   - Seasonal tips based on location

## API Examples

### Using the Chat API

```javascript
// Send a message
const response = await fetch('/api/ai/chat', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    message: 'What crop should I grow?',
    history: [],
    language: 'en'
  })
});

const data = await response.json();
console.log(data.assistantMessage.content);
```

### Using the Analytics API

```javascript
// Get analytics data
const response = await fetch('/api/ai/analytics?timeframe=week');
const data = await response.json();

console.log('Total messages:', data.totalMessages);
console.log('Voice queries:', data.totalVoiceQueries);
console.log('Top questions:', data.topQuestions);
```

## Support

For issues or feature requests, please:
1. Check this guide for troubleshooting steps
2. Review the error messages in browser console
3. Check API key configuration
4. Verify internet connectivity
5. Contact support with detailed error information

## License

This feature is part of the Smart Crop Advisory System and follows the same license terms.
