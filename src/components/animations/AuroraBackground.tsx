"use client";

import { useEffect, useRef } from "react";
import useDesktopMotion from "@/hooks/useDesktopMotion";

/** Matches the scroll range the orbs drift across. */
const PAGE_SCROLL_RANGE = 1800;
const ORB_SHIFT = { blue: -42, cyan: 30, lime: -22 } as const;

/**
 * Page-scroll-linked ambience for the whole portfolio.
 *
 * Drives the parallax by writing three CSS custom properties from one
 * rAF-coalesced scroll listener, rather than through Framer Motion's
 * `useScroll`/`useTransform`. This component renders above the fold on every
 * page, and binding it to the animation library made framer-motion part of
 * the critical path for what amounts to three translateY values.
 *
 * The parallax stays desktop-only, exactly as before: on touch and
 * reduced-motion the orbs render at their resting offsets and no scroll
 * listener is attached at all.
 */
export default function AuroraBackground() {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const desktopMotionEnabled = useDesktopMotion();

  useEffect(() => {
    const root = rootRef.current;
    if (!root || !desktopMotionEnabled) return undefined;

    let frame = 0;

    const update = () => {
      frame = 0;
      const progress = Math.min(1, Math.max(0, window.scrollY / PAGE_SCROLL_RANGE));
      root.style.setProperty("--aurora-blue-y", `${ORB_SHIFT.blue * progress}px`);
      root.style.setProperty("--aurora-cyan-y", `${ORB_SHIFT.cyan * progress}px`);
      root.style.setProperty("--aurora-lime-y", `${ORB_SHIFT.lime * progress}px`);
    };

    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      // Reset so the orbs do not keep a stale offset if motion is disabled.
      root.style.removeProperty("--aurora-blue-y");
      root.style.removeProperty("--aurora-cyan-y");
      root.style.removeProperty("--aurora-lime-y");
    };
  }, [desktopMotionEnabled]);

  return (
    <div className="cosmic-aurora" ref={rootRef} aria-hidden="true">
      <span className="cosmic-aurora__orb cosmic-aurora__orb--blue" />
      <span className="cosmic-aurora__orb cosmic-aurora__orb--cyan" />
      <span className="cosmic-aurora__orb cosmic-aurora__orb--lime" />
      <span className="cosmic-aurora__chakra" />
    </div>
  );
}
