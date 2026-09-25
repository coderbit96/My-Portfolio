"use client";

import { useRef } from "react";
import dynamic from "next/dynamic";
import AuroraBackground from "@/components/animations/AuroraBackground";
import PremiumLoader from "@/components/animations/PremiumLoader";
import ScrollProgressBar from "@/components/animations/ScrollProgressBar";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ThankYouOutro from "@/components/layout/ThankYouOutro";
import ObservedSection from "@/components/layout/ObservedSection";
import Hero from "@/components/sections/Hero";
import { ScrollSpyProvider } from "@/providers/ScrollSpyProvider";

/*
 * Only the hero is needed for the first paint. Hydrating every section up
 * front was the single largest block of main-thread time on mobile, so the
 * rest are split into their own chunks. Each still renders inside an
 * ObservedSection that reserves its height, so deferring them does not move
 * anything on screen.
 *
 * ssr stays on: the markup is still server-rendered into the HTML for
 * crawlers and for users who never reach hydration — only the client bundle
 * is deferred.
 */
const About = dynamic(() => import("@/components/sections/About"));
const Skills = dynamic(() => import("@/components/sections/Skills"));
const Projects = dynamic(() => import("@/components/sections/Projects"));
const Experience = dynamic(() => import("@/components/sections/Experience"));
const Education = dynamic(() => import("@/components/sections/Education"));
const Faq = dynamic(() => import("@/components/sections/Faq"));
const Contact = dynamic(() => import("@/components/sections/Contact"));

const PortfolioAssistant = dynamic(() => import("@/components/assistant/PortfolioAssistant"), {
  ssr: false,
  loading: () => null
});

export default function PortfolioPage() {
  const aboutSectionRef = useRef<HTMLElement | null>(null);

  return (
    <ScrollSpyProvider>
      <PremiumLoader />
      <AuroraBackground />
      <ScrollProgressBar />
      <Navbar />
      <main>
        <ObservedSection id="home">
          <Hero nextSectionRef={aboutSectionRef} />
        </ObservedSection>
        <ObservedSection id="about" minHeight="850px" sectionRef={aboutSectionRef}>
          <About />
        </ObservedSection>
        <ObservedSection id="skills" minHeight="900px">
          <Skills />
        </ObservedSection>
        <ObservedSection id="projects" minHeight="900px">
          <Projects />
        </ObservedSection>
        <ObservedSection id="experience" minHeight="900px">
          <Experience />
        </ObservedSection>
        <ObservedSection id="education" minHeight="650px">
          <Education />
        </ObservedSection>
        <ObservedSection id="faq" minHeight="520px">
          <Faq />
        </ObservedSection>
        <ObservedSection id="contact" minHeight="850px">
          <Contact />
        </ObservedSection>
      </main>
      <Footer />
      <ThankYouOutro />
      <PortfolioAssistant />
    </ScrollSpyProvider>
  );
}
