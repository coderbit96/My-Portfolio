"use client";

import { motion } from "framer-motion";
import { useCallback, useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { FaVolumeMute, FaVolumeUp } from "react-icons/fa";
import dynamic from "next/dynamic";
import Reveal, { revealItem } from "@/components/animations/Reveal";

/*
 * Three.js is ~600KB. Loading it lazily, and only once the desktop-motion
 * check has passed, keeps both the bytes and the WebGL context off phones —
 * where several simultaneous contexts were the dominant cost.
 */
const SkillsWebGLBackground = dynamic(
  () => import("@/components/animations/SkillsWebGLBackground"),
  { ssr: false, loading: () => null }
);
import { skills } from "@/data/skills";
import SectionEyebrow from "@/components/ui/SectionEyebrow";
import Card from "@/components/ui/Card";
import ButtonSweepText from "@/components/ui/ButtonSweepText";
import GradientText from "@/components/ui/GradientText";
import useReducedMotion from "@/hooks/useReducedMotion";
import useDesktopMotion from "@/hooks/useDesktopMotion";

const fadeUp = revealItem();

// C major scale across two octaves, so adjacent cards ring out distinct marimba notes
const marimbaNotes = [
  261.63, 293.66, 329.63, 349.23, 392, 440, 493.88,
  523.25, 587.33, 659.25, 698.46, 783.99, 880, 987.77
];

type WindowWithWebKitAudio = Window & {
  webkitAudioContext?: typeof AudioContext;
};

export default function Skills() {
  const [soundMuted, setSoundMuted] = useState(false);
  const audioContextRef = useRef<AudioContext | null>(null);
  const lastToneAtRef = useRef(0);
  const shouldReduceMotion = useReducedMotion();
  const desktopMotionEnabled = useDesktopMotion();

  const handleCardPointerMove = (event: PointerEvent<HTMLElement>) => {
    if (!desktopMotionEnabled || shouldReduceMotion) return;

    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--skill-spotlight-x", `${event.clientX - rect.left}px`);
    event.currentTarget.style.setProperty("--skill-spotlight-y", `${event.clientY - rect.top}px`);
  };

  const playSkillTune = useCallback(
    async (skillIndex: number) => {
      if (soundMuted || typeof window === "undefined") return;
      // Hover alone cannot unlock audio under the browser's autoplay policy.
      if (window.navigator.userActivation?.hasBeenActive === false) return;

      const now = window.performance.now();
      if (now - lastToneAtRef.current < 90) return;
      lastToneAtRef.current = now;

      const AudioContextConstructor =
        window.AudioContext || (window as WindowWithWebKitAudio).webkitAudioContext;

      if (!AudioContextConstructor) return;

      const audioContext =
        audioContextRef.current && audioContextRef.current.state !== "closed"
          ? audioContextRef.current
          : new AudioContextConstructor();
      audioContextRef.current = audioContext;

      if (audioContext.state === "suspended") {
        try {
          await audioContext.resume();
        } catch {
          // Unmounting or hot reload can close the context while resume is pending.
          return;
        }
      }

      if (audioContextRef.current !== audioContext || audioContext.state !== "running") return;

      const frequency = marimbaNotes[skillIndex % marimbaNotes.length];
      const noteStart = audioContext.currentTime;

      // Marimba timbre: a sine fundamental plus a quiet 4th-partial sine
      // (bright overtone real marimba bars produce), struck with a fast
      // mallet attack and a short exponential decay.
      const fundamental = audioContext.createOscillator();
      const overtone = audioContext.createOscillator();
      const fundamentalGain = audioContext.createGain();
      const overtoneGain = audioContext.createGain();
      const filter = audioContext.createBiquadFilter();
      const masterGain = audioContext.createGain();

      fundamental.type = "sine";
      fundamental.frequency.setValueAtTime(frequency, noteStart);

      overtone.type = "sine";
      overtone.frequency.setValueAtTime(frequency * 3.98, noteStart);

      filter.type = "lowpass";
      filter.frequency.setValueAtTime(3200, noteStart);
      filter.Q.setValueAtTime(0.7, noteStart);

      fundamentalGain.gain.setValueAtTime(1, noteStart);
      overtoneGain.gain.setValueAtTime(0.18, noteStart);

      masterGain.gain.setValueAtTime(0.0001, noteStart);
      masterGain.gain.exponentialRampToValueAtTime(0.22, noteStart + 0.006);
      masterGain.gain.exponentialRampToValueAtTime(0.0001, noteStart + 0.62);

      fundamental.connect(fundamentalGain);
      overtone.connect(overtoneGain);
      fundamentalGain.connect(filter);
      overtoneGain.connect(filter);
      filter.connect(masterGain);
      masterGain.connect(audioContext.destination);

      fundamental.start(noteStart);
      overtone.start(noteStart);
      fundamental.stop(noteStart + 0.65);
      overtone.stop(noteStart + 0.65);
      fundamental.onended = () => {
        fundamental.disconnect();
        overtone.disconnect();
        fundamentalGain.disconnect();
        overtoneGain.disconnect();
        filter.disconnect();
        masterGain.disconnect();
      };
    },
    [soundMuted]
  );

  useEffect(() => {
    return () => {
      const audioContext = audioContextRef.current;
      audioContextRef.current = null;
      lastToneAtRef.current = 0;
      if (audioContext && audioContext.state !== "closed") {
        void audioContext.close().catch(() => {
          // Audio cleanup must not surface a runtime error during navigation.
        });
      }
    };
  }, []);

  return (
    <section className="skills-v2 relative overflow-hidden" data-motion-skills>
      {desktopMotionEnabled && !shouldReduceMotion ? (
        <SkillsWebGLBackground reducedMotion={shouldReduceMotion} />
      ) : null}
      <div className="section-shell">
        <Reveal stagger amount={0.2} className="max-w-3xl text-left">
          <motion.div variants={fadeUp}>
            <SectionEyebrow>Skills</SectionEyebrow>
          </motion.div>
          <motion.div
            variants={fadeUp}
            className="skills-heading-row mt-6"
          >
            <h2 className="section-heading">
              <span>Full Stack Developer Skills &amp; Technologies </span>
              <GradientText>I Work With</GradientText>
            </h2>
            <button
              type="button"
              className="skills-sound-toggle"
              onClick={() => setSoundMuted((current) => !current)}
              aria-pressed={!soundMuted}
              aria-label={soundMuted ? "Unmute skill hover sounds" : "Mute skill hover sounds"}
              title={soundMuted ? "Unmute skill hover sounds" : "Mute skill hover sounds"}
              data-motion-sound-toggle
            >
              {soundMuted ? <FaVolumeMute aria-hidden="true" /> : <FaVolumeUp aria-hidden="true" />}
              <ButtonSweepText>{soundMuted ? "Sound Off" : "Sound On"}</ButtonSweepText>
              <span className="motion-equalizer" data-motion-equalizer aria-hidden="true"><i /><i /><i /><i /></span>
            </button>
          </motion.div>
          <motion.p variants={fadeUp} className="section-intro-copy" data-motion-section-copy>
            A practical full-stack toolkit grouped by how I use it across interfaces,
            APIs, databases, deployments, and day-to-day engineering workflows.
          </motion.p>
        </Reveal>

        <Reveal
          stagger
          amount={0.1}
          staggerDelay={0.02}
          className="mt-10 grid grid-cols-2 gap-x-2 gap-y-5 sm:grid-cols-4 sm:gap-x-4 lg:grid-cols-7"
          data-motion-skills-grid
        >
          {skills.map((skill, skillIndex) => {
            const Icon = skill.icon;

            return (
              <motion.div
                key={skill.name}
                variants={fadeUp}
                className="skill-card-v2__item"
                data-motion-skill-tile
              >
                <Card
                  as="article"
                  onPointerMove={handleCardPointerMove}
                  onPointerEnter={() => playSkillTune(skillIndex)}
                  className="skill-card-v2 group mx-auto flex max-w-[5rem] items-center justify-center p-2 sm:max-w-[5.5rem]"
                  style={{ "--skill-color": skill.color } as CSSProperties}
                  aria-label={skill.name}
                >
                  <div className="skill-card-v2__icon">
                    <Icon aria-hidden="true" />
                  </div>
                </Card>
                <span className="skill-card-v2__name">{skill.name}</span>
              </motion.div>
            );
          })}
        </Reveal>
      </div>
      <div className="motion-skills-marquee" data-motion-skills-marquee aria-hidden="true">
        <div className="motion-skills-marquee__track">React&nbsp;&nbsp; • &nbsp;&nbsp;Next.js&nbsp;&nbsp; • &nbsp;&nbsp;TypeScript&nbsp;&nbsp; • &nbsp;&nbsp;Node.js&nbsp;&nbsp; • &nbsp;&nbsp;MongoDB&nbsp;&nbsp; • &nbsp;&nbsp;Frontend&nbsp;&nbsp; • &nbsp;&nbsp;Backend&nbsp;&nbsp; • &nbsp;&nbsp;APIs&nbsp;&nbsp; • &nbsp;&nbsp;Deployment&nbsp;&nbsp; • &nbsp;&nbsp;UI Engineering&nbsp;&nbsp; • &nbsp;&nbsp;React&nbsp;&nbsp; • &nbsp;&nbsp;Next.js&nbsp;&nbsp; • &nbsp;&nbsp;TypeScript&nbsp;&nbsp; • &nbsp;&nbsp;Node.js&nbsp;&nbsp; • &nbsp;&nbsp;MongoDB&nbsp;&nbsp; • &nbsp;&nbsp;Frontend&nbsp;&nbsp; • &nbsp;&nbsp;Backend&nbsp;&nbsp; • &nbsp;&nbsp;APIs&nbsp;&nbsp; • &nbsp;&nbsp;Deployment&nbsp;&nbsp; • &nbsp;&nbsp;UI Engineering&nbsp;&nbsp; • &nbsp;&nbsp;React&nbsp;&nbsp; • &nbsp;&nbsp;Next.js&nbsp;&nbsp; • &nbsp;&nbsp;TypeScript&nbsp;&nbsp; • &nbsp;&nbsp;Node.js&nbsp;&nbsp; • &nbsp;&nbsp;MongoDB&nbsp;&nbsp; • &nbsp;&nbsp;Frontend&nbsp;&nbsp; • &nbsp;&nbsp;Backend&nbsp;&nbsp; • &nbsp;&nbsp;APIs&nbsp;&nbsp; • &nbsp;&nbsp;Deployment&nbsp;&nbsp; • &nbsp;&nbsp;UI Engineering&nbsp;&nbsp; •</div>
      </div>
    </section>
  );
}
