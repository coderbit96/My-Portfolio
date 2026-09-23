"use client";

import { useEffect, useRef, useState } from "react";
import useReducedMotion from "@/hooks/useReducedMotion";
import useDesktopMotion from "@/hooks/useDesktopMotion";

/**
 * Vanta.js BIRDS background for the Hero section only. Renders a plain div
 * that Vanta mounts a Three.js canvas into; both are dynamically imported
 * inside this effect so nothing WebGL/Three-related ever runs during SSR
 * or bloats the initial bundle for the rest of the site.
 *
 * The canvas is purely decorative: `aria-hidden`, `pointer-events-none`,
 * and layered at z-index 0 so it never intercepts clicks/hover/scroll and
 * never sits above Hero text, images, or buttons (all of which already use
 * z-index 1+ via `.hero-v2 .section-shell`).
 *
 * Restricted to pointer-fine desktop viewports: the flock is a full-screen
 * Three.js scene, and on a phone it was the single largest cost on the page
 * (a WebGL context plus thousands of simulated birds, competing with the
 * hero image for both bandwidth and main-thread time). Also skipped when the
 * user prefers reduced motion.
 */
export default function HeroBirdsBackground() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const effectRef = useRef<{ destroy: () => void } | null>(null);
  const shouldReduceMotion = useReducedMotion();
  const desktopMotionEnabled = useDesktopMotion();
  const [isLightTheme, setIsLightTheme] = useState(false);
  const [portalReady, setPortalReady] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    const updateTheme = () => setIsLightTheme(root.dataset.theme === "light");
    const observer = new MutationObserver(updateTheme);

    updateTheme();
    observer.observe(root, { attributes: true, attributeFilter: ["data-theme"] });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const startBirds = () => setPortalReady(true);
    window.addEventListener("portfolio:hero-ready", startBirds, { once: true });

    return () => window.removeEventListener("portfolio:hero-ready", startBirds);
  }, []);

  useEffect(() => {
    if (shouldReduceMotion || !desktopMotionEnabled || !portalReady) return undefined;

    const container = containerRef.current;
    if (!container) return undefined;

    let cancelled = false;

    const initializeVanta = async () => {
      const [THREE, { default: BIRDS }] = await Promise.all([
        import("three"),
        import("vanta/dist/vanta.birds.min")
      ]);

      // Guards against React Strict Mode's dev-only double-invoke and any
      // race where the component unmounted before the dynamic import
      // resolved: never create a second instance, never mount into a
      // detached container.
      if (cancelled || !containerRef.current || effectRef.current) return;

      // Vanta's bundled code expects a plain, writable THREE namespace
      // object (its historical UMD/CDN-global usage pattern) rather than a
      // live ES module namespace object, so pass a shallow copy.
      const THREE_NAMESPACE = { ...THREE };

      effectRef.current = BIRDS({
        el: containerRef.current,
        THREE: THREE_NAMESPACE,
        mouseControls: true,
        touchControls: true,
        gyroControls: false,
        backgroundColor: isLightTheme ? 0xf2f5f9 : 0x080b10,
        backgroundAlpha: isLightTheme ? 0 : 1,
        color1: 0x8a422b,
        color2: 0xb45b39,
        colorMode: "lerp",
        // Vanta treats this as an exponent: 5 renders 2^(5 * 2) = 1,024
        // birds, a quarter of the previous 4,096 with no visible loss of
        // density, and markedly less GPU and main-thread work per frame.
        quantity: 5,
        birdSize: 0.8,
        wingSpan: 25,
        speedLimit: 3,
        separation: 35,
        alignment: 25,
        cohesion: 20,
        scaleMobile: 0.75
      });
    };

    void initializeVanta();

    return () => {
      cancelled = true;
      effectRef.current?.destroy();
      effectRef.current = null;
    };
  }, [desktopMotionEnabled, isLightTheme, portalReady, shouldReduceMotion]);

  if (shouldReduceMotion || !desktopMotionEnabled) return null;

  return (
    <div
      ref={containerRef}
      className="hero-birds-canvas"
      aria-hidden="true"
    />
  );
}
