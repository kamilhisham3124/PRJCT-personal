import React from "react";
import type { Metadata } from "next";
import { CodeCanvas } from "../../../components/client/CodeCanvas";
import { Breadcrumb } from "../../../components/shared/Breadcrumb";
import { SurfaceCard } from "../../../components/shared/SurfaceCard";
import { LinkedText } from "../../../components/shared/LinkedText";

export const metadata: Metadata = {
  title: "Interactive Canvas",
  description: "Interactive component canvas demonstrating modular React architecture and synchronous client state management.",
};

export default function LabCanvasPage() {
  return (
    <div className="flex flex-col gap-5 sm:gap-8">
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Lab", href: "/lab" },
          { label: "Interactive Canvas" },
        ]}
      />

      <header>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)]">
          Interactive Component Canvas
        </h1>
        <p className="text-sm sm:text-base text-[var(--text-secondary)] mt-2 max-w-2xl leading-relaxed">
          <LinkedText text="Demonstrates modular React component composition and client-side state management. Layout transitions update synchronously in Zustand without network requests." />
        </p>
      </header>

      {/* Interactive Workbench */}
      <CodeCanvas initialLayout="grid" />

      {/* Architectural Justification Notes */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 sm:gap-5 md:border-t md:border-border-structural md:pt-5">
        <SurfaceCard variant="plain" className="pt-3 md:pt-0 md:border-t-0">
          <div className="text-xs font-mono font-medium text-fg-accent mb-1">
            Fast Interaction
          </div>
          <h3 className="text-sm font-semibold text-[var(--text-primary)] mb-1.5">
            Zero Network Overhead
          </h3>
          <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
            Zero network dependency once mounted. The canvas continues functioning
            identically when offline, isolating presentation from network jitter.
          </p>
        </SurfaceCard>

        <SurfaceCard variant="plain" className="pt-3 md:pt-0 md:border-t-0">
          <div className="text-xs font-mono font-medium text-fg-accent mb-1">
            State Scope
          </div>
          <h3 className="text-sm font-semibold text-[var(--text-primary)] mb-1.5">
            State Isolation
          </h3>
          <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
            <LinkedText text="Zustand state store is isolated to this subtree, and state history is capped to prevent unbounded memory growth." />
          </p>
        </SurfaceCard>

        <SurfaceCard variant="plain" className="pt-3 md:pt-0 md:border-t-0">
          <div className="text-xs font-mono font-medium text-fg-accent mb-1">
            Accessibility
          </div>
          <h3 className="text-sm font-semibold text-[var(--text-primary)] mb-1.5">
            Keyboard Operability
          </h3>
          <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
            Fully keyboard navigable with Tab, Enter, and Space. Accessible attributes
            and live regions provide screen-reader parity.
          </p>
        </SurfaceCard>
      </div>
    </div>
  );
}
