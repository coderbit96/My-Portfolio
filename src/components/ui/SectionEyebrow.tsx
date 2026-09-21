import type { HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

/**
 * The rule-and-label eyebrow that sits above every section heading. It
 * replaces the pill badge the other sections used, so all of them open the
 * same way. The rule is the element GSAP scales in, and it is decorative,
 * so it stays hidden from assistive tech.
 */
export default function SectionEyebrow({
  children,
  className,
  ...props
}: HTMLAttributes<HTMLSpanElement>) {
  return (
    <span className={cn("about-reference-eyebrow", className)} {...props}>
      <i className="about-reference-eyebrow__line" aria-hidden="true" />
      <span>{children}</span>
    </span>
  );
}
