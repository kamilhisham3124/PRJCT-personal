import React from "react";
import Link from "next/link";
import { getAllCaseStudies, getResumeContent } from "../content";
import { PhosphorArrowRight, PhosphorMapPin } from "../components/icons";
import { SocialProofBar } from "../components/shared/SocialProofBar";
import { TechBadge } from "../components/shared/TechBadge";
import { WritingSection } from "../components/shared/WritingSection";
import { HeroWelcomePanel } from "../components/shared/HeroWelcomePanel";
import { LinkedText } from "../components/shared/LinkedText";
import { formatMonthYear } from "../lib/utils/formatDate";
import { getCaseStudyCategory } from "../lib/utils/caseStudyMeta";

export const dynamic = "force-static";

export default function HomePage() {
  const caseStudies = getAllCaseStudies();
  const resume = getResumeContent();

  return (
    <div className="flex flex-col gap-6 sm:gap-10 min-w-0">
      {/* Identity & Visitor Welcome Hero */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch pb-6 sm:pb-8 border-b border-border-structural min-w-0">
        <div className="lg:col-span-7 flex flex-col justify-center gap-4 min-w-0">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-status-success-bg text-status-success-fg border border-status-success-border">
              <span className="w-2 h-2 rounded-full bg-status-success" aria-hidden="true" />
              <span>Available for full-time engineering roles</span>
            </span>
            <span className="inline-flex items-center gap-1 text-xs text-text-secondary">
              <PhosphorMapPin className="w-3.5 h-3.5 text-fg-accent shrink-0" />
              <span>India / Remote</span>
            </span>
          </div>

          <div className="flex flex-col gap-1.5">
            <h1 className="text-hero font-display font-bold tracking-tight text-text-primary">
              {resume.name}
            </h1>
            <p className="text-sm sm:text-base font-medium text-fg-accent">
              Backend &amp; Full-Stack Software Engineer
            </p>
          </div>

          <p className="text-sm sm:text-base text-text-secondary leading-relaxed max-w-[65ch]">
            <LinkedText text={resume.persona_statement} />
          </p>

          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 pt-1">
            <Link href="/work" className="px-5 py-2.5 rounded-lg text-xs linkhunt-btn-primary motion-reduce:transform-none motion-reduce:transition-none">
              <span>Explore Case Studies</span>
            </Link>
            <Link href="/about" className="px-5 py-2.5 rounded-lg text-xs font-semibold linkhunt-btn-secondary motion-reduce:transform-none motion-reduce:transition-none">
              <span>Experience &amp; Education</span>
            </Link>
            <Link href="/lab" className="px-4 py-2.5 rounded-lg text-xs font-semibold linkhunt-btn-secondary motion-reduce:transform-none motion-reduce:transition-none">
              <span>Systems Lab</span>
            </Link>
          </div>
        </div>

        <HeroWelcomePanel />
      </section>

      {/* Core Technology Stack */}
      <SocialProofBar />

      {/* Featured Case Studies */}
      <section id="case-studies" aria-label="Featured Case Studies" className="flex flex-col gap-4 sm:gap-5 min-w-0">
        <div className="flex items-baseline justify-between pb-2 border-b border-border-structural">
          <h2 className="text-base sm:text-lg font-display font-bold tracking-tight text-text-primary">Featured Case Studies</h2>
          <Link href="/work" className="inline-flex items-center gap-1 text-xs font-medium text-fg-accent hover:underline min-h-[44px]">
            <span>All projects ({caseStudies.length})</span>
            <PhosphorArrowRight className="w-3.5 h-3.5 shrink-0" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
          {caseStudies.length === 0 && (
            <p className="text-sm text-text-secondary py-6">No production case studies available.</p>
          )}
          {caseStudies.map((study) => (
            <article key={study.slug} className="group linkhunt-card portfolio-card-interactive p-5 sm:p-6 flex flex-col gap-3 min-w-0">
              <div className="flex items-center justify-between gap-2 text-[11px] font-mono">
                <span className="text-fg-accent font-medium">{getCaseStudyCategory(study.slug)}</span>
                <span className="text-text-secondary font-medium shrink-0">
                  {formatMonthYear(study.published_at)}
                </span>
              </div>

              <h3 className="text-base sm:text-lg font-display font-bold text-text-primary group-hover:text-fg-accent transition-colors motion-reduce:transition-none leading-snug">
                <Link href={`/work/${study.slug}`} className="hover:underline inline-flex items-center min-h-[44px] py-1">
                  {study.title}
                </Link>
              </h3>

              <p className="text-xs sm:text-sm text-text-secondary leading-relaxed">
                <LinkedText text={study.summary} />
              </p>

              <div className="flex flex-wrap gap-1.5 pt-1">
                {study.tech_stack.map((t) => (
                  <TechBadge key={t} name={t} size="sm" />
                ))}
              </div>

              <div className="mt-auto flex items-center justify-between gap-2 pt-3 border-t border-border-structural text-xs">
                <span className="text-[11px] font-mono text-text-secondary">
                  {study.verifiable_metrics?.[0]?.value || "Architecture Case Study"}
                </span>
                <Link href={`/work/${study.slug}`} className="inline-flex items-center gap-1 text-xs font-semibold text-fg-accent hover:underline min-h-[44px] whitespace-nowrap shrink-0">
                  <span>View Project</span>
                  <PhosphorArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform motion-reduce:transform-none shrink-0" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Architecture Notes & Codebase */}
      <WritingSection />
    </div>
  );
}
