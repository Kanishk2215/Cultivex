import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import { CropRecommendation } from '@/lib/models/Crop';
import { recommendCrop } from '@/lib/services/cropService';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const { nitrogen, phosphorus, potassium, temperature, humidity, ph, rainfall } = body;

    // Validate inputs
    if (
      nitrogen === undefined ||
      phosphorus === undefined ||
      potassium === undefined ||
      temperature === undefined ||
      humidity === undefined ||
      ph === undefined ||
      rainfall === undefined
    ) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Get recommendation from service
    const recommendation = recommendCrop({
      nitrogen,
      phosphorus,
      potassium,
      temperature,
      humidity,
      ph,
      rainfall,
    });

    // Try to save to database
    try {
      await dbConnect();
      await CropRecommendation.create({
        nitrogen,
        phosphorus,
        potassium,
        temperature,
        humidity,
        ph,
        rainfall,
        recommendedCrop: recommendation.recommendedCrop,
        category: recommendation.category,
        expectedYield: recommendation.expectedYield,
        confidence: recommendation.confidence,
        createdAt: new Date(),
      });
    } catch (dbError) {
      console.error('Database error:', dbError);
      // Continue without database save - just return the recommendation
    }

    return NextResponse.json(recommendation);
  } catch (error) {
    console.error('Error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    await dbConnect();
    const recommendations = await CropRecommendation.find().sort({ createdAt: -1 }).limit(10);
    return NextResponse.json({ recommendations });
  } catch (error) {
    console.error('Error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
