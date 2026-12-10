import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // lets parallel builds / preview servers use separate output folders (NEXT_DIST_DIR=.next-foo)
  distDir: process.env.NEXT_DIST_DIR || ".next",
  reactStrictMode: true,
  images: {
    qualities: [75, 90],
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 2592000,
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "api.screenshotone.com" },
      { protocol: "https", hostname: "adviciya-portfolio-uploads-dev.s3.ap-south-1.amazonaws.com" },
    ],
  },
  trailingSlash: false,
};

export default nextConfig;
