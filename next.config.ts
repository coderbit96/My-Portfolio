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
   * Caching for the unfingerprinted assets under /public.
   *
   * Deliberately no rule for /_next/static: Next already serves those as
   * `public, max-age=31536000, immutable` on its own, and adding a custom
   * Cache-Control there is both redundant and a problem in development —
   * `next dev` warns that it can break hot-reloading by letting the browser
   * hold on to stale chunks. Fonts are emitted under /_next/static/media,
   * so they are covered by that same native rule.
   *
   * What is left are the files in /public, which are not content-addressed
   * and therefore get a shorter max-age plus stale-while-revalidate: the
   * browser shows the cached copy instantly and refreshes it in the
   * background. This is what keeps a repeat visit on a metered 4G
   * connection cheap without pinning an old logo forever.
   */
  async headers() {
    return [
      {
        source: "/resume/Joydip-Ghosh-Resume.pdf",
        headers: [{ key: "X-Robots-Tag", value: "noindex, follow" }]
      },
      {
        source: "/images/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" }]
      },
      {
        source: "/icons/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=604800, stale-while-revalidate=2592000" }]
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
