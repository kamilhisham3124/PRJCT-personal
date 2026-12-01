import React from "react";
import Link from "next/link";
import { PhosphorArrowRight, PhosphorArrowUpRight, PhosphorBookOpen } from "../icons";
import { SurfaceCard } from "./SurfaceCard";
import { LinkedText } from "./LinkedText";

const ENGINEERING_HIGHLIGHTS = [
  {
    title: "Backend Practice & Role Experience",
    scope: "Clovion Tech Solutions Pvt. Ltd. & B.E. Computer Science",
    excerpt: "Full-time trainee experience designing normalized SQL models, DRF endpoints, and multi-module CRUD permissions alongside academic foundations.",
    href: "/about",
    cta: "View Background & Resume",
    external: false,
  },
  {
    title: "Client State & Telemetry Sandbox",
    scope: "Interactive Systems Lab",
    excerpt: "Zustand layout state transitions tested completely offline alongside 24-hour simulated edge benchmark telemetry tables.",
    href: "/lab",
    cta: "Open Systems Lab",
    external: false,
  },
  {
    title: "Portfolio Codebase & Validation Contracts",
    scope: "kamilhisham3124/PRJCT-personal",
    excerpt: "Next.js 15 App Router source repository enforcing Zod boundary validation, strict TypeScript contracts, and automated CI checks.",
    href: "https://github.com/kamilhisham3124/PRJCT-personal",
    cta: "View Repository",
    external: true,
  },
];

export function WritingSection() {
  return (
    <section aria-label="Experience, Lab, and Source Code" className="flex flex-col gap-3.5 sm:gap-5">
      <div className="flex items-center justify-between pb-2 border-b border-[var(--border-structural)]">
        <div>
          <h2 className="text-base font-semibold text-[var(--text-primary)]">Engineering Practice &amp; Source</h2>
          <p className="text-xs text-[var(--text-secondary)] mt-0.5">Background credentials, interactive architecture demos, and repository source.</p>
        </div>
        <PhosphorBookOpen className="w-4 h-4 text-fg-accent shrink-0" />
      </div>

      <div className="flex flex-col border-b border-[var(--border-structural)]">
        {ENGINEERING_HIGHLIGHTS.map((item, idx) => (
          <SurfaceCard
            key={item.title}
            variant="plain"
            as="article"
            className={`py-3 sm:py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-4 ${idx === 0 ? "border-t-0 pt-1" : ""}`}
          >
            <div className="flex flex-col gap-1 max-w-xl">
              <span className="text-[11px] font-mono text-fg-accent font-medium">
                <LinkedText text={item.scope} />
              </span>
              <h3 className="text-sm font-semibold text-text-primary">
                {item.title}
              </h3>
              <p className="text-xs text-text-secondary leading-relaxed">
                <LinkedText text={item.excerpt} />
              </p>
            </div>

            {item.external ? (
              <a
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-semibold text-fg-accent hover:underline shrink-0 min-h-[44px]"
              >
                <span>{item.cta}</span>
                <PhosphorArrowUpRight className="w-3.5 h-3.5 shrink-0" />
              </a>
            ) : (
              <Link
                href={item.href}
                className="inline-flex items-center gap-1 text-xs font-semibold text-fg-accent hover:underline shrink-0 min-h-[44px]"
              >
                <span>{item.cta}</span>
                <PhosphorArrowRight className="w-3.5 h-3.5 shrink-0" />
              </Link>
            )}
          </SurfaceCard>
        ))}
      </div>
    </section>
  );
}
