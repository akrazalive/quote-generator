// debug-image-resolver.mjs
import { config } from 'dotenv';
config({ path: '.env.local' });

import { ImageResolver } from './src/services/ImageResolver.js';

async function test() {
  console.log('Testing ImageResolver...');
  
  const resolver = new ImageResolver();
  
  // Test with a known address
  const testAddresses = [
    'CN Tower, Toronto, ON',
    'Brookfield Place, Toronto, ON',
    '123 Main St, Toronto, ON'
  ];
  
  for (const address of testAddresses) {
    console.log(`\n🔍 Testing address: ${address}`);
    try {
      const result = await resolver.resolveBuildingImage(address);
      console.log('✅ Success!');
      console.log('  Source:', result.source);
      console.log('  Place ID:', result.placeId || '(none)');
      console.log('  URL:', result.url.length > 50 ? result.url.substring(0, 50) + '...' : result.url);
    } catch (error) {
      console.log('❌ Error:', error.message);
      console.log('Stack:', error.stack);
    }
  }
}

test();