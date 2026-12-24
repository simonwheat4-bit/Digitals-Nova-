# RankPulse AI SaaS & Agency Dashboard — Hostinger Deployment Guide

## 1. Architecture Overview
- **Public SaaS App**: `https://digitalsnova.com/tools/rankpulse-ai/`
- **Private Agency & SaaS Control Center**: `https://digitalsnova.com/admin/rankpulse/` (`noindex, nofollow`, restricted strictly to `SUPER_ADMIN`)
- **API Endpoint**: `https://digitalsnova.com/api/rankpulse.php` (rewritten via `/api/rankpulse/:route`)
- **Database**: Isolated SQLite `rankpulse_audits.sqlite` inside `dnResolveDataDir()` (automatically stored at `../.digitalsnova_data/` above `public_html` on Hostinger so deployments never overwrite live client/SaaS data).

## 2. Hostinger `.env` Setup (Server-Side Only)
Place `.env` in your hosting root (`../.env` above `public_html`, or inside `public_html/.env` which Apache protects if configured — storing one level above `public_html` is recommended).
Use `.env.example` as the template and set:
- `NOVA_AUTH_SECRET`: Strong 64-char random hex secret for HMAC-SHA256 cookies/tokens.
- `RANKPULSE_CRON_SECRET`: Strong secret token for scheduled weekly/bi-weekly cron execution.
- `GEMINI_API_KEY` or `ANTHROPIC_API_KEY` or `OPENAI_API_KEY`: Enables live AI Rulebook topic generation & Editorial/AEO/GEO evaluation.
- `SERPER_API_KEY`: Enables live Top-10 Google SERP X-Ray & People Also Ask extraction (falls back cleanly to direct Competitor URL crawling when omitted).
- `PSI_API_KEY`: Dedicated Google PageSpeed Insights v5 API key for Core Web Vitals.
- `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`, `LEMONSQUEEZY_WEBHOOK_SECRET`: Optional payment gateways (Bank/QR manual transfer approvals work out-of-the-box via `/admin/rankpulse/`).

## 3. GitHub Actions CI/CD Deployment (`.github/workflows/deploy-ftp.yml`)
1. Add GitHub Repository Secrets: `FTP_SERVER`, `FTP_USERNAME`, `FTP_PASSWORD`.
2. Push changes to `main`. The workflow runs `npm run build` (`restore-and-sync.cjs`) and mirrors `dist/` cleanly to Hostinger `public_html/` via `lftp`.
3. Note: Keep `.env` outside `public_html` (`../.env`) or ensure `--exclude-glob .env` stays in `deploy-ftp.yml`.

## 4. Scheduled Weekly / Bi-Weekly Audits (Hostinger Cron)
In Hostinger hPanel -> **Advanced -> Cron Jobs**, schedule an HTTP/PHP cron daily or every 6 hours:
```bash
curl -fsS "https://digitalsnova.com/api/rankpulse.php?route=cron_run&secret=YOUR_RANKPULSE_CRON_SECRET" > /dev/null
```
Only workspaces whose `next_run_at` timestamp has arrived execute on each run.
