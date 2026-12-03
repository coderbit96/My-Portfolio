"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import { skills } from "@/data/skills";
import useReducedMotion from "@/hooks/useReducedMotion";

const items = [...skills, ...skills];

export default function WavyTechTicker() {
  const rootRef = useRef<HTMLDivElement>(null);
  const rowRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const root = rootRef.current;
    const row = rowRef.current;
    if (!root || !row) return;
    const tiles = Array.from(row.querySelectorAll<HTMLElement>("[data-wavy-item]"));
    const reduce = reducedMotion || window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = row.clientWidth;
    let spacing = 88;
    let amplitude = 30;
    let tileSize = 60;
    let wavelength = 352;
    let offset = 0;
    let entrance = reduce ? 1 : 0;
    let frame = 0;
    let previousTime = 0;
    let inView = false;

    const paint = () => {
      const loopWidth = tiles.length * spacing;
      tiles.forEach((tile, index) => {
        const x = ((index * spacing + offset) % loopWidth + loopWidth) % loopWidth - spacing;
        const visible = x >= -spacing && x <= width;
        tile.style.visibility = visible ? "visible" : "hidden";
        if (!visible) return;
        const phase = (2 * Math.PI * x) / wavelength;
        const wave = Math.sin(phase);
        const y = amplitude + amplitude * wave;
        const depth = (1 - wave) / 2;
        const rotation = Math.atan((amplitude * 2 * Math.PI / wavelength) * Math.cos(phase)) * 0.35 * 180 / Math.PI;
        const entered = Math.min(1, Math.max(0, entrance * 1.6 - x / Math.max(width, 1) * 0.6));
        const reveal = 1 - Math.pow(1 - entered, 3);
        const scale = (0.94 + 0.12 * depth) * (0.7 + 0.3 * reveal);
        tile.style.transform = `translate3d(${x.toFixed(1)}px, ${(y + (1 - reveal) * 26).toFixed(1)}px, 0) rotate(${rotation.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
        tile.style.opacity = String(reveal);
        tile.style.setProperty("--wt-depth", (0.72 + 0.28 * depth).toFixed(2));
      });
    };

    const resize = () => {
      width = row.clientWidth;
      const compact = width < 560;
      spacing = compact ? 68 : 88;
      amplitude = compact ? 18 : 30;
      tileSize = compact ? 46 : 60;
      wavelength = spacing * (compact ? 4.2 : 4);
      row.style.setProperty("--wt-tile-size", `${tileSize}px`);
      row.style.height = `${amplitude * 2 + tileSize + 44}px`;
      paint();
      row.dataset.animated = "true";
    };

    const animate = (time: number) => {
      const delta = Math.min((time - previousTime) / 1000, 0.05);
      previousTime = time;
      entrance = Math.min(1, entrance + delta / 1.5);
      offset = (offset + 46 * delta) % (tiles.length * spacing);
      paint();
      frame = window.requestAnimationFrame(animate);
    };
    const stop = () => {
      window.cancelAnimationFrame(frame);
      frame = 0;
    };
    const syncPlayback = () => {
      root.dataset.playing = !reduce && inView && !document.hidden ? "true" : "false";
      if (reduce || !inView || document.hidden) stop();
      else if (!frame) {
        previousTime = performance.now();
        frame = window.requestAnimationFrame(animate);
      }
    };
    const intersection = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      syncPlayback();
    });
    const sizes = new ResizeObserver(resize);
    document.addEventListener("visibilitychange", syncPlayback);
    intersection.observe(row);
    sizes.observe(row);
    resize();
    return () => {
      stop();
      intersection.disconnect();
      sizes.disconnect();
      document.removeEventListener("visibilitychange", syncPlayback);
      delete row.dataset.animated;
      delete root.dataset.playing;
    };
  }, [reducedMotion]);

  return (
    <div ref={rootRef} className="wavy-tech-ticker">
      {/* Decorative copies of the accessible grid in the Skills section. */}
      <div ref={rowRef} className="wavy-tech-ticker__row" aria-hidden="true">
        {items.map(({ name, icon: Icon, color }, index) => (
          <div key={`${index}-${name}`} className="wavy-tech-ticker__item" data-wavy-item>
            <div className="wavy-tech-ticker__tile" style={{ "--wt-color": color } as CSSProperties}>
              <Icon className="wavy-tech-ticker__logo" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
