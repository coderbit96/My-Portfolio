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
         * content, and crawling them just burns budget. The streamed resume
         * PDF stays crawlable so its X-Robots-Tag can keep it out of the index
         * while the HTML /resume page remains the canonical search result.
         */
        disallow: ["/api/"]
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
