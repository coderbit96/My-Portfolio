import Reveal from "@/components/animations/Reveal";
import TextReveal from "@/components/animations/TextReveal";
import GradientText from "@/components/ui/GradientText";
import SectionEyebrow from "@/components/ui/SectionEyebrow";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  /*
   * Trailing words rendered in the accent gradient, matching the split
   * headings used across the other sections. Without it the whole title
   * stays plain rather than becoming one solid block of gradient.
   */
  accent?: string;
  description?: string;
}

export default function SectionHeading({ eyebrow, title, accent, description }: SectionHeadingProps) {
  return (
    <Reveal amount={0.35} className="mb-10 max-w-3xl text-left sm:mb-14">
      <SectionEyebrow className="mb-6">
        <TextReveal text={eyebrow} mode="scramble" />
      </SectionEyebrow>
      <h2 className="section-heading">
        {accent ? (
          <>
            <span>
              {title}{" "}
            </span>
            <GradientText>
              {accent}
            </GradientText>
          </>
        ) : (
          <GradientText>
            {title}
          </GradientText>
        )}
      </h2>
      {description ? <p className="section-intro-copy" data-motion-section-copy>{description}</p> : null}
    </Reveal>
  );
}
