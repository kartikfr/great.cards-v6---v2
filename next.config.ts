import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Use project root for Turbopack (fixes multi-lockfile warning locally; Vercel uses repo root)
  turbopack: { root: process.cwd() },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "www.figma.com",
      },
    ],
    unoptimized: true,
  },
};

export default nextConfig;
