"use client";

import React, { useState, useEffect, useRef } from "react";
import { PhosphorDownloadSimple, PhosphorArrowSquareOut } from "../icons/ActionIcons";
import { PhosphorCaretDown } from "../icons/NavigationIcons";
import { PhosphorFileText } from "../icons/StatusIcons";

export function ResumeMenuButton() {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsOpen(false);
        triggerRef.current?.focus();
      }
    };
    window.addEventListener("mousedown", handleClickOutside);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("mousedown", handleClickOutside);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  return (
    <div ref={containerRef} className="relative inline-block text-left">
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-haspopup="menu"
        aria-expanded={isOpen}
        aria-controls="resume-options-menu"
        aria-label="Resume options dropdown menu"
        className="inline-flex items-center gap-2 linkhunt-btn-secondary rounded-lg px-4 py-2.5 text-xs font-semibold min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-focus"
      >
        <PhosphorDownloadSimple className="w-3.5 h-3.5" />
        <span>Resume Options</span>
        <PhosphorCaretDown className={`w-3.5 h-3.5 transition-transform ${isOpen ? "rotate-180" : ""}`} />
      </button>

      {isOpen && (
        <div
          id="resume-options-menu"
          role="menu"
          aria-orientation="vertical"
          className="absolute left-0 sm:right-0 sm:left-auto mt-2 w-56 rounded-lg bg-[var(--surface-elevated)] border border-[var(--border-structural)] shadow-menu z-30 p-1.5 flex flex-col gap-1"
        >
          <a
            href="/resume.pdf?download=true"
            role="menuitem"
            onClick={() => setIsOpen(false)}
            className="flex items-center gap-2.5 px-3 py-2 rounded-md text-xs font-medium text-[var(--text-primary)] hover:bg-[var(--surface-secondary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-focus min-h-[44px]"
          >
            <PhosphorFileText className="w-4 h-4 text-[var(--text-secondary)] shrink-0" />
            <div>
              <span className="block font-semibold">Download PDF</span>
              <span className="block text-[10px] text-[var(--text-secondary)]">Standard A4 / ATS formatted</span>
            </div>
          </a>

          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            role="menuitem"
            onClick={() => setIsOpen(false)}
            className="flex items-center gap-2.5 px-3 py-2 rounded-md text-xs font-medium text-[var(--text-primary)] hover:bg-[var(--surface-secondary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-focus min-h-[44px]"
          >
            <PhosphorArrowSquareOut className="w-4 h-4 text-[var(--text-secondary)] shrink-0" />
            <div>
              <span className="block font-semibold">View in Browser</span>
              <span className="block text-[10px] text-[var(--text-secondary)]">Opens PDF in a new tab</span>
            </div>
          </a>
        </div>
      )}
    </div>
  );
}
