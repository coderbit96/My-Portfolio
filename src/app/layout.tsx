import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque } from "next/font/google";
import type { ReactNode } from "react";
import "lenis/dist/lenis.css";
import "./globals.css";
import AppProviders from "@/providers/AppProviders";
import GoogleTagManager from "@/components/seo/GoogleTagManager";
import GoogleTagManagerNoScript from "@/components/seo/GoogleTagManagerNoScript";
import { siteConfig } from "@/data/site";
import { serializeJsonLd } from "@/lib/structuredData";
import { identityStructuredData } from "@/lib/siteStructuredData";

const themeBootstrap = `(() => {
  const key = "joydip-portfolio-theme";
  const root = document.documentElement;
  let theme = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  try {
    const saved = localStorage.getItem(key);
    if (saved === "dark" || saved === "light") theme = saved;
  } catch {
    // Keep the system preference when browser storage is unavailable.
  }
  root.dataset.theme = theme;
  root.style.colorScheme = theme;
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", theme === "dark" ? "#0A0910" : "#FAF7FF");
})();`;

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
        alt: "Joydip Ghosh — AI Full Stack Developer"
      },
      {
        // The original, crawlable hero portrait is included alongside the
        // branded sharing card so image crawlers can associate it directly
        // with Joydip's named profile page.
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
    title: siteConfig.title,
    description: siteConfig.description,
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Joydip Ghosh — AI Full Stack Developer"
      },
      {
        url: "/images/joydip-ghosh-profile.jpeg",
        width: 900,
        height: 1600,
        alt: "Joydip Ghosh, AI Full Stack Developer in Kolkata, India"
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
        url: "/icons/favicon-16.png?v=826f96b2",
        sizes: "16x16",
        type: "image/png"
      },
      {
        url: "/icons/favicon-32.png?v=826f96b2",
        sizes: "32x32",
        type: "image/png"
      },
      {
        url: "/icons/favicon-512.png?v=826f96b2",
        sizes: "512x512",
        type: "image/png"
      }
    ],
    shortcut: "/icons/favicon-32.png?v=826f96b2",
    apple: [
      {
        url: "/icons/favicon-180.png?v=826f96b2",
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
  colorScheme: "light dark"
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-theme="light" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeBootstrap }} />
        {/* Open Graph profile fields give social crawlers the same stable
            identity signals as the Person schema. */}
        <meta property="profile:first_name" content="Joydip" />
        <meta property="profile:last_name" content="Ghosh" />
        <meta property="profile:username" content="joydipghosh" />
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
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(identityStructuredData) }}
        />
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
