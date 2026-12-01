import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  transpilePackages: ["@risewise/pine-ui"],
};

export default nextConfig;
