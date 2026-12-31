# DigitalsNova Content Plan & 90-Day Worldwide Organic Growth Roadmap

## 1. Architecture Separation
- **Agency Retainers & Custom Engineering**: `/services/` -> 6 core pillars + high-intent commercial sub-pages (`/services/seo/technical-seo/`, `/services/seo/shopify-seo/`, `/services/ecommerce/shopify-development/`, `/services/ecommerce/shopify-migration/`) + `/industries/`.
- **Standalone SaaS Products**:
  - **NOVA AI for Business**: `/nova-ai/` (marketing & onboarding guide) + `/nova-ai/studio/` (tenant workspace).
  - **RankPulse AI**: `/tools/rankpulse-ai/` (public freemium tool + rule transparency, `/pricing/`, `/methodology/`, `/docs/`) + `/admin/rankpulse/` (owner ops).
  - **Cloud POS / HMS Suites**: `/products/` (14-Day Free Trial) + 4 vertical suites (`/products/clinic-management/`, `/products/restaurant-pos/`, `/products/pharmacy-pos/`, `/products/cloud-pos/`) + `/products/security/`, `/products/downloads/`, `/support/`, `/changelog/`.

---

## 2. Live Editorial Articles (`/blog/<slug>/`)
1. `/blog/clean-component-web-architecture-vs-page-builders/` — Core Web Vitals, DOM depth, INP < 200ms vs heavy visual builder bundles.
2. `/blog/ai-triage-workflows-clinics-and-service-desks/` — Safe patient/customer AI intake, structured handoff, and avoiding medical hallucination.
3. `/blog/headless-vs-shopify-woocommerce-architecture/` — Decision matrix for OS 2.0 Liquid, WooCommerce optimization, and headless tradeoffs.
4. `/blog/core-web-vitals-canonical-indexing-checklist/` — Pre-launch technical SEO checklist grounded in Google Search Essentials & CrUX.
5. `/blog/server-side-meta-capi-ga4-attribution/` — Privacy-safe server-side event deduplication without PII leaks in browser payloads.
6. `/blog/wordpress-to-shopify-migration-seo-checklist/` — Complete pre-cutover URL parity, single-hop 301 map, schema swap & GSC validation.
7. `/blog/fixing-shopify-duplicate-product-urls/` — Eliminating `/collections/*/products/*` duplicate crawl waste in Shopify OS 2.0 Liquid.
8. `/blog/seo-vs-aeo-vs-geo-practical-differences/` — Concrete code, structured data, and evidence differences across Search, AEO & AI citations.
9. `/blog/batch-expiry-fefo-inventory-management-pharmacies/` — Practical FEFO dispensing, 90/30/7-day expiry alerts & loose-tablet reconciliation.

---

## 3. Prioritized 90-Day Worldwide Organic Growth & White-Hat Authority Plan

### Days 1–30: Technical Foundation, Indexing Hygiene & Commercial Conversion Paths
- **Week 1**: Verify `https://digitalsnova.com/` DNS property in Google Search Console, submit `/sitemap.xml` (43+ canonical URLs), confirm zero indexed soft-404s, zero redirect chains, and valid JSON-LD via Rich Results Test.
- **Week 2**: Connect live GA4 property + track key events (`submit_lead`, `rankpulse_audit_start`, `rankpulse_pdf_unlock`, `pos_trial_register`, `nova_trial_register`). Configure `PSI_API_KEY` + `RANKPULSE_PY_BACKEND_URL` for live CrUX & Playwright rendering inside RankPulse AI.
- **Week 3–4**: Audit Search Console impressions/CTR on `/services/seo/shopify-seo/`, `/services/ecommerce/shopify-migration/`, `/services/seo/technical-seo/`, and `/tools/rankpulse-ai/`. Refine titles/meta descriptions based on real query impressions.

### Days 31–60: Multi-Region Content & Product-Led Acquisition (PK, UAE, UK, USA, CA, AU)
- **Pakistan & UAE Commercial Funnel**: Publish regional Shopify / Cloud POS & Clinic OPD workflow documentation tailored for multi-branch clinics (Karachi, Lahore, Dubai/Abu Dhabi) and pharmacy chains without creating doorway spam cities.
- **UK, USA, Canada & Australia Agency Funnel**: Publish original Shopify OS 2.0 & WordPress migration teardown guides backed by anonymized real telemetry (CWV waterfall improvements, crawl-waste reduction percentages) via `/case-studies/` and `/blog/`.
- **Product-Led SEO via RankPulse AI**: Encourage WordPress/Shopify store owners and agencies to run live public diagnostics on `/tools/rankpulse-ai/` and link directly from diagnostic checklists inside blog articles to the interactive runner.

### Days 61–90: White-Hat Digital PR, Resource Links & Compounding Authority
- **Developer & Merchant Ecosystems**: List verified Open/WordPress assets honestly (NOVA AI WordPress plugin ZIP documentation, technical schema checklists, public RankPulse methodology reference).
- **Editorial Outreach & Partner Listings**: Pitch data-driven Shopify migration checklists and Google Search Central implementation studies to reputable eCommerce & engineering newsletters (zero paid link farms, zero PBNs, zero automated comment/profile spam).
- **Quarterly Content Refresh**: Audit top 10 organic landing pages against Search Console queries every 30 days, prune or consolidate underperforming content, and keep `docs/SEO_KEYWORD_MAP.csv` aligned with actual ranking movements.

---

## 4. E-E-A-T & Claim Integrity Policy
- Every blog post displays author desk, editorial reviewer (`Ubaid ur Rehman`), last review date, practical deliverables, and zero fabricated traffic/revenue multipliers or fake customer testimonials.
- Every product/tool page explicitly documents 14-Day Free Trial / Free Preview limits, Manual Billing status during beta, and unconfigured integrations (`GSC`/`GA4`/`Serper`/`PSI`) honestly.
