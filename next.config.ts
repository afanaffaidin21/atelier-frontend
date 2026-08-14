import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "wp-atelier.haloafan.com",
      },
    ],
  },
};

export default nextConfig;
