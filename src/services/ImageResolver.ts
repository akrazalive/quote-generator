import { googleMaps } from '@/lib/googlemaps';
import { db } from '@/lib/db';

export class ImageResolver {
  async resolveBuildingImage(address: string, providedPlaceId?: string): Promise<{
    url: string;
    source: 'places' | 'streetview' | 'placeholder';
    placeId?: string;
  }> {
    console.log(`🔍 ImageResolver starting for: "${address}"`);
    console.log(`🔍 Provided placeId: "${providedPlaceId || 'none'}"`);

    // Check cache first
    const cached = await db.imageCache.findUnique({
      where: { address }
    });

    if (cached) {
      console.log(`✅ Found in cache: ${cached.source}`);
      return {
        url: cached.imageUrl,
        source: cached.source as any,
        placeId: cached.placeId || undefined
      };
    }
    console.log(`❌ Not in cache`);

    // Step 1: Try to find place and get photo
    console.log(`🔄 Step 1: Trying Google Places...`);
    try {
      // If we have a placeId provided, use it directly
      let placeId = providedPlaceId;
      
      if (!placeId) {
        console.log(`🔍 No placeId provided, searching...`);
        const predictions = await googleMaps.autocompleteAddress(address);
        console.log(`📊 Predictions found: ${predictions.length}`);
        
        if (predictions.length > 0) {
          placeId = predictions[0].place_id;
          console.log(`✅ Found placeId: ${placeId}`);
        }
      } else {
        console.log(`✅ Using provided placeId: ${placeId}`);
      }

      if (placeId) {
        const placeDetails = await googleMaps.getPlaceDetails(placeId);
        console.log(`📊 Place details retrieved: ${placeDetails ? 'yes' : 'no'}`);
        console.log(`📊 Photos available: ${placeDetails.photos?.length || 0}`);
        
        if (placeDetails.photos?.[0]) {
          const photoUrl = await googleMaps.getPlacePhoto(placeDetails.photos[0].photo_reference);
          console.log(`✅ Got photo URL`);
          
          // Cache the result
          await db.imageCache.create({
            data: {
              address,
              placeId,
              imageUrl: photoUrl,
              source: 'places'
            }
          });
          console.log(`✅ Saved to cache`);

          return {
            url: photoUrl,
            source: 'places',
            placeId
          };
        } else {
          console.log(`❌ No photos for this placeId`);
        }
      } else {
        console.log(`❌ No placeId found`);
      }
    } catch (error: any) {
      console.log(`❌ Places failed: ${error.message}`);
    }

    // Step 2: Fallback to Street View
    console.log(`🔄 Step 2: Trying Street View...`);
    try {
      const location = await googleMaps.geocodeAddress(address);
      console.log(`📊 Geocode result: ${location ? 'success' : 'failed'}`);
      
      if (location) {
        const streetViewUrl = await googleMaps.getStreetViewImage(location.lat, location.lng);
        console.log(`✅ Got Street View URL`);
        
        // Cache the result
        await db.imageCache.create({
          data: {
            address,
            placeId: providedPlaceId,
            imageUrl: streetViewUrl,
            source: 'streetview'
          }
        });
        console.log(`✅ Saved to cache`);

        return {
          url: streetViewUrl,
          source: 'streetview'
        };
      }
    } catch (error: any) {
      console.log(`❌ Street View failed: ${error.message}`);
    }

    // Step 3: Ultimate fallback
    console.log(`🔄 Step 3: Using placeholder...`);
    const placeholderUrl = 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&h=400&fit=crop';
    
    await db.imageCache.create({
      data: {
        address,
        placeId: providedPlaceId,
        imageUrl: placeholderUrl,
        source: 'placeholder'
      }
    });
    console.log(`✅ Saved placeholder to cache`);

    return {
      url: placeholderUrl,
      source: 'placeholder'
    };
  }
}