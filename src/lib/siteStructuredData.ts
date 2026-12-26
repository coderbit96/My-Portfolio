import { siteConfig } from "@/data/site";
import { navItems } from "@/data/navigation";
import { faqs } from "@/data/faq";
import { createFaqJsonLd } from "@/lib/structuredData";

const profileImage = {
  "@type": "ImageObject",
  "@id": `${siteConfig.url}/#profile-image`,
  url: `${siteConfig.url}/images/joydip-ghosh-profile.jpeg`,
  contentUrl: `${siteConfig.url}/images/joydip-ghosh-profile.jpeg`,
  name: "Joydip Ghosh — AI Full Stack Developer",
  description: "Professional profile photo of Joydip Ghosh, an AI Full Stack Developer in Kolkata, India.",
  caption: "Joydip Ghosh, AI Full Stack Developer in Kolkata, India.",
  width: 900,
  height: 1600,
  encodingFormat: "image/jpeg",
  representativeOfPage: true,
  isPartOf: { "@id": `${siteConfig.url}/#profile` },
  about: { "@id": `${siteConfig.url}/#person` },
  creator: { "@id": `${siteConfig.url}/#person` },
  copyrightHolder: { "@id": `${siteConfig.url}/#person` }
};

export const portfolioStructuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${siteConfig.url}/#person`,
      name: siteConfig.author,
      givenName: "Joydip",
      familyName: "Ghosh",
      alternateName: ["JoydipGhosh", "joydipghosh"],
      url: siteConfig.url,
      email: `mailto:${siteConfig.email}`,
      image: { "@id": `${siteConfig.url}/#profile-image` },
      description:
        "Joydip Ghosh is an AI Full Stack Developer in Kolkata, India, specialising in AI-enabled web applications.",
      disambiguatingDescription:
        "Joydip Ghosh is a Kolkata-based AI Full Stack Developer, distinct from other people with the same name.",
      jobTitle: "AI Full Stack Developer",
      mainEntityOfPage: {
        "@id": `${siteConfig.url}/#profile`
      },
      address: {
        "@type": "PostalAddress",
        addressLocality: "Kolkata",
        addressRegion: "West Bengal",
        addressCountry: "IN"
      },
      sameAs: siteConfig.socialProfiles,
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "professional inquiries",
        email: siteConfig.email,
        availableLanguage: ["en", "bn", "hi"]
      },
      hasOccupation: {
        "@type": "Occupation",
        name: "AI Full Stack Developer",
        occupationLocation: {
          "@type": "City",
          name: "Kolkata, India"
        },
        skills: "Next.js, React, TypeScript, Node.js, MongoDB, MERN stack, website development"
      },
      knowsLanguage: [
        { "@type": "Language", name: "English", alternateName: "en" },
        { "@type": "Language", name: "Bengali", alternateName: "bn" },
        { "@type": "Language", name: "Hindi", alternateName: "hi" }
      ],
      nationality: { "@type": "Country", name: "India" },
      seeks: {
        "@type": "Demand",
        name: "Freelance and full-time AI Full Stack Developer opportunities"
      },
      knowsAbout: [
        "AI application integration",
        "Next.js",
        "React",
        "TypeScript",
        "JavaScript",
        "Node.js",
        "Express.js",
        "MongoDB",
        "MERN stack",
        "REST APIs",
        "Tailwind CSS",
        "WordPress",
        "SEO",
        "PHP",
        "Laravel",
        "Java",
        "Python"
      ]
    },
    {
      "@type": "WebSite",
      "@id": `${siteConfig.url}/#website`,
      name: siteConfig.author,
      alternateName: [siteConfig.name, siteConfig.domain],
      url: siteConfig.url,
      description: siteConfig.description,
      inLanguage: "en",
      mainEntity: {
        "@id": `${siteConfig.url}/#person`
      },
      publisher: {
        "@id": `${siteConfig.url}/#person`
      },
      copyrightHolder: {
        "@id": `${siteConfig.url}/#person`
      }
    },
    {
      "@type": "ProfilePage",
      "@id": `${siteConfig.url}/#profile`,
      url: siteConfig.url,
      name: siteConfig.title,
      description: siteConfig.description,
      inLanguage: "en",
      hasPart: navItems.filter((item) => item.href !== "#home").map((item) => ({
        "@type": "WebPageElement",
        "@id": `${siteConfig.url}/${item.href}`,
        url: `${siteConfig.url}/${item.href}`,
        name: `${item.label} - Joydip Ghosh`,
        isPartOf: { "@id": `${siteConfig.url}/#profile` }
      })),
      alternateName: ["JoydipGhosh", "joydipghosh"],
      mainEntity: {
        "@id": `${siteConfig.url}/#person`
      },
      isPartOf: {
        "@id": `${siteConfig.url}/#website`
      },
      about: {
        "@id": `${siteConfig.url}/#person`
      },
      primaryImageOfPage: {
        "@id": `${siteConfig.url}/#profile-image`
      }
    },
    createFaqJsonLd(faqs),
    profileImage,
    {
      "@type": "Service",
      "@id": `${siteConfig.url}/#services`,
      name: "Joydip Ghosh Web Development Services",
      url: siteConfig.url,
      provider: {
        "@id": `${siteConfig.url}/#person`
      },
      areaServed: [
        { "@type": "City", name: "Kolkata" },
        { "@type": "Country", name: "India" }
      ],
      serviceType: [
        "AI-enabled Full Stack Development",
        "Website Development",
        "Web Development",
        "React and Next.js Development"
      ],
      image: { "@id": `${siteConfig.url}/#profile-image` },
      email: siteConfig.email,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Kolkata",
        addressRegion: "West Bengal",
        addressCountry: "IN"
      },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Web Development Services",
        itemListElement: [
          "Full Stack Web Application Development",
          "React and Next.js Frontend Development",
          "Node.js and REST API Development",
          "MERN Stack Development",
          "Responsive Website Development",
          "WordPress Development and SEO"
        ].map((service) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: service }
        }))
      }
    }
  ]
};

// Identity is shared; homepage-only content is not repeated on project pages.
export const identityStructuredData = {
  "@context": "https://schema.org",
  "@graph": portfolioStructuredData["@graph"].filter((item) =>
    ["Person", "WebSite", "ImageObject"].includes(item["@type"])
  )
};

export const homeStructuredData = {
  "@context": "https://schema.org",
  "@graph": portfolioStructuredData["@graph"].filter((item) =>
    !["Person", "WebSite", "ImageObject"].includes(item["@type"])
  )
};
