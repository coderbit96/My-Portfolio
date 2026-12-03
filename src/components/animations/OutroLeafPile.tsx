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
    let disposed = false;
    let generation = 0;
    let active = false;
    let pile: { destroy: () => void } | undefined;
    const sync = () => {
      const nextActive = outro.getAttribute("data-state") === "full" && !document.hidden;
      if (nextActive === active) return;
      active = nextActive;
      const current = ++generation;
      pile?.destroy();
      pile = undefined;
      if (!active) return;
      void import("@/lib/leafPile").then(({ mountLeafPile }) => {
        if (disposed || current !== generation) return;
        pile = mountLeafPile(host, { layers: 6 });
      }).catch(() => {
        // The closing message remains usable if canvas is unavailable.
      });
    };
    const observer = new MutationObserver(sync);
    observer.observe(outro, { attributes: true, attributeFilter: ["data-state"] });
    document.addEventListener("visibilitychange", sync);
    sync();
    return () => {
      disposed = true;
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
      pile?.destroy();
    };
  }, [reducedMotion]);

  return <div ref={hostRef} className="ty-leaf-pile" aria-hidden="true" />;
}
