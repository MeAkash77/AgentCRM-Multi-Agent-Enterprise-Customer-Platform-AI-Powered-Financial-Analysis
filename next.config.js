console.log("✅ next.config.js loaded");
/** @type {import('next').NextConfig} */
const nextConfig = {
  // Enable React strict mode
  reactStrictMode: true,

  // Optimize images
  images: {
    formats: ["image/webp", "image/avif"],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256],
    minimumCacheTTL: 60,

    remotePatterns: [
      // TwelveData
      {
        protocol: "https",
        hostname: "**.twelvedata.com",
        pathname: "/**",
      },

      // Google OAuth avatars
      {
        protocol: "https",
        hostname: "lh3.googleusercontent.com",
        pathname: "/**",
      },

      // GitHub avatars
      {
        protocol: "https",
        hostname: "avatars.githubusercontent.com",
        pathname: "/**",
      },

      // Biztoc
      {
        protocol: "https",
        hostname: "biztoc.com",
        pathname: "/**",
      },

      // Yahoo Finance
      {
        protocol: "https",
        hostname: "media.zenfs.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "s.yimg.com",
        pathname: "/**",
      },

      // Reuters
      {
        protocol: "https",
        hostname: "static.reuters.com",
        pathname: "/**",
      },

      // Bloomberg
      {
        protocol: "https",
        hostname: "assets.bwbx.io",
        pathname: "/**",
      },

      // CNBC
      {
        protocol: "https",
        hostname: "image.cnbcfm.com",
        pathname: "/**",
      },

      // CNN
      {
        protocol: "https",
        hostname: "cdn.cnn.com",
        pathname: "/**",
      },

      // BBC
      {
        protocol: "https",
        hostname: "ichef.bbci.co.uk",
        pathname: "/**",
      },

      // MarketWatch
      {
        protocol: "https",
        hostname: "images.mktw.net",
        pathname: "/**",
      },

      // Financial Times
      {
        protocol: "https",
        hostname: "www.ft.com",
        pathname: "/**",
      },

      // Generic CDN
      {
        protocol: "https",
        hostname: "cdn.jsdelivr.net",
        pathname: "/**",
      },

      {
        protocol: "https",
        hostname: "images.unsplash.com",
        pathname: "/**",
      },
    ],
  },

  // Compiler options
  compiler: {
    removeConsole:
      process.env.NODE_ENV === "production"
        ? {
            exclude: ["error", "warn"],
          }
        : false,
  },

  // Performance optimizations
  experimental: {
    optimizePackageImports: [
      "recharts",
      "lucide-react",
      "framer-motion",
      "date-fns",
    ],
  },

  // Turbopack config
  turbopack: {},

  // Headers for security and performance
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          {
            key: "X-DNS-Prefetch-Control",
            value: "on",
          },
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload",
          },
          {
            key: "X-Frame-Options",
            value: "SAMEORIGIN",
          },
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "X-XSS-Protection",
            value: "1; mode=block",
          },
          {
            key: "Referrer-Policy",
            value: "origin-when-cross-origin",
          },
        ],
      },
    ];
  },

  productionBrowserSourceMaps: false,
};

// Bundle analyzer configuration
const withBundleAnalyzer = require("@next/bundle-analyzer")({
  enabled: process.env.ANALYZE === "true",
});

module.exports = withBundleAnalyzer(nextConfig);