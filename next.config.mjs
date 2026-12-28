/** @type {import('next').NextConfig} */

const nextConfig = {
  // =========================================
  // 01. NEXT.JS FEATURES
  // =========================================

  cacheComponents: true,
  partialPrefetching: true,

  // =========================================
  // 02. IMAGE CONFIGURATION
  // =========================================

  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
        pathname: "/**",
      },
    ],

    formats: ["image/avif", "image/webp"],

    deviceSizes: [390, 640, 768, 1024, 1280, 1440, 1920],

    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],

    minimumCacheTTL: 86400,
  },

  // =========================================
  // 03. TURBO PACK CONFIGURATION
  // =========================================

  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
