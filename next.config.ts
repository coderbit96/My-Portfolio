import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  agentRules: false,
  reactStrictMode: true,
  poweredByHeader: false,
  trailingSlash: false,
  /*
   * react-icons ships every icon in a set as one module; without this the
   * barrel import pulls far more than the ~66 icons this site actually uses.
   * framer-motion and gsap benefit from the same treatment.
   */
  experimental: {
    optimizePackageImports: ["react-icons", "framer-motion", "gsap"]
  },
  compiler: {
    // Strips console.* from production while keeping errors and warnings,
    // which are still useful in the field.
    removeConsole: process.env.NODE_ENV === "production" ? { exclude: ["error", "warn"] } : false
  },
  images: {
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 86_400,
    qualities: [75, 100],
    localPatterns: [{ pathname: "/images/**" }]
  }
};

export default nextConfig;
