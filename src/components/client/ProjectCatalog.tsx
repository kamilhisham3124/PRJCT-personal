"use client";

import React, { useState, useMemo } from "react";
import type { GitHubCommitItem } from "../../lib/validators/githubValidator";
import {
  filterCaseStudies,
  type CaseStudyCategoryId,
} from "../../lib/utils/caseStudyMeta";
import { CatalogToolbar } from "./CatalogToolbar";

export interface CaseStudyItem {
  slug: string;
  title: string;
  summary: string;
  tech_stack: string[];
  published_at: string;
  topCommit?: GitHubCommitItem | null;
}

export interface RenderedCaseStudyCards {
  slug: string;
  gridCard: React.ReactNode;
  listCard: React.ReactNode;
}

const PAGE_SIZE = 10;

export function ProjectCatalog({
  caseStudies,
  renderedCards = [],
}: {
  caseStudies: CaseStudyItem[];
  renderedCards?: RenderedCaseStudyCards[];
}) {
  const [activeCat, setActiveCat] = useState<CaseStudyCategoryId>("all");
  const [query, setQuery] = useState("");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const cardMap = useMemo(
    () => new Map(renderedCards.map((entry) => [entry.slug, entry])),
    [renderedCards]
  );

  const filtered = useMemo(
    () => filterCaseStudies(caseStudies, activeCat, query),
    [caseStudies, activeCat, query]
  );

  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const hasFilters = activeCat !== "all" || query.trim().length > 0;
  const activeFilterLabel =
    activeCat === "backend" ? "Backend" : activeCat === "fullstack" ? "Full-Stack" : null;
  const countCopy = activeFilterLabel
    ? `${filtered.length} ${filtered.length === 1 ? "project" : "projects"} (filter: ${activeFilterLabel})`
    : `${filtered.length} ${filtered.length === 1 ? "project" : "projects"}`;

  const resetFilters = () => {
    setActiveCat("all");
    setQuery("");
  };

  return (
    <div className="flex flex-col gap-5 sm:gap-6">
      <CatalogToolbar
        caseStudies={caseStudies}
        activeCat={activeCat}
        setActiveCat={setActiveCat}
        query={query}
        setQuery={setQuery}
        viewMode={viewMode}
        setViewMode={setViewMode}
        countCopy={countCopy}
        hasFilters={hasFilters}
        onResetFilters={resetFilters}
      />

      {filtered.length === 0 ? (
        <div className="linkhunt-card p-6 sm:p-8 flex flex-col items-start gap-3">
          <p className="text-sm font-medium text-text-primary">No case studies match your current filter.</p>
          <p className="text-xs text-text-secondary">Try clearing the stack keyword or switching back to all projects.</p>
          <button type="button" onClick={resetFilters} className="linkhunt-btn-secondary px-4 py-2 text-xs font-semibold">
            Clear filters
          </button>
        </div>
      ) : viewMode === "grid" ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filtered.map((study) => (
            <React.Fragment key={study.slug}>{cardMap.get(study.slug)?.gridCard ?? <span>{study.title}</span>}</React.Fragment>
          ))}
        </div>
      ) : (
        <div className="flex flex-col divide-y divide-border-structural border border-border-structural rounded-lg bg-surface-elevated overflow-hidden shadow-card">
          {filtered.map((study) => (
            <React.Fragment key={study.slug}>{cardMap.get(study.slug)?.listCard ?? <span>{study.title}</span>}</React.Fragment>
          ))}
        </div>
      )}

      {pageCount > 1 && (
        <div className="flex items-center justify-between gap-2 pt-3 border-t border-border-structural text-xs font-mono text-text-secondary">
          <span>{countCopy}</span>
        </div>
      )}
    </div>
  );
}
