import Image from "next/image";

export default function BrandLogo({ footer = false }: { footer?: boolean }) {
  return (
    <span className={`site-brand-logo${footer ? " site-brand-logo--footer" : ""}`}>
      <Image
        src="/images/brand-mark-purple-coral.png"
        alt=""
        width={256}
        height={256}
        sizes={footer ? "64px" : "52px"}
        className="site-brand-logo__mark"
      />
      <span className="site-brand-logo__copy">
        <span className="site-brand-logo__name">Joydip <span>Ghosh</span></span>
        <span className="site-brand-logo__tagline">AI Full Stack Developer</span>
      </span>
    </span>
  );
}
