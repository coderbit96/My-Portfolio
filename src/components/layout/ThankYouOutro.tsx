"use client";

import { useEffect, useRef } from "react";

/**
 * Place this as the next sibling right after <Footer />. Scrolling past the
 * footer reveals a black screen that rises to cover the viewport, with the
 * closing message fading in on top of it.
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
          <div className="ty-type">
            <span className="ty-line">
              <span>Thank you</span>
            </span>
            <span className="ty-line ty-2">
              <span>Visit again</span>
            </span>
          </div>
        </div>
      </div>

      <style jsx>{`
        .ty-spacer {
          height: 100vh;
          height: 100svh;
          pointer-events: none;
        }
        .ty-root {
          --c: 0;
          --l1: 0;
          --l2: 0;
          --ty-bg: var(--background);
          position: fixed;
          inset: 0;
          z-index: 9990;
          overflow: hidden;
          isolation: isolate;
          visibility: hidden;
          pointer-events: none;
          color: var(--text-primary);
        }
        .ty-root[data-state="on"],
        .ty-root[data-state="full"] {
          visibility: visible;
        }
        .ty-root[data-state="full"] {
          pointer-events: auto;
        }
        .ty-panel {
          position: absolute;
          inset: 0;
          display: flex;
          flex-direction: column;
          justify-content: center;
          padding: 0 clamp(1.5rem, 6vw, 6rem);
          border-top: 1px solid rgba(var(--accent-rgb), 0.45);
          background: var(--ty-bg);
          will-change: transform;
          transform: translate3d(0, calc((1 - var(--c)) * 100%), 0);
          border-radius: 50% 50% 0 0 / calc((1 - var(--c)) * 18vh) calc((1 - var(--c)) * 18vh) 0 0;
          box-shadow:
            0 -1px 0 rgb(255 255 255 / calc(var(--c) * 0.16)),
            0 -50px 100px rgb(0 0 0 / calc(var(--c) * 0.55));
        }
        .ty-type {
          position: relative;
          z-index: 1;
          font-family: var(--font-display), ui-sans-serif, system-ui, sans-serif;
          font-weight: 700;
          font-size: clamp(2.75rem, 10.5vw, 11rem);
          line-height: 0.95;
          letter-spacing: -0.02em;
          text-shadow: 0 1rem 3.5rem rgb(0 0 0 / 0.38);
        }
        .ty-line {
          display: block;
          overflow: hidden;
          padding: 0.08em 0 0.16em;
          margin: -0.08em 0 -0.16em;
        }
        .ty-line > span {
          display: block;
          white-space: nowrap;
          transform: translate3d(0, calc((1 - var(--l1)) * 130%), 0);
          will-change: transform, opacity;
        }
        .ty-line:first-child > span {
          background: none;
          -webkit-background-clip: text;
          background-clip: text;
          color: var(--accent-purple);
        }
        .ty-line.ty-2 {
          /* Align the V with the y in "you" above on desktop. */
          padding-left: clamp(20%, calc(27vw + 11.875rem), 42%);
        }
        .ty-line.ty-2 > span {
          transform: translate3d(0, calc((1 - var(--l2)) * 130%), 0);
          background: none;
          -webkit-background-clip: text;
          background-clip: text;
          color: var(--accent-purple);
        }
        @supports (background-clip: text) or (-webkit-background-clip: text) {
          .ty-line:first-child > span,
          .ty-line.ty-2 > span {
            /* The wave starts and ends outside the glyphs, hiding the reset. */
            background-image: linear-gradient(
              90deg,
              var(--accent-purple) 42%,
              #39e879 50%,
              var(--accent-purple) 58%
            );
            background-size: 300% 100%;
            background-position: 100% 50%;
            background-repeat: no-repeat;
            -webkit-background-clip: text;
            background-clip: text;
            -webkit-text-fill-color: transparent;
            color: transparent;
            /* Keep the inherited shadow from tinting the clipped colors. */
            text-shadow: none;
          }
          .ty-root[data-state="full"] .ty-line > span {
            /* Eight-second sweep followed by a two-second pause. */
            animation: ty-color-sweep 10s ease-in-out infinite;
          }
        }
        @keyframes ty-color-sweep {
          0% {
            background-position: 100% 50%;
          }
          80%, 100% {
            background-position: 0% 50%;
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .ty-root[data-state="full"] .ty-line > span {
            animation: none;
          }
          .ty-panel {
            transform: none;
            border-radius: 0;
            opacity: var(--c);
          }
          .ty-line > span,
          .ty-line.ty-2 > span {
            transform: none;
          }
          .ty-line > span {
            opacity: var(--l1);
          }
          .ty-line.ty-2 > span {
            opacity: var(--l2);
          }
        }
        @media (max-width: 640px) {
          .ty-type {
            font-size: clamp(2rem, 13.5vw, 3.25rem);
          }
          .ty-line.ty-2 {
            padding-left: 12%;
          }
        }
      `}</style>
    </>
  );
}
