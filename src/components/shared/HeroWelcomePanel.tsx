import React from "react";
import Link from "next/link";
import { PhosphorArrowRight } from "../icons";

const EXPLORE_ROUTES = [
  {
    href: "/work",
    label: "Case Studies & Architecture",
    detail: "Django REST, PostgreSQL & SQLite systems",
  },
  {
    href: "/about",
    label: "Experience, Education & Resume",
    detail: "Role history, Anna University degree & PDF resume",
  },
  {
    href: "/contact",
    label: "Direct Inquiry & Channels",
    detail: "Quick message form and direct Gmail link",
  },
] as const;

export function HeroWelcomePanel() {
  return (
    <aside
      aria-label="Visitor welcome and portfolio guide"
      className="lg:col-span-5 rounded-xl border border-border-structural bg-surface-elevated p-5 sm:p-6 flex flex-col justify-between gap-4 min-w-0"
    >
      <div className="flex flex-col gap-2">
        <h2 className="text-base font-semibold text-text-primary">
          Welcome, glad you are here
        </h2>
        <p className="text-xs sm:text-sm text-text-secondary leading-relaxed">
          Thank you for taking the time to review my work. Whether you are recruiting for an engineering role, preparing for a technical interview, leading a team, or exploring a project collaboration, everything here is structured for quick, honest evaluation.
        </p>
      </div>

      <nav aria-label="Key portfolio destinations" className="flex flex-col divide-y divide-border-muted border-t border-border-structural pt-1">
        {EXPLORE_ROUTES.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="group py-2.5 min-h-[44px] flex items-center justify-between gap-3 text-left transition-colors hover:text-fg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-focus rounded"
          >
            <span className="min-w-0">
              <span className="block text-xs font-semibold text-text-primary group-hover:text-fg-accent transition-colors">
                {item.label}
              </span>
              <span className="block text-[11px] text-text-secondary leading-snug">
                {item.detail}
              </span>
            </span>
            <PhosphorArrowRight className="w-3.5 h-3.5 text-text-secondary group-hover:text-fg-accent group-hover:translate-x-0.5 transition-all shrink-0" />
          </Link>
        ))}
      </nav>
    </aside>
  );
}
