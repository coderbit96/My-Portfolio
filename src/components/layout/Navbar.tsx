"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { FaBars, FaDownload, FaMoon, FaSun, FaTimes } from "react-icons/fa";
import InstallAppButton from "@/components/pwa/InstallAppButton";
import ButtonSweepText from "@/components/ui/ButtonSweepText";
import { navbarItems } from "@/data/navigation";
import { publicAssetUrl } from "@/lib/publicAssetUrl";
import { useScrollSpy } from "@/providers/ScrollSpyProvider";

const resumeHref = publicAssetUrl("resume/Joydip-Ghosh-Resume.pdf");

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const mobileMenuRef = useRef<HTMLDivElement | null>(null);
  const toggleButtonRef = useRef<HTMLButtonElement | null>(null);
  const { activeHref } = useScrollSpy();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /*
   * Restore the saved choice on mount. The markup ships data-theme="dark",
   * so without this a visitor who picked light mode lands back on dark
   * after every reload.
   */
  useEffect(() => {
    let saved: string | null = null;
    try {
      saved = window.localStorage.getItem("theme");
    } catch {
      // Private-mode / blocked storage: fall back to the default theme.
    }

    const next = saved === "light" ? "light" : "dark";
    setTheme(next);
    document.documentElement.dataset.theme = next;
  }, []);

  useEffect(() => {
    if (!open) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      window.requestAnimationFrame(() => toggleButtonRef.current?.focus());
    };

    window.addEventListener("keydown", onKeyDown);
    window.requestAnimationFrame(() => mobileMenuRef.current?.focus());

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const closeMobileMenu = () => setOpen(false);
  const toggleTheme = () => {
    const nextTheme = theme === "dark" ? "light" : "dark";
    setTheme(nextTheme);
    document.documentElement.dataset.theme = nextTheme;

    try {
      window.localStorage.setItem("theme", nextTheme);
    } catch {
      // Storage unavailable; the theme still applies for this session.
    }
  };

  const themeToggleLabel = theme === "dark" ? "Switch to light mode" : "Switch to dark mode";

  return (
    <motion.header
      initial={{ y: -16, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-0 z-50 w-full px-3 sm:px-5"
    >
      <nav
        data-scrolled={scrolled}
        className="site-navbar mx-auto flex h-14 w-full max-w-[1180px] items-center justify-between px-3 sm:px-4"
        data-motion-nav
        aria-label="Primary navigation"
      >
        <a
          href="#home"
          onClick={closeMobileMenu}
          className="group flex min-w-0 items-center gap-3 rounded-[12px] focus:outline-none focus-visible:ring-2 focus-visible:ring-brandBlue/50"
          aria-label="Joydip Ghosh home"
        >
          <span className="brand-mark grid h-12 w-12 shrink-0 place-items-center overflow-hidden rounded-[12px]">
            <Image
              src="/images/logo.png"
              alt="Joydip Ghosh logo"
              width={48}
              height={48}
              quality={75}
              className="h-full w-full object-cover"
            />
          </span>
          <span className="block truncate text-[0.86rem] font-semibold uppercase tracking-[0.16em] text-white sm:text-[1rem] sm:tracking-[0.22em]">
            Joydip Ghosh
          </span>
        </a>

        <div className="relative hidden items-center gap-1 lg:flex">
          <span className="motion-nav-pill" data-motion-nav-pill aria-hidden="true" />
          {navbarItems.map((item) => {
            const isActive = activeHref === item.href;

            return (
              <a
                key={item.href}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={`navbar-link ${isActive ? "navbar-link--active" : ""}`}
                data-motion-nav-link
              >
                {item.label}
              </a>
            );
          })}
        </div>

        <div className="hidden items-center gap-2 lg:flex">
          <button
            type="button"
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label={themeToggleLabel}
            title={themeToggleLabel}
          >
            {theme === "dark" ? <FaSun aria-hidden="true" /> : <FaMoon aria-hidden="true" />}
          </button>
          <a
            href={resumeHref}
            download="Joydip-Ghosh-Resume.pdf"
            className="navbar-cv-link"
            /* Contains the visible text ("Download Resume") so speech input
               can target the control by what it reads on screen. */
            aria-label="Download Resume - Joydip Ghosh"
          >
            <FaDownload aria-hidden="true" />
            <ButtonSweepText>Download Resume</ButtonSweepText>
          </a>
        </div>

        <button
          ref={toggleButtonRef}
          type="button"
          onClick={() => setOpen((value) => !value)}
          className="navbar-menu-button grid h-10 w-10 place-items-center rounded-[10px] lg:hidden"
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={open}
          aria-controls="mobile-navigation"
        >
          {open ? <FaTimes aria-hidden="true" /> : <FaBars aria-hidden="true" />}
        </button>
      </nav>

      <InstallAppButton />

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-navigation"
            ref={mobileMenuRef}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            tabIndex={-1}
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="mobile-navbar-panel mx-auto mt-2 w-full max-w-[1180px] p-2 lg:hidden"
          >
            <div className="grid gap-1">
              {navbarItems.map((item) => {
                const isActive = activeHref === item.href;

                return (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={closeMobileMenu}
                    aria-current={isActive ? "page" : undefined}
                    className={`mobile-navbar-link ${isActive ? "mobile-navbar-link--active" : ""}`}
                  >
                    {item.label}
                  </a>
                );
              })}
            </div>
            <a
              href={resumeHref}
              download="Joydip-Ghosh-Resume.pdf"
              onClick={closeMobileMenu}
              className="mobile-navbar-cv"
              aria-label="Download Joydip Ghosh resume"
            >
              <FaDownload aria-hidden="true" />
              <ButtonSweepText>Download Resume</ButtonSweepText>
            </a>
            <button
              type="button"
              className="theme-toggle theme-toggle--mobile"
              onClick={toggleTheme}
              aria-label={themeToggleLabel}
            >
              {theme === "dark" ? <FaSun aria-hidden="true" /> : <FaMoon aria-hidden="true" />}
              <ButtonSweepText>{theme === "dark" ? "Light mode" : "Dark mode"}</ButtonSweepText>
            </button>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </motion.header>
  );
}
