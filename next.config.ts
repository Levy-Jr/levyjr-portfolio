import type { NextConfig } from "next";
import { trackingLinks } from "./lib/tracking-links";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/", destination: "/pt", permanent: true },
      ...trackingLinks,
    ]
  },
  async headers() {
    return [
      {
        source: "/cv/:path*",
        headers: [
          {
            key: "X-Robots-Tag",
            value: "noindex, nofollow",
          },
        ],
      },
    ]
  },
};

export default nextConfig;
