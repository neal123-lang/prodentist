import type { NextConfig } from "next";
const nextConfig: NextConfig = {
  images: { unoptimized: true },
  async redirects() {
    return [
      { source: "/contact-us", destination: "/contact", permanent: true },
      { source: "/our-team", destination: "/team", permanent: true },
      { source: "/our-services", destination: "/services", permanent: true }
    ];
  }
};
export default nextConfig;
