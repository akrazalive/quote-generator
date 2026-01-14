'use client';

import { useState, useEffect, useRef } from 'react';

declare global {
  interface Window {
    google: any;
  }
}

interface PlaceResult {
  formatted_address: string;
  address_components: any[];
  geometry: {
    location: {
      lat: () => number;
      lng: () => number;
    };
  };
  place_id: string;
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
  const [scriptLoaded, setScriptLoaded] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const autocompleteRef = useRef<any>(null);

  // Load Google Maps JavaScript API
  useEffect(() => {
    if (typeof window === 'undefined' || window.google) {
      setScriptLoaded(true);
      return;
    }

    const script = document.createElement('script');
    script.src = `https://maps.googleapis.com/maps/api/js?key=${process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY}&libraries=places`;
    script.async = true;
    script.defer = true;
    
    script.onload = () => {
      setScriptLoaded(true);
    };
    
    document.head.appendChild(script);

    return () => {
      if (script.parentNode) {
        script.parentNode.removeChild(script);
      }
    };
  }, []);

  // Initialize autocomplete when script loads
  useEffect(() => {
    if (!scriptLoaded || !inputRef.current) return;

    autocompleteRef.current = new window.google.maps.places.Autocomplete(inputRef.current, {
      types: ['address'],
      componentRestrictions: { country: 'ca' },
      fields: ['address_components', 'formatted_address', 'geometry', 'place_id']
    });

    autocompleteRef.current.addListener('place_changed', () => {
      const place: PlaceResult = autocompleteRef.current.getPlace();
      
      if (place && place.formatted_address) {
        // Parse address components
        let street = '';
        let city = '';
        let postalCode = '';
        let province = '';
        let country = '';
        
        if (place.address_components) {
          place.address_components.forEach((component: any) => {
            const types = component.types;
            if (types.includes('street_number') && types.includes('route')) {
              street = component.long_name;
            } else if (types.includes('locality')) {
              city = component.long_name;
            } else if (types.includes('administrative_area_level_1')) {
              province = component.long_name;
            } else if (types.includes('postal_code')) {
              postalCode = component.long_name;
            } else if (types.includes('country')) {
              country = component.long_name;
            }
          });
        }

        // Get coordinates
        const lat = place.geometry?.location?.lat() || undefined;
        const lng = place.geometry?.location?.lng() || undefined;
        
        // Pass all details to parent
        onChange(place.formatted_address, {
          street,
          city,
          postalCode,
          province,
          country,
          lat,
          lng,
          placeId: place.place_id
        });
      }
    });

    return () => {
      if (autocompleteRef.current) {
        window.google.maps.event.clearInstanceListeners(autocompleteRef.current);
      }
    };
  }, [scriptLoaded, onChange]);

  return (
    <div>
      <input
        ref={inputRef}
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full p-2 border rounded"
        placeholder="Enter address..."
        required={required}
      />
      <p className="text-xs text-gray-500 mt-1">
        Start typing and select from suggestions
      </p>
    </div>
  );
}