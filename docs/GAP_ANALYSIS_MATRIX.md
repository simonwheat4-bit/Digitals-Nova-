# DigitalsNova Master Upgrade — Requirement-by-Requirement Gap Analysis Matrix

**Audit Baseline Commit:** `bf5f936` (`main`) / Branch: `upgrade/digitalsnova-2-0`  
**Audit Date:** 2026-12-31  
**Source Specification:** `DigitalsNova-Antigravity-Master-Upgrade-Prompt.txt`  
**Rule of Assessment:** An endpoint or page returning HTTP 200 is NEVER marked `Completed` unless its underlying business workflow, security boundary, persistence, and responsive rendering are verified.

---

## Status Legend
- **Completed**: Implemented, integrated, and verified end-to-end (live or reproducible test suite).
- **Partial**: Core implementation exists, but gaps remain in security, edge cases, verification, or completeness.
- **Pending**: Scheduled in active Phase 2 batches (`P2-A` through `P2-E`).
- **Blocked**: Depends on external owner action, API key, merchant account, or third-party account credentials.
- **Not Tested**: Exists in repository/production, requires dedicated automated or manual runtime test evidence.

---

## 1. Safety Rules, Backups & Non-Destructive Deployment
| Requirement | Baseline Status | Gap / Evidence | Phase 2 Target |
| :--- | :--- | :--- | :--- |
| Immutable pre-upgrade Git backup branch | **Completed** | `backup/pre-v2-38bc41e` pushed and preserved on `origin`. | Maintain untouched |
| Preserve `tenants.json`, SQLite data & existing working apps | **Completed** | Protected by `.gitignore`, `DIGITALSNOVA_DATA_DIR`, and non-destructive deploy scripts. | Verified each deploy |
| Keep real payments disabled (`livePaymentsEnabled: false`) | **Completed** | Verified across `api/sync.php`, `api/nova-saas.php`, and `api/rankpulse/saas.php`. | Preserve |
| Remove hardcoded credentials from repository | **Partial** | `api/bootstrap.php` previously held literal Gmail app password fallback `'rfnygyzvohahoqde'` and `'verify_peer' => false`. | **Batch P2-A** (removing secret & enabling TLS peer verification) |

---

## 2. Official Contact Details & Email / Lead Delivery Pipeline
| Requirement | Baseline Status | Gap / Evidence | Phase 2 Target |
| :--- | :--- | :--- | :--- |
| Standardize official email `digitalsnovaofficial@gmail.com` & phone `03492116670` | **Completed** | `audit_contacts.mjs` returns `EXIT=0` and `0` stale brand contacts across `dist/` and templates. | Re-verify after builds |
| Authenticated SMTP configuration via `.env` (no hardcoded secrets) | **Partial** | Needs `dnLoadDotEnvOnce()` in `api/bootstrap.php`, literal password removal, TLS `verify_peer => true`, and Hostinger `.env` setup instructions. | **Batch P2-A** + Owner `.env` on Hostinger |
| Owner email alerts for Contact, Quote, RankPulse PDF, NOVA AI, POS signups | **Partial** | `submit_lead` and `nova-ai.php` send alerts; `nova-saas.php:widget_lead_submit` lacked owner email hook; PDF gate JS ignored error responses. | **Batch P2-A** |
| Admin Lead & Email Delivery Queue UI with manual/auto retries & dedup | **Partial** | Backend `owner_email_queue.json` + 120s dedup exist in `api/sync.php`; Super Admin UI lacked Lead table + Retry Email button. | **Batch P2-A** (`NotificationCenterView.jsx`) |
| Live Gmail inbox verification | **Blocked** *(partially verified)* | `submit_lead` probe returned `emailDelivered: true` with legacy fallback; post-hardening delivery depends on owner placing `DIGITALSNOVA_SMTP_PASS` in server `.env`. | **Batch P2-A / Owner Check** |

---

## 3. UI/UX, Accessibility & Public Website Pages
| Requirement | Baseline Status | Gap / Evidence | Phase 2 Target |
| :--- | :--- | :--- | :--- |
| Public navigation consistency & dropdown usability | **Completed** | Header & footer unified across public pages via `restore-and-sync.cjs`. | Maintain |
| Accessibility: skip-to-content links & keyboard `:focus-visible` states | **Partial** | Missing global skip link & consistent `:focus-visible` ring styling across public CSS. | **Batch P2-B** |
| Booking workflow clarity (`/contact/#book-call`) | **Partial** | Needs preferred date / time-window / timezone (`PKT`, `GST`, `GMT`, `EST`) selector without fabricating live calendar slots. | **Batch P2-B** |
| High-intent pages: Technical SEO, Shopify SEO, Shopify Dev/Migration | **Pending** | Not yet built as dedicated non-thin subfolder pages with schema and internal links. | **Batch P2-B** |
| Product & Trust pages: `/industries/`, `/products/security/`, `/products/downloads/`, `/support/`, `/changelog/` | **Pending** | Downloads lacks live SHA-256 checksums; `/industries/`, `/products/security/`, `/support/`, `/changelog/` not yet created. | **Batch P2-B** |
| Visual screenshot QA on Desktop (`1440px`) and Mobile (`390px`) | **Partial** | Home/RankPulse/SuperAdmin captured; full Phase 2 multi-page desktop+mobile screenshot audit pending. | **Batch P2-B & P2-E** |

---

## 4. Worldwide SEO & International Growth Plan
| Requirement | Baseline Status | Gap / Evidence | Phase 2 Target |
| :--- | :--- | :--- | :--- |
| SERP & competitor research (PK, UAE, US, UK, CA, AU) | **Partial** | Initial agency, Shopify migration, & Pakistan POS research gathered; RankPulse/Clinic/Retail AU/UK benchmarks & CSV mapping expansion pending. | **Batch P2-B** |
| Page-specific keyword map (`docs/SEO_KEYWORD_MAP.csv`) & 90-day plan (`docs/CONTENT_PLAN.md`) | **Partial** | Exists from Phase 1; needs new P2-B URLs, international intent columns, and full 90-day organic authority roadmap. | **Batch P2-B** |
| Deep editorial articles from backlog (no doorway/thin pages) | **Partial** | 5 articles live; 4 additional high-intent engineering/SEO guides pending. | **Batch P2-B** |
| Google Search Console (GSC) & GA4 live configuration | **Blocked** | Requires owner Google Search Console DNS/property ownership & Measurement ID (`G-...`). Exact guide provided in `docs/NEXT_ACTIONS.md`. | Owner setup |

---

## 5. RankPulse AI Platform
| Requirement | Baseline Status | Gap / Evidence | Phase 2 Target |
| :--- | :--- | :--- | :--- |
| Google Knowledge Engine (versioned rules, official URLs, last verified date) | **Completed** | 40+ rules in `api/rankpulse/google_seo_rules.json`, methodology documented. | Preserve |
| Python Playwright worker & FastAPI test suite | **Partial** | `rankpulse-backend` `pytest` passes `14/14` locally; Node `worker/crawl-worker.mjs` exists, needs expanded HTML fixture tests & Render/Fly/Docker setup docs for external JS worker. | **Batch P2-C** |
| Issue dismissal (`false_positive`/`ignored`) per workspace & true re-audit diff (`Fixed`/`Still Open`/`Regressed`) | **Pending** | `verify_fix` exists for single rule; lacks persistent dismissal toggle and full rule-by-rule re-audit diff view. | **Batch P2-C** |
| Normalized check status badges (`Fail`/`Warning`/`Pass`/`Not Tested`/`N/A`) & Beginner explanations | **Partial** | Some fallback/untested modules risk ambiguous state; needs explicit `What it means` / `Why it matters` / `How to fix` UX + `Not Tested` clarity when PSI/Worker unavailable. | **Batch P2-C** |
| Live SERP & PageSpeed Insights API integration | **Blocked** *(optional)* | Graceful fallback works; live automated CWV/SERP data requires `PSI_API_KEY`, `SERPER_API_KEY`, and `RANKPULSE_PY_BACKEND_URL` on Hostinger `.env`. | Documented in `.env.example` & `NEXT_ACTIONS.md` |

---

## 6. Cloud POS & Clinic/HMS Systems (4 Verticals)
| Requirement | Baseline Status | Gap / Evidence | Phase 2 Target |
| :--- | :--- | :--- | :--- |
| Tenant authentication & IDOR prevention on `$wsActions` & offline sync | **Pending (CRITICAL)** | `api/sync.php` `$wsActions` (~34 actions), `sync_offline_sales`, and `sync_offline_inventory` currently accept `$body['subdomain']` without enforcing signed `dnVerifyNovaAuthToken()` tenant ownership. | **Batch P2-D** |
| Role-based access control (Admin vs Cashier/Staff) on destructive actions | **Pending** | Destructive workspace endpoints (`delete_sale`, `delete_patient`, `clear_all_patients`, `delete_branch`, `clear_audit_logs`) lack role enforcement. | **Batch P2-D** |
| Pharmacy expired-batch sale block & stock ledger integrity | **Partial** | UI checks exist, server-side `checkout_sale` validation needs strict batch-expiry & stock balance rejection tests. | **Batch P2-D** |
| Keyboard shortcut & documentation accuracy (`F6 = Hold Bill`, `F4 = New Patient`, `F2 = Print`) | **Partial** | `ReceptionistPOSPanel.jsx` uses `F6` for Hold Bill; `generate_download_packages.cjs` & docs still mention `F4`. | **Batch P2-D** |
| Upgrade public trial copy & logic to 14-Day Free Trial (`TRIAL_14_DAYS`) | **Partial** | Backend/public copy references `3-Day Free Trial` (`TRIAL_3_DAYS`); needs upgrade to 14 days while maintaining legacy backward compatibility. | **Batch P2-D** |
| End-to-end 4-vertical integration tests (Retail, Pharmacy, Restaurant, Clinic) | **Not Tested** | Requires automated multi-tenant isolation, RBAC, KOT/Hold/Expiry/Patient ledger/Refund integration test run. | **Batch P2-D** |

---

## 7. NOVA AI Standalone SaaS Platform
| Requirement | Baseline Status | Gap / Evidence | Phase 2 Target |
| :--- | :--- | :--- | :--- |
| Self-service 6-stage onboarding, website research, source update/delete | **Partial** | Deployed live (`api/nova-saas.php` + `js/nova-studio.js`); end-to-end verification under automated test script pending. | **Batch P2-E** |
| Grounded answers, citations, `"I don't know"` abstention, prompt-injection defense | **Not Tested** | Needs verified automated probe tests on isolated tenant workspaces. | **Batch P2-E** |
| Consented lead capture -> DB + webhook + owner Gmail notification | **Partial** | Webhook & DB insert implemented; adding owner/org Gmail alert in **P2-A** and verifying live in **P2-E**. | **Batch P2-A & P2-E** |
| Tenant A / Tenant B isolation enforcement | **Not Tested** | Needs automated cross-tenant token/assistant access rejection verification. | **Batch P2-E** |
