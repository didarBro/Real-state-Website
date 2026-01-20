import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  output: 'standalone',
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "**" },
      { 
        protocol: "http", 
        hostname: "localhost",
        port: "5000",
      },
      { 
        protocol: "http", 
        hostname: "127.0.0.1",
        port: "5000",
      },
      {
        protocol: "https",
        hostname: "cdn.simpleicons.org",
      },
    ],
    unoptimized: false,
  },
};

export default nextConfig;