import type { MetadataRoute } from "next";
import { siteConfig } from "@/data/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: siteConfig.name,
    short_name: "Joydip Ghosh",
    description: siteConfig.description,
    id: "/",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: siteConfig.themeColor,
    theme_color: siteConfig.themeColor,
    icons: [
      {
        src: "/icons/favicon-32.png?v=826f96b2",
        sizes: "32x32",
        type: "image/png",
        purpose: "any"
      },
      {
        src: "/icons/favicon-192.png?v=826f96b2",
        sizes: "192x192",
        type: "image/png",
        purpose: "any"
      },
      {
        src: "/icons/favicon-512.png?v=826f96b2",
        sizes: "512x512",
        type: "image/png",
        purpose: "any"
      },
      {
        src: "/icons/favicon-180.png?v=826f96b2",
        sizes: "180x180",
        type: "image/png",
        purpose: "any"
      }
    ]
  };
}
