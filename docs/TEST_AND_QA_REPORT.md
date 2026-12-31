# DigitalsNova 2.0 Test & QA Report (2026-12-31)

## 1. Local & Build Verification
- **`npm run build`**: Passed cleanly (`vite v7.3.7` SuperAdmin bundle + `restore-and-sync.cjs` mirroring root assets, `portal/api/`, `public/`, `dist/`, `digitalsnove-hostinger-cpanel/`).
- **`audit_contacts.mjs` & `dist/` stale scan**: Exited `0` with `0` stale `info@digitalsnove.com`, `03019643900`, unverified `wa.me`, or generic social homepage links across source and `dist/`.
- **Stage-2 Browser & SEO E2E (`verify_stage2_seo_e2e.mjs`)**: Passed across all `30` canonical URLs (canonicals, `<=60`-char titles, `<=155`-char descriptions, single `<h1>`, `JSON-LD` schemas, `0` `"DigitalSnove"` typos, `24/24` single-hop 301s, `320/375/390/768/1024/1440px` zero horizontal overflow, RankPulse PDF email gate, Contact form prefill).
- **RankPulse SaaS & Agency Admin E2E (`verify_rankpulse_saas_ui.mjs`)**: Passed cleanly across desktop (`1440px`) and mobile (`390px`).
- **Python `pytest`**: Not run (`No module named pytest` in host Python environment; all PHP/JS/Playwright suites ran against the built output).

## 2. Live Production Verification (`https://digitalsnova.com/`)
- **Live Canonical Coverage (`verify_final_live.mjs` & `verify_live_prod.mjs`)**:
  - `30/30` canonical URLs in `/sitemap.xml` returned HTTP `200 OK` (with `Cache-Control: no-cache` bypassing `hcdn` edge TTL `max-age=3600`).
  - `24/24` legacy retired URLs returned single-hop HTTP `301`.
  - `/services/`, `/nova-ai/`, `/nova-ai/studio/`, `/admin`, `/admin/rankpulse/` verified HTTP `200 OK`.
- **Contact Standardization & Lead Pipeline (`verify_batch1_live.mjs`)**:
  - Verified live HTML displays `digitalsnovaofficial@gmail.com` and `+92 349 2116670` (`tel:+923492116670`).
  - Synthetic lead submission (`POST /api/sync.php?action=submit_lead`) returned HTTP `200 OK` with persistent owner email queue ID (`omq_1798703299_4c140d`); duplicate replay within 120s returned `{ deduplicated: true }`.
- **NOVA AI & RankPulse APIs (`verify_final_live.mjs` & `verify_live_prod.mjs`)**:
  - `/api/nova-saas.php?action=health` returned HTTP `200 OK` (`driver: 'sqlite'`, `releaseStage: 'controlled_beta'`, `livePaymentsEnabled: false`, `jsWorkerAvailable: false`).
  - `/nova/embed.js` and `/nova/frame.html` returned HTTP `200 OK`.
  - `/api/rankpulse/health` returned `200 OK` (`rulesCount: 40`, `aiProvider.configured: true`).
  - SSRF protection blocked `127.0.0.1` and `169.254.169.254` with HTTP `400`.
  - Unauthenticated requests to RankPulse admin endpoints returned HTTP `403`; signed-up `USER` token received `403` on `admin_users`, `400` on free workspace save, `200` on `copilot_audit`, `verify_fix`, and `auth_logout`.
- **POS/HMS Auth & Secret Stripping (`verify_final_live.mjs`)**:
  - `?action=get_payment_settings&admin=1&role=SUPER_ADMIN` unauthenticated cleanly stripped `secretKey` and `webhookSecret`.
  - Unauthenticated mutations (`save_pricing_plans`, `save_payment_settings`, `clear_notifications`, `delete_tenant`, `generate_license_key`, `save_platform_brand`, `save_remote_config`) returned HTTP `403`.
  - Unauthenticated `get_workspace` returned `401`; unauthenticated `get_all` returned `authenticatedScope: 'PUBLIC'` with empty `tenants`, `staff`, and `license_keys` arrays.

## 3. Known Remaining External Dependencies
- **Gmail SMTP Credentials & Inbox Delivery**: Production uses SMTP fallback unless `.env` sets `DIGITALSNOVA_SMTP_USER`/`DIGITALSNOVA_SMTP_PASS` and `DIGITALSNOVA_OWNER_EMAIL`; confirm receipt of queued synthetic QA alert in `digitalsnovaofficial@gmail.com`.
- **WhatsApp Business Number**: Re-enabling `wa.me` links requires verifying `03492116670` on WhatsApp Business and setting `whatsappVerified: true` in `js/brand-config.js`.
- **Optional RankPulse & NOVA Infrastructure**: Live PageSpeed Insights (`PSI_API_KEY`), live Google Top-10 SERP (`SERPER_API_KEY`), Playwright visual responsive/JS-SPA worker (`RANKPULSE_PY_BACKEND_URL` / JS render worker), Google Search Console / GA4 OAuth properties, and live merchant payment keys (`livePaymentsEnabled` remains `false` intentionally).
