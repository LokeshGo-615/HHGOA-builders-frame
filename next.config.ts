import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
    ],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    formats: ['image/avif', 'image/webp'],
  },
  
  compress: true,
  
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production',
  },
  
  poweredByHeader: false,
  reactStrictMode: true,

  // ✅ Turbopack config with HMR disabled
  turbopack: {
    // Custom rules if needed
    rules: {
      // Add any custom rules here
    },
  },

  // ✅ Disable HMR for specific pages using webpack (still works)
  webpack: (config, { dev, isServer, webpack }) => {
    if (dev && !isServer) {
      config.watchOptions = {
        ignored: [
          '**/node_modules',
          '**/preview/**',
          '**/preview/page.tsx',
        ],
        poll: 3000,
        aggregateTimeout: 3000,
      };
    }
    return config;
  },
};

export default nextConfig;