import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    // Serve AVIF first (smallest), then WebP, to browsers that support them.
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
