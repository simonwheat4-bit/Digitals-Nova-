# DigitalsNova 2.0 — Implementation Checklist & Next Actions

| Priority | Phase / Scope | Item | Status | Target Files / Routes |
|---|---|---|---|---|
| **P0** | Contacts & Routing | Central brand contact config (`digitalsnovaofficial@gmail.com`, `03492116670`, `+923492116670`) in PHP & JS; replace all stale public email/phone/wa.me | `in_progress` | `js/brand-config.js`, `api/bootstrap.php`, 25+ templates/scripts |
| **P0** | Email Delivery & Queue | Upgrade `dnSendGmailSmtp()` + add `dnNotifyOwnerSafely()` queue/retry, dedup, rate-limit, Reply-To; wire `api/sync.php`, `api/nova-ai.php`, `api/nova-saas.php`, `api/rankpulse/saas.php` | `in_progress` | `api/bootstrap.php`, `api/sync.php`, `api/nova-ai.php`, `api/nova-saas.php`, `api/rankpulse/saas.php` |
| **P0** | Routing & Safety | `/services/` hub, standalone `/nova-ai/` landing, `/nova-saas.php?action=health`, remove unsupported claims (`248%`, `99.8%`, `Zero Expiry Loss`, `< 15 Min`) | `pending` | `.htaccess`, `restore-and-sync.cjs`, `services/index.html`, `nova-ai/index.html`, `build_all_sector_pages.cjs` |
| **P1** | UI/UX & Navigation | Accessible nav/dropdowns, fix NOVA launcher overlap, clean social links, H1 commercial intent on SEO/Paid Ads, working call-request & support hours | `pending` | `index.html`, `services/**`, `contact/`, `about/`, `css/`, `js/main.js` |
| **P1** | SERP Research & SEO | Keyword map CSV (`SEO_KEYWORD_MAP.csv`), Route/Redirect CSV (`ROUTE_AND_REDIRECT_MAP.csv`), Content Briefs (`CONTENT_PLAN.md`), full readable `/blog/` articles | `pending` | `docs/`, `blog/*/index.html`, `sitemap.xml` |
| **P1** | RankPulse V5 | Honest `"Audited / Discovered"` vs Google Indexation labels, split bundled rules, Scoring Methodology & Docs/Pricing pages, consistent free/paid messaging | `pending` | `api/rankpulse/*.php`, `tools/rankpulse-ai/**`, `docs/RANKPULSE_RULE_CATALOG.md` |
| **P1** | POS/HMS & NOVA AI | 14-day trial alignment & future-user onboarding, remove synthetic tenant PII, honest desktop download/support docs, NOVA AI guardrails & onboarding verification | `pending` | `build_all_sector_pages.cjs`, `products/**`, `api/sync.php`, `api/nova-saas.php`, `docs/PRODUCT_CAPABILITY_MATRIX.md` |
| **P2** | QA, Docs & Release | Full automated QA (`TEST_AND_QA_REPORT.md`), Design System doc, Release & Rollback doc, live Hostinger smoke verification | `pending` | `docs/*.md`, `scratch/*`, `.github/workflows/deploy-ftp.yml` |

## External Dependencies Requiring Owner Verification
1. **WhatsApp Business Activation**: Confirm `03492116670` is registered and active on WhatsApp Business before enabling `https://wa.me/923492116670` links across CTAs.
2. **Real Social Profile URLs**: Confirm official DigitalsNova LinkedIn, Facebook, and Instagram URLs (currently generic homepages are removed or need verified slugs).
3. **Hostinger `.env` Optional Keys**: `PSI_API_KEY`, `SERPER_API_KEY`, `RANKPULSE_PY_BACKEND_URL` (Chromium Playwright worker), Google Search Console / GA4 property credentials, and merchant gateway keys (`STRIPE_*` / PayFast).
