"use client";

import { useEffect, useState } from "react";

const QUERY = "(prefers-reduced-motion: reduce)";

/**
 * Canonical reduced-motion check for the app. Every animation primitive goes
 * through this one hook, so a future in-app "reduce motion" toggle only needs
 * to change here.
 *
 * Implemented against `matchMedia` rather than re-exporting Framer Motion's
 * hook: this is imported by modules that are otherwise framework-free
 * (including ones that run above the fold), and routing them through
 * framer-motion dragged the whole animation library into their chunks.
 *
 * Starts `false` and resolves after mount so the server and client agree on
 * the first render — the same contract Framer's hook had.
 */
export default function useReducedMotion() {
  const [prefersReduced, setPrefersReduced] = useState(false);

  useEffect(() => {
    const query = window.matchMedia(QUERY);
    const update = () => setPrefersReduced(query.matches);

    update();
    query.addEventListener("change", update);

    return () => query.removeEventListener("change", update);
  }, []);

  return prefersReduced;
}
