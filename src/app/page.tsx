import type { Metadata } from "next";
import PortfolioPage from "@/components/layout/PortfolioPage";

export const metadata: Metadata = {
  title: {
    absolute: "Joydip Ghosh | Full Stack Developer in Kolkata, India"
  },
  description:
    "Joydip Ghosh (joydipghosh) is a Full Stack Developer in Kolkata, India, building AI-enabled web applications with React, Next.js, TypeScript, Node.js and MongoDB.",
  alternates: {
    canonical: "/"
  },
  openGraph: {
    title: "Joydip Ghosh | Full Stack Developer in Kolkata, India",
    description:
      "Portfolio of Joydip Ghosh, a Full Stack Developer in Kolkata building AI web applications with React, Next.js, TypeScript and MongoDB.",
    url: "/",
    siteName: "Joydip Ghosh Portfolio",
    locale: "en_IN",
    type: "profile",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        type: "image/png",
        alt: "Joydip Ghosh, Full Stack Developer in Kolkata, India"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Joydip Ghosh | Full Stack Developer in Kolkata, India",
    description: "Portfolio of Joydip Ghosh, a Full Stack Developer in Kolkata, India, building AI web applications with React and Next.js.",
    images: ["/opengraph-image"]
  }
};

export default function HomePage() {
  return <PortfolioPage />;
}
