import React from "react";
import type { Metadata } from "next";
import { vercelTelemetryAccessor, getTelemetryHistory } from "../../../lib/accessors/vercelTelemetryAccessor";
import { TelemetryDisplay } from "../../../components/shared/TelemetryDisplay";
import { Breadcrumb } from "../../../components/shared/Breadcrumb";
import { TelemetrySamplesPanel } from "../../../components/shared/TelemetrySamplesPanel";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Edge Telemetry",
  description: "Simulated edge response times and benchmarked node health metrics cached with 60-second background revalidation.",
};

export default async function LabTelemetryPage() {
  const telemetryRes = await vercelTelemetryAccessor({ metricSet: "edge_latency", windowMinutes: 60 });
  const historyRes = await getTelemetryHistory(1440);
  const isDemo = process.env.NODE_ENV !== "production" && !process.env.VERCEL_ANALYTICS_API_TOKEN;

  const isSuccess = telemetryRes.ok;
  const isMissingToken = !telemetryRes.ok && telemetryRes.error.errorType === "vercel_token_missing";
  const currentData = isSuccess ? telemetryRes.data : undefined;
  const historyPoints = historyRes.ok ? historyRes.data : [];

  return (
    <div className="flex flex-col gap-6 sm:gap-8 min-w-0">
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Lab", href: "/lab" }, { label: "Edge Telemetry" }]} />

      <header>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)]">
          Edge Telemetry &amp; Latency
        </h1>
        <p className="text-sm sm:text-base text-[var(--text-secondary)] mt-2 max-w-2xl leading-relaxed">
          Architectural telemetry view displaying edge response times and node health benchmarks cached with 60-second background revalidation.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start min-w-0">
        <div className="lg:col-span-8 flex flex-col gap-6 min-w-0">
          <TelemetrySamplesPanel points={historyPoints.slice(-8)} />
        </div>

        <aside className="lg:col-span-4 flex flex-col gap-6 min-w-0">
          <TelemetryDisplay
            state={isSuccess ? "success" : isMissingToken ? "unavailable" : "error"}
            data={currentData}
            lastUpdatedAt={currentData?.measuredAt}
            isDemo={isDemo}
            compact
          />

          <section className="linkhunt-card p-4 sm:p-6 min-w-0">
            <h3 className="text-xs font-mono font-medium uppercase tracking-wider text-[var(--text-secondary)] mb-3 pb-2 border-b border-[var(--border-structural)]">
              Regional Distribution
            </h3>
            <div className="flex flex-col gap-2">
              {currentData?.nodeStatus?.length ? (
                currentData.nodeStatus.map((node) => (
                  <div key={node.region} className="flex justify-between items-center p-2.5 rounded-lg bg-[var(--surface-secondary)] border border-[var(--border-structural)] text-xs">
                    <span className="font-medium text-[var(--text-primary)]">{node.region}</span>
                    <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-[10px] font-mono font-medium bg-status-success-bg text-status-success-fg border border-status-success-border">
                      <span className="w-1.5 h-1.5 rounded-full bg-status-success" />
                      {node.status}
                    </span>
                  </div>
                ))
              ) : (
                <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                  Regional PoP status is unavailable without configured Vercel telemetry credentials.
                </p>
              )}
            </div>
          </section>
        </aside>
      </div>
    </div>
  );
}
