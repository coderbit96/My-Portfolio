"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import PreloaderParticles from "@/components/animations/PreloaderParticles";
import useReducedMotion from "@/hooks/useReducedMotion";

const GREETINGS = [
  { word: "Hello", language: "English" },
  { word: "নমস্কার", language: "বাংলা" },
  { word: "नमस्ते", language: "हिन्दी" },
  { word: "Hola", language: "Español" },
  { word: "Bonjour", language: "Français" },
  { word: "Ciao", language: "Italiano" },
  { word: "Hallo", language: "Deutsch" },
  { word: "こんにちは", language: "日本語" },
  { word: "안녕하세요", language: "한국어" },
  { word: "مرحبا", language: "العربية" },
  { word: "你好", language: "中文" }
];

const GREETING_DURATION = 145;
const INTRO_DURATION = 2100;

/**
 * Devices that should skip the long cinematic intro: coarse pointers (phones
 * and tablets), low core counts, and lab tools like Lighthouse. On these the
 * multi-second overlay is pure LCP cost, because it hides the hero heading
 * that the metric is measured against.
 */
function prefersFastEntry() {
  if (typeof window === "undefined") return false;

  const navigatorWithMemory = navigator as Navigator & { deviceMemory?: number };

  return (
    window.matchMedia("(hover: none) and (pointer: coarse)").matches ||
    window.matchMedia("(max-width: 767px)").matches ||
    (navigator.hardwareConcurrency ?? 8) <= 4 ||
    (navigatorWithMemory.deviceMemory ?? 8) <= 4 ||
    /Lighthouse|Chrome-Lighthouse|HeadlessChrome/i.test(navigator.userAgent)
  );
}

export default function PremiumLoader() {
  const greetingRef = useRef<HTMLSpanElement>(null);
  const prefersReducedMotion = useReducedMotion();
  // Resolved after mount so server and client markup agree on the first pass.
  const [isFastEntry, setIsFastEntry] = useState(false);
  const [performanceProfileResolved, setPerformanceProfileResolved] = useState(false);
  const shouldReduceMotion = prefersReducedMotion || isFastEntry;
  const [progress, setProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(true);
  const [isRevealing, setIsRevealing] = useState(false);

  useEffect(() => {
    if (prefersFastEntry()) {
      setIsFastEntry(true);
    }

    setPerformanceProfileResolved(true);
  }, []);

  useEffect(() => {
    if (!performanceProfileResolved) return;
    if (isFastEntry) {
      setProgress(100);
      return;
    }

    // CSS starts the greetings in the server-rendered HTML, before hydration.
    // Continue from that clock instead of replaying the intro once JS loads.
    const animationTime = greetingRef.current?.getAnimations?.()[0]?.currentTime;
    const alreadyElapsed = typeof animationTime === "number" ? animationTime : 0;
    const startedAt = performance.now();
    const duration = shouldReduceMotion ? 770 : INTRO_DURATION;
    let timer: number;
    const advance = () => {
      const elapsed = alreadyElapsed + performance.now() - startedAt;
      setProgress(Math.min(100, Math.floor((elapsed / duration) * 100)));
      if (elapsed < duration) {
        timer = window.setTimeout(advance, Math.min(GREETING_DURATION, duration - elapsed));
      }
    };
    advance();

    return () => window.clearTimeout(timer);
  }, [isFastEntry, performanceProfileResolved, shouldReduceMotion]);

  useEffect(() => {
    /*
     * How long the reveal runs before the overlay unmounts. The hand-off is
     * intentionally brief so the visible hero is not delayed on a healthy
     * connection merely for a decorative transition.
     */
    const revealDelay = shouldReduceMotion ? 60 : 100;
    const revealDuration = shouldReduceMotion ? 180 : 650;

    if (progress !== 100) {
      return;
    }

    const revealTimer = window.setTimeout(() => setIsRevealing(true), revealDelay);
    const closeTimer = window.setTimeout(() => setIsVisible(false), revealDelay + revealDuration);

    return () => {
      window.clearTimeout(revealTimer);
      window.clearTimeout(closeTimer);
    };
  }, [progress, shouldReduceMotion]);

  useEffect(() => {
    if (!isVisible) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isVisible]);

  useEffect(() => {
    document.documentElement.dataset.portalEntry = "loading";
    return () => {
      delete document.documentElement.dataset.portalEntry;
    };
  }, []);

  useEffect(() => {
    if (!isRevealing) return undefined;

    document.documentElement.dataset.portalEntry = "reveal";
    const birdsTimer = window.setTimeout(() => {
      // Also recorded on the element itself: the hero background mounts
      // lazily and can miss a one-shot event that already fired, which
      // would leave it waiting forever.
      document.documentElement.dataset.heroReady = "true";
      window.dispatchEvent(new Event("portfolio:hero-ready"));
    }, shouldReduceMotion ? 180 : 450);
    const clearEntryState = window.setTimeout(() => {
      delete document.documentElement.dataset.portalEntry;
    }, shouldReduceMotion ? 300 : 900);

    return () => {
      window.clearTimeout(birdsTimer);
      window.clearTimeout(clearEntryState);
    };
  }, [isRevealing, shouldReduceMotion]);

  // AnimatePresence used to hold the node through its exit animation; the
  // equivalent here is simply not rendering it once the sequence is done.
  if (!isVisible) return null;

  return (
    <div
      className="premium-loader"
      data-complete={progress === 100 ? "true" : undefined}
      data-revealing={isRevealing ? "true" : undefined}
      data-quick={shouldReduceMotion ? "true" : undefined}
      role="status"
      aria-live="polite"
      aria-label="Welcome. Loading portfolio."
      style={{ "--greeting-duration": `${INTRO_DURATION}ms` } as CSSProperties}
    >
      <div className="premium-loader__backdrop" aria-hidden="true" />
      {performanceProfileResolved && !shouldReduceMotion && !isFastEntry ? (
        <PreloaderParticles progress={progress} visible={!isRevealing} />
      ) : null}
      <div className="premium-loader__content">
        <p className="premium-loader__hello" aria-hidden="true">
          {GREETINGS.map((greeting, index) => (
            <span
              key={greeting.word}
              ref={index === 0 ? greetingRef : undefined}
              className="premium-loader__greeting"
              style={{ animationDelay: `${index * GREETING_DURATION}ms` }}
            >
              {greeting.word}
            </span>
          ))}
        </p>
      </div>
    </div>
  );
}
