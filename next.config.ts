import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/MAISON-CEDAR",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;