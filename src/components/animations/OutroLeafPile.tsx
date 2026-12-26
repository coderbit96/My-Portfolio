"use client";

import { useEffect, useRef } from "react";
import useReducedMotion from "@/hooks/useReducedMotion";

export default function OutroLeafPile() {
  const hostRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const host = hostRef.current;
    const outro = host?.closest(".ty-root");
    if (!host || !outro) return;
    const spacer = outro.previousElementSibling;
    if (!spacer) return;
    let near = false;
    let visible = false;
    let generation = 0;
    let pile: ReturnType<typeof import("@/lib/leafPile").mountLeafPile> | undefined;

    const sync = () => pile?.setActive(visible && !document.hidden);
    const prepare = new IntersectionObserver(([entry]) => {
      if (near === entry.isIntersecting) return;
      near = entry.isIntersecting;
      const current = ++generation;
      if (!near) {
        pile?.destroy();
        pile = undefined;
        return;
      }
      void import("@/lib/leafPile").then(({ mountLeafPile }) => {
        if (current !== generation || !near) return;
        pile = mountLeafPile(host, { layers: 6 });
        sync();
      }).catch(() => {
        // Canvas is decorative.
      });
    }, { rootMargin: "600px 0px" });
    const visibility = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting && entry.intersectionRect.height > 0;
      sync();
    }, { threshold: [0, 0.01] });
    prepare.observe(spacer);
    visibility.observe(host);
    document.addEventListener("visibilitychange", sync);
    return () => {
      ++generation;
      prepare.disconnect();
      visibility.disconnect();
      document.removeEventListener("visibilitychange", sync);
      pile?.destroy();
    };
  }, [reducedMotion]);

  return <div ref={hostRef} className="ty-leaf-pile" aria-hidden="true" />;
}
