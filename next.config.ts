import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  async redirects() {
    return [
      {
        source: '/magazines.html',
        destination: '/media/magazine',
        permanent: true,
      },
      {
        source: '/gallery.html',
        destination: '/media/photo-gallery',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
