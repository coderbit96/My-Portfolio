"use client";

import { useEffect, useRef } from "react";
import OutroLeafPile from "@/components/animations/OutroLeafPile";
import WorldClockBoard from "@/components/layout/WorldClockBoard";
import "./ThankYouOutro.css";
import "./WorldClockBoard.css";

/**
 * Place this as the next sibling right after <Footer />. Scrolling past the
 * footer reveals a closing screen that rises to cover the viewport, with the
 * world clocks and closing message fading in on top of it.
 */
export default function ThankYouOutro() {
  const spacerRef = useRef<HTMLDivElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const spacer = spacerRef.current;
    const root = rootRef.current;
    if (!spacer || !root) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const clamp = (value: number) => Math.min(1, Math.max(0, value));
    const easeInOut = (value: number) => (1 - Math.cos(Math.PI * value)) / 2;
    const easeOut = (value: number) => 1 - Math.pow(1 - value, 3);

    let target = 0;
    let current = 0;
    let frame = 0;

    const read = () => {
      const rect = spacer.getBoundingClientRect();
      if (!rect.height) return;
      target = clamp(((window.innerHeight - rect.top) / rect.height) * 1.02);
    };

    const draw = () => {
      current += (target - current) * (reduceMotion ? 1 : 0.12);
      if (Math.abs(target - current) < 0.0004) current = target;

      const curtain = easeInOut(clamp(current / 0.6));
      const firstLine = easeOut(clamp((current - 0.5) / 0.3));
      const secondLine = easeOut(clamp((current - 0.62) / 0.33));

      root.style.setProperty("--c", curtain.toFixed(4));
      root.style.setProperty("--l1", firstLine.toFixed(4));
      root.style.setProperty("--l2", secondLine.toFixed(4));
      root.dataset.state = current < 0.0004 ? "off" : current >= 0.999 ? "full" : "on";

      frame = current === target ? 0 : window.requestAnimationFrame(draw);
    };

    const onScroll = () => {
      read();
      if (!frame) frame = window.requestAnimationFrame(draw);
    };

    read();
    current = target;
    draw();

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <>
      <div ref={spacerRef} className="ty-spacer" aria-hidden="true" />
      <div ref={rootRef} className="ty-root" data-state="off">
        <div className="ty-panel">
          <WorldClockBoard />
          <div className="ty-type">
            <span className="ty-line">
              <span>Thank you</span>
            </span>
            <span className="ty-line ty-2">
              <span>Visit again</span>
            </span>
          </div>
          <OutroLeafPile />
        </div>
      </div>
    </>
  );
}
