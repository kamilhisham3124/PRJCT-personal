"use client";

import React, { useEffect, useRef, useState } from "react";
import { PhosphorCopy } from "../icons/ActionIcons";
import { PhosphorCheck } from "../icons/StatusIcons";

interface ShareLinkButtonProps {
  label?: string;
  path?: string;
  className?: string;
}

export function ShareLinkButton({
  label = "Copy page link",
  path,
  className = "",
}: ShareLinkButtonProps) {
  const [status, setStatus] = useState<"idle" | "copied" | "error">("idle");
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  async function handleCopy() {
    if (timerRef.current) clearTimeout(timerRef.current);
    try {
      const targetUrl = path
        ? new URL(path, window.location.origin).toString()
        : window.location.href;
      if (!navigator?.clipboard?.writeText) {
        throw new Error("Clipboard API unavailable");
      }
      await navigator.clipboard.writeText(targetUrl);
      setStatus("copied");
    } catch (err) {
      console.error("ShareLinkButton: Failed to copy link", err);
      setStatus("error");
    }
    timerRef.current = setTimeout(() => setStatus("idle"), 2200);
  }

  const buttonText =
    status === "copied" ? "Link copied" : status === "error" ? "Copy unavailable" : label;

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={label}
      className={`linkhunt-btn-secondary inline-flex items-center gap-2 px-3.5 py-2 text-xs font-mono shrink-0 motion-reduce:transform-none motion-reduce:transition-none ${className}`}
    >
      {status === "copied" ? (
        <PhosphorCheck className="w-3.5 h-3.5 text-status-success-fg" />
      ) : (
        <PhosphorCopy className="w-3.5 h-3.5 text-text-muted" />
      )}
      <span>{buttonText}</span>
      <span className="sr-only" aria-live="polite">
        {status === "copied" ? "Page link copied to clipboard." : status === "error" ? "Clipboard access unavailable." : ""}
      </span>
    </button>
  );
}

