import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { QuoteEngine } from '@/services/QuoteEngine';
import { ImageResolver } from '@/services/ImageResolver';
import { GoogleMapsService } from '@/lib/googlemaps'; // Add this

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
    const googleMaps = new GoogleMapsService(); // Create instance

    // NEW: Get geolocation data first
    let lat: number | undefined;
    let lng: number | undefined;
    let placeId: string | undefined;

    try {
      const location = await googleMaps.geocodeAddress(body.address);
      if (location) {
        lat = location.lat;
        lng = location.lng;
      }
    } catch (error) {
      console.log('Geocoding failed:', error);
    }

    // Step 1: Create the quote WITH geolocation data
    const quote = await quoteEngine.generateQuote({
      userId: "345",
      addressRaw: body.address,
      addressUnit: body.unit,
      addressCity: body.city,
      addressPostal: body.postalCode,
      price: parseFloat(body.price),
      scope: body.scope,
      timeline: body.timeline,
      measurements: body.measurements,
      serviceType: body.serviceType,
      specialRequirements: body.specialRequirements,
      urgency: body.urgency || 'normal',
      addOns: body.addOns || [],
      customerName: body.customerName,
      customerEmail: body.customerEmail,
      customerPhone: body.customerPhone
    });

    // Update quote with lat/lng if we have them
// Immediately update with place data if provided
    if (body.lat && body.lng) {
      await db.quote.update({
        where: { id: quote.id },
        data: {
          lat: parseFloat(body.lat),
          lng: parseFloat(body.lng),
          placeId: body.placeId || undefined
        }
      });
      console.log('✅ Saved lat/lng/placeId to quote');
    }


    // Step 2: Get building image (async)
    imageResolver.resolveBuildingImage(body.address,body.placeId)
      .then(async (imageResult) => {
        // Update quote with image info
        await db.quote.update({
          where: { id: quote.id },
          data: {
            buildingImageUrl: imageResult.url,
            buildingImageSource: imageResult.source,
            placeId: imageResult.placeId || placeId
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