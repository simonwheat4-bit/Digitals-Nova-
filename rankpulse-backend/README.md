# RankPulse AI — Powered by DigitalsNova (V2 Backend)

Independent SEO & website intelligence worker module aligned with official Google Search Central & `web.dev/vitals` documentation (verified `2026-12-17`). Not an official Google ranking predictor.

## Architecture
- `knowledge/google_seo_rules.json` — Canonical versioned rule catalog (synced to `api/rankpulse/google_seo_rules.json`).
- `backend/fetch.py` — Pinned-IP SSRF-hardened fetcher (`80`/`443` only, blocks private/loopback/CGNAT/link-local/IPv4-mapped IPv6), redirect tracer, `robots.txt` & XML sitemap parser.
- `backend/analyzer.py` — 31-rule evaluator covering Technical, On-Page, JSON-LD & E-Commerce Product schema, International `hreflang`, WCAG Accessibility, Performance/CWV signals, Security headers, and manual AEO/GEO/E-E-A-T checks.
- `backend/responsive.py` — Isolated JS-disabled headless Chromium rendering across 9 viewports (`320px`–`2560px`) with in-run asset caching.
- `backend/storage.py` — Isolated SQLite persistence (`data/rankpulse_audits.sqlite`).
- `backend/integrations.py` — Google PageSpeed Insights v5 API caller & Gemini / extractive AI Smart Fixer.

## Setup & Tests
```sh
py -3.12 -m venv .venv
.venv\Scripts\python -m pip install -r requirements.txt
.venv\Scripts\python -m playwright install chromium
.venv\Scripts\python -m pytest -q
.venv\Scripts\python -m uvicorn backend.main:app --host 127.0.0.1 --port 8000
```
