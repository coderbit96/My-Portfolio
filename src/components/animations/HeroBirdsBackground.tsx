"use client";

import { useEffect, useRef, useState } from "react";
import { useTheme } from "@/providers/ThemeProvider";
import useReducedMotion from "@/hooks/useReducedMotion";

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
 * Uses a smaller flock and a lower render resolution on touch devices so the
 * effect remains visible on phones without paying the desktop rendering cost.
 *
 * Skipped entirely when the visitor prefers reduced motion.
 */

/*
 * Vanta's GPU flock uses 2^(quantity * 2) birds: 1,024 on desktop.
 * Touch devices use quantity 4 and a lower render resolution to limit
 * rendering cost. Vanta's mobile CPU fallback uses 6 * 2^quantity birds.
 */
const FLOCK = {
  touch: { quantity: 4, birdSize: 1.1, wingSpan: 20, speedLimit: 2.5, scale: 2 },
  desktop: { quantity: 5, birdSize: 0.8, wingSpan: 25, speedLimit: 3, scale: 1 }
} as const;
const BIRD_SIZES = [0.55, 0.8, 1, 1.25, 1.55] as const;
export default function HeroBirdsBackground() {
  const { theme } = useTheme();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const effectRef = useRef<{ destroy: () => void } | null>(null);
  const shouldReduceMotion = useReducedMotion();
  // Resolved after mount so server and client markup agree on first render.
  const [isTouch, setIsTouch] = useState(false);
  const [portalReady, setPortalReady] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(hover: none) and (pointer: coarse)");
    const update = () => setIsTouch(query.matches);

    update();
    query.addEventListener("change", update);

    return () => query.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    // The loader may have already handed off before this mounted (it renders
    // lazily), in which case the one-shot event is gone — hence the flag.
    if (document.documentElement.dataset.heroReady === "true") {
      setPortalReady(true);
      return undefined;
    }

    const startBirds = () => setPortalReady(true);
    window.addEventListener("portfolio:hero-ready", startBirds, { once: true });

    /*
     * Fail-safe: if the loader never runs at all — a visitor arriving with
     * it already dismissed, or any future change to that component — the
     * background should still appear rather than wait forever.
     */
    const fallback = window.setTimeout(() => setPortalReady(true), 4000);

    return () => {
      window.clearTimeout(fallback);
      window.removeEventListener("portfolio:hero-ready", startBirds);
    };
  }, []);

  useEffect(() => {
    if (!theme || shouldReduceMotion || !portalReady) return undefined;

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
      const flock = isTouch ? FLOCK.touch : FLOCK.desktop;

      const effect = BIRDS({
        el: containerRef.current,
        THREE: THREE_NAMESPACE,
        mouseControls: true,
        touchControls: true,
        gyroControls: false,
        backgroundColor: 0xfaf7ff,
        backgroundAlpha: 0,
        color1: theme === "dark" ? 0xa78bfa : 0x6d28d9,
        color2: theme === "dark" ? 0xfb7185 : 0xb91c3b,
        colorMode: "lerp",
        quantity: flock.quantity,
        birdSize: flock.birdSize,
        wingSpan: flock.wingSpan,
        speedLimit: flock.speedLimit,
        separation: 35,
        alignment: 25,
        cohesion: 20,
        /*
         * Vanta sets the renderer to `devicePixelRatio / scale` on every
         * resize, so this is the only way to cap resolution — assigning to
         * the renderer afterwards is simply overwritten.
         *
         * On a 3x phone the uncapped canvas is nine times the pixels of a
         * 1x one, for a soft out-of-focus background; that fill-rate cost
         * is the expensive part of this effect on mobile, and dividing it
         * down is invisible on a blurred flock. scaleMobile mirrors scale
         * because Vanta picks between them by viewport.
         */
        scale: flock.scale,
        scaleMobile: flock.scale
      });
      effectRef.current = effect;

      // Apply size once per bird, including its wing flap. Keep the original
      // simulation, flight speed and single GPU draw call unchanged.
      let mobileBirdIndex = 0;
      effect.scene?.traverse((object) => {
        if (!(object instanceof THREE.Mesh)) return;
        const geometry = object.geometry;
        const material = object.material;
        if (material instanceof THREE.ShaderMaterial && geometry.hasAttribute("birdVertex")) {
          const anchor = "newPosition += pos;";
          if (!material.vertexShader.includes(anchor)) return;
          const count = geometry.getAttribute("position").count;
          const sizes = new Float32Array(count);
          for (let vertex = 0; vertex < count; vertex++) {
            sizes[vertex] = BIRD_SIZES[(Math.floor(vertex / 9) * 7) % BIRD_SIZES.length];
          }
          geometry.setAttribute("birdScale", new THREE.BufferAttribute(sizes, 1));
          material.vertexShader = `attribute float birdScale;\n${material.vertexShader}`
            .replace(anchor, `newPosition *= birdScale;\n${anchor}`);
          material.needsUpdate = true;
        } else if (material instanceof THREE.MeshBasicMaterial && geometry.hasAttribute("color")) {
          // Vanta uses individual meshes for its mobile CPU fallback.
          object.scale.setScalar(BIRD_SIZES[(mobileBirdIndex++ * 7) % BIRD_SIZES.length]);
        }
      });
    };

    void initializeVanta().catch(() => {
      // WebGL can be unavailable even when canvas exists (for example in an
      // embedded browser or when hardware acceleration is disabled). Keep the
      // CSS hero background as a graceful fallback instead of surfacing an
      // unhandled initialization error.
      effectRef.current?.destroy();
      effectRef.current = null;
    });

    return () => {
      cancelled = true;
      effectRef.current?.destroy();
      effectRef.current = null;
    };
  }, [isTouch, portalReady, shouldReduceMotion, theme]);

  if (shouldReduceMotion) return null;

  return (
    <div
      ref={containerRef}
      className="hero-birds-canvas"
      aria-hidden="true"
    />
  );
}
