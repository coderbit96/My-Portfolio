"use client";

import { useEffect } from "react";

/**
 * Keeps in-page section links out of the address bar.
 *
 * The section links are real anchors (`href="#skills"`, `href="/#skills"`)
 * because that is what crawlers, "open in new tab" and no-JS visitors need.
 * The cost is that a normal click makes the browser append the fragment, so
 * the URL turns into `joydip-ghosh.vercel.app/#home` and then keeps whichever section
 * was clicked last.
 *
 * This listener scrolls to the target itself and leaves the visible URL as
 * the clean canonical path. It is deliberately document-level rather than
 * per-component: the same links are rendered by the navbar, the mobile menu,
 * the footer and the hero buttons, and every one of them should behave the
 * same way.
 *
 * Deliberately NOT handled here, so normal browser behaviour is preserved:
 *   - modified clicks (ctrl/cmd/shift/alt) and non-primary buttons, which
 *     open a new tab or window
 *   - links with `target` set
 *   - anything already handled by another listener (`defaultPrevented`),
 *     which is how MotionProvider's GSAP scroll keeps priority on desktop
 *   - a bare "#" or a fragment with no matching element on the page
 */

/** Matches the offset Lenis uses for anchors, so both paths land alike. */
const SCROLL_OFFSET = 88;

function sectionIdFromHref(href: string | null): string | null {
  if (!href) return null;

  // Accept "#id" and "/#id" — the footer renders the second form.
  const match = /^\/?#(.+)$/.exec(href);
  if (!match) return null;

  const id = match[1].trim();
  return id ? id : null;
}

export default function CleanAnchorProvider() {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      // Let the browser own new-tab/new-window clicks.
      if (event.defaultPrevented) return;
      if (event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

      const anchor = (event.target as Element | null)?.closest?.("a");
      if (!anchor) return;
      if (anchor.hasAttribute("target")) return;
      if (anchor.hasAttribute("download")) return;

      const id = sectionIdFromHref(anchor.getAttribute("href"));
      if (!id) return;

      const target = document.getElementById(id);
      if (!target) return;

      event.preventDefault();

      const top = target.getBoundingClientRect().top + window.scrollY - SCROLL_OFFSET;
      window.scrollTo({
        top: Math.max(0, top),
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"
      });

      // Move keyboard focus with the scroll, which the browser would
      // normally do for a fragment navigation. `preventScroll` stops it
      // from fighting the smooth scroll above.
      if (target instanceof HTMLElement) {
        const hadTabIndex = target.hasAttribute("tabindex");
        if (!hadTabIndex) target.setAttribute("tabindex", "-1");
        target.focus({ preventScroll: true });
        if (!hadTabIndex) target.removeAttribute("tabindex");
      }
    };

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  useEffect(() => {
    /*
     * A visitor can still arrive at `/#home` from an old link or a shared
     * URL. Scroll to that section as the fragment asks, then drop it from
     * the address bar with replaceState so it neither shows nor adds a
     * history entry.
     */
    const { hash } = window.location;
    const id = sectionIdFromHref(hash);
    if (!id) return;

    const target = document.getElementById(id);
    const url = window.location.pathname + window.location.search;

    if (!target) {
      window.history.replaceState(null, "", url);
      return;
    }

    // One frame later: the browser has done its own fragment jump by then,
    // so this lands on the final position rather than being overridden.
    const frame = window.requestAnimationFrame(() => {
      const top = target.getBoundingClientRect().top + window.scrollY - SCROLL_OFFSET;
      window.scrollTo({ top: Math.max(0, top), behavior: "auto" });
      window.history.replaceState(null, "", url);
    });

    return () => window.cancelAnimationFrame(frame);
  }, []);

  return null;
}
