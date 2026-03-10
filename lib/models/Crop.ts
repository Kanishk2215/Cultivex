import mongoose, { Schema, Document } from 'mongoose';

export interface ICropRecommendation extends Document {
  nitrogen: number;
  phosphorus: number;
  potassium: number;
  temperature: number;
  humidity: number;
  ph: number;
  rainfall: number;
  recommendedCrop: string;
  category: string;
  expectedYield: number;
  confidence: number;
  userId?: string;
  createdAt: Date;
}

const CropRecommendationSchema = new Schema<ICropRecommendation>(
  {
    nitrogen: { type: Number, required: true },
    phosphorus: { type: Number, required: true },
    potassium: { type: Number, required: true },
    temperature: { type: Number, required: true },
    humidity: { type: Number, required: true },
    ph: { type: Number, required: true },
    rainfall: { type: Number, required: true },
    recommendedCrop: { type: String, required: true },
    category: { type: String, required: true },
    expectedYield: { type: Number, required: true },
    confidence: { type: Number, required: true },
    userId: { type: String },
    createdAt: { type: Date, default: Date.now },
  },
  { collection: 'cropRecommendations' }
);

export const CropRecommendation =
  mongoose.models.CropRecommendation ||
  mongoose.model<ICropRecommendation>(
    'CropRecommendation',
    CropRecommendationSchema
  );
