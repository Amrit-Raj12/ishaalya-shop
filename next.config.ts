
import type { NextConfig } from "next";

import { CACHE_LIFE } from "./lib/cache/cache-profiles";

const nextConfig: NextConfig = {
  // Existing Next.js configuration
  experimental: {
    agentFeedback: true,
  },

  // Next.js Cache Components
  cacheComponents: true,
  partialPrefetching: true,

  // Phase 4.5: Centralized cache lifetime profiles
  cacheLife: CACHE_LIFE,

  // Turbopack configuration
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },

  // Allow product and category images from Cloudflare R2
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname:
          "pub-a5dc40bcb8ca49889a5f35052b897b43.r2.dev",
        pathname: "/dev/**",
      },
      {
        protocol: "https",
        hostname: "lh3.googleusercontent.com",
        pathname: "/aida-public/**",
      },
    ],

    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
