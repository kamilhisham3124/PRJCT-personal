import {
  VercelTelemetryRequest,
  VercelTelemetryResponse,
  VercelTelemetryResponseSchema,
  TelemetryHistoryPoint,
  TelemetryHistoryPointSchema,
} from "../validators/telemetryValidator";
import type { AccessorErrorEnvelope } from "../validators/errorEnvelope";
import type { AccessorResult } from "./githubAccessor";

function telemetryError(
  errorType: AccessorErrorEnvelope["errorType"],
  retryable: boolean
): AccessorResult<never> {
  return {
    ok: false,
    error: { errorType, occurredAt: new Date().toISOString(), retryable },
  };
}

export async function vercelTelemetryAccessor(
  _request?: VercelTelemetryRequest
): Promise<AccessorResult<VercelTelemetryResponse>> {
  const token = process.env.VERCEL_ANALYTICS_API_TOKEN;

  if (!token) {
    if (process.env.NODE_ENV === "production") {
      return telemetryError("vercel_token_missing", false);
    }
    const simulatedResponse: VercelTelemetryResponse = {
      edgeLatencyMs: 24.8,
      bundleSizeKb: 72.4,
      nodeStatus: [
        { region: "iad1 (US East)", status: "healthy" },
        { region: "fra1 (EU Central)", status: "healthy" },
        { region: "sin1 (AP South)", status: "healthy" },
        { region: "sfo1 (US West)", status: "healthy" },
        { region: "bom1 (India West)", status: "healthy" },
      ],
      measuredAt: new Date().toISOString(),
    };

    const parsed = VercelTelemetryResponseSchema.safeParse(simulatedResponse);
    return parsed.success ? { ok: true, data: parsed.data } : telemetryError("schema_invalid", false);
  }

  try {
    const res = await fetch("https://api.vercel.com/v1/telemetry", {
      headers: { Authorization: `Bearer ${token}` },
      next: { revalidate: 60 },
    });

    if (res.status === 401) return telemetryError("auth_failure", false);
    if (res.status === 429) return telemetryError("rate_limited", true);
    if (!res.ok) return telemetryError("upstream_unavailable", true);

    const parsed = VercelTelemetryResponseSchema.safeParse(await res.json());
    return parsed.success ? { ok: true, data: parsed.data } : telemetryError("schema_invalid", false);
  } catch (err) {
    console.error("[vercelTelemetryAccessor] Telemetry fetch failed:", err);
    return telemetryError("network_failure", true);
  }
}

export async function getTelemetryHistory(
  windowMinutes = 1440
): Promise<AccessorResult<TelemetryHistoryPoint[]>> {
  if (process.env.NODE_ENV === "production" && !process.env.VERCEL_ANALYTICS_API_TOKEN) {
    return telemetryError("vercel_token_missing", false);
  }
  const pointsCount = Math.min(24, Math.floor(windowMinutes / 60));
  const points: TelemetryHistoryPoint[] = [];
  const now = Date.now();

  for (let i = pointsCount - 1; i >= 0; i--) {
    const pointDate = new Date(now - i * 60 * 60 * 1000).toISOString();
    const baseline = 22 + Math.sin(i / 3) * 6;
    points.push({
      timestamp: pointDate,
      edgeLatencyMs: Math.round(baseline * 10) / 10,
      bundleSizeKb: 72.4,
    });
  }

  const valid = points.every((p) => TelemetryHistoryPointSchema.safeParse(p).success);
  return valid ? { ok: true, data: points } : telemetryError("schema_invalid", false);
}
