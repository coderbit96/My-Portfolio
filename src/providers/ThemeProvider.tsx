"use client";

import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { FaMoon, FaSun } from "react-icons/fa";
import "@/components/layout/Navbar.css";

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

const ThemeContext = createContext<{theme: ColorTheme | null; onToggle: () => void} | null>(null);

export function ThemeProvider({children}: {children: ReactNode}) {
  const [theme, setTheme] = useState<ColorTheme | null>(null);
  const sessionChoice = useRef<ColorTheme | null>(null);
  useEffect(() => {
    const systemPreference = window.matchMedia("(prefers-color-scheme: dark)");
    const syncTheme = () => {
      const nextTheme = sessionChoice.current ?? getSavedTheme() ?? (systemPreference.matches ? "dark" : "light");
      applyTheme(nextTheme);
      setTheme(nextTheme);
    };
    const onSystemPreferenceChange = () => {
      if (!getSavedTheme()) syncTheme();
    };
    const onStorage = (event: StorageEvent) => {
      if (event.key === THEME_STORAGE_KEY || event.key === null) {
        sessionChoice.current = null;
        syncTheme();
      }
    };

    syncTheme();
    systemPreference.addEventListener("change", onSystemPreferenceChange);
    window.addEventListener("storage", onStorage);

    return () => {
      systemPreference.removeEventListener("change", onSystemPreferenceChange);
      window.removeEventListener("storage", onStorage);
    };
  }, []);

  const toggleTheme = () => {
    const nextTheme: ColorTheme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    sessionChoice.current = nextTheme;
    applyTheme(nextTheme);
    setTheme(nextTheme);
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
    } catch {
      // The active session still changes theme when browser storage is blocked.
    }
  };

  return <ThemeContext.Provider value={{theme, onToggle: toggleTheme}}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) throw new Error("useTheme requires ThemeProvider");
  return context;
}

export function ThemeToggleButton() {
  const { theme, onToggle } = useTheme();
  const nextTheme = theme === "dark" ? "light" : "dark";

  return (
    <button
      type="button"
      className="theme-toggle-button"
      disabled={theme === null}
      onClick={onToggle}
      aria-label={`Switch to ${nextTheme} mode`}
      title={`Switch to ${nextTheme} mode`}
    >
      {theme === "dark" ? <FaSun aria-hidden="true" /> : <FaMoon aria-hidden="true" />}
    </button>
  );
}
