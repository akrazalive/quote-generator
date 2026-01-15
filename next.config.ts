/*import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  
  reactCompiler: true,
};

export default nextConfig;
 for development
*/


import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'standalone', // Required for Vercel
  experimental: {
   
  },
  // Remove reactCompiler for now (experimental)
};

export default nextConfig;
