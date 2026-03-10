import { GoogleGenerativeAI } from '@google/generative-ai';

const MOCK_RESPONSES = {
  crop: "Based on your soil conditions, I'd recommend growing Rice or Wheat. Rice thrives in areas with good rainfall (100-300mm) and temperatures between 18-30°C. If your area has lower rainfall, Wheat would be more suitable. Both crops require nitrogen levels between 40-120 kg/ha.",
  disease: "For tomato leaf diseases, the most common issues are Early Blight and Late Blight. Early Blight causes brown spots with concentric rings. Treatment: Remove infected leaves, improve air circulation, apply copper fungicide. Prevention: Mulch around plants, avoid overhead watering, rotate crops yearly.",
  price: "Current Mandi prices (as of today): Rice ₹2,400-2,600/quintal, Wheat ₹2,200-2,400/quintal, Tomato ₹800-1,200/crate. Prices vary by region and market quality. Check your local mandi for real-time prices.",
  fertilizer: "For wheat, the recommended fertilizer is: Nitrogen (N): 100-120 kg/ha, Phosphorus (P): 50-60 kg/ha, Potassium (K): 40-50 kg/ha. Apply N in two splits - 50% at sowing and 50% at tillering stage. DAP (18-46-0) is commonly used for P.",
  general: "I'm here to help with your farming questions! You can ask me about: crop recommendations, disease detection and treatment, fertilizer recommendations, weather-based farming advice, mandi prices, and general agricultural practices. What would you like to know?",
};

export async function getGeminiResponse(
  userMessage: string,
  conversationHistory?: Array<{ role: string; content: string }>,
  language: string = 'en'
): Promise<string> {
  // Check if we should use mock or real API
  const apiKey = process.env.GEMINI_API_KEY;

  // Determine mock response based on message content
  const lowerMessage = userMessage.toLowerCase();
  let mockCategory = 'general';

  if (
    lowerMessage.includes('crop') ||
    lowerMessage.includes('grow') ||
    lowerMessage.includes('plant')
  ) {
    mockCategory = 'crop';
  } else if (
    lowerMessage.includes('disease') ||
    lowerMessage.includes('leaf') ||
    lowerMessage.includes('pest')
  ) {
    mockCategory = 'disease';
  } else if (
    lowerMessage.includes('price') ||
    lowerMessage.includes('mandi') ||
    lowerMessage.includes('market')
  ) {
    mockCategory = 'price';
  } else if (
    lowerMessage.includes('fertilizer') ||
    lowerMessage.includes('npk') ||
    lowerMessage.includes('nutrient')
  ) {
    mockCategory = 'fertilizer';
  }

  // If no API key, return mock response
  if (!apiKey) {
    console.log('[v0] Using mock Gemini response');
    return MOCK_RESPONSES[mockCategory as keyof typeof MOCK_RESPONSES];
  }

  try {
    const client = new GoogleGenerativeAI(apiKey);
    const model = client.getGenerativeModel({ model: 'gemini-1.5-flash' });

    // Build conversation context
    const systemPrompt = `You are a knowledgeable agricultural advisor helping farmers make better farming decisions. 
You provide practical, actionable advice about:
- Crop recommendations based on soil and weather conditions
- Disease detection and treatment methods
- Fertilizer and nutrient management
- Mandi prices and market trends
- General farming best practices

Be concise, clear, and practical. Use local agricultural knowledge and examples relevant to Indian farming.
Always provide specific recommendations with measurements and timelines when possible.
Respond in ${language === 'ta' ? 'Tamil' : language === 'hi' ? 'Hindi' : 'English'}.`;

    const messages =
      conversationHistory && conversationHistory.length > 0
        ? conversationHistory
            .map((msg) => ({
              role: msg.role,
              parts: [{ text: msg.content }],
            }))
            .concat([{ role: 'user', parts: [{ text: userMessage }] }])
        : [{ role: 'user', parts: [{ text: userMessage }] }];

    const chat = model.startChat({
      history: messages.slice(0, -1),
    });

    const result = await chat.sendMessage(userMessage);
    const response = result.response.text();

    return response;
  } catch (error) {
    console.error('[v0] Gemini API error:', error);
    // Fallback to mock response on error
    return MOCK_RESPONSES[mockCategory as keyof typeof MOCK_RESPONSES];
  }
}

export const MOCK_CONVERSATIONS = [
  {
    question: 'What crop should I grow in my farm?',
    answer: MOCK_RESPONSES.crop,
  },
  {
    question: 'How do I treat tomato leaf disease?',
    answer: MOCK_RESPONSES.disease,
  },
  {
    question: 'What is the mandi price of rice today?',
    answer: MOCK_RESPONSES.price,
  },
  {
    question: 'What fertilizer is best for wheat?',
    answer: MOCK_RESPONSES.fertilizer,
  },
];
