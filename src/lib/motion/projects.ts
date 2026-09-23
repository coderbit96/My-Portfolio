"use client";

import { motion } from "@/config/motion";
import { loadGsap } from "@/lib/motion/gsap";

/**
 * One owner for project pins, transforms and cleanup, including breakpoint
 * changes.
 *
 * GSAP is fetched on demand, so this returns a disposer immediately and wires
 * the animation up once the bundle lands. Callers can treat the returned
 * function as ordinary synchronous cleanup.
 */
export function initProjectStack(section: HTMLElement) {
  if (!motion.projectsStack) return;
  const stackOrNull = section.querySelector<HTMLElement>("[data-motion-project-stack]");
  if (!stackOrNull) return;
  // Bound to a non-nullable local: the narrowing above does not carry into
  // the nested setup function below.
  const stack = stackOrNull;

  let disposed = false;
  let refreshFrame = 0;
  let teardown: (() => void) | undefined;

  void loadGsap().then(({ gsap, ScrollTrigger }) => {
    if (disposed) return;
    teardown = start(gsap, ScrollTrigger);
  });

  function start(
    gsap: Awaited<ReturnType<typeof loadGsap>>["gsap"],
    ScrollTrigger: Awaited<ReturnType<typeof loadGsap>>["ScrollTrigger"]
  ) {
    const refresh = () => {
      if (disposed) return;
      cancelAnimationFrame(refreshFrame);
      refreshFrame = requestAnimationFrame(() => ScrollTrigger.refresh());
    };

    const context = gsap.context(() => {
      const media = gsap.matchMedia();
      /*
       * Phones stack too. The floor is 360px wide / 480px tall so the very
       * smallest and shortest viewports still fall back to a plain list,
       * where a pinned card would leave no room to read it.
       */
      media.add("(min-width: 360px) and (min-height: 480px) and (prefers-reduced-motion: no-preference)", (matchContext) => {
        const cards = Array.from(stack.querySelectorAll<HTMLElement>("[data-motion-project-card]"));
        const slots = Array.from(stack.querySelectorAll<HTMLElement>(".showcase-card__slot"));
        const inners = cards.map((card) => card.querySelector<HTMLElement>("[data-motion-project-inner]")!);
        const dims = cards.map((card) => card.querySelector<HTMLElement>("[data-motion-project-dim]")!);
        if (!cards.length) return;

        stack.dataset.projectsPinned = "true";
        let baseTop = 80;
        let edgeStep = 8;
        let entryOffset = 70;
        const measure = () => {
          const nav = document.querySelector<HTMLElement>("[data-motion-nav]");
          const navTop = nav ? parseFloat(getComputedStyle(nav).marginTop) || 0 : 0;
          const compact = window.innerWidth < 768;
          entryOffset = window.innerWidth < 1024 ? 35 : 70;
          // Phones get a tighter gap under the nav so the card keeps more of
          // the short viewport for its own content.
          baseTop = Math.max(compact ? 56 : 72, (nav?.offsetHeight ?? 56) + navTop + (compact ? 12 : 24));
          // Total fan stays within 40px (24px on phones) however many
          // projects there are, so the deck never runs off a small screen.
          const fan = compact ? 24 : 40;
          edgeStep = Math.min(compact ? 4 : window.innerWidth < 1024 ? 5 : 8, fan / Math.max(1, cards.length - 1));
          const height = Math.max(...cards.map((card) => card.offsetHeight));
          stack.style.setProperty("--project-scroll-step", `${Math.max(height + 32, window.innerHeight - baseTop + 48)}px`);
        };
        measure();
        ScrollTrigger.addEventListener("refreshInit", measure);
        const pinTop = (index: number) => baseTop + index * edgeStep;

        // Animate the inside only: the article's transform belongs to its pin.
        const progress = cards.map(() => ({ value: 0 }));
        let renderPending = true;
        const requestRender = () => { renderPending = true; };
        gsap.set(inners, { transformOrigin: "50% 0%", scale: 1, y: 0 });
        gsap.set(dims, { opacity: 0 });
        const setScale = inners.map((inner) => gsap.quickSetter(inner, "scale"));
        const setY = inners.map((inner) => gsap.quickSetter(inner, "y", "px"));
        const setDim = dims.map((dim) => gsap.quickSetter(dim, "opacity"));
        const render = () => {
          if (!renderPending) return;
          renderPending = false;
          let depth = 0;
          for (let index = cards.length - 1; index >= 0; index -= 1) {
            const entry = index === 0 ? 1 : progress[index].value;
            setScale[index](1 - (1 - entry) * 0.03 - Math.min(depth, 3) * 0.015);
            setY[index]((1 - entry) * entryOffset);
            setDim[index](Math.min(depth, 3) * 0.08);
            depth += progress[index].value;
          }
        };

        // Batch all entry changes into one render per animation frame.
        gsap.ticker.add(render);

        const pins = cards.map((card, index) => ScrollTrigger.create({
          id: `projects-pin-${index}`,
          trigger: slots[index],
          start: () => `top top+=${pinTop(index)}`,
          endTrigger: stack,
          end: "bottom bottom",
          pin: card,
          pinSpacing: false,
          // The page uses native root scrolling (including the existing Lenis).
          // Fixed pins also avoid body overflow breaking CSS sticky positioning.
          pinType: "fixed",
          invalidateOnRefresh: true
        }));

        cards.forEach((card, index) => {
          if (index > 0) {
            gsap.fromTo(progress[index], { value: 0 }, {
              value: 1,
              ease: "none",
              onUpdate: requestRender,
              scrollTrigger: {
                id: `projects-entry-${index}`,
                trigger: slots[index],
                start: "top bottom",
                end: () => `top top+=${pinTop(index)}`,
                scrub: 0.25,
                invalidateOnRefresh: true,
                onRefresh: requestRender
              }
            });
          }

          const parallax = card.querySelector<HTMLElement>("[data-motion-project-parallax]");
          if (parallax) {
            const nextPin = pins[index + 1];
            gsap.fromTo(parallax, { yPercent: -8 }, {
              yPercent: 8,
              ease: "none",
              scrollTrigger: {
                trigger: slots[index],
                start: "top bottom",
                /*
                 * Run until the next card starts pinning. The last card has no
                 * next pin, so it ends with the stack instead — pointing it at
                 * its own pin would make start === end, a zero-length range
                 * that never plays.
                 */
                ...(nextPin
                  ? { end: () => nextPin.start }
                  : { endTrigger: stack, end: "bottom bottom" }),
                scrub: 0.25,
                invalidateOnRefresh: true
              }
            });
          }

          /*
           * Bring keyboard-focused cards back into view, including buried ones.
           * Guarded by :focus-visible because focusin also fires on click —
           * without it, clicking a CTA on a stacked card scrolls the page
           * backward out from under the pointer.
           */
          const focus = (event: FocusEvent) => {
            const target = event.target;
            if (!(target instanceof Element) || !target.matches(":focus-visible")) return;
            const pin = pins[index];
            if (window.scrollY > pin.start + 4) window.scrollTo({ top: pin.start, behavior: "instant" });
          };
          card.addEventListener("focusin", focus);
          matchContext.add(() => () => card.removeEventListener("focusin", focus));
        });
        render();
        refresh();
        return () => {
          gsap.ticker.remove(render);
          ScrollTrigger.removeEventListener("refreshInit", measure);
          delete stack.dataset.projectsPinned;
          stack.style.removeProperty("--project-scroll-step");
        };
      });

      // Preserve existing project hover behavior without sharing pin transforms.
      media.add("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)", (hoverContext) => {
        const removeListeners: Array<() => void> = [];
        stack.querySelectorAll<HTMLElement>("[data-motion-project-card]").forEach((card) => {
          const parallax = card.querySelector<HTMLElement>("[data-motion-project-parallax]");
          const wave = card.querySelectorAll(".showcase-card__tech li, .showcase-card__link");
          const enter = () => hoverContext.add(() => {
            if (parallax) gsap.to(parallax, { scale: 1.07, duration: 0.9, ease: "power3.out", overwrite: "auto" });
            if (wave.length) gsap.fromTo(wave, { y: 9 }, { y: 0, stagger: 0.05, duration: 0.6, ease: "back.out(3)", overwrite: "auto" });
          });
          const leave = () => hoverContext.add(() => {
            if (parallax) gsap.to(parallax, { scale: 1, duration: 0.9, ease: "power3.out", overwrite: "auto" });
          });
          card.addEventListener("pointerenter", enter);
          card.addEventListener("pointerleave", leave);
          card.addEventListener("pointercancel", leave);
          removeListeners.push(() => {
            card.removeEventListener("pointerenter", enter);
            card.removeEventListener("pointerleave", leave);
            card.removeEventListener("pointercancel", leave);
          });
        });
        return () => removeListeners.forEach((remove) => remove());
      });
    }, section);

    // Project images fill reserved frames; loading them does not change layout.
    // Refreshing pins on every lazy image load causes visible scroll hitches.
    window.addEventListener("load", refresh);
    // Guarded and caught to match MotionProvider: metrics change once webfonts
    // land, but a browser without the API must not throw here.
    void document.fonts?.ready.then(refresh).catch(() => undefined);
    refresh();

    return () => {
      cancelAnimationFrame(refreshFrame);
      window.removeEventListener("load", refresh);
      context.revert();
    };
  }

  return () => {
    disposed = true;
    teardown?.();
  };
}
