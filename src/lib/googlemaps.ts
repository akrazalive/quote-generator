export class GoogleMapsService {
  private apiKey: string;

  constructor() {
    this.apiKey = process.env.GOOGLE_MAPS_API_KEY || '';
    if (!this.apiKey) {
      console.warn('Google Maps API key not configured');
    }
  }

  async autocompleteAddress(input: string): Promise<any[]> {
    const response = await fetch(
      `https://maps.googleapis.com/maps/api/place/autocomplete/json?input=${encodeURIComponent(input)}&key=${this.apiKey}`
    );
    const data = await response.json();
    return data.predictions || [];
  }

  async getPlaceDetails(placeId: string): Promise<any> {
    const response = await fetch(
      `https://maps.googleapis.com/maps/api/place/details/json?place_id=${placeId}&fields=name,formatted_address,geometry,photos&key=${this.apiKey}`
    );
    const data = await response.json();
    return data.result;
  }

  async getPlacePhoto(photoReference: string, maxWidth: number = 800): Promise<string> {
    return `https://maps.googleapis.com/maps/api/place/photo?maxwidth=${maxWidth}&photoreference=${photoReference}&key=${this.apiKey}`;
  }

  async getStreetViewImage(lat: number, lng: number, size: string = "800x400"): Promise<string> {
    return `https://maps.googleapis.com/maps/api/streetview?size=${size}&location=${lat},${lng}&fov=80&heading=0&key=${this.apiKey}`;
  }

  async geocodeAddress(address: string): Promise<{ lat: number; lng: number } | null> {
    const response = await fetch(
      `https://maps.googleapis.com/maps/api/geocode/json?address=${encodeURIComponent(address)}&key=${this.apiKey}`
    );
    const data = await response.json();
    
    if (data.results?.[0]?.geometry?.location) {
      return data.results[0].geometry.location;
    }
    return null;
  }
}

export const googleMaps = new GoogleMapsService();
