'use client';

import { useState, useEffect, useRef } from 'react';

declare global {
  interface Window {
    google: any;
  }
}

interface AddressAutocompleteProps {
  value: string;
  onChange: (value: string, details?: {
    street?: string;
    city?: string;
    postalCode?: string;
    province?: string;
    country?: string;
    lat?: number;
    lng?: number;
    placeId?: string;
  }) => void;
  required?: boolean;
}

export default function AddressAutocomplete({ value, onChange, required }: AddressAutocompleteProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const autocompleteRef = useRef<any>(null);
  const [isReady, setIsReady] = useState(false);

  // Load Google Maps script
  useEffect(() => {
    if (typeof window === 'undefined') return;

    // Check if already loaded
    if (window.google?.maps?.places) {
      initAutocomplete();
      return;
    }

    // Remove existing script if any
    const existingScript = document.querySelector('script[src*="maps.googleapis.com"]');
    if (existingScript) {
      existingScript.remove();
    }

    // Load script
    const script = document.createElement('script');
    script.src = `https://maps.googleapis.com/maps/api/js?key=${process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY}&libraries=places&callback=initMap`;
    script.async = true;
    script.defer = true;
    
    // Set callback
    (window as any).initMap = () => {
      console.log('✅ Google Maps loaded');
      setTimeout(initAutocomplete, 100); // Small delay to ensure fully loaded
    };
    
    script.onerror = () => {
      console.error('❌ Failed to load Google Maps');
      delete (window as any).initMap;
    };

    document.head.appendChild(script);

    return () => {
      delete (window as any).initMap;
      if (autocompleteRef.current) {
        autocompleteRef.current = null;
      }
    };
  }, []);

  // Initialize autocomplete
  const initAutocomplete = () => {
    if (!window.google?.maps?.places || !inputRef.current || autocompleteRef.current) {
      return;
    }

    console.log('🔄 Initializing autocomplete...');

    try {
      // OPTION 1: Use only 'establishment' for places/businesses
      autocompleteRef.current = new window.google.maps.places.Autocomplete(inputRef.current, {
        types: ['establishment'], // ONLY establishments (places, businesses)
        componentRestrictions: { country: 'ca' },
        fields: ['address_components', 'formatted_address', 'geometry', 'place_id', 'name']
      });

      console.log('✅ Autocomplete initialized with establishments only');
      
    } catch (error) {
      console.log('❌ Establishment-only failed, trying geocode...');
      
      // OPTION 2: Fallback to geocode (addresses only)
      try {
        autocompleteRef.current = new window.google.maps.places.Autocomplete(inputRef.current, {
          types: ['geocode'], // Addresses only
          componentRestrictions: { country: 'ca' },
          fields: ['address_components', 'formatted_address', 'geometry', 'place_id', 'name']
        });
        console.log('✅ Autocomplete initialized with geocode only');
      } catch (fallbackError) {
        console.error('❌ All autocomplete attempts failed:', fallbackError);
        return;
      }
    }

    // Add place changed listener
    autocompleteRef.current.addListener('place_changed', () => {
      const place = autocompleteRef.current.getPlace();
      handlePlaceSelection(place);
    });

    setIsReady(true);
    console.log('✅ Ready! Try typing "CN Tower" or any Canadian address');
  };

  const handlePlaceSelection = (place: any) => {
    console.log('📍 Place selected:', place);
    
    if (!place) return;

    // Parse address components
    let street = '';
    let city = '';
    let postalCode = '';
    let province = '';
    let country = '';
    
    if (place.address_components) {
      place.address_components.forEach((component: any) => {
        const types = component.types;
        if (types.includes('street_number')) street = component.long_name + ' ';
        if (types.includes('route')) street += component.long_name;
        if (types.includes('locality')) city = component.long_name;
        if (types.includes('postal_code')) postalCode = component.long_name;
        if (types.includes('administrative_area_level_1')) province = component.short_name;
        if (types.includes('country')) country = component.long_name;
      });
    }

    const lat = place.geometry?.location?.lat();
    const lng = place.geometry?.location?.lng();
    const displayAddress = place.formatted_address || place.name || value;
    
    onChange(displayAddress, {
      street: street.trim() || undefined,
      city: city || undefined,
      postalCode: postalCode || undefined,
      province: province || undefined,
      country: country || undefined,
      lat: lat || undefined,
      lng: lng || undefined,
      placeId: place.place_id || undefined
    });
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange(e.target.value);
  };

  // If you want BOTH places and addresses, create TWO separate inputs
  return (
    <div className="space-y-4">
      {/* For places/businesses */}
      <div>
        <label className="block text-sm font-medium mb-1">
          Search for Places/Businesses
        </label>
        <input
          ref={inputRef}
          type="text"
          value={value}
          onChange={handleInputChange}
          className="w-full p-2 border rounded"
          placeholder="Type business name (e.g., CN Tower, Tim Hortons)..."
          required={required}
          autoComplete="off"
        />
        <p className="text-xs text-gray-500 mt-1">
          {isReady ? '✅ Ready - search for places or businesses' : 'Loading...'}
        </p>
      </div>

      {/* For addresses (optional separate field) */}
      <div className="text-xs text-gray-600">
        <p>💡 <strong>Tip:</strong> This searches for <strong>places and businesses</strong>.</p>
        <p>For street addresses, you can manually enter them below.</p>
      </div>
    </div>
  );
}