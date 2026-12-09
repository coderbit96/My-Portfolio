import Reveal from "@/components/animations/Reveal";
import FaqAccordion from "@/components/sections/FaqAccordion";
import SectionHeading from "@/components/ui/SectionHeading";
import { faqs } from "@/data/faq";

/**
 * Server component on purpose: the answers are the SEO payload, so they ship
 * in the initial HTML rather than waiting on hydration. Native <details>
 * keeps the accordion keyboard- and screen-reader-accessible with no JS, and
 * crawlers read collapsed <details> content normally.
 */
export default function Faq() {
  return (
    <div className="section-shell">
      <SectionHeading
        eyebrow="FAQ"
        title="Frequently Asked"
        accent="Questions"
        description="This section answers common questions about hiring Joydip Ghosh as an AI Full Stack Developer, the technologies he works with, and the projects he takes on."
      />

      <Reveal amount={0.2} className="faq-list">
        <FaqAccordion items={faqs} />
      </Reveal>
    </div>
  );
}
