# DigitalsNova Owner Action Checklist & Production Credentials Guide

This document lists ONLY actions requiring the Platform Owner's external credentials or third-party account dashboards. Do not commit real credentials to Git.

---

## 1. Hostinger Authenticated Gmail SMTP (CRITICAL)
The hardcoded literal Gmail App Password fallback was removed from `api/bootstrap.php` and TLS certificate verification (`verify_peer => true`) is enabled for security compliance.

**To ensure owner email alerts (`digitalsnovaofficial@gmail.com`) deliver in production:**
1. Open Hostinger File Manager (or SSH) and create a `.env` file **one folder above `public_html`** (or inside your protected `DIGITALSNOVA_DATA_DIR`), e.g. `/home/<user>/.env`.
2. Add these variables with your valid Gmail App Password:
   ```ini
   DIGITALSNOVA_SMTP_HOST=ssl://smtp.gmail.com
   DIGITALSNOVA_SMTP_PORT=465
   DIGITALSNOVA_SMTP_USER=digitalsnovaofficial@gmail.com
   DIGITALSNOVA_SMTP_PASS=<your-16-char-gmail-app-password>
   ```
3. Log into **Enterprise Super Admin -> Support & Notifications -> Leads & Email Delivery** to confirm the badge shows `SMTP Configured (.env)` and click **Retry Failed Emails** if any leads queued before `.env` was saved.

---

## 2. RankPulse AI External JS Rendering Worker & Live APIs
Shared PHP hosting on Hostinger cannot natively execute headless Chromium. Deploy the isolated worker for live Core Web Vitals & multi-viewport screenshots:
- **Option A (Full Python FastAPI + Playwright Worker)**: Deploy `rankpulse-backend/Dockerfile` to Render, Fly.io, Railway, or a Hostinger KVM VPS. Then set in server `.env`:
  ```ini
  RANKPULSE_PY_BACKEND_URL=https://your-worker.example.com
  RANKPULSE_PROXY_SECRET=<shared-random-secret>
  ```
- **Google PageSpeed Insights & Live SERP APIs** (optional, in server `.env`):
  ```ini
  PSI_API_KEY=<google-cloud-psi-api-key>
  SERPER_API_KEY=<serper-dev-api-key>
  ```

---

## 3. Google Search Console, GA4 & Hostinger CDN Cache Purge
1. **Purge Hostinger CDN Cache Once**: In Hostinger hPanel -> **Cache Manager**, click **Purge All** so edge-cached copies of `/sitemap.xml` and the promoted `/services/seo/technical-seo/` page immediately serve the updated `main` origin without waiting for TTL expiry.
2. Verify `https://digitalsnova.com/` in **Google Search Console** (DNS TXT record).
3. Submit `https://digitalsnova.com/sitemap.xml` inside Search Console -> Sitemaps.
4. Add your GA4 Measurement ID (`G-...`) cleanly when ready to enable live acquisition funnel telemetry (`submit_lead`, `rankpulse_pdf_gate`, `pos_trial_register`).

---

## 4. Real Payment Gateway Activation (Keep Disabled Until Ready)
`livePaymentsEnabled` remains `false` across all billing endpoints (`api/sync.php`, `api/nova-saas.php`, `api/rankpulse/saas.php`) so customers cannot trigger unintended live charges. When ready to switch from manual bank/invoice verification to automated card billing, set `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`, or `LEMONSQUEEZY_WEBHOOK_SECRET` in server `.env` and enable via Super Admin Billing Settings.
