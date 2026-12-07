"use client";

import React, { useEffect, useState } from "react";
import { PhosphorSun, PhosphorMoon } from "../icons/ThemeIcons";

export type ThemeMode = "light" | "dark";

function readStoredTheme(): ThemeMode {
  try {
    return localStorage.getItem("theme") === "light" ? "light" : "dark";
  } catch {
    return "dark";
  }
}

function applyTheme(mode: ThemeMode): void {
  const root = document.documentElement;
  root.dataset.theme = mode;
  root.classList.remove("light", "dark");
  root.classList.add(mode);
  root.style.colorScheme = mode;
}

export function ThemeToggle() {
  const [theme, setTheme] = useState<ThemeMode>("dark");
  const [mounted, setMounted] = useState(false);
  const [announcement, setAnnouncement] = useState("");

  useEffect(() => {
    const sync = () => {
      const latest = readStoredTheme();
      applyTheme(latest);
      setTheme(latest);
    };
    sync();
    setMounted(true);
    window.addEventListener("storage", sync);
    window.addEventListener("portfolio-theme-sync", sync);
    return () => {
      window.removeEventListener("storage", sync);
      window.removeEventListener("portfolio-theme-sync", sync);
    };
  }, []);

  const handleToggle = () => {
    const next: ThemeMode = theme === "dark" ? "light" : "dark";
    applyTheme(next);
    try {
      localStorage.setItem("theme", next);
    } catch {
      // Storage may be unavailable in restricted browser contexts
    }
    setTheme(next);
    window.dispatchEvent(new Event("portfolio-theme-sync"));
    setAnnouncement(next === "light" ? "Switched to light mode" : "Switched to dark mode");
  };

  if (!mounted) {
    return (
      <div
        aria-hidden="true"
        className="w-11 h-11 rounded-lg border border-control-border bg-surface-elevated opacity-0"
      />
    );
  }

  const isDark = theme === "dark";
  const nextLabel = isDark ? "Switch to light mode" : "Switch to dark mode";

  return (
    <div className="relative inline-block">
      <button
        type="button"
        onClick={handleToggle}
        title={nextLabel}
        aria-label={`${isDark ? "Dark mode" : "Light mode"} active. ${nextLabel}.`}
        className="min-w-[44px] min-h-[44px] p-2.5 inline-flex items-center justify-center rounded-lg border border-control-border bg-surface-elevated text-text-secondary hover:text-text-primary hover:bg-surface-secondary hover:border-border-highlight focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-surface-header transition-colors motion-reduce:transition-none"
      >
        {isDark ? (
          <PhosphorMoon className="w-4 h-4 shrink-0 text-fg-accent" filled />
        ) : (
          <PhosphorSun className="w-4 h-4 shrink-0 text-fg-accent" />
        )}
      </button>
      <span className="sr-only" aria-live="polite">
        {announcement}
      </span>
    </div>
  );
}
