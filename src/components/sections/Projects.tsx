"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { motion } from "framer-motion";
import { useLenis } from "lenis/react";
import { FaArrowRight, FaExternalLinkAlt, FaGithub } from "react-icons/fa";
import Badge from "@/components/ui/Badge";
import GradientText from "@/components/ui/GradientText";
import { projects, type Project } from "@/data/projects";
import { createProjectListJsonLd, serializeJsonLd } from "@/lib/structuredData";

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

/**
 * Projects are rendered from the static data module (never fetched), so the
 * list is present in the server-rendered HTML for crawlers and for the
 * no-JS case. The horizontal scroll is a progressive enhancement layered on
 * top of a track that is a plain, natively scrollable list without it.
 *
 * Only projects that have a screenshot appear on the rail: a card is mostly
 * its image at this size, and the letter placeholder used by the others
 * reads as a gap rather than a project. The filter lives here rather than
 * in the data module so nothing else is affected — `projects` still drives
 * the detail pages, the sitemap and the assistant's knowledge base, and a
 * project joins the rail automatically as soon as it gets a thumbnail.
 */
const showcaseProjects = projects.filter((project) => Boolean(project.thumbnail));
const projectListJsonLd = serializeJsonLd(createProjectListJsonLd(showcaseProjects));

function ProjectCard({
  project,
  index,
  isActive
}: {
  project: Project;
  index: number;
  isActive: boolean;
}) {
  const hasThumbnail = Boolean(project.thumbnail);

  return (
    <article
      className="showcase-card"
      data-active={isActive ? "true" : undefined}
      aria-labelledby={`showcase-card-title-${project.slug}`}
    >
      <div className="showcase-card__media">
        {hasThumbnail ? (
          <>
            <Image
              src={`${project.thumbnail}?v=${projectImageVersion}`}
              alt=""
              aria-hidden="true"
              fill
              sizes="(min-width: 1024px) 26rem, (min-width: 640px) 60vw, 84vw"
              className="showcase-card__image-backdrop"
            />
            <Image
              src={`${project.thumbnail}?v=${projectImageVersion}`}
              alt={`Screenshot of the ${project.title} project built by Joydip Ghosh`}
              fill
              sizes="(min-width: 1024px) 26rem, (min-width: 640px) 60vw, 84vw"
              className="showcase-card__image"
              loading={index < 3 ? "eager" : "lazy"}
            />
          </>
        ) : (
          <span className="showcase-card__media-fallback" aria-hidden="true">
            {project.title.charAt(0)}
          </span>
        )}

        <span className="showcase-card__index" aria-hidden="true">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>

      <div className="showcase-card__body">
        <p className="showcase-card__meta">
          <span className="showcase-card__category">{project.category}</span>
          <span aria-hidden="true">·</span>
          <span>{project.year}</span>
          <span
            className={`showcase-card__status showcase-card__status--${
              project.status === "Live" ? "live" : "repo"
            }`}
          >
            {project.status}
          </span>
        </p>

        <h3 className="showcase-card__title" id={`showcase-card-title-${project.slug}`}>
          <Link href={`/projects/${project.slug}`} className="showcase-card__title-link">
            {project.title}
          </Link>
        </h3>

        <p className="showcase-card__description">{project.shortDescription}</p>

        {project.technologies.length ? (
          <ul className="showcase-card__tech" aria-label={`Technologies used in ${project.title}`}>
            {project.technologies.slice(0, 4).map((technology) => (
              <li key={technology}>{technology}</li>
            ))}
          </ul>
        ) : null}

        <div className="showcase-card__actions">
          <Link
            href={`/projects/${project.slug}`}
            className="showcase-card__link showcase-card__link--primary"
          >
            Case study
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
            Code
            <span className="sr-only"> for {project.title} on GitHub</span>
          </a>

          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="showcase-card__link"
              data-cursor="link"
            >
              Live
              <FaExternalLinkAlt className="text-[0.62rem]" aria-hidden="true" />
              <span className="sr-only"> demo of {project.title}</span>
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const pinRef = useRef<HTMLDivElement | null>(null);
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLUListElement | null>(null);
  // Populated once ScrollTrigger is dynamically imported, so the Lenis
  // callback below can drive it without importing GSAP up front.
  const scrollTriggerRef = useRef<typeof import("gsap/ScrollTrigger").ScrollTrigger | null>(null);
  const [progress, setProgress] = useState(0);
  const [horizontalEnabled, setHorizontalEnabled] = useState(false);


  /*
   * Active card, counter and card emphasis are all derived from the single
   * ScrollTrigger progress value rather than from a second observer, so
   * they can never disagree with the rail's position. The rail travels
   * `count - 1` card-steps across progress 0 → 1.
   */
  const activeIndex = Math.min(
    showcaseProjects.length - 1,
    Math.round(progress * (showcaseProjects.length - 1))
  );

  /*
   * Both numbers come from the project array, so the counter tracks any
   * list length on its own. Width follows the total (minimum two digits),
   * which gives "01 / 06" for six projects and "01 / 20" for twenty, and
   * keeps the digit count steady at 100+ instead of jumping mid-scroll.
   */
  const counterWidth = Math.max(2, String(showcaseProjects.length).length);
  const padCount = (value: number) => String(value).padStart(counterWidth, "0");
  const currentLabel = padCount(activeIndex + 1);
  const totalLabel = padCount(showcaseProjects.length);

  /**
   * Drive ScrollTrigger from the app's existing Lenis instance rather than
   * a second one. Lenis moves the page on its own RAF loop, so without
   * this ScrollTrigger reads a stale scroll position and the rail lags
   * behind the wheel. Same pattern the hero's CinematicScroll uses; the
   * hook is a no-op when Lenis is not mounted (mobile / reduced motion),
   * where native scrolling drives ScrollTrigger directly.
   */
  useLenis(() => {
    scrollTriggerRef.current?.update();
  });

  /**
   * Horizontal pin runs only for desktop pointers with motion allowed. On
   * touch, coarse pointers and `prefers-reduced-motion` the track stays a
   * normal horizontally scrollable list, so content is always reachable.
   */
  useEffect(() => {
    const pin = pinRef.current;
    const viewport = viewportRef.current;
    const track = trackRef.current;
    const section = sectionRef.current;

    if (!pin || !viewport || !track || !section) return undefined;

    let disposed = false;
    let cleanup = () => {};

    const initialize = async () => {
      const [{ default: gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger")
      ]);

      if (disposed) return;

      gsap.registerPlugin(ScrollTrigger);
      scrollTriggerRef.current = ScrollTrigger;

      /*
       * One matchMedia owns every breakpoint. GSAP re-runs the matching
       * branch when a query flips and reverts the previous one for us, so
       * a resize or an orientation change cannot leave a stale pin, a
       * duplicated spacer or an obsolete ScrollTrigger behind. Both
       * branches build the same single-timeline architecture and differ
       * only in intensity, so there is no second animation system.
       *
       * Touch and reduced-motion match neither branch: those visitors keep
       * the native, natively scrollable rail.
       */
      const RAIL = "(min-width: 768px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)";
      const TABLET = "(min-width: 768px) and (max-width: 1199px) and (prefers-reduced-motion: no-preference)";

      // Scoped to this section's nodes only — every selector below is
      // resolved from `track`/`section` refs, never a global query.
      const media = gsap.matchMedia();

      const buildRail = (intensity: {
        scrub: number;
        lift: number;
        tilt: number;
        parallax: number;
        scale: number;
      }) => {
        // Horizontal travel measured from real DOM dimensions, never from
        // window.innerWidth: the rail's visible area is the viewport
        // element, which can carry padding, a max-width or custom sizing
        // that the window does not know about.
        //
        // Read live so invalidateOnRefresh recomputes it after resizes,
        // font loads and image reflows. The compact (non-rail) layout falls
        // back to `scrollWidth - viewport.clientWidth`, where cards are
        // narrow enough that edge-to-edge travel is the correct run.
        const getDistance = () => {
          const first = track.firstElementChild as HTMLElement | null;
          const last = track.lastElementChild as HTMLElement | null;

          // On the cinematic rail the cards are wider than half the
          // viewport, so the run is measured centre-to-centre: the rail
          // starts with the first card centred and ends with the last one
          // centred. Symmetric track padding makes both ends line up.
          if (first && last && first !== last) {
            const firstCentre = first.offsetLeft + first.offsetWidth / 2;
            const lastCentre = last.offsetLeft + last.offsetWidth / 2;
            return Math.max(0, Math.round(lastCentre - firstCentre));
          }

          return Math.max(0, track.scrollWidth - viewport.clientWidth);
        };

        // One ScrollTrigger owns the whole interaction. Its progress (0 → 1)
        // is the single source of truth: the pin holds the stage against
        // the viewport for exactly `distance` pixels of vertical scroll
        // while the same progress drives the rail from x:0 to x:-distance.
        //
        // Because this is one scrubbed tween rather than two directional
        // animations, reverse scrolling needs no special handling — the
        // browser drives progress 1 → 0 and the rail walks back from the
        // last card to the first, releasing the pin at the top.
        //
        // `pinType: "transform"` holds the stage by translating it rather
        // than switching it to position: fixed. Both pin correctly here,
        // but the fixed variant is recorded by the browser as a full-height
        // layout shift when the stage becomes fixed, costing ~1.9 CLS;
        // the transform variant measures at 0.
        const tween = gsap.to(track, {
          x: () => -getDistance(),
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: () => `+=${getDistance()}`,
            pin,
            pinSpacing: true,
            pinType: "transform",
            // `anticipatePin` is deliberately omitted: it applies the pin
            // slightly before the stage reaches the top, which the browser
            // records as a full-height layout shift because the element
            // becomes fixed while still off-screen.
            scrub: intensity.scrub,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              setProgress(self.progress);
            }
          }
        });

        /*
         * Supporting emphasis, driven by each card's distance from the
         * centre of the rail's viewport. It reads the rail's live layout,
         * which the scrubbed tween above has already written, so emphasis
         * can never disagree with position and reads identically scrolling
         * up or down — no second ScrollTrigger, no per-card trigger.
         *
         * It runs on GSAP's ticker rather than inside `onUpdate`, because
         * `onUpdate` fires before the tween flushes its new x for the
         * frame; measuring there would read the previous frame's layout and
         * leave the settled card stuck at its resting values.
         *
         * Values are deliberately narrow: a card at rest is 0.82 opacity /
         * 0.94 scale and reaches 1 / 1 at centre, with a <=1deg tilt and a
         * small image drift. Only the card and its image are touched; the
         * text inside rides along rather than animating per element, so
         * the emphasis must resolve to whole values at centre to keep that
         * text sharp.
         */
        const cards = Array.from(
          track.querySelectorAll<HTMLElement>(".showcase-card")
        );

        const applyCardEmphasis = () => {
          const bounds = viewport.getBoundingClientRect();
          const centre = bounds.left + bounds.width / 2;
          // Normalise against half a card-width plus a gap so neighbours
          // sit around 0.5-0.7 rather than snapping to the resting values.
          const falloff = (cards[0]?.offsetWidth ?? bounds.width) * 0.85;

          cards.forEach((card) => {
            const cardBounds = card.getBoundingClientRect();
            const offset = cardBounds.left + cardBounds.width / 2 - centre;
            const rawDistance = Math.min(1, Math.abs(offset) / falloff);
            /*
             * Snap the centred card to exact resting values. A fractional
             * scale/rotate resamples the card's text off the pixel grid,
             * which reads as blur rather than depth, so the focused card
             * must land on scale 1 / rotate 0 instead of approaching them
             * asymptotically. Cards outside the deadzone are remapped so
             * the falloff stays smooth rather than stepping at the edge.
             */
            const deadzone = 0.12;
            const distance =
              rawDistance <= deadzone
                ? 0
                : (rawDistance - deadzone) / (1 - deadzone);
            const proximity = 1 - distance;
            const direction = distance === 0 ? 0 : Math.sign(offset);

            gsap.set(card, {
              opacity: 0.82 + proximity * 0.18,
              scale: 1 - intensity.scale + proximity * intensity.scale,
              y: distance * intensity.lift,
              rotateZ: direction * distance * intensity.tilt,
              transformOrigin: "50% 60%"
            });

            const image = card.querySelector<HTMLElement>(".showcase-card__image");
            if (image && intensity.parallax) {
              gsap.set(image, { xPercent: direction * distance * -intensity.parallax });
            }
          });
        };

        applyCardEmphasis();
        gsap.ticker.add(applyCardEmphasis);

        return () => {
          gsap.ticker.remove(applyCardEmphasis);
          tween.scrollTrigger?.kill();
          tween.kill();
          gsap.set(cards, { clearProps: "opacity,scale,y,rotateZ,transformOrigin" });
          gsap.set(
            track.querySelectorAll(".showcase-card__image"),
            { clearProps: "xPercent" }
          );
        };
      };

      // Desktop: full cinematic intensity.
      media.add(`${RAIL} and (min-width: 1200px)`, () => {
        setHorizontalEnabled(true);
        const teardown = buildRail({
          scrub: 0.8,
          lift: 12,
          tilt: 0.9,
          parallax: 3,
          scale: 0.06
        });
        return () => {
          teardown();
          setHorizontalEnabled(false);
        };
      });

      /*
       * Tablet keeps the same cinematic rail, dialled back: a tighter
       * scrub, less lift, no rotation and no image parallax, and a smaller
       * scale delta. Card width and type scale come down in CSS at the same
       * breakpoint, which also shortens the pin because the run is measured
       * from the real card geometry.
       */
      media.add(`${TABLET} and (hover: hover) and (pointer: fine)`, () => {
        setHorizontalEnabled(true);
        const teardown = buildRail({
          scrub: 0.6,
          lift: 6,
          tilt: 0,
          parallax: 0,
          scale: 0.03
        });
        return () => {
          teardown();
          setHorizontalEnabled(false);
        };
      });

      cleanup = () => {
        media.revert();
        scrollTriggerRef.current = null;
        setHorizontalEnabled(false);
      };
    };

    void initialize();

    return () => {
      disposed = true;
      cleanup();
    };
  }, []);

  /**
   * Re-measure the pin when the rail's real dimensions change, and only
   * then. `invalidateOnRefresh` re-runs getDistance() on each refresh, so
   * the travel distance always reflects the laid-out track.
   *
   * Sources that genuinely change the measurement: late web fonts (text
   * reflows the card body), screenshots finishing decode, and the track
   * resizing for any other reason — a breakpoint change, an orientation
   * flip, or the project list itself changing length.
   *
   * ScrollTrigger already refreshes on its own `resize`/`orientationchange`
   * handling, so this deliberately does not listen to those: duplicating
   * them is what turns a refresh into a spammed refresh. Everything here is
   * debounced onto one trailing call, and a ResizeObserver fires only on an
   * actual box change rather than on every scroll or paint.
   */
  useEffect(() => {
    if (!horizontalEnabled) return undefined;

    const track = trackRef.current;
    if (!track) return undefined;

    let disposed = false;
    let detach = () => {};

    void (async () => {
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      if (disposed) return;

      let frame = 0;
      let lastWidth = Math.round(track.scrollWidth);

      const refresh = () => {
        window.clearTimeout(frame);
        frame = window.setTimeout(() => {
          if (disposed) return;
          ScrollTrigger.refresh();
        }, 120);
      };

      // Only refresh when the measurement that drives the pin has actually
      // moved; a repaint or a scroll-driven transform must not trigger one.
      const observer = new ResizeObserver(() => {
        const width = Math.round(track.scrollWidth);
        if (width === lastWidth) return;
        lastWidth = width;
        refresh();
      });
      observer.observe(track);

      // Fonts and images both reflow the card body after first paint.
      const onLoad = () => refresh();
      window.addEventListener("load", onLoad);
      document.fonts?.ready.then(refresh).catch(() => {});

      const images = Array.from(
        track.querySelectorAll<HTMLImageElement>(".showcase-card__image")
      );
      images.forEach((image) => {
        if (image.complete) return;
        image.addEventListener("load", refresh, { once: true });
      });

      ScrollTrigger.refresh();

      detach = () => {
        window.clearTimeout(frame);
        observer.disconnect();
        window.removeEventListener("load", onLoad);
        images.forEach((image) => image.removeEventListener("load", refresh));
      };
    })();

    return () => {
      disposed = true;
      detach();
    };
  }, [horizontalEnabled]);

  const scrollTrackBy = useCallback((direction: 1 | -1) => {
    const track = trackRef.current;
    if (!track) return;

    const card = track.querySelector("li");
    const step = card ? card.getBoundingClientRect().width + 24 : 360;
    track.scrollBy({ left: direction * step, behavior: "smooth" });
  }, []);

  return (
    <div
      className="projects-showcase"
      ref={sectionRef}
      role="region"
      aria-labelledby="projects-heading"
      /*
       * Card count drives the runway height reserved in CSS below. The pin
       * spacer only exists once GSAP has run, so without this the document
       * is short at restore time and a browser refreshed deep inside the
       * section clamps the restored scroll position to the shorter page.
       */
      style={{ "--showcase-count": showcaseProjects.length } as CSSProperties}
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
      <div
        className={`projects-showcase__pin${horizontalEnabled ? " is-pinned" : ""}`}
        ref={pinRef}
      >
        <div className="projects-showcase__inner">
          {/*
            * The header animates on mount rather than on scroll-into-view.
            * `Reveal` uses `whileInView`, which leaves its children at
            * opacity:0 in the delivered HTML until the section is scrolled
            * to — fine for decorative copy, but this block holds the
            * section's heading and intro, which should never depend on an
            * interaction to become readable. Same motion, same tokens; only
            * the trigger changes.
            */}
          <motion.header
            className="projects-showcase__header"
            variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.09 } } }}
            initial={false}
            animate="visible"
          >
            <motion.div variants={fadeUp}>
              <Badge>Projects</Badge>
            </motion.div>

            <motion.h2
              variants={fadeUp}
              id="projects-heading"
              className="projects-showcase__heading"
            >
              <GradientText>Turning Ideas Into Experiences</GradientText>
            </motion.h2>

            <motion.p variants={fadeUp} className="projects-showcase__lead">
              A selection of {showcaseProjects.length} thoughtful digital experiences built
              with clean design and dependable engineering, using React, Next.js,
              TypeScript and the MERN stack.
            </motion.p>

            {horizontalEnabled ? (
              <motion.p variants={fadeUp} className="projects-showcase__hint" aria-hidden="true">
                Scroll to explore
              </motion.p>
            ) : null}
          </motion.header>

          <div className="projects-showcase__viewport" ref={viewportRef}>
            <ul
              className="projects-showcase__track"
              ref={trackRef}
              aria-label="Web development projects by Joydip Ghosh"
            >
              {showcaseProjects.map((project, index) => (
                <li key={project.id} className="projects-showcase__item">
                  <ProjectCard
                    project={project}
                    index={index}
                    isActive={horizontalEnabled && index === activeIndex}
                  />
                </li>
              ))}
            </ul>
          </div>

          {horizontalEnabled ? (
            <div className="projects-showcase__readout">
              <p className="projects-showcase__counter" aria-hidden="true">
                <span className="projects-showcase__counter-current">{currentLabel}</span>
                <span className="projects-showcase__counter-total">/ {totalLabel}</span>
              </p>

              {/*
                * Rail, counter and this indicator all read the same
                * ScrollTrigger progress, so they cannot drift apart. The
                * fill and the marker are both driven by transforms
                * (scaleX / translateX) rather than width or left, keeping
                * the whole readout on the compositor.
                */}
              <div className="projects-showcase__progress" aria-hidden="true">
                <span className="projects-showcase__progress-cap">{padCount(1)}</span>
                <span className="projects-showcase__progress-track">
                  <span
                    className="projects-showcase__progress-bar"
                    style={{ transform: `scaleX(${Math.max(progress, 0.02)})` }}
                  />
                  <span
                    className="projects-showcase__progress-marker"
                    style={
                      {
                        // Percentage of the track's free travel, resolved
                        // in CSS: a raw % here would resolve against the
                        // dot's own width instead.
                        "--marker-progress": progress
                      } as CSSProperties
                    }
                  />
                </span>
                <span className="projects-showcase__progress-cap">{totalLabel}</span>
              </div>

              {/* Screen readers get the position as text; the visual
                  counter above is decorative. */}
              <p className="sr-only" role="status">
                Project {activeIndex + 1} of {showcaseProjects.length}:{" "}
                {showcaseProjects[activeIndex]?.title}
              </p>
            </div>
          ) : (
            <div className="projects-showcase__controls">
              <button
                type="button"
                onClick={() => scrollTrackBy(-1)}
                aria-label="Scroll to previous projects"
                className="projects-showcase__control"
              >
                <FaArrowRight style={{ transform: "rotate(180deg)" }} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => scrollTrackBy(1)}
                aria-label="Scroll to next projects"
                className="projects-showcase__control"
              >
                <FaArrowRight aria-hidden="true" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
