# Quick Start Guide - Smart Crop Advisory System

Get the Smart Crop Advisory System running in 5 minutes!

## 1. Install Dependencies

```bash
pnpm install
```

## 2. Setup Environment (Optional)

For basic usage, the app works without any API keys using mock data.

For database storage:
```bash
cp .env.local.example .env.local
# Edit .env.local and add your MongoDB connection string
```

## 3. Start Development Server

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 4. Explore the Modules

### Homepage
- Click any module card to access features

### Crop Recommendation
1. Enter soil parameters (N, P, K values)
2. Add temperature, humidity, pH, rainfall
3. Get instant AI recommendation
4. See top 3 suitable crops

### Disease Scanner
1. Upload or drag-drop a plant leaf image
2. System analyzes and detects disease
3. View confidence score
4. Follow 7-day recovery plan

### Weather Advisor
1. Select your location
2. View current weather conditions
3. Get farming recommendations
4. Check daily activity suggestions

### Mandi Price Checker
1. Search for commodity (Rice, Wheat, etc.)
2. View prices across markets
3. Check price trends
4. Use market tips for better decisions

### Analytics Dashboard
1. Select crop and time range
2. View price history charts
3. Check price predictions
4. Compare yield expectations

## 5. Test Data

All modules include sample/mock data:

**Crops Available**: Rice, Wheat, Maize, Cotton, Tomato, Mango

**Diseases**: Leaf Spot, Powdery Mildew, Blight, Rust

**Locations**: Delhi, Mumbai, Bangalore, Punjab, Gujarat

**Markets**: Multiple regions with real-like pricing

## 6. Build for Production

```bash
pnpm build
pnpm start
```

## 7. Deploy to Vercel

```bash
vercel deploy
```

## API Keys (Optional)

Add these to `.env.local` for real data:

```
WEATHER_API_KEY=your_openweather_api_key
GEMINI_API_KEY=your_google_gemini_key
MONGODB_URI=your_mongodb_connection_string
```

Without these, all features work with excellent mock data.

## Troubleshooting

**Port 3000 already in use?**
```bash
pnpm dev -- -p 3001
```

**Database errors?**
- Comment out MongoDB in services - mock data will be used
- Or configure MongoDB Atlas and add connection string to `.env.local`

**Build fails?**
```bash
rm -rf .next
pnpm build
```

## File Structure

```
├── app/
│   ├── page.tsx           # Main dashboard
│   ├── api/               # API routes
│   └── globals.css        # Styles
├── components/
│   ├── modules/           # Feature modules
│   └── layout/            # Navigation
├── lib/
│   ├── services/          # Business logic
│   ├── models/            # Database schemas
│   └── constants.ts       # Mock data
└── public/                # Static files
```

## Key Features Implemented

✅ Crop Recommendation with ML-style scoring
✅ Disease Detection with confidence scores
✅ Real-time Weather Data (mock + API ready)
✅ Market Price Tracking with trends
✅ Interactive Analytics Dashboard
✅ Responsive Mobile-First Design
✅ Dark Theme UI
✅ MongoDB Integration (optional)
✅ API Routes for all features

## Next Steps

1. Read the full [README.md](./README.md)
2. Explore the code structure in `/components/modules/`
3. Check mock data in `/lib/constants.ts`
4. Add your API keys in `.env.local`
5. Deploy to Vercel for free hosting

## Support

- Check README.md for detailed docs
- Review code comments
- Check GitHub issues
- Read component JSDoc comments

Happy farming! 🌾
