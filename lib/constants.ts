// Crop database with recommendations based on NPK, temperature, humidity, pH, rainfall
export const CROP_DATABASE = [
  {
    name: 'Rice',
    category: 'Food Grains',
    minTemp: 18,
    maxTemp: 30,
    minRain: 100,
    maxRain: 300,
    minPH: 5.5,
    maxPH: 6.8,
    nMin: 40,
    nMax: 120,
    pMin: 10,
    pMax: 50,
    kMin: 10,
    kMax: 60,
    expectedYield: 50,
  },
  {
    name: 'Wheat',
    category: 'Food Grains',
    minTemp: 15,
    maxTemp: 28,
    minRain: 40,
    maxRain: 100,
    minPH: 6.0,
    maxPH: 7.5,
    nMin: 60,
    nMax: 120,
    pMin: 20,
    pMax: 40,
    kMin: 10,
    kMax: 50,
    expectedYield: 45,
  },
  {
    name: 'Maize',
    category: 'Food Grains',
    minTemp: 15,
    maxTemp: 30,
    minRain: 50,
    maxRain: 150,
    minPH: 5.8,
    maxPH: 7.2,
    nMin: 80,
    nMax: 150,
    pMin: 30,
    pMax: 60,
    kMin: 20,
    kMax: 80,
    expectedYield: 55,
  },
  {
    name: 'Cotton',
    category: 'Oil Seeds',
    minTemp: 21,
    maxTemp: 30,
    minRain: 50,
    maxRain: 150,
    minPH: 6.0,
    maxPH: 7.5,
    nMin: 80,
    nMax: 120,
    pMin: 40,
    pMax: 80,
    kMin: 40,
    kMax: 100,
    expectedYield: 20,
  },
  {
    name: 'Tomato',
    category: 'Vegetables',
    minTemp: 20,
    maxTemp: 28,
    minRain: 50,
    maxRain: 150,
    minPH: 6.0,
    maxPH: 7.0,
    nMin: 100,
    nMax: 200,
    pMin: 50,
    pMax: 100,
    kMin: 50,
    kMax: 150,
    expectedYield: 70,
  },
  {
    name: 'Mango',
    category: 'Fruits',
    minTemp: 24,
    maxTemp: 30,
    minRain: 75,
    maxRain: 225,
    minPH: 5.5,
    maxPH: 7.5,
    nMin: 30,
    nMax: 60,
    pMin: 15,
    pMax: 40,
    kMin: 20,
    kMax: 60,
    expectedYield: 30,
  },
];

// Disease database
export const DISEASE_DATABASE = [
  {
    name: 'Leaf Spot',
    crops: ['Rice', 'Wheat', 'Tomato'],
    treatment: [
      'Apply copper fungicide',
      'Remove affected leaves',
      'Improve air circulation',
      'Reduce leaf wetness',
    ],
    preventive: [
      'Use disease-resistant varieties',
      'Practice crop rotation',
      'Proper spacing between plants',
      'Avoid overhead irrigation',
    ],
  },
  {
    name: 'Powdery Mildew',
    crops: ['Wheat', 'Tomato', 'Cotton'],
    treatment: [
      'Apply sulfur dust or spray',
      'Improve air circulation',
      'Reduce humidity',
      'Remove infected plant parts',
    ],
    preventive: [
      'Choose resistant varieties',
      'Proper plant spacing',
      'Avoid high nitrogen fertilizer',
      'Monitor regularly',
    ],
  },
  {
    name: 'Blight',
    crops: ['Rice', 'Tomato', 'Potato'],
    treatment: [
      'Apply protective fungicide early',
      'Remove infected leaves',
      'Improve drainage',
      'Reduce humidity',
    ],
    preventive: [
      'Plant resistant varieties',
      'Ensure proper drainage',
      'Practice crop rotation',
      'Avoid excessive nitrogen',
    ],
  },
  {
    name: 'Rust',
    crops: ['Wheat', 'Maize', 'Cotton'],
    treatment: [
      'Apply propiconazole fungicide',
      'Remove infected leaves',
      'Improve ventilation',
      'Reduce humidity',
    ],
    preventive: [
      'Use resistant varieties',
      'Proper spacing',
      'Timely sowing',
      'Regular monitoring',
    ],
  },
];

// Weather advice based on conditions
export const WEATHER_ADVICE = {
  extreme_heat: 'Increase irrigation frequency. Avoid transplanting. Provide shade for sensitive crops.',
  extreme_cold: 'Delay operations. Use mulch for protection. Monitor frost risk.',
  heavy_rain: 'Ensure drainage. Avoid field operations. Watch for diseases.',
  drought: 'Implement deficit irrigation. Mulch fields. Consider drought-tolerant varieties.',
  optimal: 'Good conditions for field operations. Time for planting or spraying.',
};

// Mandi price mock data (in INR per quintal)
export const MOCK_MANDI_PRICES = [
  { commodity: 'Rice', market: 'Delhi', minPrice: 2000, maxPrice: 2500, modalPrice: 2200 },
  { commodity: 'Rice', market: 'Mumbai', minPrice: 2100, maxPrice: 2600, modalPrice: 2300 },
  { commodity: 'Wheat', market: 'Delhi', minPrice: 2200, maxPrice: 2700, modalPrice: 2400 },
  { commodity: 'Wheat', market: 'Punjab', minPrice: 2150, maxPrice: 2650, modalPrice: 2350 },
  { commodity: 'Maize', market: 'Delhi', minPrice: 1800, maxPrice: 2200, modalPrice: 2000 },
  { commodity: 'Cotton', market: 'Gujarat', minPrice: 5500, maxPrice: 6500, modalPrice: 6000 },
  { commodity: 'Tomato', market: 'Delhi', minPrice: 800, maxPrice: 2000, modalPrice: 1200 },
];

// Revenue calculation thresholds
export const COST_OF_CULTIVATION = {
  Rice: 25000, // per hectare
  Wheat: 22000,
  Maize: 24000,
  Cotton: 35000,
  Tomato: 40000,
  Mango: 15000,
};

// Chatbot FAQ responses
export const FAQ_RESPONSES = {
  'crop recommendation': 'I can help you find the best crop based on your soil conditions, weather, and rainfall. Please enter your soil NPK values and environmental parameters.',
  'disease detection': 'You can upload a photo of your plant leaf, and I will analyze it to detect any diseases and suggest treatment options.',
  'mandi prices': 'You can check current market prices for various commodities across different markets in India.',
  'weather impact': 'Weather significantly affects crop yield. Temperature, rainfall, and humidity are critical factors for crop selection and management.',
  'irrigation': 'Irrigation requirements vary by crop. Rice needs more water than wheat. Check local rainfall patterns before planning.',
};

// Voice assistant commands
export const VOICE_COMMANDS = ['check prices', 'disease detection', 'weather', 'crop advice', 'help'];
