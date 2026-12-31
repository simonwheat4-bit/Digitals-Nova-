# DigitalsNova 2.0 — Baseline Audit & Environment Discovery

**Captured:** 2026-12-31 (Branch: `upgrade/digitalsnova-2-0`, Base Commit: `38bc41e`, Backup Branch: `backup/pre-v2-38bc41e`)  
**Production URL:** https://digitalsnova.com/

---

## 1. Repository & Stack Inventory

- **Version Control**: Git (`main`, `backup/pre-v2-38bc41e`, `upgrade/digitalsnova-2-0`). Remote: `origin` (`github.com/simonwheat4-bit/Digitals-Nova-`).
- **CI/CD Deployment**: `.github/workflows/deploy-ftp.yml` runs `npm run build` (`vite build --config vite.superadmin.config.js && node restore-and-sync.cjs`) and mirrors `dist/` to Hostinger `public_html/` via `lftp` on pushes to `main`.
- **Frontend Stack**:
  - Static HTML/CSS/JS public pages synced cleanly via `restore-and-sync.cjs` (`index.html`, `services/**`, `products/**`, `tools/rankpulse-ai/`, `case-studies/`, `about/`, `contact/`, `blog/`, `privacy-policy/`, `terms/`, `sitemap/`).
  - Prebuilt React / Tailwind Super Admin Portal (`portal/`, source entries in `src/superadmin/`, built via `vite.superadmin.config.js` into `portal/assets/enterprise-superadmin.{js,css}`).
  - Sector page generator: `build_all_sector_pages.cjs` compiles `products/clinic-management/`, `products/restaurant-pos/`, `products/pharmacy-pos/`, `products/cloud-pos/`.
  - Shared brand & pricing configs: `js/pricing-config.js` -> `api/pricing-catalog.json`, `js/brand-config.js` (introduced in P0).
- **Backend Stack**:
  - **Core Agency & POS/HMS API**: PHP 8 + JSON storage in `dnResolveDataDir()` (`../.digitalsnova_data/` on Hostinger above `public_html`, `api/data/` fallback locally): `api/bootstrap.php`, `api/sync.php`, `api/nova-core.php`, `api/nova-ai.php`.
  - **NOVA AI SaaS Platform**: Isolated PHP + SQLite (`api/nova-saas.php`, `api/nova-saas-db.php`, `api/nova-saas-crawler.php`, `api/nova-saas-installer.php`) + `/nova-ai/studio/`.
  - **RankPulse AI V5**: Isolated PHP + SQLite (`api/rankpulse.php`, `api/rankpulse/*.php`) + optional Python Playwright/FastAPI Chromium worker (`rankpulse-backend/`, `RANKPULSE_PY_BACKEND_URL`).
  - **Stripe Billing Helpers**: `api/stripe-checkout.php`, `api/stripe-webhook.php` (present; live cards disabled until merchant gateway configured).
- **Active Customer / Subscription Status**: Confirmed `0` live external SaaS subscriptions in production (`api/data/tenants.json` contains legacy/seed demo tenants from Nov 2026 testing that are preserved without modification).

---

## 2. Live Production Baseline Crawl (`2026-12-31` pre-upgrade)

| URL | Status | Location / Redirect | Observed H1 / Response |
|---|---:|---|---|
| `/` | 200 | — | `Full-Stack SEO, Shopify Engineering & AI Automation for Growth-Focused Brands` |
| `/services/seo/` | 200 | — | `Get found.Get chosen.Grow organically.` (needs commercial H1) |
| `/services/web-development/` | 200 | — | `High-Performance Web Engineering` |
| `/services/ecommerce/` | 200 | — | `High-Converting E-Commerce Solutions` |
| `/services/ai-automation/` | 200 | — | `Custom AI & Workflow Automation` |
| `/services/paid-ads/` | 200 | — | `Growth is not guesswork.` (needs commercial H1) |
| `/services/branding-content/` | 200 | — | `Visionary Graphic Design & Branding` |
| `/products/` | 200 | — | `Global Enterprise Cloud POS & Healthcare Management Platform` |
| `/products/clinic-management/` | 200 | — | `Clinic & Hospital Management Software Built for Daily OPD Speed` |
| `/products/pharmacy-pos/` | 200 | — | `Pharmacy POS Built for Fast Barcode Dispensing & Zero Expiry Loss` (contains unverified claim) |
| `/products/restaurant-pos/` | 200 | — | `Restaurant & Cafe POS Engineered for Dinner Rush & Kitchen Speed` |
| `/products/cloud-pos/` | 200 | — | `Retail & Superstore POS Engineered for Rapid Queues & Drawer Control` |
| `/tools/rankpulse-ai/` | 200 | — | `AI-Powered SEO, AEO & GEO Copilot` |
| `/nova-ai` | 301 | `/services/ai-automation/` | Redirected to service page instead of standalone NOVA AI product page |
| `/nova-ai/studio/` | 200 | — | `My AI Assistant` |
| `/case-studies/` | 200 | — | `Client Case Studies & Engineering Proof` |
| `/about/` | 200 | — | `Architects of Digital Success` |
| `/contact/` | 200 | — | `Let's Discuss Your Next Project` |
| `/blog/` | 200 | — | `Engineering & Growth Insights` (cards link out instead of full articles) |
| `/api/rankpulse/health` | 200 | — | `{"ok":true,...,"version":"4.0.0","rulesCount":40}` |
| `/api/nova-saas.php?action=health` | 404 | — | Unknown action (`health` handler missing) |

---

## 3. Verified Baseline Findings & Blockers

1. **P0 Contacts & Delivery**:
   - `info@digitalsnove.com` and `+92 301 964 3900` / `wa.me/923019643900` appear across 25+ source/HTML/JS/PHP files.
   - `dnSendGmailSmtp()` exists in `api/bootstrap.php` and sends to `digitalsnovaofficial@gmail.com` for `submit_lead` and `register_tenant`, **but**:
     - `api/nova-ai.php` (`lead`, `escalate`), `api/nova-saas.php` (`register`, `manual_payment_submit`, `widget_lead_submit`), and `api/rankpulse/saas.php` (`rpRegisterSaasUser`, manual payment requests) do not notify the owner email.
     - Failed SMTP attempts are not queued/retried or surfaced in an authenticated retry queue.
     - Duplicate submissions and missing rate limits exist on `submit_lead`.
     - `03492116670` (`+923492116670`) WhatsApp Business activation is **unverified externally**; retain `tel:+923492116670` until verified.
2. **Phase 0 Website & Route Gaps**:
   - `/services/` redirects 301 to `/services/seo/` instead of serving a Services Overview hub.
   - `/nova-ai/` redirects 301 to `/services/ai-automation/` instead of serving the standalone NOVA AI product page.
   - `/services/seo/` and `/services/paid-ads/` use slogan H1s.
   - Footer social links point to generic homepages (`https://linkedin.com`, `https://facebook.com`, `https://instagram.com`).
   - Blog listing lacks individual article URLs; some copy contains unsupported metrics (`248%`, `99.8%`, `99.99%`, `Zero Expiry Loss`, `24/7 Support` / `< 15 Min`).
3. **RankPulse AI Baseline Gaps**:
   - Content gap uses ambiguous `"Indexed"` label for sitemap/crawl snapshots; Free Preview copy vs gated fixes messaging needs reconciliation; PageSpeed Insights `PSI_API_KEY` and external Playwright worker (`RANKPULSE_PY_BACKEND_URL`) remain external infrastructure dependencies when unconfigured on Hostinger.
4. **POS / HMS Baseline Gaps**:
   - Pages still reference `3-day` trial vs target `14-day` trial (subject to alignment with `api/sync.php`), unverified hardware/uptime promises, and `.bat` desktop launch framing needing accurate capability labeling.
