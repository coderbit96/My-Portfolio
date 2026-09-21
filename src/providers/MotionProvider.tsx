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
