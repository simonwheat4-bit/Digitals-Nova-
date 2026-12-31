# DigitalsNova Phase 2 — Test & QA Report

**Date:** 2026-12-31  
**Target Environment:** Local Build + Live Production (`https://digitalsnova.com/`)

---

## 1. Automated Python & Local Build Checks
- **Super Admin Vite Build & Repo Sync (`npm run build`)**:
  - Compiled `portal/assets/enterprise-superadmin.js` (`383.28 kB`) and `enterprise-superadmin.css` (`88.40 kB`).
  - Regenerated sector pages (`build_all_sector_pages.cjs`), desktop launchers (`generate_download_packages.cjs`), Phase 2 pages & SHA-256 checksums (`scripts/generate_phase2_pages.cjs`), `.htaccess`, `_redirects`, and `netlify.toml`.
- **RankPulse Python Backend (`rankpulse-backend/.venv\Scripts\python.exe -m pytest tests -v`)**:
  - **16 passed, 0 failed, 1 warning** (`2.84s`): knowledge engine validation, Shopify/YMYL classification, Section 10 accuracy & `Not Tested` honesty, valid eCommerce checks, 8 SSRF IP/protocol blocks, tenant isolation + share links + copilot, unified job orchestration & cancellation, `noindex`/canonical/alt HTML fixture, and robots disallow + mocked PSI 429 fallback.

---

## 2. Live Production End-to-End Verification (`https://digitalsnova.com/`)
Executed after production deployment (`task-50216`, exit code `0`):
- **SEO & Sitemap Integrity (`43/43` URLs)**:
  - All `43` URLs from `sitemap.xml?v=...` returned `200 OK` on origin (`?qa=`), matched exact `<link rel="canonical">`, parsed valid `application/ld+json` graphs, and contained zero `"DigitalSnove"` typos.
  - Confirmed 301 single-hop redirects (`/tools`, `/service-digital-marketing`, `/services/seo/ecommerce-seo`) and `403` blocks on `/.env` and `/.digitalsnova_data/tenants.json`.
  - *Note*: Hostinger `hcdn` edge cache still holds legacy responses for bare `/sitemap.xml` and `/services/seo/technical-seo/` until **Purge All** is clicked once in Hostinger Cache Manager.
- **POS/HMS Security, RBAC & 4-Vertical Workflows**:
  - Unauthenticated `checkout_sale`, `sync_offline_sales`, `sync_offline_inventory`, and `get_workspace` returned `401`; unauthenticated `get_leads` and `owner_email_queue` returned `403`; `get_payment_settings` confirmed `cardGateway.mode: "TEST"` with zero exposed secrets.
  - Verified `TRIAL_14_DAYS` (`cycleDays === 14`) self-service registration across `PHARMACY`, `RETAIL_MART`, `RESTAURANT`, and `CLINIC_HMS`.
  - Verified cross-tenant checkout IDOR blocked (`403`), Pharmacy expired-batch checkout blocked (`400`), valid Pharmacy deduction + Admin `refund_sale` stock restoration (`qty = 5`), Staff (`cashier.*`) Hold Bill `park_cart` (`200`) vs Staff blocked (`403`) on `delete_sale` & forged-role `refund_sale`, Restaurant dine-in table `T3` checkout (`200`), and Clinic patient + treatment ledger (`remainingBalance: 7000`).
  - *Synthetic QA Test Artifacts*: Clearly prefixed `qap2*` tenants and `novaqa_*` organizations remain isolated in production data and can be removed anytime via Super Admin -> Delete Tenant.
- **RankPulse AI Live APIs**:
  - Confirmed `verify_fix` returns `verificationDiff` + `scoreDelta`, and `dismiss_issue` persists to SQLite `tasks_list`.
- **NOVA AI SaaS Live APIs**:
  - Confirmed `register`, `assistant_create`, cross-tenant `assistant_get` block (`404`), and `widget_lead_submit` consent enforcement (`400` without consent, `200` with consent).
- **Headless Chrome Responsive QA (Desktop `1440px` & Mobile `390px`)**:
  - Verified `0px` horizontal overflow and `0` JS page errors across `/`, `/services/seo/technical-seo/`, `/tools/rankpulse-ai/`, `/nova-ai/`, `/products/`, `/contact/#book-call`, and `/blog/` (14 screenshots captured).

---

## 3. Defects Discovered & Fixed During Live Testing
1. **14-Day Trial Legacy Clamp (`api/bootstrap.php`)**: `dnNormalizeTenantState()` previously reset any trial `cycleDays > 7` back to `3`, and `dnGetCanonicalPricingDefaults()` defaulted `trialDays` to `3`. Fixed so `TRIAL_14_DAYS` reliably provisions 14 days.
2. **`checkout_sale` Fatal Scope Bug (`api/sync.php`)**: `dnDeduplicateTreatmentsArray()` was nested inside a conditional branch below `checkout_sale`, triggering PHP fatal errors during `checkout_sale`. Hoisted to top-level scope before `$wsActions`.
3. **Staff Endpoint Authorization (`api/sync.php`)**: Added strict `dnRequireWorkspaceActor()` + Admin role guards to `save_staff`, `toggle_staff`, `update_staff_branch`, and `delete_staff`.
4. **Blog Contrast & Banner Polish (`css/style.css`, `style.css`, `blog/index.html`)**: Fixed inherited white `.blog-card-body h3` contrast on white cards and updated the `/blog/` editorial policy banner to crisp `#F8FAFC` / `#334155`.
