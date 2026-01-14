require('dotenv').config({ path: '.env.local' });

async function testPlaceId() {
  const placeId = 'EilLb2x5bmNodWsgQ3JlcywgU2Fza2F0b29uLCBTSyBTN1QsIENhbmFkYSIuKiwKFAoSCUkdETmj8QRTEbg6qndEx5jEEhQKEgkrme1Hv_YEUxGQJneVMp4EBQ';
  const apiKey = process.env.GOOGLE_MAPS_API_KEY;
  
  console.log('Testing placeId:', placeId.substring(0, 30) + '...');
  console.log('API Key present:', !!apiKey);
  
  try {
    const url = `https://maps.googleapis.com/maps/api/place/details/json?place_id=${placeId}&fields=name,photos,formatted_address&key=${apiKey}`;
    console.log('Request URL:', url.substring(0, 100) + '...');
    
    const response = await fetch(url);
    const data = await response.json();
    
    console.log('\nResponse:');
    console.log('Status:', data.status);
    console.log('Error message:', data.error_message || 'none');
    console.log('Has result:', !!data.result);
    
    if (data.result) {
      console.log('Name:', data.result.name);
      console.log('Address:', data.result.formatted_address);
      console.log('Photos count:', data.result.photos?.length || 0);
    }
    
  } catch (error) {
    console.error('Error:', error.message);
  }
}

testPlaceId();