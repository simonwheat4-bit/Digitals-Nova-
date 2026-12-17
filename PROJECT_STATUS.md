# RankPulse AI — Powered by DigitalsNova
## Project Status Ledger

**Last Updated**: 2026-12-17
**Git Checkpoint**: `backup/pre-rankpulse-58104ce` (`pre-rankpulse-v1`)
**Target Production URLs**:
- `https://digitalsnova.com/tools/`
- `https://digitalsnova.com/tools/seo-auditor/`

---

### Completed
- [x] Inspected complete `DigitalsNova` repository (`js/main.js`, `.htaccess`, `restore-and-sync.cjs`, `style.css`, `api/sync.php`, `api/bootstrap.php`, `worker/crawl-worker.mjs`, `service-seo.html`) and `RankPulse-AI-V1.zip` (`main.py`, `fetch.py`, `analyzer.py`, `responsive.py`, `frontend/*`, `tests/test_core.py`, `.bat`, `README.md`).
- [x] Created immutable Git backup branch `backup/pre-rankpulse-58104ce` and tag `pre-rankpulse-v1`.
- [x] Researched and verified official Google Search Central (`essentials`, `seo-starter-guide`, `creating-helpful-content`, `spam-policies`, `ai-features`, `sd-policies`, `page-experience`, `crawling-indexing`, `ecommerce`, `international`), `web.dev/vitals`, PageSpeed Insights API v5, Search Console API, GA4 API, and WCAG Accessibility guidance (`2026-12-17`).
- [x] Built canonical version-controlled Knowledge Engine (`rankpulse-backend/knowledge/google_seo_rules.json` synced to `api/rankpulse/google_seo_rules.json`) with **31 structured rules** distinguishing `official_requirement`, `recommended_best_practice`, `industry_research`, and `experimental_heuristic`, plus `automated` / `hybrid` / `manual` flags.
- [x] Upgraded isolated Python FastAPI V2 backend (`rankpulse-backend/backend/`) with hardened SSRF/CGNAT/IPv6 fetcher, redirect tracer, `robots.txt` + XML sitemap parser, 31-rule analyzer, cached 9-viewport Playwright Chromium lab, isolated SQLite audit store, PSI v5 caller, and Gemini/extractive AI Smart Fixer.
- [x] Built isolated modular PHP + SQLite production backend & reverse-proxy router (`api/rankpulse.php` + `api/rankpulse/*.php`) mirroring all 31 Knowledge Engine rules, pinned-IP cURL fetcher, rate limiting, SQLite audit history, PSI v5, AI Fixer, and optional `RANKPULSE_PY_BACKEND_URL` worker proxy forwarding.
- [x] Added **"Free Tools"** menu item across the entire DigitalsNova desktop header & mobile drawer via `DS_NAV_CONFIG.freeToolsMenu` in `js/main.js`.
- [x] Built SEO-optimized Tools Directory (`tools/index.html`) and **RankPulse AI — Powered by DigitalsNova** product + interactive audit dashboard (`tools/seo-auditor/index.html`, `css/rankpulse.css`, `js/rankpulse-app.js`) with non-gated post-audit consultation CTAs connected to `/api/sync.php?action=submit_lead`.
- [x] Updated `restore-and-sync.cjs`, `.htaccess`, `_redirects`, `.gitignore`, and `sitemap.xml`; ran `npm run build` cleanly.

### Pending
- [ ] Push build commit to `main` and complete live Hostinger production verification on `https://digitalsnova.com/tools/` and `https://digitalsnova.com/tools/seo-auditor/`.

### Blocked / External Credential Notes
- **Google PageSpeed Insights Live CrUX/Lighthouse API**: Public unauthenticated requests hit HTTP 429 quota exceeded. Real PSI requests work automatically once `PSI_API_KEY` / `GOOGLE_PAGESPEED_API_KEY` is configured on Hostinger; UI displays honest diagnostic status without fabricated scores.
- **Full Chromium JS-disabled Multi-Viewport Screenshots on Hostinger Shared Hosting**: Shared PHP hosting cannot run a Python Playwright binary directly; full 9-viewport Chromium screenshots execute when `RANKPULSE_PY_BACKEND_URL` points to an external Python/Playwright worker, while shared PHP natively runs DOM viewport, `srcset`, `<picture>`, and `@media` query checks.

### Tested
- [x] `rankpulse-backend/.venv/Scripts/python -m pytest -q`: **14/14 passed** (Knowledge Engine schema, SSRF private/CGNAT/IPv6 blocking, Technical/On-Page/Schema/E-Commerce/International/A11y/Perf/Security rules, manual separation, cross-page duplicates, FastAPI routes).
- [x] `npm run build` (`vite` + `restore-and-sync.cjs`): **passed** (`exit code 0`).
- [x] `test_rankpulse_e2e.mjs` (full headless Chrome E2E against `/` + `/tools/` + `/tools/seo-auditor/` + FastAPI + SQLite): **passed** (Free Tools desktop/mobile nav, SSRF block, live `https://digitalsnova.com/` 31-rule audit, AI Smart Fixer, Knowledge Engine search filter, SQLite history, consultation lead form, `375×812` zero overflow, zero uncaught page errors).
