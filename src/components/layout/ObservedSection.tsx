"use client";

import {
  useCallback,
  useEffect,
  useRef,
  type ReactNode,
  type RefObject
} from "react";
import { useScrollSpy } from "@/providers/ScrollSpyProvider";

interface ObservedSectionProps {
  children: ReactNode;
  id: string;
  minHeight?: string;
  sectionRef?: RefObject<HTMLElement | null>;
}

export default function ObservedSection({
  children,
  id,
  minHeight,
  sectionRef
}: ObservedSectionProps) {
  const localRef = useRef<HTMLElement | null>(null);
  const { setActiveHref } = useScrollSpy();

  const setSectionNode = useCallback(
    (node: HTMLElement | null) => {
      localRef.current = node;

      if (sectionRef) {
        sectionRef.current = node;
      }
    },
    [sectionRef]
  );

  useEffect(() => {
    const section = localRef.current;

    if (!section || typeof IntersectionObserver === "undefined") return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setActiveHref(`#${id}`);
        }
      },
      { rootMargin: "-28% 0px -58%", threshold: [0, 0.15, 0.35] }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, [id, setActiveHref]);

  return (
    <section
      ref={setSectionNode}
      id={id}
      /*
       * `min-height` only, and deliberately no `contain-intrinsic-size`.
       *
       * globals.css already gives `main > section:not(#home)` a
       * `content-visibility: auto` placeholder of `auto 900px`. Setting a
       * smaller per-section size here overrode that and left off-screen
       * sections measuring as the placeholder rather than their real
       * content, so ScrollTrigger read a section bottom that sat above the
       * actual content — firing the heading reveal's "reverse" while the
       * heading was still on screen and leaving it translated out of its
       * clip box (the FAQ heading disappearing).
       *
       * The `auto` keyword in the stylesheet lets the browser remember each
       * section's last real size, which is what keeps layout stable.
       */
      style={minHeight ? { minHeight } : undefined}
    >
      {children}
    </section>
  );
}
