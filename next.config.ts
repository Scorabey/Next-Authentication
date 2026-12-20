import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  output: "standalone",
  cacheComponents: true,
  partialPrefetching: true,
  logging: {
    fetches: { fullUrl: true }
  },
  allowedDevOrigins: ['192.168.31.234'],
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: process.env.STORAGE_HOSTNAME!,
        pathname: process.env.STORAGE_PATHNAME!
      },
    ],
  },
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
