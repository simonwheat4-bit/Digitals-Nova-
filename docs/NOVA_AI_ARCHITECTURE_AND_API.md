# NOVA AI — Architecture, Security Model, API & Deployment Guide

**NOVA AI** is DigitalSnove's centralized, multilingual, zero-trust AI Growth Consultant and Multi-Tenant Portal Copilot shared across `digitalsnova.com` and all connected SaaS portals (`/portal/`, Clinic HMS, Pharmacy POS, Restaurant POS, Retail Mart POS, Super Admin).

---

## 1. Architecture Overview

| Component | File(s) | Purpose |
| :--- | :--- | :--- |
| **3D Animated Robot Mascot** | [js/nova-robot-3d.js](file:///c:/Users/Ubaid%20Ur%20Rehman/Downloads/Digitalsnove%20client%20portal/js/nova-robot-3d.js) | Bespoke layered SVG/CSS 3D floating robot (`11` moods: `idle`, `blink`, `greeting`, `listening`, `thinking`, `processing`, `speaking`, `happy`, `success`, `error`, `sleep`) with reduced-motion & mobile parity. |
| **Global Chat & Voice Widget** | [js/nova-ai-widget.js](file:///c:/Users/Ubaid%20Ur%20Rehman/Downloads/Digitalsnove%20client%20portal/js/nova-ai-widget.js), [css/nova-ai.css](file:///c:/Users/Ubaid%20Ur%20Rehman/Downloads/Digitalsnove%20client%20portal/css/nova-ai.css) | Lazy-initialized widget (`60px` mobile / `76px` desktop launcher), SSE streaming, Light/Dark modes, RTL support for Urdu/Arabic, Web Speech STT/TTS (manual trigger), file/image attachment preview, confirm-before-write modals. |
| **Portal Adapter & Guided Tours** | [js/nova-portal-adapter.js](file:///c:/Users/Ubaid%20Ur%20Rehman/Downloads/Digitalsnove%20client%20portal/js/nova-portal-adapter.js) | Captures server-signed `novaToken` from verified login responses and drives interactive module spotlight & step-by-step guided tours across Clinic HMS, Pharmacy POS, Restaurant POS, and Retail POS. |
| **Super Admin Command Center** | [js/nova-admin-panel.js](file:///c:/Users/Ubaid%20Ur%20Rehman/Downloads/Digitalsnove%20client%20portal/js/nova-admin-panel.js) | Server-guarded `SUPER_ADMIN` governance UI (Overview, Knowledge Base indexing/upload, Conversation filters, AI Provider/Key Config, Portal Toggles, Security Audit Logs). |
| **Centralized PHP Backend** | [api/nova-ai.php](file:///c:/Users/Ubaid%20Ur%20Rehman/Downloads/Digitalsnove%20client%20portal/api/nova-ai.php), [api/bootstrap.php](file:///c:/Users/Ubaid%20Ur%20Rehman/Downloads/Digitalsnove%20client%20portal/api/bootstrap.php), [api/sync.php](file:///c:/Users/Ubaid%20Ur%20Rehman/Downloads/Digitalsnove%20client%20portal/api/sync.php) | Production Hostinger PHP backend with HMAC-SHA256 `dn_nova_token` HttpOnly cookie/Bearer verification, dynamic HTML/pricing RAG indexer, hybrid search, rate limits, and audit log storage above `public_html`. |
| **Node.js / Express Engine** | [server/nova-ai.js](file:///c:/Users/Ubaid%20Ur%20Rehman/Downloads/Digitalsnove%20client%20portal/server/nova-ai.js), [server/index.js](file:///c:/Users/Ubaid%20Ur%20Rehman/Downloads/Digitalsnove%20client%20portal/server/index.js) | Full feature-parity Node backend supporting both `/api/nova/*` and `/api/nova-ai.php?action=*`, SSE streaming, and multi-provider upstream LLM calls (`Gemini`, `OpenAI`, `Anthropic`, `OpenRouter`, `Local`). |
| **SQL Schema & Env Template** | [migrations/001_nova_ai_schema.sql](file:///c:/Users/Ubaid%20Ur%20Rehman/Downloads/Digitalsnove%20client%20portal/migrations/001_nova_ai_schema.sql), [.env.example](file:///c:/Users/Ubaid%20Ur%20Rehman/Downloads/Digitalsnove%20client%20portal/.env.example) | Ready-to-run SQL tables and environment variable documentation. |

---

## 2. Security & Multi-Tenant Isolation Model

1. **Zero-Trust Identity:** Frontend `tenantId`, `role`, or `userId` parameters are **never trusted** for access control. Identity is derived strictly from the server-signed HMAC-SHA256 `dn_nova_token` (HttpOnly cookie or `Authorization: Bearer`) and cross-checked against live tenant status (`BLOCKED`/`LOCKED` tenants are denied).
2. **Public vs. Portal Knowledge Separation:** Guest sessions (`PUBLIC_WEB`) only search `scope === 'public'` docs. Operational portal manuals (`scope === 'portal_manual'`) and tenant workspace data (`sales`, `inventory`, `patients`) are strictly gated behind valid authentication.
3. **Cross-Tenant Enforcement:** Requests probing another store/clinic (`requestedSubdomain` mismatch or cross-tenant text probes by non-super-admins) are denied (`403`) and logged (`CROSS_TENANT_ATTEMPT`).
4. **Prompt Injection Defense:** Suspicious instruction-override / credential-extraction / SQL-dump probes are rejected (`403`), redacted, and written to `nova_audit_logs.json`. Retrieved RAG chunks are wrapped in `<retrieved_context trusted="false">`.
5. **Confirm-Before-Write:** Lead submissions (`POST /api/nova-ai.php?action=lead`) and human support escalations (`POST /api/nova-ai.php?action=escalate`) present explicit preview cards and require user consent/confirmation before modifying backend data.

---

## 3. API Endpoints (`/api/nova-ai.php` & `/api/nova/*`)

| Action / Endpoint | Method | Auth | Description |
| :--- | :--- | :--- | :--- |
| `?action=session` | `GET` | Optional | Returns verified session identity (`GUEST` or authenticated role/tenant) + safe public settings (never exposes API keys). |
| `?action=chat` | `POST` | Public / Portal | Accepts `{ message, conversationId, sessionKey, currentPage, stream }`; detects language (`EN`, `UR` RTL, `AR` RTL, `Roman Urdu`, etc.), executes hybrid RAG + authorized read-only tools, returns SSE stream or JSON. |
| `?action=lead` | `POST` | Public / Portal | Requires `consentAccepted: true` + valid email/phone + empty `website_hp`; scores qualification & deduplicates 1h window before writing to `leads.json`. |
| `?action=escalate` | `POST` | Public / Portal | Marks thread `escalated`, records audit event, returns verified WhatsApp support handoff link. |
| `?action=history` / `clear_history` | `GET`/`POST` | Scoped | Lists or clears conversations strictly matching verified owner or guest `sessionKey`. |
| `?action=admin_dashboard` | `GET` | `SUPER_ADMIN` | Returns usage stats, latency, cost, indexed docs, filtered conversations, and security audit logs. |
| `?action=admin_settings` | `POST` | `SUPER_ADMIN` | Updates assistant personality, provider/model routing, rate limits, portal toggles, and write-only provider keys. |
| `?action=admin_reindex` / `admin_save_doc` | `POST` | `SUPER_ADMIN` | Re-indexes all public website HTML pages + pricing config or saves uploaded custom docs. |

---

## 4. Provider Configuration & Deployment Checklist

- **Environment Variables:** Copy [.env.example](file:///c:/Users/Ubaid%20Ur%20Rehman/Downloads/Digitalsnove%20client%20portal/.env.example) to `.env` on the server and set `NOVA_AUTH_SECRET` plus at least one AI provider key (`GEMINI_API_KEY`, `OPENAI_API_KEY`, `ANTHROPIC_API_KEY`, `OPENROUTER_API_KEY`, or `LOCAL_AI_BASE_URL` for Ollama).
- **Grounded Fallback Mode:** Until an upstream generative API key is added in `.env` or Super Admin AI Settings, NOVA AI runs cleanly in **Hybrid Grounded RAG + Authorized Tool Engine** mode without failing or fabricating metrics.
- **Deploy Build:** Run `npm run build` (`restore-and-sync.cjs`) before uploading `digitalsnove-hostinger-cpanel/` (Hostinger PHP) or deploying `dist/` + `server/index.js` (Node/Express).
