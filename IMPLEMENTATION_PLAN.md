# RankPulse AI — Powered by DigitalsNova
## Enterprise Website Intelligence & SEO Optimization Platform — Implementation Plan

**Baseline Checkpoint**: `backup/pre-rankpulse-58104ce` (Tag: `pre-rankpulse-v1`)
**Target Production URLs**:
- Tools Directory: `https://digitalsnova.com/tools/` (`tools/index.html`)
- RankPulse AI SEO Auditor: `https://digitalsnova.com/tools/seo-auditor/` (`tools/seo-auditor/index.html`)
- Isolated API Router / Proxy: `https://digitalsnova.com/api/rankpulse/*` -> `api/rankpulse.php` (optionally proxying to external/local Python FastAPI worker when `RANKPULSE_PY_BACKEND_URL` is set)

---

## 1. Existing Codebase Audit (`RankPulse-AI-V1.zip` & DigitalsNova Host)

### Extracted V1 Code (`rankpulse-backend/`)
- `backend/fetch.py` (36 lines): Pinned-IP SSRF fetcher validating `http`/`https`, standard ports (`80`/`443`), global IP, redirect hop re-validation (max 5 hops), 2 MB cap, and `robots.txt` check (`RankPulseAudit/1.0` & `Googlebot`).
  - *Gaps identified*: No explicit rejection of IPv4-mapped IPv6/CGNAT (`100.64.0.0/10`) across multi-A DNS results; no redirect-chain trace returned in audit output; no `sitemap.xml` discovery; no TTFB/compression/cache/security header telemetry.
- `backend/analyzer.py` (41 lines): BeautifulSoup audit with honest custom score separation (excludes `manual`/`unknown`/`na` checks from score denominators).
  - *Gaps identified*: Only 12 hardcoded checks; no centralized version-controlled rule catalog with official source URLs, verified dates, severity tiers, confidence levels, or automated vs manual tags; `netloc` comparison misses apex/`www` normalization; lacks E-commerce schema matching against visible price/stock (`sd-policies`), `hreflang` validation, WCAG accessibility landmarks/form labels, render-blocking/CLS/LCP asset readiness, and security header checks.
- `backend/responsive.py` (30 lines): Playwright headless Chromium rendering across 9 viewports (`320`–`2560px`) with JavaScript disabled, `--host-resolver-rules=MAP * ~NOTFOUND`, and pinned-IP request interception.
  - *Gaps identified*: Re-fetches CSS/images redundantly 9 times instead of sharing an in-run cache; no font-readability check; unavailable in pure PHP Hostinger shared hosting unless Python/Playwright worker is connected.
- `backend/main.py` (47 lines): FastAPI server using global single `threading.Lock()` (blocks concurrent users), re-crawls site synchronously on `/api/ai`, lacks SQLite history, rate limiting, PageSpeed Insights API integration, and Knowledge Engine endpoint.

### Host Repository (`DigitalsNova`)
- Production runs on **Hostinger Apache + PHP 8.2 + SQLite**, built via `npm run build` (`vite.superadmin.config.js` + `restore-and-sync.cjs`) which syncs HTML/assets/API folders to `digitalsnove-hostinger-cpanel/`, `public/`, and `dist/`, and regenerates `.htaccess` & `_redirects`.
- Global navigation (`desktop main-nav` + `mobile drawer-nav`) is centrally hydrated across all public pages via `DS_NAV_CONFIG` in `js/main.js`, preserving existing pages cleanly while adding **Free Tools** (`https://digitalsnova.com/tools/` & `https://digitalsnova.com/tools/seo-auditor/`).
- Agency consultation & SEO lead capture uses `/api/sync.php?action=submit_lead` with honeypot + explicit user consent.

---

## 2. Official Google Guidelines & Verified Knowledge Engine (`2026-12-17`)

Single source of truth: `rankpulse-backend/knowledge/google_seo_rules.json` (synced to `api/rankpulse/google_seo_rules.json`), exposed read-only at `GET /api/rankpulse/rules`.

Verified primary sources:
- `https://developers.google.com/search/docs/essentials` (Technical requirements, Spam policies, Key best practices)
- `https://developers.google.com/search/docs/fundamentals/seo-starter-guide` (Titles, descriptions, headings, images/alt, URL hygiene, internal links)
- `https://developers.google.com/search/docs/fundamentals/creating-helpful-content` (People-first content, E-E-A-T, authorship/trust transparency — manual review required)
- `https://developers.google.com/search/docs/essentials/spam-policies` (Keyword stuffing, cloaking, deceptive redirects, hidden text/content)
- `https://developers.google.com/search/docs/appearance/ai-features` (AI Overviews / AI Mode readiness via crawlable, grounded, structured info)
- `https://developers.google.com/search/docs/appearance/structured-data/sd-policies` (JSON-LD validity, content parity with visible DOM, no hidden markup)
- `https://developers.google.com/search/docs/appearance/page-experience` (HTTPS, mobile usability, non-intrusive layout, Core Web Vitals)
- `https://developers.google.com/search/docs/crawling-indexing` (HTTP status, `robots.txt`, `meta robots`, `X-Robots-Tag`, canonical, XML sitemaps)
- `https://developers.google.com/search/docs/specialty/ecommerce` (`Product`, `Offer`, price/currency/availability parity, breadcrumbs)
- `https://developers.google.com/search/docs/specialty/international` (`hreflang` ISO codes, `x-default`, self/return hints)
- `https://web.dev/vitals/` (75th-percentile Field thresholds: `LCP <= 2.5s`, `INP <= 200ms`, `CLS <= 0.1` — INP replaced FID)
- `https://developers.google.com/speed/docs/insights/v5/get-started` & WCAG / Lighthouse Accessibility standards

Every rule includes: `ruleId`, `name`, `category`, `classification` (`official_requirement` | `recommended_best_practice` | `industry_research` | `experimental_heuristic`), `description`, `detectionMethod`, `evidenceSchema`, `severity`, `applicablePageTypes`, `recommendedSolution`, `officialSourceUrl`, `lastVerifiedDate` (`2026-12-17`), `confidenceLevel`, and `verificationMode` (`automated` | `hybrid` | `manual`).
**Strict disclaimer**: Custom weighted coverage scores are diagnostic checklist metrics, never an official Google Search score or ranking probability.

---

## 3. Target Architecture & Isolation

1. **Public Navigation & Pages (DigitalsNova Design System)**:
   - Add **Free Tools** dropdown menu cleanly after **AI Tools** via `DS_NAV_CONFIG.freeToolsMenu` in `js/main.js` + `style.css` (desktop & mobile drawer).
   - Build `tools/index.html` (`https://digitalsnova.com/tools/`): SEO-optimized directory showcasing **RankPulse AI — Powered by DigitalsNova**, how it audits sites against official Google Search Central docs, and linking to `/service-seo`.
   - Build `tools/seo-auditor/index.html` (`https://digitalsnova.com/tools/seo-auditor/`) + `js/rankpulse-app.js` + `css/rankpulse.css`: Landing hero, interactive free audit workspace (Overview KPIs, Filterable Findings by Category/Severity with Google Source citations & fix guidance, Knowledge Engine Rule Explorer, Technical & HTTP/Redirect Inspector, E-Commerce & International Validator, Responsive & Mobile Lab, PageSpeed/CWV Integration Panel, AI Smart Fixer with Gemini + Extractive Drafts, Audit History, JSON/HTML/Print Export), plus transparent non-gated DigitalsNova SEO Consultation & Fix-My-Issues CTAs integrated with `/api/sync.php?action=submit_lead`.
   - Protect `rankpulse-backend/` via `.htaccess` (`RewriteRule ^(server|worker|rankpulse-backend|\.digitalsnova_data)/ - [F,L]`) and `_redirects`.
2. **Modular Isolated Backends**:
   - **Hostinger Production / Reverse-Proxy Entry (`api/rankpulse.php` + `api/rankpulse/*.php`)**:
     - Isolated SQLite database (`$dataDir/rankpulse_audits.sqlite`), zero overlap with `nova_saas.sqlite`, `sync.php`, or POS/HMS tables.
     - Per-IP sliding-window rate limiter + free public quota guard (`max 5` pages per public web scan, configurable).
     - SSRF-hardened pinned-IP PHP fetcher (rejects private/loopback/CGNAT/link-local/metadata IPs, validates every redirect hop, traces redirect chain, inspects `robots.txt` + `sitemap.xml`).
     - Full 30+ Rule Knowledge Engine Evaluator covering Technical, On-Page SEO, Structured Data & E-Commerce, International `hreflang`, Accessibility (WCAG/DOM), Performance/CWV readiness, Security headers, and Manual AEO/GEO/E-E-A-T checklists.
     - Real **Google PageSpeed Insights v5** fetcher (uses `PSI_API_KEY` when configured, tries quota gracefully, and explicitly flags unconfigured/429 state rather than fabricating CrUX/Lighthouse scores).
     - **Gemini AI Smart Fixer** (uses RankPulse/DigitalsNova Gemini key cleanly if configured, or deterministic grounded extractive SEO briefs with mandatory human-review warning).
     - Optional **Reverse Proxy Forwarding** (`RANKPULSE_PY_BACKEND_URL` + HMAC signature) to offload full Playwright Chromium multi-viewport rendering & heavy crawls to `rankpulse-backend/`.
   - **Upgraded Python FastAPI Backend (`rankpulse-backend/`)**:
     - Shared `google_seo_rules.json` Knowledge Engine, hardened `fetch.py`, expanded `analyzer.py`, cached 9-width Playwright `responsive.py`, SQLite audit store `storage.py`, PSI/Gemini service `integrations.py`, `/api/rankpulse/*` + `/api/*` compatibility routes, and comprehensive `pytest` suite (`rankpulse-backend/tests/`).

---

## 4. Verification & Deployment Milestones

1. Run Python `pytest` suite in `rankpulse-backend/.venv` testing Knowledge Engine, SSRF/CGNAT/IPv6 blocking, analyzer parity, schema/e-commerce/hreflang/accessibility checks, and API routes.
2. Run PHP CLI + Node integration/browser suite (`tests` via Playwright headless Chrome) against `/tools/`, `/tools/seo-auditor/`, `/api/rankpulse.php`, SSRF rejections, free audit execution, JSON/Print export, Free Tools nav on existing pages, and non-blocking DigitalsNova lead capture.
3. Verify existing DigitalsNova regressions (POS/HMS, NOVA AI Studio, Enterprise Super Admin) remain 100% untouched/passing.
4. Update `restore-and-sync.cjs`, `.htaccess`, `sitemap.xml`, run `npm run build`, push to `main`, wait for Hostinger deploy, and run live production verification on `https://digitalsnova.com/tools/` and `https://digitalsnova.com/tools/seo-auditor/`.
