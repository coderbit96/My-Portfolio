import type { FaqItem } from "@/data/faq";
import type { Project } from "@/data/projects";
import { siteConfig } from "@/data/site";

export function serializeJsonLd(data: object) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

/**
 * ItemList for the Projects showcase. The cards are laid out horizontally,
 * so this restates their order explicitly for crawlers and points each entry
 * at its own case-study URL.
 */
export function createProjectListJsonLd(items: Project[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "@id": `${siteConfig.url}/#projects-list`,
    name: "AI and Full Stack Development Projects by Joydip Ghosh",
    description:
      "Web development projects built with React, Next.js, TypeScript and the MERN stack.",
    numberOfItems: items.length,
    itemListOrder: "https://schema.org/ItemListOrderAscending",
    itemListElement: items.map((project, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: project.title,
      description: project.shortDescription,
      url: `${siteConfig.url}/projects/${project.slug}`
    }))
  };
}

export function createProjectJsonLd(project: Project) {
  const projectUrl = `${siteConfig.url}/projects/${project.slug}`;
  const imageUrl = project.thumbnail ? `${siteConfig.url}${project.thumbnail}` : undefined;
  const imageId = `${projectUrl}#primary-image`;
  const breadcrumbId = `${projectUrl}#breadcrumb`;
  const programmingLanguages = project.technologies.filter((technology) =>
    ["JavaScript", "TypeScript", "Java", "Python", "PHP", "SQL"].includes(technology)
  );

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${projectUrl}#page`,
        url: projectUrl,
        name: `${project.title} Project | Joydip Ghosh`,
        description: project.shortDescription,
        inLanguage: "en",
        isPartOf: { "@id": `${siteConfig.url}/#website` },
        author: { "@id": `${siteConfig.url}/#person` },
        mainEntity: { "@id": `${projectUrl}#project` },
        breadcrumb: { "@id": breadcrumbId },
        primaryImageOfPage: imageUrl ? { "@id": imageId } : undefined
      },
      {
        "@type": "BreadcrumbList",
        "@id": breadcrumbId,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
          { "@type": "ListItem", position: 2, name: "Projects", item: `${siteConfig.url}/#projects` },
          { "@type": "ListItem", position: 3, name: project.title, item: projectUrl }
        ]
      },
      {
        "@type": ["CreativeWork", "SoftwareSourceCode"],
        "@id": `${projectUrl}#project`,
        name: project.title,
        url: projectUrl,
        description: project.description,
        image: imageUrl ? { "@id": imageId } : undefined,
        dateCreated: project.year,
        author: { "@id": `${siteConfig.url}/#person` },
        creator: { "@id": `${siteConfig.url}/#person` },
        codeRepository: project.githubUrl,
        programmingLanguage: programmingLanguages.length
          ? programmingLanguages
          : undefined,
        keywords: project.technologies,
        mainEntityOfPage: { "@id": `${projectUrl}#page` },
        isBasedOn: project.githubUrl,
        sameAs: project.liveUrl || undefined
      },
      ...(imageUrl
        ? [{
            "@type": "ImageObject",
            "@id": imageId,
            url: imageUrl,
            contentUrl: imageUrl,
            name: `${project.title} project preview`,
            description: project.shortDescription,
            caption: `${project.title}, a project by Joydip Ghosh`,
            creator: { "@id": `${siteConfig.url}/#person` },
            about: { "@id": `${projectUrl}#project` },
            isPartOf: { "@id": `${projectUrl}#page` }
          }]
        : [])
    ]
  };
}

/**
 * FAQPage schema mirrors the visible FAQ section. Markup does not guarantee
 * a rich result; portfolio sites are not generally eligible for FAQ rich results.
 */
export function createFaqJsonLd(items: FaqItem[]) {
  return {
    "@type": "FAQPage",
    "@id": `${siteConfig.url}/#faq`,
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer
      }
    }))
  };
}
