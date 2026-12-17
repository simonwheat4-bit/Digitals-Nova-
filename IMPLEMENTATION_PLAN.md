# RankPulse AI — Powered by DigitalsNova
## Master 22-Section Enterprise Upgrade & UI/UX Redesign Implementation Plan

**Git Checkpoint**: `backup/pre-enterprise-redesign-dcecba7` (`pre-enterprise-redesign`)
**Production URLs (Preserved)**:
- `https://digitalsnova.com/tools/`
- `https://digitalsnova.com/tools/seo-auditor/`
- `https://digitalsnova.com/api/rankpulse/*` -> `api/rankpulse.php` (with optional `RANKPULSE_PY_BACKEND_URL` reverse-proxy worker)

---

## Verified Baseline & Environment Findings (`2026-12-17`)
- Hostinger production runs Apache + PHP 8.2 + SQLite (`dcecba7`), serving 31 Knowledge Engine rules, 1–5 page guest crawls, SSRF-hardened pinned-IP fetching, isolated `$dataDir/rankpulse_audits.sqlite`, and Free Tools nav (`js/main.js`).
- Local Python 3.12 `.venv` supports FastAPI, Playwright (`chrome.exe` / Chromium), `axe-core` (vendored JS for real rendered accessibility audits), and `dnspython`.
- Shared Hostinger PHP does not host a headless Chromium daemon natively (`chromiumResponsiveWorker: false`); isolated Docker/Compose setup (`rankpulse-backend/Dockerfile`, `docker-compose.yml`) enables external worker deployment via `RANKPULSE_PY_BACKEND_URL` + HMAC `RANKPULSE_PROXY_SECRET`.
- Unauthenticated PageSpeed Insights v5 API returns HTTP `429` without `PSI_API_KEY`; live server-side `PSI_API_KEY`, `GEMINI_API_KEY`/`OPENAI_API_KEY`, GSC/GA4 OAuth credentials remain securely configurable server-side without ever fabricating missing metrics.

---

## Staged Execution Roadmap (Stages A–F)

### Stage A — Repository Inspection, Checkpoint, Research & Security Baseline
- Confirm `MASTER_REQUIREMENTS.md` (all 22 sections + `END OF MASTER REQUIREMENTS` marker) and inspect `SEOptimer` report reference screenshots.
- Create Git rollback branch/tag (`backup/pre-enterprise-redesign-dcecba7`, `pre-enterprise-redesign`).
- Verify official Google Search Central (`essentials`, `seo-starter-guide`, `creating-helpful-content`, `spam-policies`, `ai-features`, `sd-policies`, `page-experience`, `crawling-indexing`, `ecommerce`, `international`), `web.dev/vitals`, `developers.google.com/webmaster-tools`, `pagespeedonline/v5`, and `w3.org/WAI/standards-guidelines/wcag` (`2.5.8` target size >=24x24, `1.4.3` contrast 4.5:1, `3.3.2`/`2.5.3` labels) (`2026-12-17`).
- Bundle `axe-core` + `dnspython` cleanly inside `rankpulse-backend/`.

### Stage B — SEOptimer-Inspired Report UI/UX Redesign
- Transform `/tools/seo-auditor/` into a spacious light-neutral long-form report UI (`#F4F6FA` canvas, `#FFFFFF` report cards, subtle border/shadow, Poppins/Plus Jakarta Sans typography, optional dark theme) with **Sticky Table of Contents** on desktop and collapsible section bar on mobile.
- Clean above-the-fold launcher: `Public Website URL` + `Audit Website` CTA; collapse optional fields (`Target Keyword`, `Country`, `Language`, `Industry`, `Competitor URLs`, `Crawl Depth`) into an expandable `Advanced Options` drawer.
- Display genuine stage progress, Cancel trigger, error/empty states, Report Header (`URL`, `Platform`, `Business Type`, `Timestamp`, `Discovered vs Audited`, `Coverage %`, `Confidence`, transparent weighted diagnostic scores, right-aligned status counts), **Priority Recommendations** table, long-form category cards with right-aligned status icons (`Pass`, `Fail`, `Warn`, `Info/Manual`, `N/A`, `Unavailable`), expandable **`Show Details`**, **`How to Fix`**, SERP Snippet Preview, Heading Bar Chart (`H1–H6`), Links & Anchor Breakdown, **Technology + Public DNS/SPF/DMARC/NS Table**, **Child Pages Table** (search/sort/filter/pagination/CSV/Audit-Page button), Print/PDF/JSON/CSV/Share/Re-audit controls, and DigitalsNova SEO Consultation CTAs (non-gated).

### Stage C — Knowledge Engine Expansion, Classification, Crawling, Real Browser Worker, Perf & `axe-core`
- Upgrade `google_seo_rules.json` (eliminating arbitrary word count / exact char / single-H1 hard errors per Section 4; expanding Local, E-Commerce, Image, Video, International, AI-Crawler directives (`Google-Extended`/`nosnippet`/`max-snippet`), Accessibility, UX/CRO, Performance, Schema, Links, and Security).
- Multi-signal Platform Detector + Business & Page Classifier (`home`, `product`, `collection`, `service`, `article`, `landing`, `contact`, `about`, `location`, `cart`, `checkout`, `account`) skipping checkout/cart/login URLs and applying N/A where appropriate.
- Public DNS/SPF/DMARC/Nameserver/Server-IP/HTTPS/HSTS/Charset/Security-Header inspection in PHP & Python.
- Upgrade Python FastAPI/Playwright Responsive & Accessibility Worker (`visual-inspect`): 13 viewports (`320`..`2560`) + custom size, JS-rendered screenshots with bounding-box overlays, overflow/overlap/broken-img/readability/tap-targets (`24x24px` WCAG 2.2), and full **`axe-core`** audit!
- Build `rankpulse-backend/Dockerfile`, `docker-compose.yml`, and `.env.example` for reverse-proxy worker deployment.

### Stage D — Persistence, Multi-Tenant/Project Ownership, Expiring Share Links, Tasks, 7/30/60/90-Day Plans & Admin
- Expand SQLite schema (`rankpulse_audits.sqlite`) with `rp_organizations`, `rp_users`, `rp_projects`, `rp_audit_jobs`, `rp_audit_pages`, `rp_findings`, `rp_tasks`, `rp_share_links`, `rp_integration_settings`, `rp_rule_versions`.
- Expiring signed share links (`?share=<token>`, `<meta name="robots" content="noindex">`), Task Manager (`Mark Fixed`, open/done status, re-audit diff), **7/30/60/90-Day Evidence-Based Action Plan**, CSV/JSON/Branded Print-PDF exports, and authenticated RankPulse Admin panel (limits, rule versions, API key/worker health — zero leaked secrets).

### Stage E — Modular AI Smart Fixer, Context-Aware EN/Roman-Urdu SEO Copilot, Competitor Comparison & Google Connectors
- Modular Gemini/OpenAI Smart Fixer + deterministic HTML/Schema/CMS fallback with copy/preview/mark-fixed/re-audit (strict untrusted-HTML prompt isolation).
- Context-aware **RankPulse SEO Copilot** (English & Roman Urdu) isolated from DigitalsNova NOVA AI — answers about current report, prioritizes fixes, opens sections, gives CMS instructions.
- Real **Side-by-Side Competitor Comparison** (crawls up to 3 competitor URLs comparing measurable SEO, headers, speed, schema & tech — zero fake domain-authority numbers).
- Genuine **GSC / GA4 / PSI / DataForSEO** connector framework (encrypted server storage, clear Connected vs Unconfigured UI states).

### Stage F — Full QA, Security Tests, Controlled Audits & Verified Production Deployment
- Python `pytest` + PHP & Playwright Browser E2E (all viewports, SSRF/CGNAT/IPv6/redirect/rebinding, XSS, share-link expiry, tenant isolation, exports, leads).
- Controlled authorized audits on **DigitalsNova**, **Phlox**, **Al Tahir Clinics**, **Ciraut**, and **National Nimco** (checking robots/reachability honestly).
- Build (`npm run build`), deploy to `main`, verify live Hostinger endpoints & capture full desktop/mobile screenshots.
