require('dotenv').config({ path: '.env.local' });

console.log('Testing Google Maps API key...');
console.log('API Key exists:', !!process.env.GOOGLE_MAPS_API_KEY);

// Test the API
async function test() {
  const apiKey = process.env.GOOGLE_MAPS_API_KEY;
  
  // Test geocoding
  try {
    const response = await fetch(
      `https://maps.googleapis.com/maps/api/geocode/json?address=1600+Amphitheatre+Parkway,+Mountain+View,+CA&key=${apiKey}`
    );
    const data = await response.json();
    
    if (data.status === 'OK') {
      console.log('✅ Google Maps API key is working!');
      console.log('Location:', data.results[0].formatted_address);
      console.log('Lat/Lng:', data.results[0].geometry.location);
    } else {
      console.log('❌ Google Maps API error:', data.status, data.error_message);
    }
  } catch (error) {
    console.log('❌ Network error:', error.message);
  }
}

test();