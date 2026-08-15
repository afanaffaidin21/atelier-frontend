import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // WP hostname resolves via NAT64 to a private-mapped IPv6 address;
    // allowlist tetap dibatasi ke 2 host di bawah, jadi SSRF check aman dimatikan.
    dangerouslyAllowLocalIP: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "wp-atelier.haloafan.com",
      },
      {
        protocol: "https",
        hostname: "picsum.photos",
      },
    ],
  },
};

export default nextConfig;
