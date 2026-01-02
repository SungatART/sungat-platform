# Commercial Release Plan

## Objective

Transition the Sungat platform from a prototype/MVP state to a secure, performant, and scalable commercial release.

## 1. Security & Infrastructure Hardening

- [ ] **Authentication**: Remove hardcoded "Dev Bypass" logins in production.
- [ ] **Environment Variables**: Ensure all secrets (Supabase keys, API keys) are strictly loaded from environment variables and not hardcoded.
- [ ] **Cloudflare Workers**: Configure `wrangler.toml` with actual KV namespaces and security headers (HSTS, CSP).
- [ ] **Database Rules**: Verify Supabase RLS (Row Level Security) policies are active and correct (Manual verification required in Supabase dashboard, code check here).

## 2. Performance & Reliability

- [ ] **Error Boundaries**: Ensure global error handling catches and reports crashes.
- [ ] **Lazy Loading**: Verify large components (like Dashboards, Maps) are lazy-loaded.
- [ ] **Asset Optimization**: Ensure images and videos are optimized.

## 3. SEO & Analytics

- [ ] **Meta Tags**: Update `index.html` and per-page meta tags for SEO.
- [ ] **Sitemap**: Generate `sitemap.xml` and `robots.txt`.
- [ ] **Analytics**: Integrate a privacy-focused analytics solution (e.g., PostHog or Vercel Analytics).

## 4. Mobile App Readiness

- [ ] **Build Configuration**: cleanup `sungat-mobile` configuration for potential EAS/Store deployment.
- [ ] **Feature Parity**: Ensure mobile app login works with the production Supabase instance.

## 5. Deployment Pipeline

- [ ] **CI/CD**: (Optional) Set up GitHub Actions for automated testing and deployment.
- [ ] **Production Build**: Verify `npm run build` produces a clean, warning-free output.

## Action Plan - Phase 1 (Immediate)

1.  **Fix Auth**: Conditionalize the dev bypass in `AuthContext.tsx`.
2.  **SEO**: Update `index.html` with proper metadata.
3.  **Config**: Clean up `wrangler.toml` (create a template vs production file).
