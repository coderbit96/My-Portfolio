"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { FaBriefcase } from "react-icons/fa";
import Reveal, { revealItem } from "@/components/animations/Reveal";
import SectionEyebrow from "@/components/ui/SectionEyebrow";
import GradientText from "@/components/ui/GradientText";
import WavyTechTicker from "@/components/animations/WavyTechTicker";
import dynamic from "next/dynamic";
import { experience } from "@/data/experience";
import useReducedMotion from "@/hooks/useReducedMotion";
import useDesktopMotion from "@/hooks/useDesktopMotion";

/* Lazy + desktop-only, for the same reason as the skills background. */
const ExperienceWebGLBackground = dynamic(
  () => import("@/components/animations/ExperienceWebGLBackground"),
  { ssr: false, loading: () => null }
);

const fadeUp = revealItem();

export default function Experience() {
  const timelineRef = useRef<HTMLDivElement | null>(null);
  const shouldReduceMotion = useReducedMotion();
  const desktopMotionEnabled = useDesktopMotion();
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 70%", "end 55%"]
  });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section className="experience-v2 relative overflow-hidden" data-motion-experience>
      {desktopMotionEnabled && !shouldReduceMotion ? (
        <ExperienceWebGLBackground reducedMotion={shouldReduceMotion} />
      ) : null}
      <div className="section-shell">
        <Reveal stagger amount={0.22} className="max-w-3xl text-left">
          <motion.div variants={fadeUp}>
            <SectionEyebrow>Experience</SectionEyebrow>
          </motion.div>
          <motion.h2 variants={fadeUp} className="section-heading mt-6">
            <span>Web Development Experience &mdash; My Professional </span>
            <GradientText>Journey</GradientText>
          </motion.h2>
          <motion.p variants={fadeUp} className="section-intro-copy" data-motion-section-copy>
            This timeline covers Joydip&apos;s current software development role and
            earlier internship.
          </motion.p>
        </Reveal>

        <div ref={timelineRef} className="experience-timeline" data-motion-experience-timeline>
          <div className="experience-timeline__rail" aria-hidden="true">
            <motion.span style={{ scaleY: shouldReduceMotion ? 1 : lineScale }} />
          </div>

          {experience.map((item, index) => {
            return (
              <motion.article
                key={`${item.role}-${item.period}`}
                className="experience-timeline-item"
                data-motion-experience-item
                initial={shouldReduceMotion ? false : { opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.58, ease: [0.22, 1, 0.36, 1] }}
              >
                <motion.span
                  className="experience-timeline-item__point"
                  initial={shouldReduceMotion ? false : { scale: 0.78, opacity: 0.45 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{ duration: 0.35, ease: "easeOut" }}
                  aria-hidden="true"
                >
                  <FaBriefcase />
                </motion.span>

                <div className="experience-timeline-card" data-experience-role={item.role}>
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <p className="experience-timeline-card__index">
                        {String(index + 1).padStart(2, "0")}
                      </p>
                      <h3>{item.role}</h3>
                      <p className="experience-timeline-card__company">{item.company}</p>
                    </div>
                    <span className="experience-timeline-card__period">{item.period}</span>
                  </div>

                  <p className="experience-timeline-card__description">{item.description}</p>

                  <ul className="experience-responsibility-list" data-motion-experience-bullets>
                    {item.responsibilities.map((responsibility) => (
                      <li key={responsibility}>{responsibility}</li>
                    ))}
                  </ul>

                  <div className="experience-timeline-card__footer">
                    <div className="experience-tag-list" data-motion-experience-tags>
                      {item.tags.map((tag) => (
                        <span key={tag}>{tag}</span>
                      ))}
                    </div>

                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
      <WavyTechTicker />
    </section>
  );
}
