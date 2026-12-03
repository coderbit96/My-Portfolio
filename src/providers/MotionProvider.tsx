"use client";

import { useEffect, type ReactNode } from "react";
import { motion } from "@/config/motion";
import useDesktopMotion from "@/hooks/useDesktopMotion";

/*
 * How far the footer's content drifts up as the footer scrolls into view.
 * `.motion-footer-inner-offset` reserves exactly this much extra top padding
 * so the travel never crosses the footer's clipped top edge — keep the two
 * in step if either changes.
 */
const FOOTER_PARALLAX_PX = 44;
import { loadGsap } from "@/lib/motion/gsap";

export default function MotionProvider({ children }: { children: ReactNode }) {
  const enhancedMotionEnabled = useDesktopMotion();

  useEffect(() => {
    if (!enhancedMotionEnabled || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;

    /*
     * This choreography is desktop-only. It splits every section heading and
     * paragraph into per-line and per-word elements with SplitText and drives
     * them from scrubbed ScrollTriggers, which multiplies the node count and
     * forces a style recalculation on every scroll frame. On phones that was
     * the dominant source of main-thread blocking, and the effect is largely
     * lost at that size anyway. The text itself is untouched — only the
     * animation is skipped, so mobile readers get the same content, laid out
     * normally and immediately legible.
     */
    let disposed = false;
    const cleanup: Array<() => void> = [];

    const setup = async () => {
      const { gsap, ScrollTrigger, SplitText } = await loadGsap();
      // The provider may have unmounted while GSAP was in flight.
      if (disposed) return;

      // ScrollTrigger needs real paragraph positions, not the placeholder
      // geometry of content-visibility:auto sections below the viewport.
      // Set this before any heading or paragraph is split or measured.
      const measuredSections = Array.from(document.querySelectorAll<HTMLElement>(
        "main > section#experience, main > section#education, main > section#faq, main > section#contact"
      ));
      measuredSections.forEach((section) => {
        const previousVisibility = section.style.contentVisibility;
        const previousIntrinsicSize = section.style.containIntrinsicSize;
        section.style.contentVisibility = "visible";
        section.style.containIntrinsicSize = "auto";
        cleanup.push(() => {
          section.style.contentVisibility = previousVisibility;
          section.style.containIntrinsicSize = previousIntrinsicSize;
        });
      });

        if (motion.navPill) {
        const nav = document.querySelector<HTMLElement>("[data-motion-nav]");
        const pill = document.querySelector<HTMLElement>("[data-motion-nav-pill]");
        const links = Array.from(document.querySelectorAll<HTMLAnchorElement>("[data-motion-nav-link]"));
        let activeLink: HTMLAnchorElement | undefined;

        const placePill = (link: HTMLAnchorElement, immediate = false) => {
          if (!pill) return;
          const values = { x: link.offsetLeft, width: link.offsetWidth };
          if (immediate) gsap.set(pill, values);
          else gsap.to(pill, { ...values, duration: 0.6, ease: "power4.out", overwrite: "auto" });
        };

        const activate = (id: string, immediate = false) => {
          const link = links.find((item) => item.getAttribute("href") === `#${id}`);
          if (!link || link === activeLink) return;
          activeLink = link;
          placePill(link, immediate);
        };

        activate("home", true);
        const resize = () => activeLink && placePill(activeLink, true);
        window.addEventListener("resize", resize, { passive: true });
        cleanup.push(() => window.removeEventListener("resize", resize));

        document.querySelectorAll<HTMLElement>("main > section[id]").forEach((section) => {
          ScrollTrigger.create({
            trigger: section,
            start: "top 55%",
            end: "bottom 55%",
            onToggle: (self) => self.isActive && activate(section.id)
          });
        });

        links.forEach((link) => {
          const onClick = (event: MouseEvent) => {
            const target = document.querySelector(link.getAttribute("href") ?? "");
            if (!target) return;
            event.preventDefault();
            gsap.to(window, {
              scrollTo: { y: target, offsetY: 0 },
              duration: 1.3,
              ease: "power4.inOut",
              overwrite: "auto"
            });
          };
          link.addEventListener("click", onClick);
          cleanup.push(() => link.removeEventListener("click", onClick));
        });

        if (nav) {
          let hidden = false;
          ScrollTrigger.create({
            start: 0,
            end: "max",
            onUpdate: (self) => {
              const scroll = self.scroll();
              if (self.direction === 1 && scroll > 260 && !hidden) {
                hidden = true;
                gsap.to(nav, { yPercent: -190, duration: 0.55, ease: "power3.inOut", overwrite: "auto" });
              } else if (hidden && (self.direction === -1 || scroll < 160)) {
                hidden = false;
                gsap.to(nav, { yPercent: 0, duration: 0.6, ease: "power3.out", overwrite: "auto" });
              }
            }
          });
        }
      }

      if (motion.sectionGlow) {
        const glow = document.querySelector<HTMLElement>("[data-motion-section-glow]");
        if (glow) {
          const colors = ["var(--brand-blue)", "var(--accent-cyan)", "var(--accent-purple)"];
          Array.from(document.querySelectorAll<HTMLElement>("main > section[id]")).forEach((section, index) => {
            ScrollTrigger.create({
              trigger: section,
              start: "top 55%",
              end: "bottom 55%",
              onToggle: (self) => self.isActive && gsap.to(glow, {
                "--motion-glow": colors[index % colors.length],
                duration: 1.4,
                ease: "power2.out",
                overwrite: "auto"
              })
            });
          });
        }
      }

      if (motion.headingReveal) {
        /*
         * Masked line reveal on every section heading. About already had its
         * own copy of this, so it is skipped here to avoid splitting the same
         * element twice.
         *
         * toggleActions replays in both directions: "play" on the way down,
         * "reverse" when scrolling back up past the start, and "restart" when
         * it is re-entered from above — so the reveal plays each time the
         * heading comes into view, whichever way the user is scrolling.
         */
        const headings = Array.from(
          document.querySelectorAll<HTMLElement>(".section-heading")
        ).filter(
          (heading) =>
            // About runs its own copy of this below.
            !heading.hasAttribute("data-motion-about-heading") &&
            // Skip headings that opt into their own word animation to avoid
            // two systems fighting over the same transforms.
            !heading.querySelector("[data-text-reveal]")
        );

        headings.forEach((heading) => {
          const split = new SplitText(heading, { type: "lines", mask: "lines", autoSplit: true, aria: "none" });
          cleanup.push(() => split.revert());
          gsap.from(split.lines, {
            yPercent: 118,
            duration: 0.95,
            stagger: 0.11,
            ease: "power4.out",
            /*
             * Without this, `gsap.from` applies its start state on creation.
             * If the heading is already past `start` — an anchor jump, a
             * reload deep in the page, or a restored scroll position — the
             * ScrollTrigger never fires, and the text stays parked below its
             * clip mask: the heading reads as missing entirely.
             */
            immediateRender: false,
            scrollTrigger: {
              trigger: heading,
              start: "top 88%",
              /*
               * Ends relative to the heading leaving the top of the viewport,
               * not "bottom 12%". The heading is only ~1-2 lines tall, so
               * "bottom 12%" resolves to a point that can still be on screen
               * and fires "reverse" while the reader is looking straight at
               * it, animating the text back down behind its own clip mask.
               */
              end: "bottom top",
              toggleActions: "restart reverse restart reverse"
            }
          });
        });
      }

      // Use About's word-by-word reading reveal for every section introduction.
      // The reduced-motion guard above leaves the original text fully readable.
      if (motion.aboutScrub) {
        const registeredCopies = new WeakSet<HTMLElement>();
        const registerCopy = (copy: HTMLElement) => {
          if (registeredCopies.has(copy)) return false;
          registeredCopies.add(copy);
          const split = new SplitText(copy, { type: "words", aria: "none" });
          const tween = gsap.fromTo(split.words, { opacity: 0.14 }, {
            opacity: 1,
            duration: 1,
            stagger: 0.35,
            ease: "none",
            scrollTrigger: {
              trigger: copy,
              start: "top 82%",
              end: "bottom 52%",
              scrub: 0.6
            }
          });
          cleanup.push(() => {
            tween.scrollTrigger?.kill();
            tween.kill();
            split.revert();
          });
          return true;
        };
        document.querySelectorAll<HTMLElement>("[data-motion-section-copy]").forEach(registerCopy);

        // Dynamic sections can mount after the provider's first scan.
        // Register only newly inserted introductions; never split one twice.
        const copyObserver = new MutationObserver((records) => {
          let addedCopy = false;
          records.forEach((record) => record.addedNodes.forEach((node) => {
            if (!(node instanceof HTMLElement) || !node.isConnected) return;
            if (node.matches("[data-motion-section-copy]")) {
              addedCopy = registerCopy(node) || addedCopy;
            }
            node.querySelectorAll<HTMLElement>("[data-motion-section-copy]").forEach((copy) => {
              addedCopy = registerCopy(copy) || addedCopy;
            });
          }));
          if (addedCopy) ScrollTrigger.refresh();
        });
        copyObserver.observe(document.body, { childList: true, subtree: true });
        // Disconnect before split.revert() restores the original text nodes.
        cleanup.unshift(() => copyObserver.disconnect());
      }

      if (motion.aboutScrub) {
        const about = document.querySelector<HTMLElement>("[data-motion-about]");
        if (about) {
          const eyebrow = about.querySelector<HTMLElement>("[data-motion-about-eyebrow]");
          const heading = about.querySelector<HTMLElement>("[data-motion-about-heading]");
          const copy = about.querySelector<HTMLElement>("[data-motion-about-copy]");
          const features = Array.from(about.querySelectorAll<HTMLElement>("[data-motion-about-feature]"));
          let copySplit: InstanceType<typeof SplitText> | undefined;
          const eyebrowLine = eyebrow?.querySelector<HTMLElement>(".about-reference-eyebrow__line") ?? eyebrow;
          const eyebrowLabel = eyebrow?.querySelector<HTMLElement>("[data-motion-about-eyebrow-label]");
          if (eyebrowLine) {
            const eyebrowTimeline = gsap.timeline({ scrollTrigger: { trigger: eyebrow, start: "top 90%", toggleActions: "play none none reverse" } });
            eyebrowTimeline.from(eyebrowLine, { immediateRender: false, scaleX: 0, transformOrigin: "0% 50%", duration: 1, ease: "power4.inOut" });
            if (eyebrowLabel) eyebrowTimeline.from(eyebrowLabel, { immediateRender: false, x: -16, opacity: 0, duration: 0.7, ease: "power3.out" }, 0.15);
          }
          if (heading) {
            const headingSplit = new SplitText(heading, { type: "lines", mask: "lines", autoSplit: true, aria: "none" });
            cleanup.push(() => headingSplit.revert());
            // Same toggleActions as the other section headings, so About
            // replays on scroll-up rather than only on first entry.
            gsap.from(headingSplit.lines, { yPercent: 118, duration: 0.95, stagger: 0.11, ease: "power4.out", immediateRender: false, scrollTrigger: { trigger: heading, start: "top 88%", end: "bottom top", toggleActions: "restart reverse restart reverse" } });
          }
          if (copy) {
            copySplit = new SplitText(copy, { type: "words", aria: "none" });
            // Finish before the paragraph reaches the viewport's middle.
            // Anchoring both ends to its top keeps wrapped/taller copy from
            // remaining faded until the reader scrolls past it.
            gsap.fromTo(copySplit.words, { opacity: 0.14 }, { opacity: 1, duration: 1, stagger: 0.35, ease: "none", scrollTrigger: { trigger: copy, start: "top 90%", end: "top 65%", scrub: 0.2 } });
          }
          if (features.length) {
            const featureList = about.querySelector<HTMLElement>("[data-motion-about-features]") ?? about;
            const featureLines = about.querySelectorAll<HTMLElement>("[data-motion-about-line]");
            // Rows rise while their hairlines draw out from the left, on one timeline
            // so the two stay locked together the way the reference does.
            const featureTimeline = gsap.timeline({ scrollTrigger: { trigger: featureList, start: "top 84%", toggleActions: "play none none reverse" } });
            featureTimeline.from(features, { immediateRender: false, y: 40, opacity: 0, duration: 0.8, stagger: 0.12, ease: "power3.out" }, 0);
            featureTimeline.from(featureLines, { immediateRender: false, scaleX: 0, transformOrigin: "0% 50%", duration: 1.1, stagger: 0.12, ease: "power4.inOut" }, 0);
          }

          const aboutButtons = Array.from(about.querySelectorAll<HTMLElement>("[data-motion-about-button]"));
          aboutButtons.forEach((button) => {
            const fill = button.querySelector<HTMLElement>(".about-resume-link__fill");
            if (!fill) return;
            gsap.set(fill, { yPercent: 101, visibility: "visible" });
            const enter = () => {
              button.classList.add("is-filled");
              gsap.to(fill, { yPercent: 0, duration: 0.45, ease: "power3.out", overwrite: "auto" });
            };
            const leave = () => {
              button.classList.remove("is-filled");
              gsap.to(fill, {
                yPercent: -101,
                duration: 0.45,
                ease: "power3.inOut",
                overwrite: "auto",
                onComplete: () => gsap.set(fill, { yPercent: 101 })
              });
            };
            const press = () => gsap.to(button, { scale: 0.95, duration: 0.15, overwrite: "auto" });
            const release = () => gsap.to(button, { scale: 1, duration: 0.5, ease: "back.out(3)", overwrite: "auto" });
            button.addEventListener("pointerenter", enter);
            button.addEventListener("pointerleave", leave);
            button.addEventListener("pointercancel", leave);
            button.addEventListener("pointerdown", press);
            button.addEventListener("pointerup", release);
            button.addEventListener("pointerleave", release);
            cleanup.push(() => {
              button.removeEventListener("pointerenter", enter);
              button.removeEventListener("pointerleave", leave);
              button.removeEventListener("pointercancel", leave);
              button.removeEventListener("pointerdown", press);
              button.removeEventListener("pointerup", release);
              button.removeEventListener("pointerleave", release);
            });
          });
          cleanup.push(() => copySplit?.revert());
        }
      }

      if (motion.skillsMarquee) {
        const skills = document.querySelector<HTMLElement>("[data-motion-skills]");
        if (skills) {
          const tiles = Array.from(skills.querySelectorAll<HTMLElement>("[data-motion-skill-tile]"));
          const bars = Array.from(skills.querySelectorAll<HTMLElement>("[data-motion-equalizer] i"));
          const soundToggle = skills.querySelector<HTMLButtonElement>("[data-motion-sound-toggle]");
          if (tiles.length) {
            gsap.from(tiles, { immediateRender: false, scale: 0.4, y: 24, rotation: () => gsap.utils.random(-10, 10), duration: 0.7, stagger: { each: 0.035, from: "center", grid: "auto" }, ease: "back.out(2.2)", scrollTrigger: { trigger: skills, start: "top 72%", toggleActions: "play none none reverse" } });
            tiles.forEach((tile) => {
              const icon = tile.querySelector<HTMLElement>(".skill-card-v2__icon");
              const enter = () => icon && gsap.to(icon, { y: -5, rotation: -7, scale: 1.14, duration: 0.5, ease: "back.out(3)", overwrite: "auto" });
              const leave = () => icon && gsap.to(icon, { y: 0, rotation: 0, scale: 1, duration: 0.35, ease: "power3.out", overwrite: "auto" });
              tile.addEventListener("pointerenter", enter);
              tile.addEventListener("pointerleave", leave);
              cleanup.push(() => { tile.removeEventListener("pointerenter", enter); tile.removeEventListener("pointerleave", leave); });
            });
          }
          if (bars.length) {
            const equalizer = gsap.to(bars, { scaleY: () => gsap.utils.random(0.25, 1), duration: 0.32, repeat: -1, repeatRefresh: true, yoyo: true, stagger: 0.07, ease: "sine.inOut" });
            const syncEqualizer = () => soundToggle?.getAttribute("aria-pressed") === "false" ? equalizer.pause() : equalizer.play();
            soundToggle?.addEventListener("click", syncEqualizer);
            cleanup.push(() => soundToggle?.removeEventListener("click", syncEqualizer));
          }
        }
      }


      if (motion.experienceTimeline) {
        const experience = document.querySelector<HTMLElement>("[data-motion-experience]");
        const timeline = experience?.querySelector<HTMLElement>("[data-motion-experience-timeline]");
        if (experience && timeline) {
          const items = Array.from(experience.querySelectorAll<HTMLElement>("[data-motion-experience-item]"));
          items.forEach((item) => {
            const point = item.querySelector<HTMLElement>(".experience-timeline-item__point");
            const bullets = item.querySelectorAll<HTMLElement>("[data-motion-experience-bullets] li");
            const tags = item.querySelectorAll<HTMLElement>("[data-motion-experience-tags] span");
            const timeline = gsap.timeline({ scrollTrigger: { trigger: item, start: "top 68%", toggleActions: "play none none reverse" } });
            if (point) timeline.from(point, { immediateRender: false, scale: 0, duration: 0.5, ease: "back.out(3.4)" });
            timeline.from(bullets, { immediateRender: false, x: -18, opacity: 0, duration: 0.45, stagger: 0.09, ease: "power3.out" }, "<0.1");
            timeline.from(tags, { immediateRender: false, scale: 0.6, opacity: 0, duration: 0.4, stagger: 0.06, ease: "back.out(2)" }, "<");
          });
        }
      }

      if (motion.educationFan) {
        const education = document.querySelector<HTMLElement>("[data-motion-education]");
        const cards = education ? Array.from(education.querySelectorAll<HTMLElement>("[data-motion-education-card]")) : [];
        if (education && cards.length) gsap.from(cards, { immediateRender: false, y: 90, rotationX: (index) => [-5, 0, 5][index % 3], transformOrigin: "50% 100%", transformPerspective: 800, duration: 1.1, stagger: 0.14, ease: "back.out(1.5)", scrollTrigger: { trigger: education, start: "top 72%", toggleActions: "play none none reverse" } });
      }

      if (motion.contactMotion) {
        const contact = document.querySelector<HTMLElement>("[data-motion-contact]");
        if (contact) {
          const fields = contact.querySelectorAll<HTMLElement>("[data-motion-contact-field]");
          if (fields.length) gsap.from(fields, { immediateRender: false, y: 34, opacity: 0, duration: 0.65, stagger: 0.1, ease: "power4.out", scrollTrigger: { trigger: contact, start: "top 75%", toggleActions: "play none none reverse" } });
        }
      }

      if (motion.footerReveal) {
        const footer = document.querySelector<HTMLElement>("[data-motion-footer]");
        const footerInner = footer?.querySelector<HTMLElement>("[data-motion-footer-inner]");
        const footerName = footer?.querySelector<HTMLElement>("[data-motion-footer-name]");
        const backToTop = footer?.querySelector<HTMLElement>("[data-motion-back-to-top]");
        const ring = footer?.querySelector<SVGCircleElement>("[data-motion-back-to-top-ring]");
        /*
         * Fixed pixel travel, not yPercent. The footer is `overflow: hidden`
         * and yPercent is relative to the inner block's own height, so on
         * taller footers the parallax lifted the brand row (logo + name)
         * clean past the footer's top edge and the border sliced through it.
         * A constant offset stays within the padding reserved for it below,
         * at any viewport size, while keeping the same parallax feel.
         */
        if (footer && footerInner) gsap.from(footerInner, { y: -FOOTER_PARALLAX_PX, ease: "none", scrollTrigger: { trigger: footer, start: "top bottom", end: "bottom bottom", scrub: true } });
        if (footerName) gsap.from(footerName, { immediateRender: false, yPercent: 118, duration: 1, ease: "power4.out", scrollTrigger: { trigger: footer, start: "top 80%", toggleActions: "play none none reverse" } });
        if (backToTop && ring) {
          gsap.set(ring, { strokeDasharray: 1, strokeDashoffset: 1 });
          ScrollTrigger.create({ start: 0, end: "max", onUpdate: (self) => gsap.set(ring, { strokeDashoffset: 1 - self.progress }) });
          ScrollTrigger.create({ start: 500, onEnter: () => gsap.fromTo(backToTop, { scale: 0 }, { scale: 1, duration: 0.5, ease: "back.out(2.4)" }), onLeaveBack: () => gsap.to(backToTop, { scale: 0, duration: 0.25 }) });
        }
        const whatsappRings = footer?.querySelectorAll<HTMLElement>(".whatsapp-pulse");
        if (whatsappRings?.length) gsap.to(whatsappRings, { scale: 2.1, opacity: 0, duration: 2, repeat: -1, stagger: 0.75, ease: "power2.out" });
      }

      /*
       * Sticky offsets and the stack's scroll distance are measured, so they
       * have to be re-measured after late layout shifts. Resize is debounced
       * because ScrollTrigger.refresh() is expensive and fires continuously
       * while a window is being dragged.
       */
      const refresh = () => ScrollTrigger.refresh();
      let resizeTimer: number | undefined;
      const onResize = () => {
        window.clearTimeout(resizeTimer);
        resizeTimer = window.setTimeout(refresh, 180);
    };

    void document.fonts?.ready.then(refresh).catch(() => undefined);
    window.addEventListener("load", refresh, { once: true });
    window.addEventListener("resize", onResize, { passive: true });
    cleanup.push(() => {
      window.clearTimeout(resizeTimer);
      window.removeEventListener("resize", onResize);
    });

    };

    void setup();

    return () => {
      disposed = true;
      cleanup.forEach((fn) => fn());
    };
  }, [enhancedMotionEnabled]);

  return (
    <>
      {children}
      <div className="motion-section-glow" data-motion-section-glow aria-hidden="true" />
    </>
  );
}
