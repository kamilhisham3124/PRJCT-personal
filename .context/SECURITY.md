# SECURITY.md - Content Security Policy & Hardening Plan

## Current CSP Posture (`next.config.mjs`)

- **Development (`NODE_ENV !== "production"`):**
  `script-src 'self' 'unsafe-eval' 'unsafe-inline'` (retained for Next.js HMR and React Fast Refresh).
- **Production (`NODE_ENV === "production"`):**
  `script-src 'self' 'unsafe-inline'` (`'unsafe-eval'` removed; runtime `eval()` blocked).

## Residual Risk Assessment

Retaining `'unsafe-inline'` in production `script-src` weakens defense-in-depth against DOM/stored XSS if an attacker could inject an inline script tag. Current compensating controls limit this exposure:
1. Strict CSP constraints (`default-src 'self'`, `object-src 'none'`, `base-uri 'self'`, `frame-ancestors 'none'`, `form-action 'self'`).
2. Zero user-controlled HTML insertion paths in `src/` (React auto-escapes rendered values; the only `dangerouslySetInnerHTML` usage in `src/app/layout.tsx` injects the static string constant `THEME_INIT_SCRIPT`).
3. Zod schema validation and control-character stripping on `/contact` (`ContactFormInputSchema`, `submitContactForm.ts`).
4. Explicit security response headers (`X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy: camera=(), microphone=(), geolocation=()`).

## CSP Migration Plan (Deferred Nonce-Based `script-src`)

**Why nonce-based CSP was deferred:**
Per `.context/ARCHITECTURE.md` Section 5, five core routes (`/`, `/work`, `/work/[slug]`, `/about`, `/contact`) are frozen as `force-static` / `generateStaticParams` prerendered HTML. Next.js middleware cannot rewrite `<script nonce="...">` attributes on pre-generated static HTML responses without switching routes to dynamic rendering (`force-dynamic`), which alters latency, infrastructure cost, and architectural invariants. Additionally, `next.config.mjs` static `headers()` are evaluated independently of per-request middleware headers.

**Path to eliminate `'unsafe-inline'` cleanly in a future milestone:**
1. Move `THEME_INIT_SCRIPT` in `src/app/layout.tsx` into a static `/public/theme-init.js` asset (eliminating custom inline `<script dangerouslySetInnerHTML>`) or switch root/static routes to dynamic rendering only after human sign-off on `.context/ARCHITECTURE.md` §5.
2. Add root `middleware.ts` generating a per-request CSP nonce (`crypto.randomUUID()` / base64), forwarding `x-nonce` on request headers, and setting `Content-Security-Policy` directly on the middleware response (removing CSP from static `next.config.mjs` `headers()`).
3. Verify SSR/hydration and `Cache-Control` behavior in a staging deployment before promoting to `main`.
