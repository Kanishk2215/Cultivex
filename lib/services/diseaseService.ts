import { DISEASE_DATABASE } from '@/lib/constants';

export interface DiseaseResult {
  disease: string;
  confidence: number;
  treatment: string[];
  preventiveMeasures: string[];
  recovery: string[];
}

export function generateRecoveryPlan(disease: string): string[] {
  const basePlan = [
    'Day 1 – Remove infected leaves and clean tools',
    'Day 2 – Apply recommended fungicide or treatment',
    'Day 3 – Improve irrigation management',
    'Day 4 – Monitor plant condition closely',
    'Day 5 – Apply organic nutrients if needed',
    'Day 6 – Check soil moisture and adjust',
    'Day 7 – Evaluate recovery progress and adjust plan',
  ];

  // Customize based on disease type
  const customizedPlan = basePlan.map((item, index) => {
    if (index === 1) {
      if (disease.includes('Powdery')) {
        return 'Day 2 – Apply sulfur dust or sulfur fungicide spray';
      } else if (disease.includes('Rust')) {
        return 'Day 2 – Apply propiconazole or triazole fungicide';
      } else if (disease.includes('Blight')) {
        return 'Day 2 – Apply copper-based fungicide urgently';
      }
    }
    return item;
  });

  return customizedPlan;
}

export function detectDisease(imageDescription?: string): DiseaseResult {
  // Simulate disease detection based on mock analysis
  // In production, this would call a real ML model or API
  const diseases = DISEASE_DATABASE;

  // Random selection for demo (in production, ML model would analyze the image)
  const randomDisease = diseases[Math.floor(Math.random() * diseases.length)];

  // Confidence varies based on "image quality"
  const confidence = Math.round(70 + Math.random() * 25); // 70-95%

  return {
    disease: randomDisease.name,
    confidence,
    treatment: randomDisease.treatment,
    preventiveMeasures: randomDisease.preventive,
    recovery: generateRecoveryPlan(randomDisease.name),
  };
}

export function getDiseaseByName(diseaseName: string): any {
  return DISEASE_DATABASE.find(
    (d) => d.name.toLowerCase() === diseaseName.toLowerCase()
  );
}
