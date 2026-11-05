"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { FaDownload } from "react-icons/fa";
import Reveal, { revealItem } from "@/components/animations/Reveal";
import GradientText from "@/components/ui/GradientText";
import ButtonSweepText from "@/components/ui/ButtonSweepText";
import { publicAssetUrl } from "@/lib/publicAssetUrl";

const fadeUp = revealItem();
const resumeHref = publicAssetUrl("resume/Joydip-Ghosh-Resume.pdf");

const capabilities = [
  {
    title: "MERN Stack Development",
    description: "Full-stack application flows with MongoDB, Express, React, and Node.js."
  },
  {
    title: "Next.js & TypeScript",
    description: "Typed, component-led interfaces with scalable frontend architecture."
  },
  {
    title: "REST API Development",
    description: "Clean backend endpoints for practical product and dashboard needs."
  },
  {
    title: "Deployment & Optimization",
    description: "Responsive delivery, performance awareness, and production-ready polish."
  }
];

export default function About() {
  return (
    <section className="about-v2 relative overflow-hidden" data-motion-about>
      <div className="section-shell">
        <Reveal amount={0.28} className="relative z-10 mb-8 flex justify-start" data-motion-about-eyebrow>
          <div className="about-reference-eyebrow">
            <i className="about-reference-eyebrow__line" aria-hidden="true" />
            <span data-motion-about-eyebrow-label>About me</span>
          </div>
        </Reveal>

        {/*
          * Low threshold on purpose: this wrapper is taller than the viewport
          * on most screens, and `amount` is measured against its own height.
          * At 0.28 it needed ~235px of itself scrolled past the fold before
          * firing, which left the heading sitting on screen at opacity 0.
          */}
        <Reveal stagger amount={0.05} className="relative z-10 about-reference-layout">
          <motion.h2
            variants={fadeUp}
            data-motion-about-heading
            className="section-heading about-reference-heading text-left"
          >
            <span>About Joydip Ghosh &mdash; Building </span>
            <GradientText>Innovative Solutions.</GradientText>
          </motion.h2>

          {/* Copy on the left, cover on the right from 860px; stacked below. */}
          <div className="about-intro-row">
            <motion.p
              variants={fadeUp}
              data-motion-about-copy
              className="section-intro-copy section-intro-copy--about"
            >
              I&apos;m Joydip Ghosh, an AI Full Stack Developer focused on turning clear
              ideas into responsive, maintainable web applications. My work
              blends frontend polish with practical backend thinking across
              React, Next.js, TypeScript, Node.js, MongoDB, WordPress, and SEO-aware
              delivery.
            </motion.p>

            {/*
              * 16:9 cover. The wrapper owns the aspect ratio so the frame
              * reserves its space before the file loads — without that the
              * rows below jump once it arrives, and the pinned Projects
              * stack further down re-measures against a stale height.
              */}
            <motion.figure variants={fadeUp} className="about-cover">
              <Image
                src="/images/about-cover.jpg"
                alt="Joydip Ghosh at his desk in front of a code editor"
                fill
                sizes="(min-width: 860px) 26rem, 100vw"
                className="about-cover__image"
              />
            </motion.figure>
          </div>

          <motion.div
            variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.09 } } }}
            className="mt-14"
          >
              <ul className="about-capability-list" data-motion-about-features>
                {capabilities.map((capability) => (
                  <li key={capability.title} className="about-capability-item" data-motion-about-feature>
                    <i className="about-capability-line" data-motion-about-line aria-hidden="true" />
                    <h3 className="about-capability-title">{capability.title}</h3>
                    <p className="about-capability-description">{capability.description}</p>
                  </li>
                ))}
              </ul>
          </motion.div>

          <motion.div variants={fadeUp} className="mt-10 flex flex-wrap justify-start gap-3">
            <a
              href={resumeHref}
              download="Joydip-Ghosh-Resume.pdf"
              className="about-resume-link"
              aria-label="Download Joydip Ghosh resume as a PDF"
              data-cursor="link"
              data-motion-about-button
            >
              <span className="about-resume-link__fill" aria-hidden="true" />
              <span className="about-resume-link__label">
                <FaDownload aria-hidden="true" />
                <ButtonSweepText>Download Resume</ButtonSweepText>
              </span>
            </a>
            <a
              href="/resume"
              className="about-resume-link about-resume-link--secondary"
              aria-label="Preview Joydip Ghosh resume in the browser"
              data-cursor="link"
              data-motion-about-button
            >
              <span className="about-resume-link__fill" aria-hidden="true" />
              <span className="about-resume-link__label"><ButtonSweepText>Preview resume</ButtonSweepText></span>
            </a>
          </motion.div>
        </Reveal>
      </div>
    </section>
  );
}
