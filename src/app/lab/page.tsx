import React from "react";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { TelemetryWidget } from "../../components/server/TelemetryWidget";
import { PhosphorArrowRight, PhosphorCheck } from "../../components/icons";
import { Breadcrumb } from "../../components/shared/Breadcrumb";
import { LinkedText } from "../../components/shared/LinkedText";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Lab",
  description: "Interactive engineering demonstrations, client-side state models, and edge telemetry.",
};

export default function LabIndexPage() {
  return (
    <div className="flex flex-col gap-8">
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Lab" }]} />
      <header>
        <h1 className="text-h1 font-display font-bold tracking-tight text-text-primary">
          Engineering Lab &amp; Demos
        </h1>
        <p className="text-sm sm:text-base text-text-secondary mt-2 max-w-[65ch] leading-relaxed">
          Interactive demonstrations of client-side state management, responsive UI composition,
          and benchmarked edge telemetry metrics.
        </p>
      </header>

      {/* Snapshot Telemetry Widget */}
      <TelemetryWidget />

      {/* Lab Modules Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="group linkhunt-card portfolio-card-interactive p-4 sm:p-6 flex flex-col justify-between">
          <div>
            <div className="relative w-full h-40 rounded-lg overflow-hidden border border-border-structural mb-4 bg-surface-terminal">
              <Image
                src="/images/lab-canvas.jpg"
                alt="Component Composition Sandbox"
                fill
                sizes="(max-width: 768px) 100vw, 500px"
                className="object-cover"
              />
            </div>
            <h2 className="text-lg font-display font-bold text-text-primary mb-2 group-hover:text-fg-accent group-hover:underline transition-colors motion-reduce:transition-none">
              Interactive Component Canvas
            </h2>
            <p className="text-sm text-text-secondary mb-4 leading-relaxed">
              <LinkedText text="Client-isolated architecture sandbox with Zustand state management. Toggle between Grid, Stack, and Split layouts with zero server round trips." />
            </p>
            <div className="space-y-1.5 mb-6">
              {[
                "Synchronous client-side layout transitions",
                "Capped history buffer preventing unbounded state growth",
                "Offline-capable state architecture",
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-2 text-xs text-text-secondary">
                  <PhosphorCheck className="w-3.5 h-3.5 text-status-success shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
          <Link
            href="/lab/canvas"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-fg-accent hover:underline pt-4 border-t border-border-structural min-h-[44px]"
          >
            <span>Open Interactive Canvas</span>
            <PhosphorArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform motion-reduce:transform-none" />
          </Link>
        </div>

        <div className="group linkhunt-card portfolio-card-interactive p-4 sm:p-6 flex flex-col justify-between">
          <div>
            <div className="relative w-full h-40 rounded-lg overflow-hidden border border-border-structural mb-4 bg-surface-terminal">
              <Image
                src="/images/lab-telemetry.jpg"
                alt="Edge Telemetry Snapshot"
                fill
                sizes="(max-width: 768px) 100vw, 500px"
                className="object-cover"
              />
            </div>
            <h2 className="text-lg font-display font-bold text-text-primary mb-2 group-hover:text-fg-accent group-hover:underline transition-colors motion-reduce:transition-none">
              Edge Telemetry Snapshot
            </h2>
            <p className="text-sm text-text-secondary mb-4 leading-relaxed">
              Expanded 24-hour historical telemetry view showing simulated edge latency,
              bundle sizes, and PoP node health benchmarks.
            </p>
            <div className="space-y-1.5 mb-6">
              {[
                "Low-latency edge distribution metrics",
                "Periodic background data revalidation",
                "Interactive health check verification",
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-2 text-xs text-text-secondary">
                  <PhosphorCheck className="w-3.5 h-3.5 text-status-success shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
          <Link
            href="/lab/telemetry"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-fg-accent hover:underline pt-4 border-t border-border-structural min-h-[44px]"
          >
            <span>Inspect 24-Hour Telemetry</span>
            <PhosphorArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform motion-reduce:transform-none" />
          </Link>
        </div>
      </div>
    </div>
  );
}
