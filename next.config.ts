import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // lets parallel builds / preview servers use separate output folders (NEXT_DIST_DIR=.next-foo)
  distDir: process.env.NEXT_DIST_DIR || ".next",
  reactStrictMode: true,
  images: { qualities: [75, 90], formats: ["image/avif", "image/webp"] },
};

export default nextConfig;
