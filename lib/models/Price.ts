import mongoose, { Schema, Document } from 'mongoose';

export interface IPriceHistory extends Document {
  commodity: string;
  market: string;
  minPrice: number;
  maxPrice: number;
  modalPrice: number;
  date: Date;
  source: string;
}

const PriceHistorySchema = new Schema<IPriceHistory>(
  {
    commodity: { type: String, required: true, index: true },
    market: { type: String, required: true },
    minPrice: { type: Number, required: true },
    maxPrice: { type: Number, required: true },
    modalPrice: { type: Number, required: true },
    date: { type: Date, default: Date.now, index: true },
    source: { type: String, default: 'AGMARKNET' },
  },
  { collection: 'priceHistory' }
);

export const PriceHistory =
  mongoose.models.PriceHistory ||
  mongoose.model<IPriceHistory>('PriceHistory', PriceHistorySchema);
