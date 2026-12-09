import dynamic from "next/dynamic";
import { FaEnvelope, FaFacebookF, FaGithub, FaInstagram, FaLinkedinIn, FaMapMarkerAlt } from "react-icons/fa";
import SectionHeading from "@/components/ui/SectionHeading";

/*
 * The form pulls in react-hook-form, its resolvers and zod. It sits at the
 * very bottom of the page, so loading it eagerly only delayed the hero.
 * The placeholder reserves the form's height to keep the section from
 * shifting once the real form arrives.
 */
const ContactForm = dynamic(() => import("@/components/contact/ContactForm"), {
  loading: () => <div className="min-h-[26rem]" aria-hidden="true" />
});
const ContactWordSphere = dynamic(() => import("@/components/animations/ContactWordSphere"));
import Reveal from "@/components/animations/Reveal";
import { socials } from "@/data/socials";
import { contactEmail, contactLocation } from "@/data/profile";

const githubHref = socials.find((social) => social.label === "GitHub")?.href ?? "https://github.com/coderbit96";
const linkedinHref = socials.find((social) => social.label === "LinkedIn")?.href ?? "https://www.linkedin.com";
const facebookHref = socials.find((social) => social.label === "Facebook")?.href ?? "https://www.facebook.com";
const instagramHref = socials.find((social) => social.label === "Instagram")?.href ?? "https://www.instagram.com";

const contactDetails = [
  {
    label: "Email",
    value: contactEmail,
    href: `mailto:${contactEmail}`,
    icon: FaEnvelope,
    external: false
  },
  {
    label: "GitHub",
    value: githubHref.replace("https://", ""),
    href: githubHref,
    icon: FaGithub,
    external: true
  },
  {
    label: "LinkedIn",
    value: "Joydip Ghosh profile",
    href: linkedinHref,
    icon: FaLinkedinIn,
    external: true
  },
  {
    label: "Facebook",
    value: "Joydip Ghosh profile",
    href: facebookHref,
    icon: FaFacebookF,
    external: true
  },
  {
    label: "Instagram",
    value: "@joydip.88",
    href: instagramHref,
    icon: FaInstagram,
    external: true
  },
  {
    label: "Location",
    value: contactLocation,
    href: undefined,
    icon: FaMapMarkerAlt,
    external: false
  }
];

export default function Contact() {
  return (
    <section className="contact-v2 relative overflow-hidden" data-motion-contact>
      <div className="section-shell">
        <SectionHeading
          eyebrow="Contact"
          title="Have a project in mind?"
          accent="Let’s build it."
          description="I’m open to job opportunities, collaborations, freelance projects, and technical conversations. Share a few details, and I’ll get back to you soon."
        />
        <div className="grid items-start gap-6 lg:grid-cols-2 lg:gap-8">
          <Reveal amount={0.25} className="contact-form-panel glass rounded-[8px] p-3 sm:p-4">
            <ContactForm />

            <div className="contact-details mt-6 grid gap-3 border-t border-white/10 pt-5">
              {contactDetails.map((detail) => {
                const Icon = detail.icon;
                const content = (
                  <>
                    <span className="contact-details__icon">
                      <Icon aria-hidden="true" />
                    </span>
                    <span className="min-w-0">
                      <span className="contact-details__label">{detail.label}</span>
                      <span className="contact-details__value">{detail.value}</span>
                    </span>
                  </>
                );

                return detail.href ? (
                  <a
                    key={detail.label}
                    href={detail.href}
                    target={detail.external ? "_blank" : undefined}
                    rel={detail.external ? "me noreferrer" : undefined}
                    className="contact-details__item"
                    data-cursor={detail.external ? "link" : undefined}
                    aria-label={detail.label}
                  >
                    {content}
                  </a>
                ) : (
                  <span key={detail.label} className="contact-details__item contact-details__item--static">
                    {content}
                  </span>
                );
              })}
            </div>
          </Reveal>
          <div className="contact-animation-column min-w-0 lg:sticky lg:top-24">
            <ContactWordSphere />
          </div>
        </div>
      </div>
    </section>
  );
}
