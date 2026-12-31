# DigitalsNova 2.0 Release & Rollback Runbook

## 1. Deployment Pipeline
- **Repository Branches**:
  - `backup/pre-v2-38bc41e`: Immutable pre-upgrade safety checkpoint at commit `38bc41e`.
  - `upgrade/digitalsnova-2-0`: Active integration/testing branch.
  - `main`: Protected production deployment branch tracked by `.github/workflows/deploy-ftp.yml` (`lftp` sync to Hostinger `public_html`).
- **Standard Build Command**:
  1. `npm run build` (`vite build --config vite.superadmin.config.js && node restore-and-sync.cjs`)
  2. Synchronizes `portal/api/*.php`, generates sector HTML & Windows `.bat` launchers, syncs `index.html -> netlify-live.html`, mirrors root assets into `public/`, `dist/`, and `digitalsnove-hostinger-cpanel/`, and regenerates `_redirects`, `netlify.toml`, and `.htaccess`.
- **Important Git Notes on Windows**:
  - Use `git -c http.sslBackend=openssl push origin main` to bypass Windows Schannel CRL checks cleanly.
  - Stored PAT does not include GitHub `workflow` scope; do not modify `.github/workflows/*` without a workflow-scoped token.

## 2. Rollback Procedure
If any live regression occurs on `https://digitalsnova.com/`:
1. Restore clean pre-v2 snapshot locally or inspect diff:
   `git checkout -B rollback/pre-v2 backup/pre-v2-38bc41e`
2. Merge or reset `main` intentionally ONLY after verifying `api/data/` and Hostinger `.digitalsnova_data/` live tenant storage are preserved (`deploy-ftp.yml` never overwrites server-side runtime `.digitalsnova_data/` outside public git tracked files).
3. Push rollback commit to `main` via `git -c http.sslBackend=openssl push origin main` and wait ~180 seconds for `.github/workflows/deploy-ftp.yml` to mirror files.
4. Re-run `verify_batch1_live.mjs` / `verify_live_prod.mjs` to confirm recovery.
