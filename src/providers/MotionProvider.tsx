"use client";

import { useGSAP } from "@gsap/react";
import type { ReactNode } from "react";
import { motion } from "@/config/motion";
import { getGsap } from "@/lib/motion/gsap";

export default function MotionProvider({ children }: { children: ReactNode }) {
  useGSAP(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;

    const { gsap, ScrollTrigger } = getGsap();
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
