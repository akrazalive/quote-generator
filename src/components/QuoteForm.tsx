'use client';

import { useState, useEffect } from 'react';
import AddressAutocomplete from './AddressAutocomplete';
import { useRouter } from 'next/navigation';

export default function QuoteForm() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  
  // Pre-filled with Canadian values
const [formData, setFormData] = useState({
    address: '',
    unit: '',
    city: '',
    postalCode: '',
    price: '',
    scope: '',
    timeline: '',
    customerName: '',
    customerEmail: '',
    customerPhone: '',
    lat: '',
    lng: '',
    placeId: ''
  });

  // Pre-fill form with Canadian data on component load
  useEffect(() => {
    // Sample Canadian address data
    const sampleCanadianData = {
      address: '100 Queen St W', // Toronto City Hall address
      unit: 'Suite 200',
      city: 'Toronto',
      postalCode: 'M5H 2N2',
      price: '1500.00',
      scope: 'Complete bathroom renovation including tiling, plumbing fixtures, and lighting installation.',
      timeline: '3-4 weeks',
      customerName: 'Alex Johnson',
      customerEmail: 'alex.johnson@example.com',
      customerPhone: '(416) 555-1234',
      lat: '',
      lng: '',
      placeId: ''
    };
    
    setFormData(sampleCanadianData);
  }, []);


  // Handle address selection with details
  const handleAddressChange = (address: string, details?: {
    street?: string;
    city?: string;
    postalCode?: string;
    province?: string;
    country?: string;
    lat?: number;
    lng?: number;
    placeId?: string;
  }) => {
    setFormData(prev => ({
      ...prev,
      address,
      city: details?.city || prev.city,
      postalCode: details?.postalCode || prev.postalCode,
      lat: details?.lat?.toString() || '',
      lng: details?.lng?.toString() || '',
      placeId: details?.placeId || ''
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch('/api/quotes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          lat: formData.lat ? parseFloat(formData.lat) : undefined,
          lng: formData.lng ? parseFloat(formData.lng) : undefined
        })
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Failed to create quote');
      }

      const result = await response.json();
      router.push(`/quotes/${result.id}`);
    } catch (error: any) {
      console.error('Error creating quote:', error);
      alert(`Failed to create quote: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };


  // Extract city from address if needed
  useEffect(() => {
    // This will extract city from the full address if not already set
    if (formData.address && !formData.city) {
      // Simple Canadian cities extraction from address
      const canadianCities = ['Toronto', 'Vancouver', 'Montreal', 'Calgary', 'Edmonton', 'Ottawa', 'Winnipeg', 'Quebec City', 'Halifax', 'Victoria'];
      const foundCity = canadianCities.find(city => 
        formData.address.toLowerCase().includes(city.toLowerCase())
      );
      if (foundCity) {
        setFormData(prev => ({ ...prev, city: foundCity }));
      }
    }
  }, [formData.address, formData.city]);

  // You'll also need to update your AddressAutocomplete component to handle the Canadian restriction better
  // Make sure your AddressAutocomplete component has this configuration:
  // autocompleteRef.current = new window.google.maps.places.Autocomplete(inputRef.current, {
  //   types: ['address'],
  //   componentRestrictions: { country: ['ca'] } // Restrict to Canada
  // });

  return (
    <div className="max-w-2xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">Create New Quote</h1>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Address Section */}

         {/* Debug info (remove in production) */}
        {formData.placeId && (
          <div className="bg-yellow-50 p-3 rounded text-sm">
            <p>Place ID: {formData.placeId}</p>
            {formData.lat && <p>Lat: {formData.lat}</p>}
            {formData.lng && <p>Lng: {formData.lng}</p>}
          </div>
        )}

         <div className="bg-white p-6 rounded-lg shadow-sm border">
          <h2 className="text-lg font-semibold mb-4">📍 Address Details</h2>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">Full Address *</label>
              <AddressAutocomplete 
                value={formData.address}
                onChange={handleAddressChange}
                required
              />
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Unit/Suite</label>
                <input
                  type="text"
                  value={formData.unit}
                  onChange={(e) => setFormData({...formData, unit: e.target.value})}
                  className="w-full p-2 border rounded"
                  placeholder="Unit 101"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-1">City</label>
                <input
                  type="text"
                  value={formData.city}
                  onChange={(e) => setFormData({...formData, city: e.target.value})}
                  className="w-full p-2 border rounded"
                  placeholder="Toronto"
                />
              </div>
              
              <div className="col-span-2">
                <label className="block text-sm font-medium mb-1">Postal Code</label>
                <input
                  type="text"
                  value={formData.postalCode}
                  onChange={(e) => setFormData({...formData, postalCode: e.target.value})}
                  className="w-full p-2 border rounded"
                  placeholder="M5H 2N2"
                />
              </div>
            </div>
          </div>
        </div>


        {/* Quote Details */}
        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <h2 className="text-lg font-semibold mb-4">💰 Quote Details</h2>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">Price ($) *</label>
              <input
                type="number"
                value={formData.price}
                onChange={(e) => setFormData({...formData, price: e.target.value})}
                className="w-full p-2 border rounded"
                required
                min="0"
                step="0.01"
                placeholder="1500.00"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-1">Scope of Work</label>
              <textarea
                value={formData.scope}
                onChange={(e) => setFormData({...formData, scope: e.target.value})}
                className="w-full p-2 border rounded"
                rows={3}
                placeholder="Describe the work to be done..."
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-1">Timeline</label>
              <input
                type="text"
                value={formData.timeline}
                onChange={(e) => setFormData({...formData, timeline: e.target.value})}
                className="w-full p-2 border rounded"
                placeholder="e.g., 2-3 weeks, Immediate start"
              />
            </div>
          </div>
        </div>

        {/* Customer Info */}
        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <h2 className="text-lg font-semibold mb-4">👤 Customer Information</h2>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">Customer Name</label>
              <input
                type="text"
                value={formData.customerName}
                onChange={(e) => setFormData({...formData, customerName: e.target.value})}
                className="w-full p-2 border rounded"
                placeholder="John Smith"
              />
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Email</label>
                <input
                  type="email"
                  value={formData.customerEmail}
                  onChange={(e) => setFormData({...formData, customerEmail: e.target.value})}
                  className="w-full p-2 border rounded"
                  placeholder="john@example.com"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-1">Phone</label>
                <input
                  type="tel"
                  value={formData.customerPhone}
                  onChange={(e) => setFormData({...formData, customerPhone: e.target.value})}
                  className="w-full p-2 border rounded"
                  placeholder="(555) 123-4567"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Submit Button */}
        <div className="flex justify-end">
          <button
            type="submit"
            disabled={loading}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Creating Quote...' : 'Create Quote'}
          </button>
        </div>
      </form>
    </div>
  );
}