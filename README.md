# Smart Crop Advisory System

A modern, AI-powered full-stack web application designed to help farmers make better agricultural decisions. Built with Next.js, React, Tailwind CSS, and MongoDB.

## Features

### Phase 1 (MVP) - Currently Implemented

1. **Crop Recommendation System**
   - Enter soil parameters (NPK levels, pH, temperature, humidity, rainfall)
   - Get AI-powered crop recommendations with confidence scores
   - View top 3 suitable crops with expected yields
   - History tracking in MongoDB

2. **Disease Scanner**
   - Upload plant leaf images for disease detection
   - Get confidence scores and treatment recommendations
   - View 7-day recovery roadmap
   - Preventive measures for disease management
   - History tracking with image references

3. **Weather Advisor**
   - Real-time weather data for multiple Indian locations
   - Temperature, humidity, rainfall probability, wind speed
   - Context-aware farming advice based on current conditions
   - Daily activity recommendations

4. **Mandi Price Checker**
   - Search commodity prices across different markets
   - View minimum, maximum, and modal prices
   - Sort and filter by market or price
   - Trend analysis (upward/downward)
   - Market tips and seasonal insights

5. **Prediction Analytics Dashboard**
   - Interactive price trend charts (historical and forecast)
   - Price predictions for next 7-365 days
   - Expected vs average yield comparison
   - Key market insights and recommendations
   - Export capabilities for data analysis

### Phase 2 (Future)
- Recovery Roadmap (7-day detailed guides)
- Profit Calculator
- AI Chatbot Assistant (with Gemini integration)
- Voice Assistant (speech-to-text/text-to-speech)
- Advanced data analytics

## Tech Stack

- **Frontend**: React 19, Next.js 15 (App Router), Tailwind CSS 4
- **Backend**: Next.js API Routes, Node.js
- **Database**: MongoDB with Mongoose ODM
- **Charts**: Recharts for data visualization
- **UI Components**: shadcn/ui components
- **Forms**: React Hook Form + Zod validation
- **Icons**: Lucide React
- **AI/ML**: Placeholder APIs ready for real integrations

## Project Structure

```
├── app/
│   ├── api/                    # API routes
│   │   ├── crops/
│   │   ├── disease/
│   │   └── ...
│   ├── globals.css            # Design tokens (green/earth tones)
│   ├── layout.tsx             # Root layout
│   └── page.tsx               # Main dashboard
├── components/
│   ├── modules/               # Feature modules
│   │   ├── CropRecommender.tsx
│   │   ├── DiseaseScanner.tsx
│   │   ├── WeatherAdvisor.tsx
│   │   ├── MandiPriceChecker.tsx
│   │   └── AnalyticsDashboard.tsx
│   ├── layout/
│   │   ├── Sidebar.tsx
│   │   └── Header.tsx
│   └── ui/                    # shadcn components
├── lib/
│   ├── db.ts                  # MongoDB connection
│   ├── models/                # Mongoose schemas
│   ├── services/              # Business logic
│   └── constants.ts           # Mock data
└── public/                    # Static assets
```

## Getting Started

### Prerequisites

- Node.js 18+
- pnpm (or npm/yarn)
- MongoDB Atlas account (or local MongoDB)

### Installation

1. **Clone and Install**
   ```bash
   git clone <repo>
   cd smart-crop-advisory
   pnpm install
   ```

2. **Setup Environment Variables**
   ```bash
   cp .env.local.example .env.local
   ```

3. **Configure .env.local**
   ```
   # Required for database
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/smart-crop-advisory
   
   # Optional - App works with mock data without these
   WEATHER_API_KEY=your_openweather_key
   GEMINI_API_KEY=your_gemini_key
   ```

4. **Run Development Server**
   ```bash
   pnpm dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser

## Usage Guide

### Crop Recommendation
1. Navigate to "Crop Recommendation" module
2. Enter soil parameters (NPK, temperature, humidity, pH, rainfall)
3. Click "Get Recommendation"
4. View recommended crop with category and expected yield
5. See alternative crop suggestions

### Disease Detection
1. Go to "Disease Scanner" module
2. Drag-drop or upload a leaf image (JPG/PNG)
3. Click "Analyze Image"
4. Review detected disease and confidence score
5. Follow 7-day recovery roadmap
6. Implement treatment recommendations

### Weather Analysis
1. Access "Weather Advisor" module
2. Select your location from available options
3. View current temperature, humidity, rainfall, wind speed
4. Get farming recommendations based on conditions
5. See daily activities and 7-day alerts

### Market Prices
1. Open "Mandi Price Checker"
2. Search or select commodity
3. View prices across different markets
4. Check trend analysis
5. Use market tips for selling strategy

### Analytics
1. Visit "Analytics Dashboard"
2. Select crop and time range
3. View historical price charts
4. Check price forecasts
5. Compare expected vs average yields
6. Read key insights and recommendations

## API Endpoints

### Crop Recommendation
- `POST /api/crops/recommend` - Get crop recommendations
- `GET /api/crops/recommend` - Get history

### Disease Detection
- `POST /api/disease/detect` - Detect disease from image
- `GET /api/disease/detect` - Get detection history

### Weather
- `GET /api/weather/current` - Get weather data

### Mandi Prices
- `GET /api/mandi/prices` - Search prices

### Analytics
- `GET /api/analytics/predictions` - Get price predictions
- `GET /api/analytics/trends` - Get trend analysis

## Database Models

### CropRecommendation
```typescript
{
  nitrogen: number
  phosphorus: number
  potassium: number
  temperature: number
  humidity: number
  ph: number
  rainfall: number
  recommendedCrop: string
  category: string
  expectedYield: number
  confidence: number
  userId?: string
  createdAt: Date
}
```

### DiseaseDetection
```typescript
{
  imageUrl: string
  detectedDisease: string
  confidenceScore: number
  treatment: string[]
  preventiveMeasures: string[]
  recoveryPlan: string
  userId?: string
  createdAt: Date
}
```

### PriceHistory
```typescript
{
  commodity: string
  market: string
  minPrice: number
  maxPrice: number
  modalPrice: number
  date: Date
  source: string
}
```

### ChatHistory
```typescript
{
  userId: string
  messages: [{role: 'user' | 'assistant', content: string, timestamp: Date}]
  session: string
  createdAt: Date
  updatedAt: Date
}
```

## Mock Data

The application includes comprehensive mock data:

- **6 Crops**: Rice, Wheat, Maize, Cotton, Tomato, Mango
- **4 Diseases**: Leaf Spot, Powdery Mildew, Blight, Rust
- **5 Locations**: Delhi, Mumbai, Bangalore, Punjab, Gujarat
- **7 Commodities** with market prices across regions

All modules work with mock data by default and can be swapped for real APIs when keys are provided.

## Design System

### Color Palette
- **Primary**: Green (#4a7c59) - Agriculture & trust
- **Secondary**: Earth tone brown (#a67c52)
- **Accent**: Orange (#d97706) - Alerts & actions
- **Neutrals**: Dark backgrounds for dark theme

### Typography
- **Headings**: 3xl-4xl font sizes
- **Body**: 14px-16px for readability
- **Spacing**: 4px-8px grid system

### Responsive Design
- Mobile-first approach
- Breakpoints: sm (640px), md (768px), lg (1024px)
- Sidebar collapses on mobile
- Touch-friendly interactions

## Deployment

### Deploy to Vercel (Recommended)

1. Push code to GitHub
2. Connect repository to Vercel
3. Add environment variables in Vercel Dashboard
4. Deploy automatically on push

```bash
# Manual deployment
vercel deploy
```

### Environment Variables for Production
```
MONGODB_URI=your_production_mongodb_uri
WEATHER_API_KEY=your_key
GEMINI_API_KEY=your_key
NEXT_PUBLIC_APP_ENV=production
```

## Integration Guides

### OpenWeather API
1. Get API key from [openweathermap.org](https://openweathermap.org/api)
2. Add to `.env.local`: `WEATHER_API_KEY=your_key`
3. System automatically uses real data when key is provided

### Google Gemini API
1. Get API key from [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Add to `.env.local`: `GEMINI_API_KEY=your_key`
3. Chatbot will use real responses

### AGMARKNET API (Mandi Prices)
1. Register at [data.gov.in](https://data.gov.in)
2. Get API access to commodity prices
3. Add to `.env.local`: `MANDI_API_KEY=your_key`

### MongoDB Atlas
1. Create cluster at [mongodb.com](https://www.mongodb.com/cloud/atlas)
2. Get connection string
3. Add to `.env.local`: `MONGODB_URI=your_connection_string`

## Performance Optimization

- Images lazy-loaded with Next.js Image component
- Charts virtualized with Recharts
- Database queries indexed for speed
- API responses cached with SWR
- CSS-in-JS minimized with Tailwind
- Code splitting with dynamic imports

## Security

- All API keys stored in environment variables
- Never exposed to client-side code
- Input validation with Zod on all forms
- SQL injection prevented with Mongoose
- CORS protection on API routes
- XSS prevention with React escaping

## Troubleshooting

### MongoDB Connection Error
- Verify connection string in `.env.local`
- Check MongoDB Atlas IP whitelist
- Ensure network access is enabled

### Weather Data Not Loading
- Verify OpenWeather API key is correct
- Check API usage quota
- System falls back to mock data automatically

### Disease Detection Not Working
- Ensure image file is uploaded
- Check browser console for errors
- Supported formats: JPG, PNG, WebP

### Charts Not Displaying
- Clear browser cache
- Verify Recharts dependency is installed
- Check console for rendering errors

## Contributing

Contributions are welcome! Please:
1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open Pull Request

## License

MIT License - feel free to use this project for learning or commercial purposes.

## Support

For issues, questions, or suggestions:
- Open an issue on GitHub
- Check existing documentation
- Review FAQ in code comments

## Roadmap

- [x] Phase 1: Core 5 modules (Crop, Disease, Weather, Prices, Analytics)
- [ ] Phase 2: Recovery Roadmap, Profit Calculator
- [ ] Phase 3: Gemini Chatbot Integration
- [ ] Phase 4: Voice Assistant
- [ ] Phase 5: User Authentication
- [ ] Phase 6: Mobile App (React Native)

## Version History

- **v1.0.0** (Current) - Initial MVP with 5 core modules
- **v0.1.0** - Project scaffolding

---

Built with ❤️ for farmers. **Empowering agricultural decisions with AI.**
