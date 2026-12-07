import React from "react";
import Link from "next/link";
import { PhosphorArrowRight } from "../icons";

const EXPLORE_ROUTES = [
  {
    index: "01",
    href: "/about",
    label: "Experience, Education & Resume",
    detail: "Clovion & Pantech roles, Anna University CSE & PDF",
  },
  {
    index: "02",
    href: "/work",
    label: "Case Studies & Architecture",
    detail: "Django REST, PostgreSQL & SQLite system design",
  },
  {
    index: "03",
    href: "/lab",
    label: "Interactive Systems Lab",
    detail: "Zustand layout canvas & simulated telemetry tables",
  },
  {
    index: "04",
    href: "/contact",
    label: "Direct Inquiry & Channels",
    detail: "Contact form, Gmail link, GitHub & LinkedIn",
  },
] as const;

export function HeroWelcomePanel() {
  return (
    <aside
      aria-label="Visitor welcome and portfolio guide"
      className="lg:col-span-5 linkhunt-card p-5 sm:p-6 flex flex-col justify-between gap-4 min-w-0"
    >
      <div className="flex flex-col gap-1.5">
        <span className="text-[11px] font-mono uppercase tracking-wider text-fg-accent font-medium">
          Candidate Assessment Guide
        </span>
        <h2 className="text-base font-display font-bold text-text-primary">
          Welcome, glad you are here
        </h2>
        <p className="text-xs sm:text-sm text-text-secondary leading-relaxed">
          Whether you are hiring for a backend or full-stack role, preparing for a technical interview, or reviewing code architecture, all four core areas below are structured for quick evaluation.
        </p>
      </div>

      <nav aria-label="Key portfolio destinations" className="flex flex-col divide-y divide-border-muted border-t border-border-structural pt-1">
        {EXPLORE_ROUTES.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="group py-2.5 min-h-[44px] flex items-center justify-between gap-3 text-left transition-colors motion-reduce:transition-none hover:text-fg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-focus rounded"
          >
            <span className="flex items-start gap-2.5 min-w-0">
              <span className="text-[11px] font-mono font-semibold text-fg-accent pt-0.5 shrink-0">
                {item.index}
              </span>
              <span className="min-w-0">
                <span className="block text-xs font-semibold text-text-primary group-hover:text-fg-accent transition-colors motion-reduce:transition-none">
                  {item.label}
                </span>
                <span className="block text-[11px] text-text-secondary leading-snug">
                  {item.detail}
                </span>
              </span>
            </span>
            <PhosphorArrowRight className="w-3.5 h-3.5 text-text-secondary group-hover:text-fg-accent group-hover:translate-x-0.5 transition-all motion-reduce:transform-none motion-reduce:transition-none shrink-0" />
          </Link>
        ))}
      </nav>
    </aside>
  );
}
