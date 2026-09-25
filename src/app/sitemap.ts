import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { siteConfig } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const staticPages: MetadataRoute.Sitemap = [
    {
      url: siteConfig.url,
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
      /*
       * Declaring the profile image here makes the homepage eligible for the
       * image results that "joydip ghosh" name searches surface.
       */
      images: [
        // The hero portrait is the page's primary image and intentionally
        // comes first for image-sitemap consumers.
        `${siteConfig.url}/images/joydip-ghosh-profile.jpeg`,
        `${siteConfig.url}/opengraph-image`
      ]
    },
    {
      url: `${siteConfig.url}/resume`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.7
    }
  ];

  const projectPages: MetadataRoute.Sitemap = projects.map((project) => ({
    url: `${siteConfig.url}/projects/${project.slug}`,
    lastModified,
    changeFrequency: "monthly",
    priority: project.featured ? 0.9 : 0.75,
    images: project.thumbnail ? [`${siteConfig.url}${project.thumbnail}`] : undefined
  }));

  return [...staticPages, ...projectPages];
}
