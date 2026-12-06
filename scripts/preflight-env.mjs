const requiredInProduction = [
  { key: "NEXT_PUBLIC_SUPABASE_URL", alt: "SUPABASE_URL", impact: "/contact form Server Action shows direct-email fallback" },
  { key: "NEXT_PUBLIC_SUPABASE_ANON_KEY", alt: "SUPABASE_ANON_KEY", impact: "/contact form Server Action shows direct-email fallback" },
  { key: "VERCEL_ANALYTICS_API_TOKEN", alt: null, impact: "/lab and /lab/telemetry display static unavailable state" },
  { key: "GITHUB_API_TOKEN", alt: null, impact: "GitHub commit lookup relies on 60 req/hr unauthenticated IP quota" },
];

if (process.env.NODE_ENV === "production") {
  const missing = requiredInProduction.filter(({ key, alt }) => {
    const primarySet = Boolean(process.env[key]);
    const altSet = alt ? Boolean(process.env[alt]) : false;
    return !primarySet && !altSet;
  });

  if (missing.length > 0) {
    console.warn("[PREFLIGHT WARNING] Missing recommended production environment variables:");
    for (const item of missing) {
      console.warn(`  - ${item.key}${item.alt ? ` (or ${item.alt})` : ""}: ${item.impact}`);
    }
  } else {
    console.log("[PREFLIGHT PASS] All production environment variables are defined.");
  }
} else {
  console.log("[PREFLIGHT INFO] Non-production environment detected; local development fallbacks allowed.");
}
