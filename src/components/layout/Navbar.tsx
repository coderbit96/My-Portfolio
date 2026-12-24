"use client";

import { AnimatePresence, motion } from "framer-motion";
import BrandLogo from "@/components/ui/BrandLogo";
import { useEffect, useRef, useState } from "react";
import type { PointerEvent } from "react";
import "./Navbar.css";
import { FaBars, FaDownload, FaMoon, FaSun, FaTimes } from "react-icons/fa";
import InstallAppButton from "@/components/pwa/InstallAppButton";
import ButtonSweepText from "@/components/ui/ButtonSweepText";
import { navbarItems } from "@/data/navigation";
import { publicAssetUrl } from "@/lib/publicAssetUrl";
import { useScrollSpy } from "@/providers/ScrollSpyProvider";

const resumeHref = publicAssetUrl("resume/Joydip-Ghosh-Resume.pdf");
const THEME_STORAGE_KEY = "joydip-portfolio-theme";
type ColorTheme = "light" | "dark";

function getSavedTheme(): ColorTheme | null {
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    return saved === "dark" || saved === "light" ? saved : null;
  } catch {
    return null;
  }
}

function applyTheme(theme: ColorTheme) {
  document.documentElement.dataset.theme = theme;
  document.documentElement.style.colorScheme = theme;
  document.querySelector<HTMLMetaElement>('meta[name="theme-color"]')?.setAttribute(
    "content",
    theme === "dark" ? "#0A0910" : "#FAF7FF"
  );
}

function ThemeToggleButton({ theme, onToggle }: { theme: ColorTheme; onToggle: () => void }) {
  const nextTheme = theme === "dark" ? "light" : "dark";

  return (
    <button
      type="button"
      className="theme-toggle-button"
      onClick={onToggle}
      aria-label={`Switch to ${nextTheme} mode`}
      aria-pressed={theme === "dark"}
      title={`Switch to ${nextTheme} mode`}
    >
      {theme === "dark" ? <FaSun aria-hidden="true" /> : <FaMoon aria-hidden="true" />}
    </button>
  );
}

function moveNavHighlight(event: PointerEvent<HTMLAnchorElement>) {
  if (event.pointerType !== "mouse") return;
  const link = event.currentTarget;
  const bounds = link.getBoundingClientRect();
  link.style.setProperty("--nav-light-x", `${((event.clientX - bounds.left) / bounds.width) * 100}%`);
  link.style.setProperty("--nav-light-y", `${((event.clientY - bounds.top) / bounds.height) * 100}%`);
}

function resetNavHighlight(event: PointerEvent<HTMLAnchorElement>) {
  event.currentTarget.style.removeProperty("--nav-light-x");
  event.currentTarget.style.removeProperty("--nav-light-y");
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [theme, setTheme] = useState<ColorTheme>("light");
  const mobileMenuRef = useRef<HTMLDivElement | null>(null);
  const toggleButtonRef = useRef<HTMLButtonElement | null>(null);
  const { activeHref } = useScrollSpy();

  useEffect(() => {
    const desktopNavigation = window.matchMedia("(min-width: 1280px)");
    const closeOnDesktop = () => {
      if (desktopNavigation.matches) setOpen(false);
    };
    desktopNavigation.addEventListener("change", closeOnDesktop);
    return () => desktopNavigation.removeEventListener("change", closeOnDesktop);
  }, []);

  useEffect(() => {
    const systemPreference = window.matchMedia("(prefers-color-scheme: dark)");
    const syncTheme = () => {
      const nextTheme = getSavedTheme() ?? (systemPreference.matches ? "dark" : "light");
      applyTheme(nextTheme);
      setTheme(nextTheme);
    };
    const onSystemPreferenceChange = () => {
      if (!getSavedTheme()) syncTheme();
    };
    const onStorage = (event: StorageEvent) => {
      if (event.key === THEME_STORAGE_KEY || event.key === null) syncTheme();
    };

    syncTheme();
    systemPreference.addEventListener("change", onSystemPreferenceChange);
    window.addEventListener("storage", onStorage);

    return () => {
      systemPreference.removeEventListener("change", onSystemPreferenceChange);
      window.removeEventListener("storage", onStorage);
    };
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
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
    const nextTheme: ColorTheme = theme === "dark" ? "light" : "dark";
    applyTheme(nextTheme);
    setTheme(nextTheme);
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
    } catch {
      // The active session still changes theme when browser storage is blocked.
    }
  };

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
          <BrandLogo />
        </a>

        <div className="relative hidden items-center gap-1 xl:flex">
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
                onPointerMove={moveNavHighlight}
                onPointerLeave={resetNavHighlight}
              >
                <span className="navbar-link-label">{item.label}</span>
              </a>
            );
          })}
        </div>

        <div className="hidden items-center gap-2 xl:flex">
          <ThemeToggleButton theme={theme} onToggle={toggleTheme} />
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

        <div className="flex shrink-0 items-center gap-2 xl:hidden">
          <ThemeToggleButton theme={theme} onToggle={toggleTheme} />
          <button
            ref={toggleButtonRef}
            type="button"
            onClick={() => setOpen((value) => !value)}
            className="navbar-menu-button grid h-11 w-11 shrink-0 place-items-center rounded-[10px]"
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={open}
            aria-controls="mobile-navigation"
          >
            {open ? <FaTimes aria-hidden="true" /> : <FaBars aria-hidden="true" />}
          </button>
        </div>
      </nav>

      <InstallAppButton menuOpen={open} />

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
            className="mobile-navbar-panel mx-auto mt-2 w-full max-w-[1180px] p-2 xl:hidden"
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
                    onPointerMove={moveNavHighlight}
                    onPointerLeave={resetNavHighlight}
                  >
                    <span className="navbar-link-label">{item.label}</span>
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
          </motion.div>
        ) : null}
      </AnimatePresence>
    </motion.header>
  );
}
