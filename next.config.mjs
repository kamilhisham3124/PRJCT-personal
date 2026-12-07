const isProduction = process.env.NODE_ENV === "production";

// RESIDUAL RISK: 'unsafe-inline' in production script-src weakens XSS defense.
// Compensating controls: (1) strict CSP directives (object-src 'none', base-uri 'self',
// frame-ancestors 'none'); (2) React escapes rendered text by default; (3) zero user-controlled
// HTML insertion paths (sole dangerouslySetInnerHTML in layout.tsx injects constant THEME_INIT_SCRIPT);
// (4) strict input validation on /contact via Zod. See .context/SECURITY.md for nonce migration plan.
const scriptSrc = isProduction
  ? "script-src 'self' 'unsafe-inline'"
  : "script-src 'self' 'unsafe-eval' 'unsafe-inline'";

const cspHeader = [
  "default-src 'self'",
  scriptSrc,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://avatars.githubusercontent.com",
  "font-src 'self' data:",
  "connect-src 'self' https://api.github.com https://*.supabase.co https://api.vercel.com",
  "frame-ancestors 'none'",
  "form-action 'self'",
  "base-uri 'self'",
  "object-src 'none'",
].join("; ");

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "Content-Security-Policy", value: cspHeader },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
  webpack: (config, { webpack, isServer, dev }) => {
    // Exclude .context directory from webpack bundling (BND-04 build-time pipeline boundary)
    config.plugins.push(
      new webpack.IgnorePlugin({
        resourceRegExp: /[\\/]\.context[\\/]/,
      })
    );
    if (
      !isServer &&
      !dev &&
      config.optimization?.splitChunks &&
      typeof config.optimization.splitChunks === "object"
    ) {
      config.optimization.splitChunks.maxSize = 180 * 1024;
    }
    return config;
  },
};

export default nextConfig;
