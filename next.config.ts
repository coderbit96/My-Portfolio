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
  /*
   * Long-lived caching for content-addressed assets.
   *
   * Next already fingerprints everything under /_next/static, so those are
   * safe to cache immutably for a year — this is what makes a repeat visit
   * on a phone or a metered 4G connection cost almost nothing. The images,
   * fonts and icons under /public are not fingerprinted, so they get a
   * shorter max-age plus stale-while-revalidate: the browser serves the
   * cached copy instantly and refreshes it in the background.
   */
  async headers() {
    return [
      {
        source: "/_next/static/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }]
      },
      {
        source: "/images/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" }]
      },
      {
        source: "/icons/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=604800, stale-while-revalidate=2592000" }]
      },
      {
        source: "/:path*.(woff2|woff|ttf)",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }]
      }
    ];
  },
  images: {
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 86_400,
    qualities: [75, 100],
    localPatterns: [{ pathname: "/images/**" }]
  }
};

export default nextConfig;
