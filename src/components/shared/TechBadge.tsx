import React from "react";
import { getTechIcon } from "../../lib/utils/techIcons";
import { resolveBadgeEntity } from "../../lib/utils/entityLinks";
import { LinkedText } from "./LinkedText";

export function TechBadge({
  name,
  className = "",
  size = "md",
}: {
  name: string;
  className?: string;
  size?: "sm" | "md";
}) {
  const Icon = getTechIcon(name);
  const entity = resolveBadgeEntity(name);
  const sizeClasses =
    size === "sm"
      ? "text-[11px] min-h-[28px] py-1 px-2.5 gap-1.5"
      : "text-[11px] sm:text-xs min-h-[32px] py-1 px-2.5 gap-1.5 sm:gap-2";
  const iconSize = size === "sm" ? "w-3.5 h-3.5" : "w-4 h-4";
  const baseClass = `group inline-flex items-center whitespace-nowrap shrink-0 max-w-full rounded-md font-mono font-medium bg-surface-secondary text-text-secondary border border-border-structural transition-colors hover:text-text-primary hover:border-border-highlight hover:bg-surface-elevated ${sizeClasses} ${className}`;

  if (entity) {
    return (
      <a
        href={entity.href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${name}, official ${entity.label} website (opens in a new tab)`}
        className={`${baseClass} no-underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-1 focus-visible:ring-offset-surface-primary`}
      >
        <Icon
          className={`${iconSize} shrink-0 text-text-secondary group-hover:text-text-primary transition-colors`}
          aria-hidden="true"
        />
        <span className="truncate">{name}</span>
      </a>
    );
  }

  return (
    <span className={baseClass}>
      <Icon
        className={`${iconSize} shrink-0 text-text-secondary group-hover:text-text-primary transition-colors`}
        aria-hidden="true"
      />
      <span className="truncate">
        <LinkedText text={name} />
      </span>
    </span>
  );
}
