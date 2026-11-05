import type { Metadata } from "next";
import Link from "next/link";
import ButtonSweepText from "@/components/ui/ButtonSweepText";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";
import AuroraBackground from "@/components/animations/AuroraBackground";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: {
    absolute: "Page Not Found | Joydip Ghosh"
  },
  description:
    "This page does not exist on Joydip Ghosh's portfolio. Head back to the homepage to explore projects, skills, and contact options.",
  /*
   * The root layout sets "index, follow" for the site. Without overriding it
   * here the 404 ships that alongside the noindex Next.js adds, leaving two
   * contradictory robots tags on the same page.
   */
  robots: {
    index: false,
    follow: true
  }
};

/*
 * Suggest real destinations rather than a dead end. Project routes use
 * dynamicParams = false, so every retired or mistyped slug lands here and
 * the featured work is the most useful thing to offer next.
 */
const suggestedProjects = projects.filter((project) => project.featured).slice(0, 3);

export default function NotFound() {
  return (
    <>
      <AuroraBackground />
      <main className="status-page relative z-10">
        <section className="section-shell status-page__shell">
          <p className="case-study-kicker">Error 404</p>
          <p className="status-page__code" aria-hidden="true">
            404
          </p>
          <h1 className="status-page__title">This page could not be found.</h1>
          <p className="status-page__lead">
            The link may be out of date, or the address may contain a typo. You can still explore
            the portfolio&apos;s projects, skills, and contact page.
          </p>

          <div className="status-page__actions">
            <Link href="/" className="project-link project-link--primary">
              <FaArrowLeft aria-hidden="true" />
              <ButtonSweepText>Back to Home</ButtonSweepText>
            </Link>
            <Link href="/#projects" className="project-link">
              <ButtonSweepText>View Projects</ButtonSweepText>
              <FaArrowRight aria-hidden="true" />
            </Link>
            <Link href="/#contact" className="project-link">
              Contact Joydip
              <FaArrowRight aria-hidden="true" />
            </Link>
          </div>

          {suggestedProjects.length ? (
            <aside className="status-page__suggestions" aria-labelledby="status-page-suggestions">
              <h2 id="status-page-suggestions" className="status-page__suggestions-title">
                Featured case studies
              </h2>
              <ul className="status-page__suggestions-list">
                {suggestedProjects.map((project) => (
                  <li key={project.slug}>
                    <Link href={`/projects/${project.slug}`}>
                      <span className="status-page__suggestion-name">{project.title}</span>
                      <span className="status-page__suggestion-meta">{project.category}</span>
                      <FaArrowRight aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </aside>
          ) : null}
        </section>
      </main>
    </>
  );
}
