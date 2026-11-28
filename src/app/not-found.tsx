import React from "react";
import Link from "next/link";
import { Breadcrumb } from "../components/shared/Breadcrumb";
import { PhosphorArrowLeft, PhosphorHouse } from "../components/icons";

export default function NotFound() {
  return (
    <div className="min-h-[calc(100vh-20rem)] flex flex-col justify-between">
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "404 Not Found" }]} />
      <div className="flex-1 flex flex-col items-center justify-center text-center py-10 sm:py-16 gap-6 my-auto">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md text-xs font-mono font-medium bg-[var(--surface-secondary)] text-[var(--text-secondary)] border border-[var(--border-structural)]">
          <span>Error 404 &bull; Page Not Found</span>
        </div>

        <div className="max-w-md flex flex-col gap-3">
          <h1 className="text-4xl sm:text-5xl font-bold font-mono tracking-tight text-[var(--text-primary)]">
            404
          </h1>
          <h2 className="text-lg font-semibold text-[var(--text-primary)]">
            Page Not Found
          </h2>
          <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
            The page you are looking for doesn&apos;t exist or has moved.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-xs font-semibold linkhunt-btn-primary min-h-[44px]"
          >
            <PhosphorHouse className="w-3.5 h-3.5" />
            <span>Return Home</span>
          </Link>
          <Link
            href="/work"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-xs font-semibold linkhunt-btn-secondary min-h-[44px]"
          >
            <PhosphorArrowLeft className="w-3.5 h-3.5" />
            <span>Explore Case Studies</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
