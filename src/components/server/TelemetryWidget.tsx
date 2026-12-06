import React from "react";
import { vercelTelemetryAccessor } from "../../lib/accessors/vercelTelemetryAccessor";
import { TelemetryDisplay } from "../shared/TelemetryDisplay";

export interface TelemetryWidgetProps {
  initialState?: "loading" | "success" | "error" | "stale";
  compact?: boolean;
}

export async function TelemetryWidget({
  initialState,
  compact,
}: TelemetryWidgetProps = {}) {
  const isDemo = process.env.NODE_ENV !== "production" && !process.env.VERCEL_ANALYTICS_API_TOKEN;
  if (initialState === "loading") {
    return <TelemetryDisplay state="loading" compact={compact} />;
  }

  const result = await vercelTelemetryAccessor({
    metricSet: "edge_latency",
    windowMinutes: 60,
  });

  if (!result.ok) {
    const isMissingToken = result.error.errorType === "vercel_token_missing";
    return (
      <TelemetryDisplay
        state={isMissingToken ? "unavailable" : "error"}
        unavailableMessage={
          isMissingToken
            ? "Live telemetry is unavailable in this deployment. The /lab/telemetry page is a static architectural demo of the telemetry UI component."
            : undefined
        }
        compact={compact}
      />
    );
  }

  return (
    <TelemetryDisplay
      state="success"
      data={result.data}
      lastUpdatedAt={result.data.measuredAt}
      compact={compact}
      isDemo={isDemo}
    />
  );
}
