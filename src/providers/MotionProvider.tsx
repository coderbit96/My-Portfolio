"use client";

import { useGSAP } from "@gsap/react";
import type { ReactNode } from "react";
import { motion } from "@/config/motion";
import { getGsap } from "@/lib/motion/gsap";

export default function MotionProvider({ children }: { children: ReactNode }) {
  useGSAP(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;

    const { gsap, ScrollTrigger, SplitText } = getGsap();
    const cleanup: Array<() => void> = [];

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

    if (motion.cursor && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      const ring = document.querySelector<HTMLElement>("[data-motion-cursor-ring]");
      const dot = document.querySelector<HTMLElement>("[data-motion-cursor-dot]");
      const label = document.querySelector<HTMLElement>("[data-motion-cursor-label]");
      if (ring && dot && label) {
        document.documentElement.dataset.motionCursor = "true";
        const ringX = gsap.quickTo(ring, "x", { duration: 0.4, ease: "power3.out" });
        const ringY = gsap.quickTo(ring, "y", { duration: 0.4, ease: "power3.out" });
        const dotX = gsap.quickTo(dot, "x", { duration: 0.1, ease: "power2.out" });
        const dotY = gsap.quickTo(dot, "y", { duration: 0.1, ease: "power2.out" });
        const move = (event: PointerEvent) => {
          if (event.pointerType !== "mouse") return;
          ringX(event.clientX);
          ringY(event.clientY);
          dotX(event.clientX);
          dotY(event.clientY);
          gsap.to([ring, dot], { opacity: 1, duration: 0.3, overwrite: "auto" });
        };
        const over = (event: PointerEvent) => {
          const target = (event.target as HTMLElement | null)?.closest("[data-cursor], a, button");
          const view = target?.getAttribute("data-cursor") === "view";
          const link = Boolean(target);
          gsap.to(ring, { scale: view ? 2.5 : link ? 1.6 : 1, duration: 0.4, overwrite: "auto" });
          gsap.to(label, { opacity: view ? 1 : 0, duration: 0.3, overwrite: "auto" });
          gsap.to(dot, { scale: view ? 0 : 1, duration: 0.25, overwrite: "auto" });
        };
        const leave = () => gsap.to([ring, dot], { opacity: 0, duration: 0.25, overwrite: "auto" });
        window.addEventListener("pointermove", move, { passive: true });
        document.addEventListener("pointerover", over);
        document.documentElement.addEventListener("pointerleave", leave);
        cleanup.push(() => {
          window.removeEventListener("pointermove", move);
          document.removeEventListener("pointerover", over);
          document.documentElement.removeEventListener("pointerleave", leave);
          delete document.documentElement.dataset.motionCursor;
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

    if (motion.heroIntro) {
      const hero = document.querySelector<HTMLElement>("[data-motion-hero]");
      const heading = hero?.querySelector<HTMLElement>("[data-motion-hero-heading]");
      const lede = hero?.querySelector<HTMLElement>("[data-motion-hero-lede]");
      const actions = hero?.querySelector<HTMLElement>("[data-motion-hero-actions]");
      const socials = hero?.querySelector<HTMLElement>("[data-motion-hero-socials]");
      const photo = hero?.querySelector<HTMLElement>("[data-motion-hero-photo]");
      const photoImage = hero?.querySelector<HTMLElement>("[data-motion-hero-photo-image]");
      const chips = hero ? Array.from(hero.querySelectorAll<HTMLElement>(".hero-tech-card")) : [];
      const availability = hero?.querySelector<HTMLElement>(".availability-indicator");
      let split: InstanceType<typeof SplitText> | undefined;
      let played = false;

      const playHero = () => {
        if (played || !hero || !heading) return;
        played = true;
        split = new SplitText(heading, { type: "lines", mask: "lines", autoSplit: true });
        const timeline = gsap.timeline({ defaults: { overwrite: "auto" } });
        timeline.from(split.lines, { yPercent: 118, rotation: 3, transformOrigin: "0% 100%", duration: 1.15, stagger: 0.13, ease: "power4.out" });
        if (lede) timeline.from(lede, { y: 22, opacity: 0, duration: 0.7, ease: "power4.out" }, "<0.15");
        if (actions) timeline.from(actions, { y: 18, opacity: 0, duration: 0.6, ease: "power4.out" }, "<0.08");
        if (socials) timeline.from(socials.children, { y: 14, opacity: 0, duration: 0.5, stagger: 0.07, ease: "power4.out" }, "<0.1");
        if (photo) timeline.from(photo, { clipPath: "inset(100% 0 0 0 round 1.5rem)", duration: 1.3, ease: "power4.inOut" }, "<0.05");
        if (photoImage) timeline.from(photoImage, { scale: 1.35, duration: 1.7, ease: "power4.out" }, "<");
        if (chips.length) timeline.from(chips, { scale: 0, duration: 0.6, stagger: 0.09, ease: "back.out(2.4)" }, "<0.2");
        if (availability) {
          gsap.to(availability, { scale: 3.4, opacity: 0, duration: 1.6, repeat: -1, ease: "power2.out" });
        }
      };

      const ready = () => void document.fonts?.ready.then(playHero).catch(playHero);
      window.addEventListener("portfolio:hero-ready", ready, { once: true });
      const fallback = window.setTimeout(ready, 4200);
      cleanup.push(() => {
        window.removeEventListener("portfolio:hero-ready", ready);
        window.clearTimeout(fallback);
        split?.revert();
      });
    }

    if (motion.aboutScrub) {
      const about = document.querySelector<HTMLElement>("[data-motion-about]");
      if (about) {
        const eyebrow = about.querySelector<HTMLElement>("[data-motion-about-eyebrow]");
        const heading = about.querySelector<HTMLElement>("[data-motion-about-heading]");
        const copy = about.querySelector<HTMLElement>("[data-motion-about-copy]");
        const features = Array.from(about.querySelectorAll<HTMLElement>("[data-motion-about-feature]"));
        let copySplit: InstanceType<typeof SplitText> | undefined;
        if (eyebrow) gsap.from(eyebrow, { scaleX: 0, transformOrigin: "50% 50%", duration: 1, ease: "power4.inOut", scrollTrigger: { trigger: eyebrow, start: "top 86%", toggleActions: "play none none reset" } });
        if (heading) {
          const headingSplit = new SplitText(heading, { type: "lines", mask: "lines", autoSplit: true });
          cleanup.push(() => headingSplit.revert());
          gsap.from(headingSplit.lines, { yPercent: 118, duration: 0.95, stagger: 0.11, ease: "power4.out", scrollTrigger: { trigger: heading, start: "top 86%", toggleActions: "play none none reset" } });
        }
        if (copy) {
          copySplit = new SplitText(copy, { type: "words" });
          gsap.fromTo(copySplit.words, { opacity: 0.14 }, { opacity: 1, duration: 1, stagger: 0.035, ease: "none", scrollTrigger: { trigger: copy, start: "top 82%", end: "bottom 52%", scrub: 0.6 } });
        }
        if (features.length) gsap.from(features, { y: 40, opacity: 0, duration: 0.7, stagger: 0.12, ease: "power4.out", scrollTrigger: { trigger: about, start: "top 72%", toggleActions: "play none none reset" } });
        cleanup.push(() => copySplit?.revert());
      }
    }

    if (motion.skillsMarquee) {
      const skills = document.querySelector<HTMLElement>("[data-motion-skills]");
      if (skills) {
        const tiles = Array.from(skills.querySelectorAll<HTMLElement>("[data-motion-skill-tile]"));
        const tracks = Array.from(skills.querySelectorAll<HTMLElement>(".motion-skills-marquee__track"));
        const bars = Array.from(skills.querySelectorAll<HTMLElement>("[data-motion-equalizer] i"));
        const soundToggle = skills.querySelector<HTMLButtonElement>("[data-motion-sound-toggle]");
        if (tiles.length) {
          gsap.from(tiles, { scale: 0.4, y: 24, rotation: () => gsap.utils.random(-10, 10), duration: 0.7, stagger: { each: 0.035, from: "center", grid: "auto" }, ease: "back.out(2.2)", scrollTrigger: { trigger: skills, start: "top 72%", toggleActions: "play none none reset" } });
          tiles.forEach((tile) => {
            const icon = tile.querySelector<HTMLElement>(".skill-card-v2__icon");
            const enter = () => icon && gsap.to(icon, { y: -5, rotation: -7, scale: 1.14, duration: 0.5, ease: "back.out(3)", overwrite: "auto" });
            const leave = () => icon && gsap.to(icon, { y: 0, rotation: 0, scale: 1, duration: 0.35, ease: "power3.out", overwrite: "auto" });
            tile.addEventListener("pointerenter", enter);
            tile.addEventListener("pointerleave", leave);
            cleanup.push(() => { tile.removeEventListener("pointerenter", enter); tile.removeEventListener("pointerleave", leave); });
          });
        }
        tracks.forEach((track, index) => gsap.to(track, { xPercent: index ? 10 : -10, duration: 18, repeat: -1, yoyo: true, ease: "none" }));
        if (bars.length) {
          const equalizer = gsap.to(bars, { scaleY: () => gsap.utils.random(0.25, 1), duration: 0.32, repeat: -1, repeatRefresh: true, yoyo: true, stagger: 0.07, ease: "sine.inOut" });
          const syncEqualizer = () => soundToggle?.getAttribute("aria-pressed") === "false" ? equalizer.pause() : equalizer.play();
          soundToggle?.addEventListener("click", syncEqualizer);
          cleanup.push(() => soundToggle?.removeEventListener("click", syncEqualizer));
        }
      }
    }

    if (motion.projectsStack) {
      const projectCards = Array.from(document.querySelectorAll<HTMLElement>("[data-motion-project-card]"));
      projectCards.forEach((card) => {
        const image = card.querySelector<HTMLElement>("[data-motion-project-image]");
        const actions = card.querySelector<HTMLElement>("[data-motion-project-actions]");
        if (image) {
          gsap.from(image, { clipPath: "inset(100% 0 0 0)", duration: 1.1, ease: "power4.inOut", scrollTrigger: { trigger: card, start: "top 82%", toggleActions: "play none none reset" } });
          const imageElement = image.querySelector<HTMLElement>(".showcase-card__image");
          const enter = () => imageElement && gsap.to(imageElement, { scale: 1.07, duration: 0.5, ease: "power3.out", overwrite: "auto" });
          const leave = () => imageElement && gsap.to(imageElement, { scale: 1, duration: 0.45, ease: "power3.out", overwrite: "auto" });
          card.addEventListener("pointerenter", enter);
          card.addEventListener("pointerleave", leave);
          cleanup.push(() => { card.removeEventListener("pointerenter", enter); card.removeEventListener("pointerleave", leave); });
        }
        if (actions) {
          const wave = () => gsap.from(actions.children, { y: 9, duration: 0.45, stagger: 0.05, ease: "back.out(3)", overwrite: "auto" });
          card.addEventListener("pointerenter", wave);
          cleanup.push(() => card.removeEventListener("pointerenter", wave));
        }
      });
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
          const timeline = gsap.timeline({ scrollTrigger: { trigger: item, start: "top 68%", toggleActions: "play none none reset" } });
          if (point) timeline.from(point, { scale: 0, duration: 0.5, ease: "back.out(3.4)" });
          timeline.from(bullets, { x: -18, opacity: 0, duration: 0.45, stagger: 0.09, ease: "power3.out" }, "<0.1");
          timeline.from(tags, { scale: 0.6, opacity: 0, duration: 0.4, stagger: 0.06, ease: "back.out(2)" }, "<");
        });
      }
    }

    if (motion.educationFan) {
      const education = document.querySelector<HTMLElement>("[data-motion-education]");
      const cards = education ? Array.from(education.querySelectorAll<HTMLElement>("[data-motion-education-card]")) : [];
      if (education && cards.length) gsap.from(cards, { y: 90, rotationX: (index) => [-5, 0, 5][index % 3], transformOrigin: "50% 100%", transformPerspective: 800, duration: 1.1, stagger: 0.14, ease: "back.out(1.5)", scrollTrigger: { trigger: education, start: "top 72%", toggleActions: "play none none reset" } });
    }

    if (motion.contactMotion) {
      const contact = document.querySelector<HTMLElement>("[data-motion-contact]");
      if (contact) {
        const fields = contact.querySelectorAll<HTMLElement>("[data-motion-contact-field]");
        if (fields.length) gsap.from(fields, { y: 34, opacity: 0, duration: 0.65, stagger: 0.1, ease: "power4.out", scrollTrigger: { trigger: contact, start: "top 75%", toggleActions: "play none none reset" } });
      }
    }

    if (motion.footerReveal) {
      const footer = document.querySelector<HTMLElement>("[data-motion-footer]");
      const footerInner = footer?.querySelector<HTMLElement>("[data-motion-footer-inner]");
      const footerName = footer?.querySelector<HTMLElement>("[data-motion-footer-name]");
      const backToTop = footer?.querySelector<HTMLElement>("[data-motion-back-to-top]");
      const ring = footer?.querySelector<SVGCircleElement>("[data-motion-back-to-top-ring]");
      if (footer && footerInner) gsap.from(footerInner, { yPercent: -26, ease: "none", scrollTrigger: { trigger: footer, start: "top bottom", end: "bottom bottom", scrub: true } });
      if (footerName) gsap.from(footerName, { yPercent: 118, duration: 1, ease: "power4.out", scrollTrigger: { trigger: footer, start: "top 80%", toggleActions: "play none none reset" } });
      if (backToTop && ring) {
        gsap.set(ring, { strokeDasharray: 1, strokeDashoffset: 1 });
        ScrollTrigger.create({ start: 0, end: "max", onUpdate: (self) => gsap.set(ring, { strokeDashoffset: 1 - self.progress }) });
        ScrollTrigger.create({ start: 500, onEnter: () => gsap.fromTo(backToTop, { scale: 0 }, { scale: 1, duration: 0.5, ease: "back.out(2.4)" }), onLeaveBack: () => gsap.to(backToTop, { scale: 0, duration: 0.25 }) });
      }
      const whatsappRings = footer?.querySelectorAll<HTMLElement>(".whatsapp-pulse");
      if (whatsappRings?.length) gsap.to(whatsappRings, { scale: 2.1, opacity: 0, duration: 2, repeat: -1, stagger: 0.75, ease: "power2.out" });
    }

    const refresh = () => ScrollTrigger.refresh();
    void document.fonts?.ready.then(refresh).catch(() => undefined);
    window.addEventListener("load", refresh, { once: true });
    return () => cleanup.forEach((fn) => fn());
  });

  return (
    <>
      {children}
      <div className="motion-section-glow" data-motion-section-glow aria-hidden="true" />
      <div className="motion-cursor motion-cursor--ring" data-motion-cursor-ring aria-hidden="true"><span data-motion-cursor-label>View</span></div>
      <div className="motion-cursor motion-cursor--dot" data-motion-cursor-dot aria-hidden="true" />
    </>
  );
}
