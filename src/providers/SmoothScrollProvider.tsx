"use client";

import { ReactLenis, useLenis } from "lenis/react";
import { useEffect, useMemo, useState, type ReactNode } from "react";
import type { LenisOptions } from "lenis";
import { loadGsap } from "@/lib/motion/gsap";
import useDesktopMotion from "@/hooks/useDesktopMotion";

/** Drive scrolling and scroll animations on the same frame clock. */
function LenisScrollTriggerSync() {
  const lenis = useLenis();

  useEffect(() => {
    if (!lenis) return undefined;

    let disposed = false;
    let detach: (() => void) | undefined;

    // This component only renders on desktop (mobile falls back to native
    // scrolling below), so awaiting GSAP here never costs a phone anything.
    void loadGsap().then(({ gsap, ScrollTrigger }) => {
      if (disposed) return;

      const update = () => ScrollTrigger.update();
      const tick = (time: number) => lenis.raf(time * 1000);

      lenis.on("scroll", update);
      // Run Lenis before GSAP renders its scrub tweens for this frame.
      gsap.ticker.add(tick, false, true);
      gsap.ticker.lagSmoothing(0);
      ScrollTrigger.refresh();

      detach = () => {
        lenis.off("scroll", update);
        gsap.ticker.remove(tick);
      };
    });

    return () => {
      disposed = true;
      detach?.();
    };
  }, [lenis]);

  return null;
}

interface ScrollPreferences {
  mounted: boolean;
  isCompactViewport: boolean;
  prefersReducedMotion: boolean;
}

const initialScrollPreferences: ScrollPreferences = {
  mounted: false,
  isCompactViewport: true,
  prefersReducedMotion: true
};

export default function SmoothScrollProvider({ children }: { children: ReactNode }) {
  const [preferences, setPreferences] = useState<ScrollPreferences>(initialScrollPreferences);
  const enhancedMotionEnabled = useDesktopMotion();

  useEffect(() => {
    const compactViewportQuery = window.matchMedia("(max-width: 767px)");
    const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const updatePreferences = () => {
      setPreferences({
        mounted: true,
        isCompactViewport: compactViewportQuery.matches,
        prefersReducedMotion: reducedMotionQuery.matches
      });
    };

    updatePreferences();
    compactViewportQuery.addEventListener("change", updatePreferences);
    reducedMotionQuery.addEventListener("change", updatePreferences);

    return () => {
      compactViewportQuery.removeEventListener("change", updatePreferences);
      reducedMotionQuery.removeEventListener("change", updatePreferences);
    };
  }, []);

  const shouldUseNativeScroll =
    !preferences.mounted ||
    preferences.isCompactViewport ||
    preferences.prefersReducedMotion ||
    !enhancedMotionEnabled;

  useEffect(() => {
    if (!preferences.mounted) return undefined;

    document.documentElement.dataset.smoothScroll = preferences.prefersReducedMotion
      ? "reduced"
      : shouldUseNativeScroll
        ? "native"
        : "lenis";

    return () => {
      delete document.documentElement.dataset.smoothScroll;
    };
  }, [preferences.mounted, preferences.prefersReducedMotion, shouldUseNativeScroll]);

  const lenisOptions = useMemo<LenisOptions>(
    () => ({
      anchors: { offset: -88 },
      autoRaf: false,
      duration: 1.2,
      easing: (time: number) => Math.min(1, 1.001 - Math.pow(2, -10 * time)),
      gestureOrientation: "vertical",
      lerp: 0.075,
      orientation: "vertical",
      smoothWheel: true,
      stopInertiaOnNavigate: true,
      syncTouch: false,
      touchMultiplier: 1,
      wheelMultiplier: 0.92,
      allowNestedScroll: false,
      // Keep page scrolling under Lenis while the cursor is over ordinary
      // form fields. Excluding inputs/textareas here leaves their wheel
      // event to the root scroller, which Lenis has taken over, producing a
      // visible scroll dead zone in the contact form. Real nested scrollers
      // can opt in explicitly with `data-lenis-prevent`.
      prevent: (node) =>
        Boolean(
          node.closest("[data-lenis-prevent]") ||
            node.closest("[role='dialog']")
        )
    }),
    []
  );

  if (shouldUseNativeScroll) {
    return <>{children}</>;
  }

  return (
    <ReactLenis root key="desktop-lenis-scroll" options={lenisOptions}>
      <LenisScrollTriggerSync />
      {children}
    </ReactLenis>
  );
}
