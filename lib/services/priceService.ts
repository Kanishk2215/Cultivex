import { MOCK_MANDI_PRICES } from '@/lib/constants';

export interface MandiPrice {
  commodity: string;
  market: string;
  minPrice: number;
  maxPrice: number;
  modalPrice: number;
  date?: Date;
}

export interface PricePrediction {
  date: Date;
  predictedPrice: number;
  confidence: number;
}

export function searchPrices(commodity: string): MandiPrice[] {
  return MOCK_MANDI_PRICES.filter(
    (price) => price.commodity.toLowerCase() === commodity.toLowerCase()
  );
}

export function getAllCommodities(): string[] {
  const commodities = new Set(MOCK_MANDI_PRICES.map((p) => p.commodity));
  return Array.from(commodities);
}

export function getPriceByMarket(commodity: string, market: string): MandiPrice | undefined {
  return MOCK_MANDI_PRICES.find(
    (p) =>
      p.commodity.toLowerCase() === commodity.toLowerCase() &&
      p.market.toLowerCase() === market.toLowerCase()
  );
}

export function generatePricePredictions(
  commodity: string,
  days: number = 30
): PricePrediction[] {
  const prices = searchPrices(commodity);
  if (prices.length === 0) return [];

  const basePrice = prices[0].modalPrice;
  const predictions: PricePrediction[] = [];

  for (let i = 0; i < days; i++) {
    const date = new Date();
    date.setDate(date.getDate() + i + 1);

    // Simple trend prediction: simulate seasonal variation
    const seasonalFactor = 1 + 0.15 * Math.sin((i / 30) * Math.PI * 2);
    const noise = 0.95 + Math.random() * 0.1;
    const predictedPrice = Math.round(basePrice * seasonalFactor * noise);

    predictions.push({
      date,
      predictedPrice,
      confidence: 85 - Math.floor(i / 7) * 5, // Confidence decreases over time
    });
  }

  return predictions;
}

export function calculateTrendAnalysis(commodity: string) {
  const prices = searchPrices(commodity);
  if (prices.length === 0) {
    return { trend: 'No data', avgPrice: 0, minPrice: 0, maxPrice: 0 };
  }

  const allPrices = prices.map((p) => p.modalPrice);
  const avgPrice = Math.round(allPrices.reduce((a, b) => a + b) / allPrices.length);
  const minPrice = Math.min(...allPrices);
  const maxPrice = Math.max(...allPrices);

  const trend = avgPrice > (minPrice + maxPrice) / 2 ? 'Upward' : 'Downward';

  return {
    trend,
    avgPrice,
    minPrice,
    maxPrice,
    volatility: maxPrice - minPrice,
  };
}
