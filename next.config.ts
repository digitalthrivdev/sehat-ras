import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.pexels.com",
      },
      {
        protocol: "https",
        hostname: "www.phoxwater.com",
      },
      {
        protocol: "https",
        hostname: "instamart-media-assets.swiggy.com", 
      },
      {
        protocol: "https",
        hostname: "naturallyyours.in", 
      },
      {
        protocol: "https",
        hostname: "encrypted-tbn0.gstatic.com", 
      },
      {
        protocol: "https",
        hostname: "assets.clevelandclinic.org", 
      },
      {
        protocol: "https",
        hostname: "www.shutterstock.com", 
      },
      {
        protocol: "https",
        hostname: "img.lb.wbmdstatic.com", 
      },
    ],
  },
};

export default nextConfig;
