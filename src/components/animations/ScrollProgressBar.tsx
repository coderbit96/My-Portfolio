"use client";

import { useEffect, useRef } from "react";

/**
 * A direct 1:1 readout of scroll position, not an autonomous animation, so it
 * stays enabled even under prefers-reduced-motion (that preference disables
 * animated transitions, not raw scroll-linked transforms like this scaleX).
 *
 * Written against the platform rather than Framer Motion's `useScroll`. The
 * bar is one of the few things that renders above the fold, and pulling the
 * animation library in for a single `scaleX` made it part of the critical
 * path on every page load. Browsers with animation-timeline do this entirely
 * off the main thread; the rest fall back to a passive rAF-coalesced
 * listener, which is what Framer was doing internally anyway.
 */
export default function ScrollProgressBar() {
  const barRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const bar = barRef.current;
    if (!bar) return undefined;

    // Native scroll-driven animation: no main-thread work at all.
    if (typeof CSS !== "undefined" && CSS.supports?.("animation-timeline: scroll()")) {
      bar.dataset.nativeTimeline = "true";
      return undefined;
    }

    let frame = 0;

    const update = () => {
      frame = 0;
      const doc = document.documentElement;
      const scrollable = doc.scrollHeight - doc.clientHeight;
      const progress = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
      bar.style.transform = `scaleX(${progress})`;
    };

    const onScroll = () => {
      // Coalesce to one write per frame; scroll fires far more often.
      if (frame) return;
      frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div
      ref={barRef}
      className="scroll-progress-bar fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-gradient-to-r from-brandBlue via-accentCyan to-accentPurple opacity-85"
      aria-hidden="true"
    />
  );
}
