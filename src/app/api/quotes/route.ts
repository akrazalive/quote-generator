import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { QuoteEngine } from '@/services/QuoteEngine';
import { ImageResolver } from '@/services/ImageResolver';

// For now, we'll use a mock user ID
// In production, you'll get this from authentication
const MOCK_USER_ID = 'mock-user-123';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // Validate required fields
    if (!body.address || !body.price) {
      return NextResponse.json(
        { error: 'Address and price are required' },
        { status: 400 }
      );
    }

    const quoteEngine = new QuoteEngine();
    const imageResolver = new ImageResolver();

    // Step 1: Create the quote
    const quote = await quoteEngine.generateQuote({
      userId: MOCK_USER_ID,
      addressRaw: body.address,
      addressUnit: body.unit,
      addressCity: body.city,
      addressPostal: body.postalCode,
      price: parseFloat(body.price),
      scope: body.scope,
      timeline: body.timeline,
      addOns: [],
      customerName: body.customerName,
      customerEmail: body.customerEmail,
      customerPhone: body.customerPhone
    });

    // Step 2: Get building image (async - don't wait for it)
    imageResolver.resolveBuildingImage(body.address)
      .then(async (imageResult) => {
        // Update quote with image info
        await db.quote.update({
          where: { id: quote.id },
          data: {
            buildingImageUrl: imageResult.url,
            buildingImageSource: imageResult.source,
            placeId: imageResult.placeId
          }
        });
      })
      .catch(error => {
        console.error('Failed to fetch building image:', error);
      });

    return NextResponse.json({
      id: quote.id,
      quoteNumber: quote.quoteNumber,
      message: 'Quote created successfully'
    });

  } catch (error) {
    console.error('Error creating quote:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}