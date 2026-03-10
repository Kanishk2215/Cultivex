import { CROP_DATABASE } from '@/lib/constants';

export interface CropRecommendationInput {
  nitrogen: number;
  phosphorus: number;
  potassium: number;
  temperature: number;
  humidity: number;
  ph: number;
  rainfall: number;
}

interface ScoredCrop {
  name: string;
  category: string;
  score: number;
  expectedYield: number;
}

export function recommendCrop(input: CropRecommendationInput) {
  const scores: ScoredCrop[] = [];

  CROP_DATABASE.forEach((crop) => {
    let score = 100;

    // Temperature match (20 points max)
    const tempDiff =
      Math.min(
        Math.abs(input.temperature - crop.minTemp),
        Math.abs(input.temperature - crop.maxTemp)
      ) * 0.5;
    score -= Math.min(tempDiff, 20);

    // Rainfall match (20 points max)
    const rainfallDiff =
      Math.min(
        Math.abs(input.rainfall - crop.minRain),
        Math.abs(input.rainfall - crop.maxRain)
      ) * 0.05;
    score -= Math.min(rainfallDiff, 20);

    // pH match (15 points max)
    const phDiff = Math.min(Math.abs(input.ph - crop.minPH), Math.abs(input.ph - crop.maxPH));
    score -= phDiff * 7.5;

    // NPK balance (45 points max)
    const nScore =
      Math.abs(input.nitrogen - (crop.nMin + crop.nMax) / 2) > 50 ? -15 : 0;
    const pScore =
      Math.abs(input.phosphorus - (crop.pMin + crop.pMax) / 2) > 30 ? -15 : 0;
    const kScore = Math.abs(input.potassium - (crop.kMin + crop.kMax) / 2) > 30 ? -15 : 0;
    score += nScore + pScore + kScore;

    // Humidity consideration (bonus/penalty)
    if (input.humidity > 70 && crop.name === 'Rice') score += 10;
    if (input.humidity < 60 && crop.name === 'Cotton') score += 10;

    scores.push({
      name: crop.name,
      category: crop.category,
      score: Math.max(0, score),
      expectedYield: crop.expectedYield,
    });
  });

  // Sort by score descending
  scores.sort((a, b) => b.score - a.score);

  const recommended = scores[0];
  const confidence = Math.round((recommended.score / 100) * 100);

  return {
    recommendedCrop: recommended.name,
    category: recommended.category,
    expectedYield: recommended.expectedYield,
    confidence: Math.min(confidence, 95), // Cap at 95%
    topChoices: scores.slice(0, 3),
  };
}
