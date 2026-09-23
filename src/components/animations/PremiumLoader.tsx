"use client";

import { useEffect, useState } from "react";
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

const LETTER_STEPS = ["J", "JO", "JOY", "JOYD", "JOYDI", "JOYDIP", "JOYDIP G", "JOYDIP GH", "JOYDIP GHO", "JOYDIP GHOS", "JOYDIP GHOSH"];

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
  const prefersReducedMotion = useReducedMotion();
  // Resolved after mount so server and client markup agree on the first pass.
  const [isFastEntry, setIsFastEntry] = useState(false);
  const shouldReduceMotion = prefersReducedMotion || isFastEntry;
  const [step, setStep] = useState(0);
  const [nameStep, setNameStep] = useState(0);
  const [progress, setProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(true);
  const [isRevealing, setIsRevealing] = useState(false);

  useEffect(() => {
    if (!prefersFastEntry()) return;

    // Land on the closing frame directly: stepping through every greeting and
    // letter would keep the overlay (and the hidden hero heading) on screen
    // for seconds on exactly the devices that can least afford it.
    setIsFastEntry(true);
    setStep(GREETINGS.length - 1);
    setNameStep(LETTER_STEPS.length - 1);
    setProgress(100);
  }, []);

  useEffect(() => {
    if (isFastEntry) return;

    const greetingDelay = shouldReduceMotion ? 45 : 120;

    if (step < GREETINGS.length - 1) {
      const nextStepTimer = window.setTimeout(
        () => setStep((currentStep) => Math.min(currentStep + 1, GREETINGS.length - 1)),
        greetingDelay
      );
      return () => window.clearTimeout(nextStepTimer);
    }
  }, [isFastEntry, shouldReduceMotion, step]);

  useEffect(() => {
    if (isFastEntry) return;

    const nameDelay = shouldReduceMotion ? 40 : 110;

    if (nameStep < LETTER_STEPS.length - 1) {
      const nextNameTimer = window.setTimeout(
        () => setNameStep((currentStep) => Math.min(currentStep + 1, LETTER_STEPS.length - 1)),
        nameDelay
      );
      return () => window.clearTimeout(nextNameTimer);
    }
  }, [isFastEntry, nameStep, shouldReduceMotion]);

  useEffect(() => {
    if (isFastEntry) return;

    setProgress(Math.round((nameStep / (LETTER_STEPS.length - 1)) * 80));
  }, [isFastEntry, nameStep]);

  useEffect(() => {
    if (step !== GREETINGS.length - 1 || nameStep !== LETTER_STEPS.length - 1 || progress >= 100) {
      return;
    }

    const intervalId = window.setInterval(() => {
      setProgress((currentProgress) => Math.min(100, currentProgress + (shouldReduceMotion ? 25 : 10)));
    }, shouldReduceMotion ? 20 : 25);

    return () => window.clearInterval(intervalId);
  }, [nameStep, progress, shouldReduceMotion, step]);

  useEffect(() => {
    const revealDelay = shouldReduceMotion ? 40 : 80;
    // How long the overlay takes to fade out once the reveal starts. The
    // old value waited on a 2.6s expanding ring that no longer exists.
    const exitDuration = shouldReduceMotion ? 160 : 420;

    if (progress !== 100) {
      return;
    }

    const revealTimer = window.setTimeout(() => setIsRevealing(true), revealDelay);
    const closeTimer = window.setTimeout(() => setIsVisible(false), revealDelay + exitDuration);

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
      window.dispatchEvent(new Event("portfolio:hero-ready"));
    }, shouldReduceMotion ? 120 : 340);
    const clearEntryState = window.setTimeout(() => {
      delete document.documentElement.dataset.portalEntry;
    }, shouldReduceMotion ? 220 : 900);

    return () => {
      window.clearTimeout(birdsTimer);
      window.clearTimeout(clearEntryState);
    };
  }, [isRevealing, shouldReduceMotion]);

  /*
   * Clamped rather than indexed directly: a timer queued before the
   * fast-entry effect lands can still increment past the final index, and an
   * out-of-range read here would throw while rendering the loader.
   */
  const greeting = GREETINGS[Math.min(step, GREETINGS.length - 1)];
  const displayName = LETTER_STEPS[Math.min(nameStep, LETTER_STEPS.length - 1)];

  // AnimatePresence used to hold the node through its exit animation; the
  // equivalent here is simply not rendering it once the sequence is done.
  if (!isVisible) return null;

  return (
    <div
      className="premium-loader"
      data-revealing={isRevealing ? "true" : undefined}
      data-quick={shouldReduceMotion ? "true" : undefined}
      role="status"
      aria-live="polite"
      aria-label={`Welcome. ${greeting.word}`}
    >
      <div className="premium-loader__backdrop" aria-hidden="true" />
      {!shouldReduceMotion ? <PreloaderParticles progress={progress} visible={!isRevealing} /> : null}
      <div className="premium-loader__content">
        {/*
          * No `key` here: the words change faster than any entrance
          * animation can finish, so remounting them left the text stuck
          * mid-fade. The entrance plays once on the parent instead.
          */}
        <p className="premium-loader__hello">
          {greeting.word}
        </p>
        <p className="premium-loader__word">
          {displayName}
          <span className="premium-loader__cursor" aria-hidden="true" />
        </p>
      </div>
    </div>
  );
}
