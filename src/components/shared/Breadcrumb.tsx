import React from "react";
import Link from "next/link";
import { PhosphorCaretRight } from "../icons";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export function Breadcrumb({ items }: { items: BreadcrumbItem[] }) {
  if (!items || items.length <= 1) {
    return null;
  }

  return (
    <nav aria-label="Breadcrumb" className="py-1">
      <ol className="flex flex-wrap items-center gap-1.5 text-xs font-mono text-[var(--text-secondary)]">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li key={item.label} className="inline-flex items-center gap-1.5 min-w-0">
              {index > 0 && <PhosphorCaretRight className="w-3.5 h-3.5 text-text-secondary shrink-0" aria-hidden="true" />}
              {isLast || !item.href ? (
                <span className="font-semibold text-text-primary truncate max-w-[180px] sm:max-w-none" aria-current={isLast ? "page" : undefined}>
                  {item.label}
                </span>
              ) : (
                <Link href={item.href} className="inline-flex items-center min-h-[44px] py-1 px-1.5 -my-2 -mx-1.5 hover:text-fg-accent transition-colors hover:underline shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-brand rounded">
                  {item.label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
