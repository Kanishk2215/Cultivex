import mongoose, { Schema, Document } from 'mongoose';

export interface IDiseaseDetection extends Document {
  imageUrl: string;
  detectedDisease: string;
  confidenceScore: number;
  treatment: string[];
  preventiveMeasures: string[];
  recoveryPlan: string;
  userId?: string;
  createdAt: Date;
}

const DiseaseDetectionSchema = new Schema<IDiseaseDetection>(
  {
    imageUrl: { type: String, required: true },
    detectedDisease: { type: String, required: true },
    confidenceScore: { type: Number, required: true },
    treatment: [{ type: String }],
    preventiveMeasures: [{ type: String }],
    recoveryPlan: { type: String },
    userId: { type: String },
    createdAt: { type: Date, default: Date.now },
  },
  { collection: 'diseaseScans' }
);

export const DiseaseDetection =
  mongoose.models.DiseaseDetection ||
  mongoose.model<IDiseaseDetection>(
    'DiseaseDetection',
    DiseaseDetectionSchema
  );
