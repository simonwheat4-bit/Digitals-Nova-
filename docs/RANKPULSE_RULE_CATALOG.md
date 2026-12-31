# RankPulse AI — Canonical 40-Rule SEO Knowledge Catalog

- **Schema Version**: 4.0.0
- **Last Verified Date**: 2026-12-18
- **Total Active Rules**: 40

> Diagnostic checklist coverage scores reflect internal RankPulse audit weights (Technical 20%, On-Page 20%, Content Structure 15%, Performance 10%, AEO 10%, GEO 10%, Observable Trust 5%, Responsive 5%, Accessibility 5%). They are NOT official Google Search scores or ranking guarantees.

| Rule ID | Name | Category | Classification | Severity | Verification | Official Reference |
|---|---|---|---|---|---|---|
| `TECH-HTTP-200` | HTTP Status Code | Technical SEO | `official_requirement` | critical | automated (high) | https://developers.google.com/search/docs/essentials |
| `TECH-HTTPS` | HTTPS Encryption | Technical SEO | `official_requirement` | high | automated (high) | https://developers.google.com/search/docs/appearance/page-experience |
| `TECH-NOINDEX` | Noindex & Blocking Directives | Technical SEO | `official_requirement` | critical | automated (high) | https://developers.google.com/search/docs/crawling-indexing |
| `TECH-ROBOTS-TXT` | Robots.txt Googlebot Accessibility | Technical SEO | `official_requirement` | critical | automated (high) | https://developers.google.com/search/docs/crawling-indexing |
| `TECH-INDEXING-ELIGIBILITY` | Indexing Eligibility vs Live Index Status | Technical SEO | `official_requirement` | high | automated (high) | https://developers.google.com/search/docs/crawling-indexing |
| `TECH-CANONICAL` | Canonical Tag Configuration | Technical SEO | `recommended_best_practice` | medium | automated (high) | https://developers.google.com/search/docs/crawling-indexing |
| `TECH-REDIRECT-CHAIN` | Redirect Chain Efficiency | Technical SEO | `recommended_best_practice` | low | automated (high) | https://developers.google.com/search/docs/crawling-indexing |
| `TECH-SITEMAP` | XML Sitemap & Index Discovery | Technical SEO | `recommended_best_practice` | low | automated (high) | https://developers.google.com/search/docs/crawling-indexing |
| `TECH-URL-HYGIENE` | Clean URL Structure | Technical SEO | `recommended_best_practice` | low | automated (medium) | https://developers.google.com/search/docs/fundamentals/seo-starter-guide |
| `TECH-SOFT404-HINT` | Thin Error / Soft-404 Risk Signal | Technical SEO | `experimental_heuristic` | medium | hybrid (low) | https://developers.google.com/search/docs/crawling-indexing |
| `ONPAGE-TITLE` | Title Tag Presence & Readability | On-Page SEO | `recommended_best_practice` | high | automated (high) | https://developers.google.com/search/docs/fundamentals/seo-starter-guide |
| `ONPAGE-META-DESC` | Meta Description Tag | On-Page SEO | `recommended_best_practice` | medium | automated (high) | https://developers.google.com/search/docs/fundamentals/seo-starter-guide |
| `ONPAGE-H1-TOPIC` | Primary Topic Heading (<h1>) | On-Page SEO | `recommended_best_practice` | medium | automated (high) | https://developers.google.com/search/docs/fundamentals/seo-starter-guide |
| `ONPAGE-HEADING-ORDER` | Heading Structure (H1–H6 Outline) | On-Page SEO | `recommended_best_practice` | low | automated (medium) | https://developers.google.com/search/docs/fundamentals/seo-starter-guide |
| `ONPAGE-KEYWORD-ALIGNMENT` | Topic & Keyword Presence Check | On-Page SEO | `industry_research` | low | hybrid (medium) | https://developers.google.com/search/docs/essentials/spam-policies |
| `LINKS-INTERNAL-DEPTH` | Crawlable Internal Links & Descriptive Anchors | Links | `recommended_best_practice` | medium | automated (high) | https://developers.google.com/search/docs/fundamentals/seo-starter-guide |
| `CONTENT-STRUCTURE-CLARITY` | Helpful Content Structure, Intent & Topical Clarity | Content Quality | `recommended_best_practice` | medium | hybrid (medium) | https://developers.google.com/search/docs/fundamentals/creating-helpful-content |
| `AEO-ANSWER-STRUCTURE` | Direct Answer & Question Readiness (AEO) | AEO | `recommended_best_practice` | medium | hybrid (medium) | https://developers.google.com/search/docs/appearance/ai-features |
| `GEO-AI-CRAWLER-POLICY` | Google-Extended & AI Snippet Control Clarity | GEO | `official_recommendation` | info | automated (high) | https://developers.google.com/search/docs/appearance/ai-features |
| `GEO-ENTITY-CITATIONS` | Entity Clarity & Verifiable Citations (GEO) | GEO | `recommended_best_practice` | medium | hybrid (medium) | https://developers.google.com/search/docs/appearance/ai-features |
| `EEAT-TRANSPARENCY-YMYL` | Authorship, Business Identity & YMYL Trust Signals (E-E-A-T) | E-E-A-T | `recommended_best_practice` | medium | hybrid (high) | https://developers.google.com/search/docs/fundamentals/creating-helpful-content |
| `RESP-VIEWPORT` | Mobile-First Viewport Meta Tag | Usability & Responsive | `official_requirement` | high | automated (high) | https://developers.google.com/search/docs/crawling-indexing/mobile/mobile-sites-mobile-first-indexing |
| `RESP-VISUAL-INSPECT` | Live Multi-Viewport Rendering & Touch Targets (WCAG 2.2) | Usability & Responsive | `recommended_best_practice` | medium | hybrid (high) | https://www.w3.org/WAI/standards-guidelines/wcag/ |
| `PERF-TTFB-COMPRESSION` | Server Response Timing, Compression & Caching | Performance & CWV | `industry_research` | medium | automated (medium) | https://web.dev/vitals/ |
| `PERF-RENDER-BLOCKING` | Render-Blocking Scripts & Stylesheets | Performance & CWV | `industry_research` | medium | automated (high) | https://web.dev/vitals/ |
| `PERF-PSI-CWV` | Google PageSpeed Insights & Core Web Vitals (LCP, INP, CLS) | Performance & CWV | `official_requirement` | high | hybrid (high) | https://developers.google.com/speed/docs/insights/v5/get-started |
| `A11Y-LANDMARKS` | Semantic Page Landmarks (<main>, <nav>, <header>) | Accessibility | `recommended_best_practice` | medium | automated (high) | https://www.w3.org/WAI/standards-guidelines/wcag/ |
| `A11Y-FORM-LABELS` | Form Input Labels & ARIA Associations | Accessibility | `official_requirement` | medium | automated (high) | https://www.w3.org/WAI/standards-guidelines/wcag/ |
| `A11Y-INTERACTIVE-NAMES` | Accessible Button & Link Names (WCAG 4.1.2) | Accessibility | `official_requirement` | medium | automated (high) | https://www.w3.org/WAI/standards-guidelines/wcag/ |
| `A11Y-AXE-BROWSER` | Automated Browser Accessibility Audit (axe-core) | Accessibility | `recommended_best_practice` | high | hybrid (high) | https://www.w3.org/WAI/standards-guidelines/wcag/ |
| `UX-CRO-CONVERSION` | CTA Visibility, Navigation & Contact Friction (UX/CRO) | UX & CRO | `industry_research` | info | hybrid (medium) | https://developers.google.com/search/docs/appearance/page-experience |
| `SOCIAL-OG-TRACKING` | Open Graph, Social Profiles & Analytics Scripts | Social & Tracking | `industry_research` | low | automated (high) | https://developers.google.com/search/docs/fundamentals/seo-starter-guide |
| `LOCAL-BUSINESS-NAP` | LocalBusiness Schema & NAP Consistency | Local SEO | `recommended_best_practice` | medium | hybrid (medium) | https://developers.google.com/search/docs/appearance/structured-data/sd-policies |
| `ECOM-MERCHANT-IDENTITY` | Ecommerce Storefront Organization Schema & Policies | Ecommerce SEO | `recommended_best_practice` | medium | automated (high) | https://developers.google.com/search/docs/specialty/ecommerce |
| `ECOM-PRODUCT-OFFER` | Ecommerce Product & Offer Schema (Product Pages) | Ecommerce SEO | `recommended_best_practice` | medium | automated (high) | https://developers.google.com/search/docs/specialty/ecommerce |
| `INTL-LANG-HREFLANG` | Document Language & Hreflang Validation | International SEO | `recommended_best_practice` | medium | automated (high) | https://developers.google.com/search/docs/specialty/international |
| `IMG-ALT-CLS-RESPONSIVE` | Image Alt Text, Explicit Dimensions & Srcset | Image SEO | `recommended_best_practice` | medium | automated (high) | https://developers.google.com/search/docs/fundamentals/seo-starter-guide |
| `VIDEO-DISCOVERABILITY` | Video Embed Discoverability & VideoObject | Video SEO | `recommended_best_practice` | low | automated (medium) | https://developers.google.com/search/docs/appearance/structured-data/sd-policies |
| `SCHEMA-JSONLD-VALID` | JSON-LD & Microdata Syntax + Policy Parity | Structured Data | `official_requirement` | medium | automated (high) | https://developers.google.com/search/docs/appearance/structured-data/sd-policies |
| `SEC-HEADERS-DNS` | Security Headers, HSTS & Email Auth (SPF/DMARC) | Security | `recommended_best_practice` | low | automated (high) | https://developers.google.com/search/docs/appearance/page-experience |

## Truthfulness & Limitations Standards
- **Crawled / Discovered vs. Indexed**: RankPulse tracks discovered and audited site URLs locally. Confirming live Google Search indexation requires connecting an authorized Google Search Console (GSC) property.
- **Not Tested Policy**: When `PSI_API_KEY`, Chromium Playwright Worker, or `SERPER_API_KEY` are disconnected or unconfigured, affected sections explicitly report `Not Tested` rather than defaulting to `100%`.
- **Hreflang Triggering**: `INTL-LANG-HREFLANG` passes clean single-language pages that declare valid `<html lang>` unless multi-language routes or invalid ISO `hreflang` codes are detected.
