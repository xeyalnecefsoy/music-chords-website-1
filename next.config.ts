import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  experimental: {
    // Ensure app router features; compatible with Next 14/15
    typedRoutes: true,
  },
};

export default nextConfig;
