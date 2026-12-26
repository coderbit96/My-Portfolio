import { ThemeToggleButton } from "@/providers/ThemeProvider";
import type { Metadata } from "next";
import Link from "next/link";
import { FaArrowLeft, FaDownload, FaExternalLinkAlt } from "react-icons/fa";
import ButtonSweepText from "@/components/ui/ButtonSweepText";
import AuroraBackground from "@/components/animations/AuroraBackground";
import ScrollProgressBar from "@/components/animations/ScrollProgressBar";
import { publicAssetUrl } from "@/lib/publicAssetUrl";
import { siteConfig } from "@/data/site";
import { serializeJsonLd } from "@/lib/structuredData";

const resumeHref = publicAssetUrl("resume/Joydip-Ghosh-Resume.pdf");
const resumePreviewHref = publicAssetUrl("resume/pdf");

export const metadata: Metadata = {
  title: {
    absolute: "Joydip Ghosh Resume | AI Full Stack Developer"
  },
  description:
    "Preview and download the resume of Joydip Ghosh, an AI Full Stack Developer based in Kolkata, India.",
  alternates: {
    canonical: "/resume"
  },
  openGraph: {
    title: "Joydip Ghosh Resume | AI Full Stack Developer",
    description:
      "Preview the professional resume of Joydip Ghosh, AI Full Stack Developer in Kolkata.",
    url: "/resume",
    siteName: siteConfig.author,
    locale: "en_IN",
    type: "profile",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        type: "image/png",
        alt: "Joydip Ghosh AI Full Stack Developer resume"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Joydip Ghosh Resume | AI Full Stack Developer",
    description:
      "Preview the professional resume of Joydip Ghosh, AI Full Stack Developer in Kolkata.",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Joydip Ghosh AI Full Stack Developer resume"
      }
    ]
  }
};

export default function ResumePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd({
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "WebPage",
            "@id": `${siteConfig.url}/resume#page`,
            url: `${siteConfig.url}/resume`,
            name: "Joydip Ghosh Resume | AI Full Stack Developer",
            description: "Professional resume of Joydip Ghosh, AI Full Stack Developer in Kolkata, India.",
            about: { "@id": `${siteConfig.url}/#person` },
            isPartOf: { "@id": `${siteConfig.url}/#website` },
            inLanguage: "en"
          },
          {
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
              { "@type": "ListItem", position: 2, name: "Resume", item: `${siteConfig.url}/resume` }
            ]
          }
        ]
      }) }} />
      <AuroraBackground />
      <ScrollProgressBar />
      <main className="resume-page relative z-10">
        <section className="section-shell">
          <div className="flex items-center justify-between gap-3">
          <Link href="/#about" className="case-study-back-link">
            <FaArrowLeft aria-hidden="true" />
            Back to portfolio
          </Link>
            <ThemeToggleButton />
          </div>

          <div className="resume-page__header">
            <div>
              <p className="case-study-kicker">Resume / CV</p>
              <h1>Joydip Ghosh Resume</h1>
              <p>
                Preview Joydip Ghosh’s AI Full Stack Developer resume in your browser, or download the PDF
                for offline review.
              </p>
            </div>

            <div className="resume-page__actions">
              <a
                href={resumeHref}
                download="Joydip-Ghosh-Resume.pdf"
                className="project-link project-link--primary"
                aria-label="Download Joydip Ghosh resume PDF"
                data-cursor="link"
              >
                <ButtonSweepText>Download Resume</ButtonSweepText>
                <FaDownload aria-hidden="true" />
              </a>
              <a
                href={resumePreviewHref}
                target="_blank"
                rel="noreferrer"
                className="project-link"
                aria-label="Open Joydip Ghosh resume PDF in a new tab"
                data-cursor="link"
              >
                <ButtonSweepText>Open PDF</ButtonSweepText>
                <FaExternalLinkAlt aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="resume-page__viewer">
            <object
              data={resumePreviewHref}
              type="application/pdf"
              aria-label="Joydip Ghosh resume PDF preview"
            >
              <iframe
                src={resumePreviewHref}
                title="Joydip Ghosh resume PDF preview"
                loading="lazy"
              />
              <p>
                Your browser cannot display the resume preview here. You can
                still open the PDF in a new tab or download it.
              </p>
            </object>
          </div>
        </section>
      </main>
    </>
  );
}
