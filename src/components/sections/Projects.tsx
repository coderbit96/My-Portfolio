"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, type CSSProperties } from "react";
import { motion } from "framer-motion";
import { FaArrowRight, FaExternalLinkAlt, FaGithub } from "react-icons/fa";
import SectionEyebrow from "@/components/ui/SectionEyebrow";
import GradientText from "@/components/ui/GradientText";
import ButtonSweepText from "@/components/ui/ButtonSweepText";
import { projects, type Project } from "@/data/projects";
import { createProjectListJsonLd, serializeJsonLd } from "@/lib/structuredData";
import { initProjectStack } from "@/lib/motion/projects";

/*
 * Header entrance. Deliberately does not animate opacity: Framer Motion
 * serialises the starting state into the SSR markup, so an opacity-based
 * entrance ships the section's heading and intro invisible in the
 * delivered HTML. Moving on the Y axis alone reads the same but leaves the
 * text rendered and readable from first paint, with no interaction needed.
 */
const fadeUp = {
  hidden: { y: 24 },
  visible: { y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const } }
};
const projectImageVersion = "20260902-2";

const projectCardColors: Record<string, string> = {
  greenova: "#FACC15",
  healthcare: "#99F6E4",
  showtime: "#FDA4AF",
  "student-management-system": "#BFDBFE",
  "turf-booking-demo": "#BEF264",
  ecommerce: "#FDBA74",
  "dynamic-portfolio": "#C4B5FD",
  rasoigo: "#9F1239",
  "employee-management": "#22D3EE",
  "global-currency-converter": "#166534",
  atmos: "#1E3A8A",
  "tour-expenses": "#78350F",
  "arcade-games": "#A21CAF",
  durga: "#9A3412",
  "ishani-riceceremony": "#FFF1D6",
  "birthday-wish-website": "#FBCFE8",
  "caira-automade": "#334155",
  "career-pilot": "#4338CA",
  "company-lead-form": "#4D5C16",
  "education-site": "#581C87",
  "classic-portfolio": "#A89984",
  game1: "#F8FAFC"
};

const darkProjectCards = new Set([
  "rasoigo", "global-currency-converter", "atmos", "tour-expenses",
  "arcade-games", "durga", "caira-automade", "career-pilot",
  "company-lead-form", "education-site"
]);

/**
 * Projects are rendered from the static data module (never fetched), so the
 * list is present in the server-rendered HTML for crawlers and for the
 * no-JS case. The sticky stack is a progressive enhancement layered on top
 * of what is otherwise a plain vertical list of cards.
 *
 * Only projects that have a screenshot appear in the stack: a card is mostly
 * its image at this size, and the letter placeholder used by the others
 * reads as a gap rather than a project. The filter lives here rather than
 * in the data module so nothing else is affected — `projects` still drives
 * the detail pages, the sitemap and the assistant's knowledge base, and a
 * project joins the stack automatically as soon as it gets a thumbnail.
 */
const showcaseProjects = projects.filter((project) => Boolean(project.thumbnail));
const projectListJsonLd = serializeJsonLd(createProjectListJsonLd(showcaseProjects));

function ProjectCard({
  project,
  index
}: {
  project: Project;
  index: number;
}) {
  const hasThumbnail = Boolean(project.thumbnail);

  return (
    <article
      className={`showcase-card showcase-card--colored${project.slug === "greenova" ? " showcase-card--greenova" : ""}${darkProjectCards.has(project.slug) ? " showcase-card--dark-color" : ""}`}
      data-motion-project-card
      data-cursor="view"
      /* Drives the staggered sticky offset so each card parks a little
         lower than the one before it, leaving the stack's edges visible. */
      style={{
        "--card-index": index,
        "--project-card-color": projectCardColors[project.slug] ?? `hsl(${(index * 137.5) % 360} 75% 80%)`
      } as CSSProperties}
      aria-labelledby={`showcase-card-title-${project.slug}`}
    >
      <div className="showcase-card__inner" data-motion-project-inner>
        <div className="showcase-card__media" data-motion-project-image>
          {hasThumbnail ? (
            <div className="showcase-card__media-parallax" data-motion-project-parallax>
              <Image
                src={`${project.thumbnail}?v=${projectImageVersion}`}
                alt=""
                aria-hidden="true"
                fill
                sizes="(min-width: 860px) 52vw, 92vw"
                className="showcase-card__image-backdrop"
              />
              <Image
                src={`${project.thumbnail}?v=${projectImageVersion}`}
                alt={`Screenshot of the ${project.title} project built by Joydip Ghosh`}
                fill
                sizes="(min-width: 860px) 52vw, 92vw"
                className="showcase-card__image"
                /*
                 * All lazy. The projects deck sits far below the fold, but
                 * `eager` made Next.js emit <link rel="preload"> for the
                 * first two screenshots, so they raced the hero image for
                 * bandwidth on first load and triggered Chrome's "preloaded
                 * but not used within a few seconds" console warning.
                 */
                loading="lazy"
              />
            </div>
          ) : (
            <span className="showcase-card__media-fallback" aria-hidden="true">
              {project.title.charAt(0)}
            </span>
          )}
        </div>

        <div className="showcase-card__body">
          <h3 className="showcase-card__title" id={`showcase-card-title-${project.slug}`}>
            <Link href={`/projects/${project.slug}`} className="showcase-card__title-link">
              {project.title}
            </Link>
          </h3>

          <p className="showcase-card__description">{project.shortDescription}</p>

          {project.technologies.length ? (
            <ul className="showcase-card__tech" aria-label={`Technologies used in ${project.title}`}>
              {project.technologies.map((technology) => (
                <li key={technology}>{technology}</li>
              ))}
            </ul>
          ) : null}

          <div className="showcase-card__actions" data-motion-project-actions>
            <Link
              href={`/projects/${project.slug}`}
              className="showcase-card__link"
            >
              <ButtonSweepText>Case study</ButtonSweepText>
              <FaArrowRight aria-hidden="true" />
              <span className="sr-only"> for {project.title}</span>
            </Link>

            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="showcase-card__link"
              data-cursor="link"
            >
              <FaGithub aria-hidden="true" />
              <ButtonSweepText>Code</ButtonSweepText>
              <span className="sr-only"> for {project.title} on GitHub</span>
            </a>

            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="showcase-card__link showcase-card__link--primary"
                data-cursor="link"
              >
                <ButtonSweepText>Live demo</ButtonSweepText>
                <FaExternalLinkAlt className="text-[0.62rem]" aria-hidden="true" />
                <span className="sr-only"> of {project.title}</span>
              </a>
            ) : null}
          </div>
        </div>

        {/* Dimmed by GSAP as later cards stack on top, so buried cards
            recede instead of showing through at full contrast. */}
        <span className="showcase-card__dim" data-motion-project-dim aria-hidden="true" />
      </div>
    </article>
  );
}

export default function Projects() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (sectionRef.current) return initProjectStack(sectionRef.current);
  }, []);

  return (
    <div
      ref={sectionRef}
      className="projects-showcase-section projects-showcase"
      role="region"
      aria-labelledby="projects-heading"
    >
      {/*
        * Plain <script> rather than next/script: JSON-LD is inert data that
        * only needs to exist in the markup for crawlers, and next/script's
        * beforeInteractive strategy inside a client component logs a
        * "script tag while rendering" warning without adding anything here.
        */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: projectListJsonLd }}
      />

      <div className="projects-showcase__inner">
        {/*
          * The header animates on mount rather than on scroll-into-view.
          * `Reveal` uses `whileInView`, which leaves its children at
          * opacity:0 in the delivered HTML until the section is scrolled
          * to — fine for decorative copy, but this block holds the
          * section's heading and intro, which should never depend on an
          * interaction to become readable.
          */}
        <motion.header
          className="projects-showcase__header"
          variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.09 } } }}
          initial={false}
          animate="visible"
        >
          <motion.div variants={fadeUp}>
            <SectionEyebrow>Projects</SectionEyebrow>
          </motion.div>

          <motion.h2
            variants={fadeUp}
            id="projects-heading"
            className="section-heading projects-showcase__heading"
            data-motion-projects-heading
          >
            <span>Web Development Projects &mdash; Turning Ideas Into </span>
            <GradientText>Experiences</GradientText>
          </motion.h2>

          <motion.p variants={fadeUp} className="section-intro-copy" data-motion-section-copy>
            These {showcaseProjects.length} projects showcase thoughtful digital
            experiences built with clean design and dependable engineering. They use
            React, Next.js, TypeScript, and the MERN stack.
          </motion.p>
        </motion.header>

        <div className="projects-showcase__stack" data-motion-project-stack>
          {showcaseProjects.map((project, index) => (
            <div className="showcase-card__slot" key={project.id}>
              {/*
                * Zero-height anchor above each card. The card itself is
                * sticky, so its own position stops tracking the scroll once
                * it parks — measuring the stack progress against a static
                * sibling instead keeps the scale/dim maths honest.
                */}
              <i className="showcase-card__anchor" data-motion-project-anchor aria-hidden="true" />
              <ProjectCard
                project={project}
                index={index}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
