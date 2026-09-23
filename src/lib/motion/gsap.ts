"use client";

import type gsapType from "gsap";
import type { ScrollTrigger as ScrollTriggerType } from "gsap/ScrollTrigger";
import type { SplitText as SplitTextType } from "gsap/SplitText";

type GsapBundle = {
  gsap: typeof gsapType;
  ScrollTrigger: typeof ScrollTriggerType;
  SplitText: typeof SplitTextType;
};

let bundle: GsapBundle | null = null;
let pending: Promise<GsapBundle> | null = null;

/**
 * Loads GSAP and its plugins on demand.
 *
 * GSAP plus ScrollTrigger, ScrollToPlugin and SplitText is a sizeable
 * dependency, and every consumer of it is desktop-only. Importing it
 * statically from a top-level provider meant phones downloaded, parsed and
 * evaluated all of it to then skip every animation. Callers await this
 * instead, so the bytes are only fetched where they are actually used.
 */
export async function loadGsap(): Promise<GsapBundle> {
  if (bundle) return bundle;
  if (pending) return pending;

  pending = (async () => {
    const [{ default: gsap }, { ScrollTrigger }, { ScrollToPlugin }, { SplitText }] = await Promise.all([
      import("gsap"),
      import("gsap/ScrollTrigger"),
      import("gsap/ScrollToPlugin"),
      import("gsap/SplitText")
    ]);

    gsap.registerPlugin(ScrollTrigger, ScrollToPlugin, SplitText);
    ScrollTrigger.config({ ignoreMobileResize: true });

    bundle = { gsap, ScrollTrigger, SplitText };
    return bundle;
  })();

  return pending;
}

/**
 * Synchronous accessor for code that runs after `loadGsap()` has resolved.
 * Returns null before the bundle is ready so callers can bail out rather
 * than crash.
 */
export function peekGsap(): GsapBundle | null {
  return bundle;
}
