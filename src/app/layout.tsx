import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque } from "next/font/google";
import type { ReactNode } from "react";
import "lenis/dist/lenis.css";
import "./globals.css";
import AppProviders from "@/providers/AppProviders";
import Analytics from "@/components/seo/Analytics";
import GoogleTagManager from "@/components/seo/GoogleTagManager";
import GoogleTagManagerNoScript from "@/components/seo/GoogleTagManagerNoScript";
import { siteConfig } from "@/data/site";
import { createFaqJsonLd, serializeJsonLd } from "@/lib/structuredData";
import { faqs } from "@/data/faq";

/*
 * Variable font: loading the wght axis as a range rather than fixed weights
 * ships one file for every weight the site uses. The wdth axis comes with
 * it, which is what lets display type condense via font-stretch.
 */
const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: "variable",
  axes: ["wdth", "opsz"],
  variable: "--font-bricolage",
  display: "swap"
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.title,
    template: `%s | ${siteConfig.author}`
  },
  description: siteConfig.description,
  keywords: [...siteConfig.keywords],
  authors: [{ name: siteConfig.author, url: siteConfig.url }],
  creator: siteConfig.author,
  publisher: siteConfig.author,
  applicationName: siteConfig.name,
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "Joydip Ghosh"
  },
  category: "portfolio",
  alternates: {
    canonical: "/",
    // The portfolio is written in English for an Indian audience. Declaring
    // both variants helps Google select the right canonical result for local
    // name-and-role searches without creating a duplicate page.
    languages: {
      "en-IN": "/",
      en: "/"
    }
  },
  openGraph: {
    title: siteConfig.title,
    description: siteConfig.description,
    url: "/",
    siteName: siteConfig.name,
    type: "website",
    locale: siteConfig.locale,
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        type: "image/png",
        alt: "Joydip Ghosh — Full Stack Developer"
      },
      {
        // The original, crawlable hero portrait is included alongside the
        // branded sharing card so image crawlers can associate it directly
        // with Joydip's named profile page.
        url: "/images/joydip-ghosh-profile.jpeg",
        width: 900,
        height: 1600,
        type: "image/jpeg",
        alt: "Joydip Ghosh, Full Stack Developer in Kolkata, India"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Joydip Ghosh — Full Stack Developer"
      },
      {
        url: "/images/joydip-ghosh-profile.jpeg",
        width: 900,
        height: 1600,
        alt: "Joydip Ghosh, Full Stack Developer in Kolkata, India"
      }
    ]
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1
    }
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ?? "y1tGGG4kCFBYlbF0lUjUDKjyfume8COGwtX0Fx_meng",
    other: process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION
      ? { "msvalidate.01": process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION }
      : undefined
  },
  icons: {
    icon: [
      {
        url: "/icons/favicon-16.png",
        sizes: "16x16",
        type: "image/png"
      },
      {
        url: "/icons/favicon-32.png",
        sizes: "32x32",
        type: "image/png"
      },
      {
        url: "/icons/favicon-512.png",
        sizes: "512x512",
        type: "image/png"
      }
    ],
    shortcut: "/icons/favicon-32.png",
    apple: [
      {
        url: "/images/logo-180.png",
        sizes: "180x180",
        type: "image/png"
      }
    ]
  },
  manifest: "/manifest.webmanifest"
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: siteConfig.themeColor,
  colorScheme: "dark"
};

const profileImage = {
  "@type": "ImageObject",
  "@id": `${siteConfig.url}/#profile-image`,
  url: `${siteConfig.url}/images/joydip-ghosh-profile.jpeg`,
  contentUrl: `${siteConfig.url}/images/joydip-ghosh-profile.jpeg`,
  name: "Joydip Ghosh — Full Stack Developer",
  description: "Professional profile photo of Joydip Ghosh, a Full Stack Developer in Kolkata, India.",
  caption: "Joydip Ghosh, Full Stack Developer in Kolkata, India.",
  width: 900,
  height: 1600,
  encodingFormat: "image/jpeg",
  representativeOfPage: true,
  isPartOf: { "@id": `${siteConfig.url}/#profile` },
  about: { "@id": `${siteConfig.url}/#person` },
  creator: { "@id": `${siteConfig.url}/#person` },
  copyrightHolder: { "@id": `${siteConfig.url}/#person` }
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${siteConfig.url}/#person`,
      name: siteConfig.author,
      givenName: "Joydip",
      familyName: "Ghosh",
      alternateName: ["joydip ghosh", "joydipghosh"],
      url: siteConfig.url,
      email: `mailto:${siteConfig.email}`,
      image: { "@id": `${siteConfig.url}/#profile-image` },
      description:
        "Joydip Ghosh is a Full Stack Developer in Kolkata, India, specialising in AI-enabled web applications.",
      disambiguatingDescription:
        "Joydip Ghosh is a Kolkata-based AI Full Stack Developer, distinct from other people with the same name.",
      jobTitle: "Full Stack Developer",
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
        availableLanguage: ["en", "bn"]
      },
      hasOccupation: {
        "@type": "Occupation",
        name: "Full Stack Developer",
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
        name: "Freelance and full-time Full Stack Developer opportunities"
      },
      knowsAbout: [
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
      name: siteConfig.name,
      alternateName: ["Joydip Ghosh", "joydipghosh"],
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
      name: "Joydip Ghosh | Full Stack Developer",
      alternateName: ["joydip ghosh", "joydipghosh"],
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
      "@type": "ProfessionalService",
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
        "Full Stack Development",
        "Website Development",
        "Web Development",
        "React and Next.js Development"
      ],
      image: { "@id": `${siteConfig.url}/#profile-image` },
      email: siteConfig.email,
      priceRange: "$$",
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

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <head>
        {/* Open Graph profile fields give social crawlers the same stable
            identity signals as the Person schema. */}
        <meta property="profile:first_name" content="Joydip" />
        <meta property="profile:last_name" content="Ghosh" />
        <meta property="profile:username" content="joydipghosh" />
        {/*
          * Applies the saved theme before first paint. Without it a visitor
          * who chose light mode sees a flash of the dark default on every
          * navigation, because the markup ships data-theme="dark" and React
          * only corrects it after hydration.
          */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              'try{var t=localStorage.getItem("theme");if(t==="light")document.documentElement.dataset.theme="light"}catch(e){}'
          }}
        />
        <GoogleTagManager />
      </head>
      <body className={bricolage.variable}>
        <GoogleTagManagerNoScript />
        {/*
          * Plain <script> rather than next/script: JSON-LD is inert data
          * that only needs to be present in the markup for crawlers. React
          * warns ("Encountered a script tag while rendering React
          * component") when next/script's beforeInteractive strategy is
          * rendered this way, and the strategy buys nothing for a tag that
          * is never executed.
          */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(structuredData) }}
        />
        <Analytics />
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
