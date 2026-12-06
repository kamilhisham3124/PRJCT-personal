"use client";

import React from "react";
import { PhosphorArrowUp } from "../icons/NavigationIcons";

export function BackToTopButton() {
  const scrollToTop = () => {
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
  };

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="Scroll back to top"
      className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-mono text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--surface-secondary)] rounded-lg border border-[var(--border-structural)] min-h-[44px] transition-colors"
    >
      <PhosphorArrowUp className="w-3.5 h-3.5" />
      <span>Top</span>
    </button>
  );
}
