import React from "react";
import { PhosphorArrowUpRight, PhosphorBookOpen } from "../icons";
import { formatMonthYear } from "../../lib/utils/formatDate";
import { SurfaceCard } from "./SurfaceCard";

const INSIGHTS = [
  {
    title: "Designing Deterministic REST APIs with Django",
    date: "2026-02",
    readingTime: "5 min read",
    excerpt: "Structuring schema validation, standardized error envelopes, and idempotent handlers for backend reliability.",
    href: "https://github.com/kamilhisham3124/PRJCT-personal",
  },
  {
    title: "Zero-Dependency Next.js RSC Architecture",
    date: "2026-01",
    readingTime: "4 min read",
    excerpt: "Reducing client bundle footprint and eliminating fragile npm abstractions with native web standards and React Server Components.",
    href: "https://github.com/kamilhisham3124/PRJCT-personal",
  },
  {
    title: "Relational Integrity & Normalization in PostgreSQL",
    date: "2025-11",
    readingTime: "6 min read",
    excerpt: "Preventing silent data corruption through strict 3NF models, cascading foreign keys, and ACID transaction boundaries.",
    href: "https://github.com/kamilhisham3124/PRJCT-personal",
  },
];

export function WritingSection() {
  return (
    <section aria-label="Technical Writing and Insights" className="flex flex-col gap-3.5 sm:gap-5">
      <div className="flex items-center justify-between pb-2 border-b border-[var(--border-structural)]">
        <div>
          <h2 className="text-base font-semibold text-[var(--text-primary)]">Technical Writing &amp; Notes</h2>
          <p className="text-xs text-[var(--text-secondary)] mt-0.5">Architectural deep dives and repository technical notes.</p>
        </div>
        <PhosphorBookOpen className="w-4 h-4 text-fg-accent" />
      </div>

      <div className="flex flex-col border-b border-[var(--border-structural)]">
        {INSIGHTS.map((item, idx) => (
          <SurfaceCard
            key={item.title}
            variant="plain"
            as="article"
            className={`py-3 sm:py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-4 ${idx === 0 ? "border-t-0 pt-1" : ""}`}
          >
            <div className="flex flex-col gap-1 max-w-xl">
              <div className="flex items-center gap-2 text-[11px] font-mono text-text-secondary font-medium">
                <span>{formatMonthYear(item.date)}</span>
                <span>&bull;</span>
                <span>{item.readingTime}</span>
              </div>
              <h3 className="text-sm font-semibold text-text-primary">
                {item.title}
              </h3>
              <p className="text-xs text-text-secondary leading-relaxed">
                {item.excerpt}
              </p>
            </div>

            <a
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-semibold text-fg-accent hover:underline shrink-0 min-h-[44px]"
            >
              <span>GitHub Technical Note</span>
              <PhosphorArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </SurfaceCard>
        ))}
      </div>
    </section>
  );
}
