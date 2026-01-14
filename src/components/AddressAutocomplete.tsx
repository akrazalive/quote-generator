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
  const [scriptLoaded, setScriptLoaded] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const autocompleteRef = useRef<any>(null);
  const [isPlaceSelected, setIsPlaceSelected] = useState(false);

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

    // Clear previous autocomplete
    if (autocompleteRef.current) {
      window.google.maps.event.clearInstanceListeners(autocompleteRef.current);
    }

    autocompleteRef.current = new window.google.maps.places.Autocomplete(inputRef.current, {
      types: ['address'],
      componentRestrictions: { country: 'ca' },
      fields: ['address_components', 'formatted_address', 'geometry', 'place_id']
    });

    // Listen for place selection
    autocompleteRef.current.addListener('place_changed', () => {
      const place = autocompleteRef.current.getPlace();
      console.log('📍 Place selected:', place);
      
      if (place && place.formatted_address) {
        setIsPlaceSelected(true);
        
        // Parse address components
        let street = '';
        let city = '';
        let postalCode = '';
        let province = '';
        let country = '';
        
        if (place.address_components) {
          place.address_components.forEach((component: any) => {
            const types = component.types;
            
            // Find street address
            if (types.includes('street_number')) {
              street = component.long_name + ' ';
            }
            if (types.includes('route')) {
              street += component.long_name;
            }
            
            // Find city
            if (types.includes('locality')) {
              city = component.long_name;
            }
            
            // Find postal code
            if (types.includes('postal_code')) {
              postalCode = component.long_name;
            }
            
            // Find province
            if (types.includes('administrative_area_level_1')) {
              province = component.short_name; // Use short (ON, BC, etc.)
            }
            
            // Find country
            if (types.includes('country')) {
              country = component.long_name;
            }
          });
        }

        // Get coordinates
        const lat = place.geometry?.location?.lat() || undefined;
        const lng = place.geometry?.location?.lng() || undefined;
        
        console.log('📍 Parsed details:', {
          street,
          city,
          postalCode,
          province,
          country,
          lat,
          lng,
          placeId: place.place_id
        });
        
        // Pass all details to parent
        onChange(place.formatted_address, {
          street: street.trim(),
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

  // Also handle manual input changes
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    onChange(newValue);
    setIsPlaceSelected(false);
  };

  return (
    <div>
      <input
        ref={inputRef}
        type="text"
        value={value}
        onChange={handleInputChange}
        className="w-full p-2 border rounded"
        placeholder="Enter address and select from dropdown..."
        required={required}
      />
      <p className="text-xs text-gray-500 mt-1">
        {isPlaceSelected ? '✅ Address selected from dropdown' : 'Type and select from suggestions'}
      </p>
    </div>
  );
}