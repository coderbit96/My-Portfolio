import type { MetadataRoute } from "next";
import { siteConfig } from "@/data/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        /*
         * /api/ holds the assistant and GitHub-stars endpoints — no indexable
         * content, and crawling them just burns budget. /resume/pdf is the
         * streamed PDF; the /resume page is the indexable version of it.
         */
        disallow: ["/api/", "/resume/pdf"]
      },
      {
        /*
         * Googlebot-Image is given the project screenshots explicitly so the
         * case-study thumbnails are eligible for Google Images.
         */
        userAgent: "Googlebot-Image",
        allow: ["/images/", "/opengraph-image"],
        disallow: ["/api/"]
      },
      {
        /*
         * Answer engines increasingly supply the "who is X" result. Allowing
         * them is what makes this site citable there rather than paraphrased
         * from third-party profiles.
         */
        userAgent: ["GPTBot", "OAI-SearchBot", "ChatGPT-User", "PerplexityBot", "ClaudeBot", "Claude-User", "Google-Extended"],
        allow: "/",
        disallow: ["/api/"]
      }
    ],
    sitemap: `${siteConfig.url}/sitemap.xml`,
    host: siteConfig.url
  };
}
