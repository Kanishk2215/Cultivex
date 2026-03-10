# AI Farming Assistant - Quick Setup Guide

## 5-Minute Setup

### Step 1: Get a Gemini API Key (Optional but Recommended)

1. Go to [Google AI Studio](https://aistudio.google.com/)
2. Click "Get API Key" 
3. Create a new API key
4. Copy the key

### Step 2: Configure Environment Variables

Add to `.env.local`:

```bash
# Optional - for real AI responses
GEMINI_API_KEY=your_api_key_here

# Optional - for chat history persistence
MONGODB_URI=your_mongodb_connection
```

Without the API key, the app uses intelligent mock responses that work great for demonstration.

### Step 3: Start the Server

```bash
pnpm dev
```

### Step 4: Access the AI Assistant

Navigate to:
- Dashboard → Click "AI Farming Assistant" card, OR
- Direct URL: `http://localhost:3000/ai-assistant`

## Features Available

### Chat Interface
✅ **Works out of the box** with mock AI responses
- Real conversations with context awareness
- Works in English (with mock), Hindi, Tamil
- Message history displayed
- Auto-scroll to latest messages

### Voice Assistant
✅ **Works in latest browsers** (Chrome, Edge, Safari)
- Speech-to-text in English, Hindi, Tamil
- Microphone button with visual feedback
- Transcription display
- Send to chat integration

### Text-to-Speech
✅ **Works in all modern browsers**
- Listen to AI responses
- Supports English, Hindi, Tamil
- Click speaker icon on assistant messages
- Auto-detects browser support

### Analytics
✅ **Works with mock data**
- Daily activity trends
- Top questions tracking
- Category breakdowns
- Usage statistics

## What Works Without API Key?

The app includes intelligent mock responses for these topics:

1. **Crop Recommendations**
   - "What crop should I grow?"
   - Provides real agricultural advice
   - Includes yield expectations

2. **Disease Detection**
   - "How to treat tomato leaf disease?"
   - Provides treatment and prevention tips

3. **Market Prices**
   - "What is the mandi price of rice?"
   - Shows regional price ranges

4. **Fertilizer Advice**
   - "What fertilizer is best for wheat?"
   - Provides NPK recommendations

5. **General Farming Questions**
   - Any other farming question
   - Falls back to helpful general advice

## Browser Requirements

### For Full Features:
- **Chat**: All modern browsers (Chrome, Firefox, Safari, Edge)
- **Voice Input**: Chrome, Edge, Safari (mobile & desktop)
- **Text-to-Speech**: Chrome, Edge, Firefox, Safari
- **Analytics**: All modern browsers

### Minimum Requirements:
- Modern browser with ES6 support
- Microphone access (for voice features)
- JavaScript enabled

## Deployment

### To Vercel
```bash
vercel deploy
```

Add environment variables in Vercel dashboard:
- Settings → Environment Variables
- Add `GEMINI_API_KEY` (optional)
- Add `MONGODB_URI` (if using database)

### To Other Platforms
1. Build: `pnpm build`
2. Start: `pnpm start`
3. Add environment variables
4. Ensure Node.js 18+

## Testing

### Test Chat
```
Q: "What crop should I grow?"
Expected: Agricultural recommendation
```

### Test Voice (Desktop/Mobile)
1. Go to Voice Assistant tab
2. Click microphone button
3. Say: "What is today's mandi price?"
4. Should see transcription and option to send

### Test Text-to-Speech
1. Send any message in chat
2. On AI response, click speaker icon
3. Should hear the response read aloud

### Test Analytics
1. Send several messages
2. Go to Analytics tab
3. Should see charts and statistics

## Troubleshooting

### "Speech Recognition not supported"
- You're using an unsupported browser
- Try Chrome, Edge, or Safari
- Voice input won't work but chat will

### "Failed to process chat request"
- Check internet connection
- Check API key is valid (if configured)
- Check browser console for errors
- Try with mock data (no API key)

### No response from AI
- The service might be rate-limited
- Check browser console for API errors
- Restart the dev server
- Try without API key (uses mock)

### Text-to-speech not working
- Try different browser
- Check volume is not muted
- Some browsers require user interaction first
- Try reloading the page

## Next Steps

1. **Test All Modules**
   - Try different questions
   - Test in different languages
   - Check analytics dashboard

2. **Customize for Your Needs**
   - Edit mock responses in `geminiService.ts`
   - Add your own crop database questions
   - Customize AI personality in system prompt

3. **Scale Up**
   - Set up MongoDB for chat history
   - Add authentication for user profiles
   - Implement rate limiting
   - Monitor API usage

4. **Add More Languages**
   - Add language codes in `voiceService.ts`
   - Update language selector UI
   - Extend Gemini prompts for new languages

## File Structure

```
/app
  /api
    /ai
      /chat
        route.ts          # Chat API
      /analytics
        route.ts          # Analytics API
  /ai-assistant
    page.tsx              # Main AI Assistant page

/components
  /ai
    ChatInterface.tsx     # Chat UI
    VoiceAssistant.tsx    # Voice UI
    ChatMessage.tsx       # Message bubble
    VoiceIndicator.tsx    # Listening indicator
    AssistantAnalytics.tsx # Analytics dashboard
  /modules
    AIAssistant.tsx       # Dashboard widget

/lib
  /services
    geminiService.ts      # AI integration
    voiceService.ts       # Voice APIs
```

## Support Resources

- **Google Gemini Docs**: https://ai.google.dev/
- **Web Speech API**: https://developer.mozilla.org/en-US/docs/Web/API/Web_Speech_API
- **Smart Crop Advisory**: See README.md
- **Full Guide**: AI_ASSISTANT_GUIDE.md

## Performance Notes

- **Chat**: Responses typically in 1-3 seconds
- **Voice**: Transcription in real-time as you speak
- **Analytics**: Charts render instantly with mock data
- **Memory**: Efficient, works on older devices

## Security Notes

- **API Keys**: Keep GEMINI_API_KEY secret, never commit to git
- **Voice Data**: Not stored by default, only in-memory during session
- **Chat History**: Optional MongoDB storage keeps local data
- **User Data**: No tracking or analytics without your permission

## Getting Help

1. Check AI_ASSISTANT_GUIDE.md for detailed documentation
2. Review example questions in the UI
3. Check browser console (F12) for error messages
4. Test with mock data first (no API key needed)
5. Verify environment variables are set correctly

---

**Happy farming with AI!** 🌾🤖
