"use client";

import React from "react";
import {
  PhosphorSquaresFour,
  PhosphorList,
  PhosphorMagnifyingGlass,
  PhosphorX,
} from "../icons/ActionIcons";
import {
  matchesCaseStudyCategory,
  type CaseStudyCategoryId,
} from "../../lib/utils/caseStudyMeta";

const CATEGORIES: ReadonlyArray<{ id: CaseStudyCategoryId; label: string }> = [
  { id: "all", label: "All Projects" },
  { id: "backend", label: "Backend & Systems" },
  { id: "fullstack", label: "Full-Stack Web" },
];

interface CatalogToolbarProps {
  caseStudies: ReadonlyArray<{ slug: string }>;
  activeCat: CaseStudyCategoryId;
  setActiveCat: (cat: CaseStudyCategoryId) => void;
  query: string;
  setQuery: (q: string) => void;
  viewMode: "grid" | "list";
  setViewMode: (mode: "grid" | "list") => void;
  countCopy: string;
  hasFilters: boolean;
  onResetFilters: () => void;
}

export function CatalogToolbar({
  caseStudies,
  activeCat,
  setActiveCat,
  query,
  setQuery,
  viewMode,
  setViewMode,
  countCopy,
  hasFilters,
  onResetFilters,
}: CatalogToolbarProps) {
  return (
    <div className="flex flex-col gap-3 pb-3 border-b border-border-structural">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter case studies by category">
          {CATEGORIES.map((cat) => {
            const isActive = activeCat === cat.id;
            const count = caseStudies.filter((s) => matchesCaseStudyCategory(s, cat.id)).length;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCat(cat.id)}
                aria-pressed={isActive}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium min-h-[44px] transition-colors motion-reduce:transition-none ${
                  isActive
                    ? "bg-accent-primary text-fg-on-emphasis border border-transparent font-semibold shadow-card"
                    : "bg-control-rest text-text-secondary hover:text-text-primary border border-border-structural"
                }`}
              >
                <span>{cat.label}</span>
                <span className={`text-[11px] font-mono px-1.5 py-0.5 rounded ${isActive ? "bg-surface-elevated text-fg-accent font-semibold" : "bg-surface-primary text-text-secondary font-medium"}`}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        <div className="relative w-full md:w-64 shrink-0">
          <label htmlFor="project-catalog-search" className="sr-only">Filter case studies by technology or keyword</label>
          <PhosphorMagnifyingGlass className="w-4 h-4 text-text-muted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            id="project-catalog-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter stack or topic..."
            className="portfolio-input min-h-[44px] pl-9 pr-9 py-2 text-xs"
          />
          {query.trim().length > 0 && (
            <button type="button" onClick={() => setQuery("")} aria-label="Clear search query" className="absolute right-1 top-1/2 -translate-y-1/2 min-w-[36px] min-h-[36px] inline-flex items-center justify-center rounded-md text-text-secondary hover:text-text-primary">
              <PhosphorX className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      <div className="flex items-center justify-between gap-2 pt-2 border-t border-border-muted">
        <div className="flex flex-wrap items-center gap-2 min-w-0">
          <span className="text-xs font-medium text-text-secondary" aria-live="polite">{countCopy}</span>
          {hasFilters && (
            <button type="button" onClick={onResetFilters} className="text-xs font-medium text-fg-accent hover:underline min-h-[44px] px-1">
              Clear filters
            </button>
          )}
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <span className="text-[11px] font-mono text-text-secondary font-medium hidden sm:inline">View:</span>
          <div className="flex items-center rounded-lg border border-border-structural bg-surface-secondary p-0.5 shrink-0" role="group" aria-label="Layout switcher">
            <button type="button" onClick={() => setViewMode("grid")} aria-label="Grid layout" aria-pressed={viewMode === "grid"} className={`p-2.5 rounded min-h-[44px] min-w-[44px] inline-flex items-center justify-center transition-colors motion-reduce:transition-none ${viewMode === "grid" ? "bg-surface-elevated text-fg-accent border border-accent-border shadow-card" : "text-text-secondary hover:text-text-primary border border-transparent"}`}>
              <PhosphorSquaresFour className="w-4 h-4 shrink-0" aria-hidden="true" />
            </button>
            <button type="button" onClick={() => setViewMode("list")} aria-label="List layout" aria-pressed={viewMode === "list"} className={`p-2.5 rounded min-h-[44px] min-w-[44px] inline-flex items-center justify-center transition-colors motion-reduce:transition-none ${viewMode === "list" ? "bg-surface-elevated text-fg-accent border border-accent-border shadow-card" : "text-text-secondary hover:text-text-primary border border-transparent"}`}>
              <PhosphorList className="w-4 h-4 shrink-0" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
