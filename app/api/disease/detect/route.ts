import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import { DiseaseDetection } from '@/lib/models/Disease';
import { detectDisease } from '@/lib/services/diseaseService';

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get('file') as File;
    const imageDescription = formData.get('description') as string;

    if (!file) {
      return NextResponse.json(
        { error: 'Image file is required' },
        { status: 400 }
      );
    }

    // Simulate disease detection (in production, you'd upload to Vercel Blob and use ML API)
    const diseaseResult = detectDisease(file.name);

    // Try to save to database
    let imageUrl = `mock-image-${Date.now()}`;
    try {
      await dbConnect();
      const detection = await DiseaseDetection.create({
        imageUrl,
        detectedDisease: diseaseResult.disease,
        confidenceScore: diseaseResult.confidence,
        treatment: diseaseResult.treatment,
        preventiveMeasures: diseaseResult.preventiveMeasures,
        recoveryPlan: diseaseResult.recovery.join('\n'),
        createdAt: new Date(),
      });

      imageUrl = detection._id;
    } catch (dbError) {
      console.error('Database error:', dbError);
    }

    return NextResponse.json({
      ...diseaseResult,
      imageUrl,
    });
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
    const detections = await DiseaseDetection.find().sort({ createdAt: -1 }).limit(10);
    return NextResponse.json({ detections });
  } catch (error) {
    console.error('Error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
