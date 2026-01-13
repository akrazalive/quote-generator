import { googleMaps } from '@/lib/google-maps';
import { db } from '@/lib/db';

export class ImageResolver {
  async resolveBuildingImage(address: string): Promise<{
    url: string;
    source: 'places' | 'streetview' | 'placeholder';
    placeId?: string;
  }> {
    // Check cache first
    const cached = await db.imageCache.findUnique({
      where: { address }
    });

    if (cached) {
      return {
        url: cached.imageUrl,
        source: cached.source as any,
        placeId: cached.placeId || undefined
      };
    }

    // Step 1: Try to find place and get photo
    try {
      const predictions = await googleMaps.autocompleteAddress(address);
      if (predictions.length > 0) {
        const placeId = predictions[0].place_id;
        const placeDetails = await googleMaps.getPlaceDetails(placeId);
        
        if (placeDetails.photos?.[0]) {
          const photoUrl = await googleMaps.getPlacePhoto(placeDetails.photos[0].photo_reference);
          
          // Cache the result
          await db.imageCache.create({
            data: {
              address,
              placeId,
              imageUrl: photoUrl,
              source: 'places'
            }
          });

          return {
            url: photoUrl,
            source: 'places',
            placeId
          };
        }
      }
    } catch (error) {
      console.log('Places photo search failed:', error);
    }

    // Step 2: Fallback to Street View
    try {
      const location = await googleMaps.geocodeAddress(address);
      if (location) {
        const streetViewUrl = await googleMaps.getStreetViewImage(location.lat, location.lng);
        
        // Cache the result
        await db.imageCache.create({
          data: {
            address,
            imageUrl: streetViewUrl,
            source: 'streetview'
          }
        });

        return {
          url: streetViewUrl,
          source: 'streetview'
        };
      }
    } catch (error) {
      console.log('Street View fallback failed:', error);
    }

    // Step 3: Ultimate fallback
    const placeholderUrl = 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&h=400&fit=crop';
    
    await db.imageCache.create({
      data: {
        address,
        imageUrl: placeholderUrl,
        source: 'placeholder'
      }
    });

    return {
      url: placeholderUrl,
      source: 'placeholder'
    };
  }
}