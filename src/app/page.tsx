import type { Metadata } from "next";
import { siteConfig } from "@/data/site";
import { homeStructuredData } from "@/lib/siteStructuredData";
import { serializeJsonLd } from "@/lib/structuredData";
import PortfolioPage from "@/components/layout/PortfolioPage";

export const metadata: Metadata = {
  title: {
    absolute: "Joydip Ghosh | AI Full Stack Developer in Kolkata, India"
  },
  description:
    "Explore projects, technical case studies and the resume of Joydip Ghosh, an AI Full Stack Developer in Kolkata, India, working with React, Next.js and Node.js.",
  alternates: {
    canonical: "/"
  },
  openGraph: {
    title: "Joydip Ghosh | AI Full Stack Developer in Kolkata, India",
    description:
      "Portfolio of Joydip Ghosh, an AI Full Stack Developer in Kolkata building AI web applications with React, Next.js, TypeScript and MongoDB.",
    url: "/",
    siteName: siteConfig.author,
    locale: "en_IN",
    type: "profile",
    firstName: "Joydip",
    lastName: "Ghosh",
    username: "joydipghosh",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        type: "image/png",
        alt: "Joydip Ghosh, AI Full Stack Developer in Kolkata, India"
      },
      {
        url: "/images/joydip-ghosh-profile.jpeg",
        width: 900,
        height: 1600,
        type: "image/jpeg",
        alt: "Joydip Ghosh, AI Full Stack Developer in Kolkata, India"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Joydip Ghosh | AI Full Stack Developer in Kolkata, India",
    description: "Portfolio of Joydip Ghosh, an AI Full Stack Developer in Kolkata, India, building AI web applications with React and Next.js.",
    images: [
      "/opengraph-image",
      "/images/joydip-ghosh-profile.jpeg"
    ]
  }
};

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(homeStructuredData) }} />
      <PortfolioPage />
    </>
  );
}
