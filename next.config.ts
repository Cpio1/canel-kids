import type { NextConfig } from "next";

/**
 * Static export, served from the root of https://canelsad.edu.kz
 * (no basePath / assetPrefix needed).
 */
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  reactStrictMode: true,
};

export default nextConfig;
