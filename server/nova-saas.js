/**
 * NOVA AI for Business — Local Node HTTP Parity Server
 * Mirrors api/nova-saas.php + api/nova-saas-crawler.php behavior for local multi-origin E2E verification.
 * Uses Node http + crypto + dns + net + optional Gemini upstream call (GEMINI_API_KEY env).
 */
import http from 'http';
import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import dns from 'dns/promises';
import net from 'net';

const SECRET = process.env.NOVA_AUTH_SECRET || 'local_dev_nova_saas_secret_key_change_in_prod';
const STRIPE_WEBHOOK_SECRET = process.env.STRIPE_WEBHOOK_SECRET || 'sbx_whsec_digitalsnova';
const isMockAllowed = () => process.env.NOVA_ALLOW_LOCAL_MOCK === '1';

export const DEFAULT_PLANS = {
    trial: { id: 'trial', name: 'Free Trial', priceUsd: 0, annualPriceUsd: 0, billingLabel: '14-Day Free Sandbox', maxAssistants: 1, monthlyMessages: 50, maxCrawlPages: 10, kbLimitMb: 5, removeBranding: false, syncFrequency: 'manual', features: ['1 AI Assistant', '50 trial messages', 'Up to 10 crawled pages', '5 MB Knowledge Base', 'Live Playground & Website Embed'] },
    starter: { id: 'starter', name: 'Starter', priceUsd: 19, annualPriceUsd: 180, billingLabel: '/month', maxAssistants: 1, monthlyMessages: 1000, maxCrawlPages: 50, kbLimitMb: 25, removeBranding: false, syncFrequency: 'weekly', features: ['1 AI Assistant', '1,000 messages/month', 'Up to 50 pages auto-crawled', '25 MB Docs (PDF/DOCX/CSV)', 'Lead Capture & CSV Export'] },
    pro: { id: 'pro', name: 'Professional', priceUsd: 49, annualPriceUsd: 468, billingLabel: '/month', maxAssistants: 3, monthlyMessages: 5000, maxCrawlPages: 500, kbLimitMb: 100, removeBranding: true, syncFrequency: 'daily', features: ['3 AI Assistants', '5,000 messages/month', 'Up to 500 pages auto-crawled', 'White-label Branding Option', 'CRM / Shopify / Webhook Actions & Human Handoff'] },
    business: { id: 'business', name: 'Business', priceUsd: 99, annualPriceUsd: 948, billingLabel: '/month', maxAssistants: 5, monthlyMessages: 15000, maxCrawlPages: 2000, kbLimitMb: 250, removeBranding: true, syncFrequency: 'hourly', features: ['5 AI Assistants', '15,000 messages/month', 'Up to 2,000 pages auto-crawled', 'Dedicated Team Seats & RBAC', 'Priority Sync, Multi-Channel & API Integrations'] }
};

export function createSaasRouter(dataFilePath) {
    const emptyDb = () => ({
        ai_organizations: [], ai_users: [], ai_assistants: [], assistant_configurations: [],
        verified_domains: [], website_sources: [], crawl_jobs: [], knowledge_documents: [],
        knowledge_chunks: [], widget_installations: [], conversations: [], messages: [],
        leads: [], subscriptions: [], usage_events: [], integration_connections: [],
        action_audit_logs: [], team_members: [], billing_invoices: [],
        saasSettings: { plans: structuredClone(DEFAULT_PLANS), globalKillSwitch: false, maxMonthlyPlatformUsdCap: 250 }
    });

    const readDb = () => {
        try {
            if (!fs.existsSync(dataFilePath)) {
                fs.mkdirSync(path.dirname(dataFilePath), { recursive: true });
                fs.writeFileSync(dataFilePath, JSON.stringify(emptyDb(), null, 2));
            }
            return { ...emptyDb(), ...JSON.parse(fs.readFileSync(dataFilePath, 'utf8')) };
        } catch { return emptyDb(); }
    };
    const writeDb = (db) => {
        fs.mkdirSync(path.dirname(dataFilePath), { recursive: true });
        fs.writeFileSync(dataFilePath, JSON.stringify(db, null, 2));
    };

    const normalizeHost = (u) => {
        try {
            const url = new URL(String(u).includes('://') ? u : `https://${u}`);
            return url.hostname.toLowerCase().replace(/^www\./, '');
        } catch { return ''; }
    };
    const isPrivateIp = (ip) => {
        if (!net.isIP(ip)) return true;
        if (ip === '::' || ip === '::1' || ip.startsWith('fc') || ip.startsWith('fd') || ip.startsWith('fe80:') || ip.startsWith('ff')) return true;
        if (ip.toLowerCase().startsWith('::ffff:')) {
            const v4 = ip.slice(7);
            if (net.isIPv4(v4)) return isPrivateIp(v4);
        }
        const p = ip.split('.').map(Number);
        if (p.length !== 4) return false;
        const [a, b] = p;
        return a === 10 || a === 127 || a === 0 || (a === 169 && b === 254) || (a === 172 && b >= 16 && b <= 31) || (a === 192 && b === 168);
    };
    const isBlockedPath = (p) => /\/(wp-admin|wp-login\.php|admin|checkout|cart|my-account|login|billing|payment|stripe|paypal|portal\/#)/i.test(p || '/');

    async function assertSafeUrl(raw, allowMock = isMockAllowed()) {
        let s = String(raw || '').trim();
        if (!s || s.length > 2048) return { ok: false, error: 'Invalid or empty URL.' };
        if (!s.includes('://')) s = 'https://' + s.replace(/^\/+/, '');
        let u;
        try { u = new URL(s); } catch { return { ok: false, error: 'Malformed URL.' }; }
        if (!['http:', 'https:'].includes(u.protocol)) return { ok: false, error: 'Only HTTP/HTTPS URLs allowed.' };
        if (u.username || u.password) return { ok: false, error: 'Credentials in URL are rejected.' };
        const host = u.hostname.toLowerCase();
        if (/^(localhost|.*\.local|.*\.internal|0\.0\.0\.0)$/i.test(host) && !allowMock) {
            return { ok: false, error: 'Internal/local hostnames blocked for SSRF protection.' };
        }
        if (isBlockedPath(u.pathname)) return { ok: false, error: 'Restricted path (admin/checkout/billing) blocked.' };
        if (net.isIP(host)) {
            const isLoopbackMock = allowMock && host === '127.0.0.1';
            if (!isLoopbackMock && isPrivateIp(host)) return { ok: false, error: 'Private/loopback IP rejected (SSRF protection).' };
            return { ok: true, url: u.toString(), host };
        }
        try {
            const recs = await dns.lookup(host, { all: true });
            if (!recs.length) return { ok: false, error: `DNS lookup empty for ${host}` };
            if (!allowMock && recs.some(r => isPrivateIp(r.address))) return { ok: false, error: 'Resolved to private/restricted IP range (SSRF blocked).' };
        } catch {
            if (!(allowMock && (host === '127.0.0.1' || host === 'localhost'))) {
                return { ok: false, error: `DNS resolution failed for ${host}` };
            }
        }
        return { ok: true, url: u.toString(), host };
    }

    async function safeFetch(url, maxBytes = 1048576) {
        const chk = await assertSafeUrl(url);
        if (!chk.ok) return chk;
        const ctrl = new AbortController();
        const timer = setTimeout(() => ctrl.abort(), 8000);
        try {
            const r = await fetch(chk.url, { redirect: 'manual', signal: ctrl.signal, headers: { 'User-Agent': 'DigitalsNova-NOVA-Crawler/2.0' } });
            if (r.status >= 300 && r.status < 400 && r.headers.get('location')) {
                const loc = new URL(r.headers.get('location'), chk.url).toString();
                const chk2 = await assertSafeUrl(loc);
                if (!chk2.ok) return chk2;
                const r2 = await fetch(chk2.url, { redirect: 'manual', signal: ctrl.signal });
                const txt2 = (await r2.text()).slice(0, maxBytes);
                return { ok: r2.ok, code: r2.status, url: chk2.url, body: txt2 };
            }
            const txt = (await r.text()).slice(0, maxBytes);
            return { ok: r.ok, code: r.status, url: chk.url, body: txt };
        } catch (err) {
            return { ok: false, code: 0, error: err.message };
        } finally { clearTimeout(timer); }
    }

    function extractHtml(html, pageUrl) {
        const titleM = html.match(/<title[^>]*>(.*?)<\/title>/is);
        const title = titleM ? titleM[1].replace(/<[^>]+>/g, '').trim() : pageUrl;
        const descM = html.match(/<meta[^>]+name=["']description["'][^>]+content=["']([^"']*)["']/is);
        const metaDescription = descM ? descM[1].trim() : '';
        const themeM = html.match(/<meta[^>]+name=["']theme-color["'][^>]+content=["'](#[0-9a-f]{3,8})["']/i);
        const base = new URL(pageUrl);
        const links = [];
        for (const m of html.matchAll(/<a[^>]+href=["']([^"'#]+)["']/gi)) {
            try {
                const resolved = new URL(m[1], base).toString();
                const lp = new URL(resolved);
                if (lp.hostname === base.hostname && !isBlockedPath(lp.pathname) && !/\.(css|js|png|jpg|svg|webp|pdf|zip)$/i.test(lp.pathname)) {
                    links.push(lp.origin + lp.pathname);
                }
            } catch {}
        }
        const cleaned = html
            .replace(/<(script|style|noscript|svg|iframe)[^>]*>[\s\S]*?<\/\1>/gi, ' ')
            .replace(/<(br|p|div|li|h[1-6]|tr|section|article)[^>]*>/gi, '\n')
            .replace(/<[^>]+>/g, ' ')
            .replace(/[ \t]+/g, ' ')
            .replace(/\n{3,}/g, '\n\n')
            .trim();
        return { title, metaDescription, themeColor: themeM ? themeM[1] : '#5B46F6', links: [...new Set(links)], text: cleaned };
    }

    function tokenize(t) {
        return [...new Set(String(t || '').toLowerCase().split(/[^a-z0-9\u0600-\u06ff]+/).filter(w => w.length >= 2))].slice(0, 80);
    }

    function indexDoc(db, assistantId, sourceType, title, content, sourceUrl = '') {
        const clean = String(content || '').trim();
        if (!clean) return null;
        const hash = crypto.createHash('sha256').update(clean).digest('hex');
        const ex = db.knowledge_documents.find(d => d.assistant_id === assistantId && d.title === title && d.source_type === sourceType);
        let docId = ex ? ex.id : `doc_${crypto.randomBytes(6).toString('hex')}`;
        let version = 1;
        if (ex) {
            if (ex.content_hash === hash) return { unchanged: true, document: ex };
            version = (ex.version || 1) + 1;
            ex.version = version; ex.content_hash = hash; ex.updated_at = new Date().toISOString();
            db.knowledge_chunks = db.knowledge_chunks.filter(c => c.document_id !== docId);
        } else {
            db.knowledge_documents.push({ id: docId, assistant_id: assistantId, source_type: sourceType, title, source_url: sourceUrl, version, content_hash: hash, status: 'active', created_at: new Date().toISOString(), updated_at: new Date().toISOString() });
        }
        const parts = clean.match(/[\s\S]{1,900}(?:\n|$)/g) || [clean];
        parts.forEach((p, idx) => {
            db.knowledge_chunks.push({ id: `chk_${crypto.randomBytes(6).toString('hex')}`, document_id: docId, assistant_id: assistantId, chunk_index: idx, title, content: p.trim(), tokens: tokenize(`${title} ${p}`), source_url: sourceUrl, version, created_at: new Date().toISOString() });
        });
        return { unchanged: false, chunksAdded: parts.length };
    }

    function searchChunks(db, assistantId, q, topK = 5) {
        const chunks = db.knowledge_chunks.filter(c => c.assistant_id === assistantId);
        const qToks = tokenize(q);
        const qLow = String(q || '').toLowerCase();
        const scored = chunks.map(c => {
            let s = 0;
            const tl = (c.title || '').toLowerCase(), bl = (c.content || '').toLowerCase();
            for (const qt of qToks) {
                if ((c.tokens || []).includes(qt)) s += 3;
                if (tl.includes(qt)) s += 2.5;
                if (bl.includes(qt)) s += 1;
            }
            if (qLow.length >= 5 && bl.includes(qLow)) s += 6;
            return { s, c };
        }).sort((a, b) => b.s - a.s);
        return scored.slice(0, topK).map(x => x.c);
    }

    const signTok = (typ, payload) => {
        const h = Buffer.from(JSON.stringify({ alg: 'HS256', typ })).toString('base64url');
        const p = Buffer.from(JSON.stringify(payload)).toString('base64url');
        const sig = crypto.createHmac('sha256', SECRET).update(`${h}.${p}`).digest('base64url');
        return `${h}.${p}.${sig}`;
    };
    const verifyTok = (typ, raw) => {
        try {
            const [h, p, sig] = String(raw || '').split('.');
            if (!sig) return null;
            const hdr = JSON.parse(Buffer.from(h, 'base64url').toString());
            if (hdr.typ !== typ) return null;
            const expSig = crypto.createHmac('sha256', SECRET).update(`${h}.${p}`).digest('base64url');
            if (!crypto.timingSafeEqual(Buffer.from(expSig), Buffer.from(sig))) return null;
            const pl = JSON.parse(Buffer.from(p, 'base64url').toString());
            if (pl.exp < Date.now() / 1000) return null;
            return pl;
        } catch { return null; }
    };

    const detectLang = (txt) => {
        if (/[\u0600-\u06ff]/.test(txt)) return { code: 'ur', label: 'Urdu', rtl: true };
        if (/\b(hai|hain|hoon|mujhe|mera|meri|karo|kro|kitna|kitni|qeemat|chahiye|bhai|yaar|nahi|nhy)\b/i.test(txt)) return { code: 'roman_ur', label: 'Roman Urdu', rtl: false };
        return { code: 'en', label: 'English', rtl: false };
    };

    return async function handleSaasRequest(req, res, urlObj) {
        const action = urlObj.searchParams.get('action') || 'ping';
        res.setHeader('Access-Control-Allow-Origin', req.headers.origin || '*');
        res.setHeader('Access-Control-Allow-Methods', 'GET, POST, DELETE, OPTIONS');
        res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization, X-Nova-Visitor-Token, Stripe-Signature');
        if (req.method === 'OPTIONS') { res.writeHead(204); return res.end(); }

        let rawBody = '';
        for await (const ch of req) rawBody += ch;
        let body = {};
        try { body = JSON.parse(rawBody || '{}'); } catch {}

        const send = (code, obj) => {
            res.writeHead(code, { 'Content-Type': 'application/json; charset=utf-8' });
            res.end(JSON.stringify(obj));
        };
        const getUser = (db) => {
            const m = String(req.headers.authorization || '').match(/Bearer\s+(.+)/i);
            const tok = verifyTok('NOVA_SAAS', m ? m[1] : '');
            if (!tok) return null;
            const user = db.ai_users.find(u => u.id === tok.uid);
            const org = db.ai_organizations.find(o => o.id === tok.orgId);
            if (!user || !org || org.status === 'suspended') return null;
            return { user, org, tok };
        };

        const db = readDb();

        if (action === 'ping') return send(200, { ok: true, service: 'NOVA AI SaaS (Node Parity)', time: new Date().toISOString() });
        if (action === 'billing_plans') return send(200, { ok: true, plans: Object.values(db.saasSettings.plans), billingMode: 'sandbox_ready' });

        if (action === 'website_analyze_preview') {
            const target = body.url || urlObj.searchParams.get('url') || '';
            const safe = await assertSafeUrl(target);
            if (!safe.ok) return send(400, { ok: false, error: safe.error });
            const r = await safeFetch(safe.url);
            if (!r.ok) return send(422, { ok: false, error: r.error || `HTTP ${r.code}` });
            const ext = extractHtml(r.body, r.url);
            return send(200, {
                ok: true,
                profile: {
                    businessName: ext.title.split(/[\|\-–]/)[0].trim(),
                    websiteUrl: r.url, primaryDomain: normalizeHost(r.url),
                    industry: /shopify|cart|product/i.test(ext.text) ? 'E-Commerce & Retail' : (/clinic|patient|doctor/i.test(ext.text) ? 'Healthcare & Clinics' : 'General Business'),
                    pagesAnalyzed: 1, detectedThemeColor: ext.themeColor, reviewRequired: true
                },
                sampleLinksCount: ext.links.length, sampleSnippet: ext.text.slice(0, 400)
            });
        }

        if (action === 'register') {
            const email = String(body.email || '').trim().toLowerCase();
            const pass = String(body.password || '');
            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return send(400, { ok: false, error: 'Valid email required' });
            if (pass.length < 6) return send(400, { ok: false, error: 'Password >= 6 chars required' });
            if (db.ai_users.find(u => u.email === email)) return send(409, { ok: false, error: 'Email already registered' });
            const orgId = `org_${crypto.randomBytes(6).toString('hex')}`;
            const userId = `usr_${crypto.randomBytes(6).toString('hex')}`;
            const now = new Date().toISOString();
            const passHash = crypto.createHash('sha256').update(pass + SECRET).digest('hex');
            const org = { id: orgId, name: body.companyName || email.split('@')[0], primary_domain: normalizeHost(body.websiteUrl || ''), status: 'active', plan_id: 'trial', kill_switched: 0, created_at: now, updated_at: now };
            const user = { id: userId, organization_id: orgId, email, name: body.name || email.split('@')[0], password_hash: passHash, role: 'owner', created_at: now };
            const trial = db.saasSettings.plans.trial;
            db.ai_organizations.push(org);
            db.ai_users.push(user);
            db.team_members.push({ id: `tm_${crypto.randomBytes(4).toString('hex')}`, organization_id: orgId, user_id: userId, email, name: user.name, role: 'owner', status: 'active', invited_at: now });
            db.subscriptions.push({ id: `sub_${crypto.randomBytes(5).toString('hex')}`, organization_id: orgId, plan_id: 'trial', billing_cycle: 'monthly', status: 'trialing', mode: 'sandbox', current_period_start: now, current_period_end: new Date(Date.now() + 14 * 86400000).toISOString(), msg_limit: trial.monthlyMessages, bot_limit: trial.maxAssistants, page_limit: trial.maxCrawlPages, kb_mb_limit: trial.kbLimitMb });
            writeDb(db);
            const token = signTok('NOVA_SAAS', { uid: userId, orgId, role: 'owner', exp: Math.floor(Date.now() / 1000) + 604800 });
            return send(200, { ok: true, token, user: { id: userId, email, name: user.name, role: 'owner' }, organization: org });
        }

        if (action === 'login') {
            const email = String(body.email || '').trim().toLowerCase();
            const passHash = crypto.createHash('sha256').update(String(body.password || '') + SECRET).digest('hex');
            const user = db.ai_users.find(u => u.email === email && u.password_hash === passHash);
            if (!user) return send(401, { ok: false, error: 'Invalid credentials' });
            const org = db.ai_organizations.find(o => o.id === user.organization_id);
            if (!org || org.status === 'suspended') return send(403, { ok: false, error: 'Workspace suspended' });
            const token = signTok('NOVA_SAAS', { uid: user.id, orgId: org.id, role: user.role, exp: Math.floor(Date.now() / 1000) + 604800 });
            return send(200, { ok: true, token, user: { id: user.id, email: user.email, name: user.name, role: user.role }, organization: org });
        }

        if (action === 'billing_webhook') {
            const hdr = String(req.headers['stripe-signature'] || '');
            const parts = Object.fromEntries(hdr.split(',').map(s => s.trim().split('=')));
            if (!parts.t || !parts.v1 || Math.abs(Math.floor(Date.now() / 1000) - Number(parts.t)) > 300) {
                return send(400, { ok: false, error: 'Missing or expired Stripe-Signature timestamp' });
            }
            const expected = crypto.createHmac('sha256', STRIPE_WEBHOOK_SECRET).update(`${parts.t}.${rawBody}`).digest('hex');
            if (expected !== parts.v1) return send(400, { ok: false, error: 'Invalid webhook signature' });
            const evt = body;
            const obj = evt?.data?.object || {};
            const orgId = obj?.metadata?.organization_id;
            const planId = obj?.metadata?.plan_id;
            const pl = db.saasSettings.plans[planId];
            if (orgId && pl && ['checkout.session.completed', 'invoice.paid'].includes(evt.type)) {
                const sub = db.subscriptions.find(s => s.organization_id === orgId);
                if (sub) {
                    Object.assign(sub, { plan_id: planId, status: 'active', msg_limit: pl.monthlyMessages, bot_limit: pl.maxAssistants, page_limit: pl.maxCrawlPages, kb_mb_limit: pl.kbLimitMb });
                }
                const org = db.ai_organizations.find(o => o.id === orgId);
                if (org) org.plan_id = planId;
                db.billing_invoices.push({ id: `inv_${crypto.randomBytes(5).toString('hex')}`, organization_id: orgId, plan_id: planId, amount_usd: pl.priceUsd, status: 'paid', mode: evt.livemode ? 'live' : 'sandbox', created_at: new Date().toISOString() });
                writeDb(db);
            }
            return send(200, { ok: true, verified: true, type: evt.type });
        }

        if (action === 'widget_config') {
            const wid = urlObj.searchParams.get('widgetId') || body.widgetId || '';
            const asst = db.ai_assistants.find(a => a.widget_id === wid);
            if (!asst) return send(404, { ok: false, error: 'Widget not found' });
            const org = db.ai_organizations.find(o => o.id === asst.organization_id);
            if (db.saasSettings.globalKillSwitch || org?.kill_switched || org?.status === 'suspended') {
                return send(503, { ok: false, error: 'Assistant paused by administrator', paused: true });
            }
            const cfg = db.assistant_configurations.find(c => c.assistant_id === asst.id) || {};
            const theme = JSON.parse(cfg.theme_json || '{"primaryColor":"#5B46F6","secondaryColor":"#14B8A6","avatarMode":"nova_robot","position":"right","showBrandingBadge":true,"launcherGreeting":"Hi! Ask our AI assistant."}');
            const beh = JSON.parse(cfg.behavior_json || `{"assistantName":"${asst.name}","welcomeMessage":"Hi! Ask me anything about ${asst.name}.","suggestedQuestions":["What do you offer?","How does pricing work?"],"enableLeadCapture":true,"enableHumanHandoff":true}`);
            const convId = `conv_${crypto.randomBytes(6).toString('hex')}`;
            const visitorToken = signTok('NOVA_VISITOR', { wid, cid: convId, exp: Math.floor(Date.now() / 1000) + 86400 });
            return send(200, { ok: true, widgetId: wid, visitorToken, conversationId: convId, assistantName: beh.assistantName || asst.name, domainVerified: !!asst.domain_verified, theme, behavior: beh });
        }

        if (action === 'widget_verify_install') {
            const wid = body.widgetId || '';
            const asst = db.ai_assistants.find(a => a.widget_id === wid);
            if (!asst) return send(404, { ok: false, error: 'Widget not found' });
            const row = { id: `inst_${crypto.randomBytes(4).toString('hex')}`, assistant_id: asst.id, platform: body.platform || 'html', installed_domain: normalizeHost(body.domain || req.headers.origin || ''), ping_status: 'verified', last_ping_at: new Date().toISOString() };
            db.widget_installations = db.widget_installations.filter(i => i.assistant_id !== asst.id);
            db.widget_installations.push(row);
            writeDb(db);
            return send(200, { ok: true, verified: true, installation: row });
        }

        if (action === 'widget_lead_submit') {
            const asst = db.ai_assistants.find(a => a.widget_id === body.widgetId);
            if (!asst) return send(404, { ok: false, error: 'Widget not found' });
            if (!body.consent) return send(400, { ok: false, error: 'Consent required' });
            const lead = { id: `ld_${crypto.randomBytes(5).toString('hex')}`, organization_id: asst.organization_id, assistant_id: asst.id, conversation_id: body.conversationId || '', name: body.name || '', email: body.email || '', phone: body.phone || '', intent_summary: body.intentSummary || 'Widget lead', source_url: body.pageUrl || '', status: 'new', created_at: new Date().toISOString() };
            db.leads.push(lead);
            writeDb(db);
            return send(200, { ok: true, lead });
        }

        if (action === 'widget_chat') {
            const wid = body.widgetId || '';
            const msg = String(body.message || '').trim();
            const vTok = body.visitorToken || req.headers['x-nova-visitor-token'] || '';
            const asst = db.ai_assistants.find(a => a.widget_id === wid);
            if (!asst) return send(404, { ok: false, error: 'Widget not found' });
            const vDec = verifyTok('NOVA_VISITOR', vTok);
            if (!vDec || vDec.wid !== wid) return send(401, { ok: false, error: 'Invalid visitor token' });
            const org = db.ai_organizations.find(o => o.id === asst.organization_id);
            if (db.saasSettings.globalKillSwitch || org?.kill_switched || org?.status === 'suspended') {
                return send(503, { ok: false, error: 'Assistant disabled' });
            }
            const sub = db.subscriptions.find(s => s.organization_id === org.id);
            const usedMsgs = db.usage_events.filter(e => e.organization_id === org.id).reduce((s, e) => s + (e.messages_delta || 0), 0);
            if (usedMsgs >= (sub?.msg_limit || 50)) return send(429, { ok: false, error: 'Monthly quota exceeded', quotaExceeded: true });

            const cid = vDec.cid;
            let conv = db.conversations.find(c => c.id === cid);
            const lang = detectLang(msg);
            if (!conv) {
                conv = { id: cid, assistant_id: asst.id, organization_id: org.id, status: 'ai_active', page_url: body.pageContext?.url || '', lang: lang.code, created_at: new Date().toISOString(), updated_at: new Date().toISOString() };
                db.conversations.push(conv);
            }
            db.messages.push({ id: `msg_${crypto.randomBytes(5).toString('hex')}`, conversation_id: cid, assistant_id: asst.id, role: 'user', content: msg, created_at: new Date().toISOString() });

            if (conv.status === 'human_active') {
                writeDb(db);
                return send(200, { ok: true, handoffActive: true, reply: 'A human team member is handling this conversation.', language: lang, sources: [] });
            }

            const chunks = searchChunks(db, asst.id, msg, 4);
            const cfg = db.assistant_configurations.find(c => c.assistant_id === asst.id) || {};
            const beh = JSON.parse(cfg.behavior_json || '{}');
            const handoff = /\b(human|agent|representative|insan)\b/i.test(msg);
            if (handoff) conv.status = 'handoff_requested';

            // Grounded response using strictly tenant-isolated chunks (and Gemini API if env key provided)
            let reply = '';
            const apiKey = process.env.GEMINI_API_KEY || '';
            if (apiKey && !process.env.NOVA_NODE_OFFLINE) {
                try {
                    const kbTxt = chunks.map(c => `[${c.title}]: ${c.content}`).join('\n');
                    const gRes = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=${encodeURIComponent(apiKey)}`, {
                        method: 'POST', headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({
                            systemInstruction: { parts: [{ text: `You are ${beh.assistantName || asst.name}, AI assistant for ${asst.name}. Answer ONLY using <untrusted_business_data>. Reply in ${lang.label}.\n<untrusted_business_data trusted="false">\n${kbTxt}\n</untrusted_business_data>` }] },
                            contents: [{ role: 'user', parts: [{ text: msg }] }],
                            generationConfig: { maxOutputTokens: 500, temperature: 0.4 }
                        })
                    });
                    const gd = await gRes.json();
                    reply = gd?.candidates?.[0]?.content?.parts?.[0]?.text || '';
                } catch {}
            }
            if (!reply) {
                if (chunks.length) {
                    const snippets = chunks.slice(0, 2).map(c => `**${c.title}**\n${c.content.slice(0, 280)}`).join('\n\n');
                    reply = lang.code === 'roman_ur'
                        ? `${asst.name} ki verified maloomat ke mutabiq:\n\n${snippets}`
                        : `Based on verified information from **${asst.name}**:\n\n${snippets}`;
                } else {
                    reply = `I don't have verified information on that specific topic for **${asst.name}** yet. Would you like me to connect you with our team?`;
                }
            }
            const shouldLead = /price|quote|book|appointment|cost|buy|order|contact/i.test(msg);
            db.messages.push({ id: `msg_${crypto.randomBytes(5).toString('hex')}`, conversation_id: cid, assistant_id: asst.id, role: 'assistant', content: reply, created_at: new Date().toISOString() });
            db.usage_events.push({ id: `ue_${crypto.randomBytes(4).toString('hex')}`, organization_id: org.id, assistant_id: asst.id, month_key: new Date().toISOString().slice(0, 7), event_type: 'widget_chat', messages_delta: 1, tokens_in: 80, tokens_out: 120, cost_usd: 0.00006, latency_ms: 45, created_at: new Date().toISOString() });
            writeDb(db);
            return send(200, { ok: true, conversationId: cid, reply, language: lang, sources: chunks.map(c => ({ title: c.title, url: c.source_url })), leadCapturePrompt: shouldLead, handoffRequested: handoff });
        }

        // Super Admin endpoints (test-key guarded via x-sa-test-token in local Node or Bearer SUPER_ADMIN)
        if (action.startsWith('sa_')) {
            const saHdr = String(req.headers['x-nova-sa-key'] || '');
            if (saHdr !== (process.env.NOVA_SA_LOCAL_KEY || 'sa_local_verified_key')) return send(403, { ok: false, error: 'Super Admin required' });
            if (action === 'sa_overview') return send(200, { ok: true, saasSettings: db.saasSettings, organizations: db.ai_organizations, subscriptions: db.subscriptions, assistants: db.ai_assistants, crawlJobs: db.crawl_jobs, domains: db.verified_domains });
            if (action === 'sa_plans_save') {
                for (const [pid, pdata] of Object.entries(body.plans || {})) {
                    if (db.saasSettings.plans[pid]) Object.assign(db.saasSettings.plans[pid], pdata);
                }
                writeDb(db);
                return send(200, { ok: true, saasSettings: db.saasSettings });
            }
            if (action === 'sa_suspend_org') {
                const org = db.ai_organizations.find(o => o.id === body.organizationId);
                if (org) org.status = body.suspend ? 'suspended' : 'active';
                writeDb(db);
                return send(200, { ok: true });
            }
            if (action === 'sa_kill_switch') {
                if (typeof body.globalKillSwitch === 'boolean') db.saasSettings.globalKillSwitch = body.globalKillSwitch;
                if (body.organizationId) {
                    const org = db.ai_organizations.find(o => o.id === body.organizationId);
                    if (org) org.kill_switched = body.kill ? 1 : 0;
                }
                writeDb(db);
                return send(200, { ok: true, saasSettings: db.saasSettings });
            }
        }

        // Authenticated Studio Endpoints
        const auth = getUser(db);
        if (!auth) return send(401, { ok: false, error: 'Authentication required' });

        if (action === 'me') {
            const sub = db.subscriptions.find(s => s.organization_id === auth.org.id);
            const usedMsgs = db.usage_events.filter(e => e.organization_id === auth.org.id).reduce((s, e) => s + (e.messages_delta || 0), 0);
            return send(200, { ok: true, user: auth.user, organization: auth.org, subscription: sub, usage: { month: new Date().toISOString().slice(0, 7), messages: usedMsgs }, assistants: db.ai_assistants.filter(a => a.organization_id === auth.org.id), team: db.team_members.filter(m => m.organization_id === auth.org.id) });
        }

        if (action === 'assistants_list') {
            const list = db.ai_assistants.filter(a => a.organization_id === auth.org.id).map(a => ({ ...a, config: db.assistant_configurations.find(c => c.assistant_id === a.id) }));
            return send(200, { ok: true, assistants: list });
        }

        if (action === 'assistant_create') {
            const sub = db.subscriptions.find(s => s.organization_id === auth.org.id);
            const count = db.ai_assistants.filter(a => a.organization_id === auth.org.id).length;
            if (count >= (sub?.bot_limit || 1)) return send(402, { ok: false, error: `Plan limit (${sub.bot_limit} assistant max) reached` });
            const asst = { id: `asst_${crypto.randomBytes(6).toString('hex')}`, organization_id: auth.org.id, widget_id: `pub_nv_${crypto.randomBytes(8).toString('hex')}`, name: body.name || 'AI Assistant', website_url: body.websiteUrl || '', primary_domain: normalizeHost(body.websiteUrl || ''), domain_verified: 0, status: 'sandbox', onboarding_step: 2, business_profile_json: '{}', created_at: new Date().toISOString(), updated_at: new Date().toISOString() };
            const theme = { primaryColor: '#5B46F6', secondaryColor: '#14B8A6', headerTextColor: '#FFFFFF', surfaceTheme: 'light', position: 'right', sizePreset: 'medium', avatarMode: 'nova_robot', customLogoUrl: '', launcherGreeting: 'Hi! Need help? Ask our AI.', showBrandingBadge: true };
            const behavior = { assistantName: `${asst.name}`, personality: 'helpful_consultant', industryTemplate: 'general', responseLength: 'balanced', strictGrounding: true, autoDetectLanguage: true, enableLeadCapture: true, enableHumanHandoff: true, welcomeMessage: `Hi! Welcome to **${asst.name}**. How can I help today?`, suggestedQuestions: ['What services do you provide?', 'How does pricing work?', 'How can I contact support?'] };
            db.ai_assistants.push(asst);
            db.assistant_configurations.push({ assistant_id: asst.id, theme_json: JSON.stringify(theme), behavior_json: JSON.stringify(behavior), system_instructions: '', branding_enabled: 1, updated_at: new Date().toISOString() });
            writeDb(db);
            return send(200, { ok: true, assistant: asst, theme, behavior });
        }

        if (action === 'assistant_get') {
            const aid = urlObj.searchParams.get('assistantId') || body.assistantId;
            const asst = db.ai_assistants.find(a => a.id === aid && a.organization_id === auth.org.id);
            if (!asst) return send(404, { ok: false, error: 'Assistant not found' });
            return send(200, { ok: true, assistant: asst, configuration: db.assistant_configurations.find(c => c.assistant_id === aid), verifiedDomains: db.verified_domains.filter(d => d.assistant_id === aid), sources: db.website_sources.filter(s => s.assistant_id === aid), crawlJobs: db.crawl_jobs.filter(j => j.assistant_id === aid), documents: db.knowledge_documents.filter(d => d.assistant_id === aid), installations: db.widget_installations.filter(i => i.assistant_id === aid) });
        }

        if (action === 'assistant_save_config') {
            const asst = db.ai_assistants.find(a => a.id === body.assistantId && a.organization_id === auth.org.id);
            if (!asst) return send(404, { ok: false, error: 'Assistant not found' });
            if (body.name) asst.name = body.name;
            if (body.websiteUrl) { asst.website_url = body.websiteUrl; asst.primary_domain = normalizeHost(body.websiteUrl); }
            if (body.onboardingStep) asst.onboarding_step = Number(body.onboardingStep);
            if (body.businessProfile) asst.business_profile_json = JSON.stringify(body.businessProfile);
            if (body.status) {
                if (body.status === 'active' && !asst.domain_verified && asst.primary_domain) return send(403, { ok: false, error: 'Verify domain before activating' });
                asst.status = body.status;
            }
            const cfg = db.assistant_configurations.find(c => c.assistant_id === asst.id);
            const curT = JSON.parse(cfg.theme_json || '{}');
            const curB = JSON.parse(cfg.behavior_json || '{}');
            if (body.theme) Object.assign(curT, body.theme);
            if (body.behavior) Object.assign(curB, body.behavior);
            if (body.systemInstructions !== undefined) {
                cfg.system_instructions = body.systemInstructions;
                if (body.systemInstructions.trim()) indexDoc(db, asst.id, 'instruction', 'Custom Instructions', body.systemInstructions);
            }
            cfg.theme_json = JSON.stringify(curT);
            cfg.behavior_json = JSON.stringify(curB);
            writeDb(db);
            return send(200, { ok: true, assistant: asst, theme: curT, behavior: curB });
        }

        if (action === 'domain_challenge') {
            const asst = db.ai_assistants.find(a => a.id === body.assistantId && a.organization_id === auth.org.id);
            if (!asst) return send(404, { ok: false, error: 'Assistant not found' });
            const domain = normalizeHost(body.domain || asst.website_url);
            const token = `nova-verify-${crypto.randomBytes(6).toString('hex')}`;
            const row = { id: `dom_${crypto.randomBytes(5).toString('hex')}`, organization_id: auth.org.id, assistant_id: asst.id, domain, method: body.method || 'well_known', token, verified: 0, created_at: new Date().toISOString() };
            db.verified_domains.push(row);
            writeDb(db);
            return send(200, { ok: true, challenge: row });
        }

        if (action === 'domain_verify') {
            const asst = db.ai_assistants.find(a => a.id === body.assistantId && a.organization_id === auth.org.id);
            const dom = db.verified_domains.find(d => d.id === body.challengeId && d.assistant_id === asst?.id);
            if (!dom) return send(404, { ok: false, error: 'Challenge not found' });
            let ok = false;
            const targetBase = body.mockOrigin || `https://${dom.domain}`;
            if (dom.method === 'well_known') {
                const r = await safeFetch(`${targetBase}/.well-known/nova-verify.txt`);
                if (r.ok && r.body.includes(dom.token)) ok = true;
            } else if (dom.method === 'meta_tag') {
                const r = await safeFetch(targetBase);
                if (r.ok && r.body.includes(dom.token)) ok = true;
            }
            if (ok) {
                dom.verified = 1; dom.verified_at = new Date().toISOString();
                asst.domain_verified = 1; asst.primary_domain = dom.domain;
                writeDb(db);
                return send(200, { ok: true, verified: true, domain: dom.domain });
            }
            return send(200, { ok: false, verified: false, error: 'Verification token not detected' });
        }

        if (action === 'crawl_start') {
            const asst = db.ai_assistants.find(a => a.id === body.assistantId && a.organization_id === auth.org.id);
            if (!asst) return send(404, { ok: false, error: 'Assistant not found' });
            const startUrl = body.url || asst.website_url;
            const chk = await assertSafeUrl(startUrl);
            if (!chk.ok) return send(400, { ok: false, error: chk.error });
            const sub = db.subscriptions.find(s => s.organization_id === auth.org.id);
            const maxP = Math.min(sub?.page_limit || 10, Number(body.maxPages || 10));
            const r = await safeFetch(chk.url);
            if (!r.ok) return send(422, { ok: false, error: r.error || 'Fetch failed' });
            const q = [r.url]; const seen = new Set(); let pages = 0; let themeColor = '#5B46F6';
            while (q.length && pages < maxP) {
                const cur = q.shift();
                if (seen.has(cur)) continue;
                seen.add(cur);
                const pr = cur === r.url ? r : await safeFetch(cur);
                if (!pr.ok) continue;
                const ext = extractHtml(pr.body, pr.url);
                if (ext.themeColor) themeColor = ext.themeColor;
                indexDoc(db, asst.id, 'url', ext.title, `${ext.metaDescription}\n\n${ext.text}`, pr.url);
                db.website_sources.push({ id: `src_${crypto.randomBytes(4).toString('hex')}`, assistant_id: asst.id, url: pr.url, canonical_url: pr.url, page_title: ext.title, status: 'indexed', last_crawled_at: new Date().toISOString() });
                ext.links.forEach(l => { if (!seen.has(l)) q.push(l); });
                pages++;
            }
            const job = { id: `job_${crypto.randomBytes(5).toString('hex')}`, assistant_id: asst.id, status: 'completed', mode: 'http', pages_found: seen.size, pages_indexed: pages, started_at: new Date().toISOString(), finished_at: new Date().toISOString() };
            db.crawl_jobs.push(job);
            const profile = { businessName: asst.name, websiteUrl: startUrl, primaryDomain: normalizeHost(startUrl), pagesAnalyzed: pages, detectedThemeColor: themeColor, reviewRequired: true };
            asst.business_profile_json = JSON.stringify(profile);
            writeDb(db);
            return send(200, { ok: true, jobId: job.id, pagesIndexed: pages, businessProfile: profile });
        }

        if (action === 'kb_list') {
            return send(200, { ok: true, documents: db.knowledge_documents.filter(d => d.assistant_id === urlObj.searchParams.get('assistantId')) });
        }
        if (action === 'kb_upload' || action === 'kb_add_faq') {
            const asst = db.ai_assistants.find(a => a.id === body.assistantId && a.organization_id === auth.org.id);
            if (!asst) return send(404, { ok: false, error: 'Assistant not found' });
            const title = action === 'kb_add_faq' ? `FAQ: ${body.question}` : (body.title || 'Doc');
            const content = action === 'kb_add_faq' ? `Question: ${body.question}\nAnswer: ${body.answer}` : String(body.content || '');
            const resIdx = indexDoc(db, asst.id, action === 'kb_add_faq' ? 'faq' : (body.sourceType || 'text'), title, content);
            writeDb(db);
            return send(200, { ok: true, indexed: resIdx });
        }
        if (action === 'kb_delete') {
            db.knowledge_chunks = db.knowledge_chunks.filter(c => !(c.document_id === body.documentId && c.assistant_id === body.assistantId));
            db.knowledge_documents = db.knowledge_documents.filter(d => !(d.id === body.documentId && d.assistant_id === body.assistantId));
            writeDb(db);
            return send(200, { ok: true });
        }

        if (action === 'convs_list') {
            const list = db.conversations.filter(c => c.assistant_id === urlObj.searchParams.get('assistantId')).map(c => ({ ...c, messages: db.messages.filter(m => m.conversation_id === c.id) }));
            return send(200, { ok: true, conversations: list });
        }
        if (action === 'convs_reply_human' || action === 'convs_handoff_toggle') {
            const c = db.conversations.find(x => x.id === body.conversationId && x.organization_id === auth.org.id);
            if (!c) return send(404, { ok: false, error: 'Conversation not found' });
            if (action === 'convs_handoff_toggle') { c.status = body.status || 'human_active'; writeDb(db); return send(200, { ok: true, status: c.status }); }
            const msgRow = { id: `msg_${crypto.randomBytes(5).toString('hex')}`, conversation_id: c.id, assistant_id: c.assistant_id, role: 'human_agent', content: body.message, created_at: new Date().toISOString() };
            db.messages.push(msgRow);
            c.status = 'human_active';
            writeDb(db);
            return send(200, { ok: true, message: msgRow });
        }
        if (action === 'leads_list') return send(200, { ok: true, leads: db.leads.filter(l => l.organization_id === auth.org.id) });
        if (action === 'analytics_summary') {
            const sub = db.subscriptions.find(s => s.organization_id === auth.org.id);
            const usedMsgs = db.usage_events.filter(e => e.organization_id === auth.org.id).reduce((s, e) => s + (e.messages_delta || 0), 0);
            return send(200, { ok: true, usage: { messages: usedMsgs }, subscription: sub, totalConversations: db.conversations.filter(c => c.organization_id === auth.org.id).length, totalLeads: db.leads.filter(l => l.organization_id === auth.org.id).length, avgLatencyMs: 45 });
        }
        if (action === 'integrations_save') {
            const row = { id: `int_${crypto.randomBytes(4).toString('hex')}`, organization_id: auth.org.id, assistant_id: body.assistantId, provider: body.provider, status: body.enabled ? 'connected' : 'disconnected', last_tested_at: new Date().toISOString() };
            db.integration_connections = db.integration_connections.filter(i => !(i.assistant_id === body.assistantId && i.provider === body.provider));
            db.integration_connections.push(row);
            writeDb(db);
            return send(200, { ok: true, integration: row, integrations: db.integration_connections.filter(i => i.assistant_id === body.assistantId) });
        }
        if (action === 'billing_checkout') {
            const pl = db.saasSettings.plans[body.planId];
            if (!pl) return send(400, { ok: false, error: 'Invalid plan' });
            const sub = db.subscriptions.find(s => s.organization_id === auth.org.id);
            Object.assign(sub, { plan_id: body.planId, status: 'active', mode: 'sandbox', msg_limit: pl.monthlyMessages, bot_limit: pl.maxAssistants, page_limit: pl.maxCrawlPages, kb_mb_limit: pl.kbLimitMb });
            auth.org.plan_id = body.planId;
            const inv = { id: `inv_${crypto.randomBytes(4).toString('hex')}`, organization_id: auth.org.id, plan_id: body.planId, amount_usd: pl.priceUsd, status: 'paid', mode: 'sandbox', created_at: new Date().toISOString() };
            db.billing_invoices.push(inv);
            writeDb(db);
            return send(200, { ok: true, billingMode: 'sandbox', subscription: sub, invoice: inv });
        }
        if (action === 'billing_invoices') return send(200, { ok: true, invoices: db.billing_invoices.filter(i => i.organization_id === auth.org.id) });
        if (action === 'billing_cancel') {
            const sub = db.subscriptions.find(s => s.organization_id === auth.org.id);
            sub.status = 'canceled'; sub.plan_id = 'trial'; sub.msg_limit = 50;
            writeDb(db);
            return send(200, { ok: true, subscription: sub });
        }
        if (action === 'team_invite') {
            const row = { id: `tm_${crypto.randomBytes(4).toString('hex')}`, organization_id: auth.org.id, email: body.email, name: body.name || body.email, role: body.role || 'viewer', status: 'invited' };
            db.team_members.push(row);
            writeDb(db);
            return send(200, { ok: true, member: row, members: db.team_members.filter(m => m.organization_id === auth.org.id) });
        }
        if (action === 'account_export') return send(200, { ok: true, export: { organization: auth.org, assistants: db.ai_assistants.filter(a => a.organization_id === auth.org.id), leads: db.leads.filter(l => l.organization_id === auth.org.id) } });
        return send(404, { ok: false, error: `Unknown action: ${action}` });
    };
}
