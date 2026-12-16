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

import { fileURLToPath } from 'url';

const __saasDir = path.dirname(fileURLToPath(import.meta.url));
function getSaasAuthSecret() {
    if (process.env.NOVA_AUTH_SECRET && process.env.NOVA_AUTH_SECRET.trim().length >= 24) {
        return process.env.NOVA_AUTH_SECRET.trim();
    }
    const apiDataDir = process.env.DIGITALSNOVA_DATA_DIR || path.resolve(__saasDir, '..', 'api', 'data');
    const secretPath = path.join(apiDataDir, 'nova_auth_secret.key');
    try {
        if (fs.existsSync(secretPath)) {
            const raw = fs.readFileSync(secretPath, 'utf8').trim();
            if (raw.length >= 32) return raw;
        }
    } catch {}
    return 'local_dev_nova_saas_secret_key_change_in_prod';
}
const STRIPE_WEBHOOK_SECRET = process.env.STRIPE_WEBHOOK_SECRET || 'sbx_whsec_digitalsnova';
const isMockAllowed = () => process.env.NOVA_ALLOW_LOCAL_MOCK === '1';

export const DEFAULT_PLANS = {
    trial: { id: 'trial', name: 'Free Trial', priceUsd: 0, annualPriceUsd: 0, billingLabel: '14-Day Free Sandbox', maxAssistants: 1, monthlyMessages: 50, maxCrawlPages: 10, kbLimitMb: 5, removeBranding: false, syncFrequency: 'manual', features: ['1 AI Assistant', '50 trial messages', 'Up to 10 crawled pages', '5 MB Knowledge Base', 'Live Playground & Website Embed'] },
    starter: { id: 'starter', name: 'Starter', priceUsd: 19, annualPriceUsd: 180, billingLabel: '/month', maxAssistants: 1, monthlyMessages: 1000, maxCrawlPages: 50, kbLimitMb: 25, removeBranding: false, syncFrequency: 'weekly', features: ['1 AI Assistant', '1,000 messages/month', 'Up to 50 pages auto-crawled', '25 MB Docs (PDF/DOCX/CSV)', 'Lead Capture & CSV Export'] },
    pro: { id: 'pro', name: 'Professional', priceUsd: 49, annualPriceUsd: 468, billingLabel: '/month', maxAssistants: 3, monthlyMessages: 5000, maxCrawlPages: 500, kbLimitMb: 100, removeBranding: true, syncFrequency: 'daily', features: ['3 AI Assistants', '5,000 messages/month', 'Up to 500 pages auto-crawled', 'White-label Branding Option', 'CRM / Shopify / Webhook Actions & Human Handoff'] },
    business: { id: 'business', name: 'Business', priceUsd: 99, annualPriceUsd: 948, billingLabel: '/month', maxAssistants: 5, monthlyMessages: 15000, maxCrawlPages: 2000, kbLimitMb: 250, removeBranding: true, syncFrequency: 'hourly', features: ['5 AI Assistants', '15,000 messages/month', 'Up to 2,000 pages auto-crawled', 'Dedicated Team Seats & RBAC', 'Priority Sync, Multi-Channel & API Integrations'] }
};

const emptySaasDb = () => ({
    ai_organizations: [], ai_users: [], ai_assistants: [], assistant_configurations: [],
    verified_domains: [], website_sources: [], crawl_jobs: [], knowledge_documents: [],
    knowledge_chunks: [], widget_installations: [], conversations: [], messages: [],
    leads: [], subscriptions: [], usage_events: [], integration_connections: [],
    action_audit_logs: [], team_members: [], billing_invoices: [],
    manual_payment_claims: [], financial_transactions: [], operating_expenses: [],
    admin_notifications: [], support_tickets: [],
    saas_licenses: [], saas_vouchers: [], voucher_redemptions: [],
    account_invitations: [], sa_support_sessions: [], structured_products: [],
    saasSettings: { plans: structuredClone(DEFAULT_PLANS), globalKillSwitch: false, maxMonthlyPlatformUsdCap: 250 }
});

export function computeCommercialMetricsFromDb(db, filters = {}) {
    const from = String(filters.from || '').trim();
    const to = String(filters.to || '').trim();
    const inRange = (iso) => {
        const d = String(iso || '').slice(0, 10);
        if (from && d && d < from) return false;
        if (to && d && d > to) return false;
        return true;
    };
    const today = new Date().toISOString().slice(0, 10);
    const monthPrefix = today.slice(0, 7);
    const nowIso = new Date().toISOString();
    const plans = db.saasSettings?.plans || DEFAULT_PLANS;

    const newCustomersToday = db.ai_organizations.filter(o => String(o.created_at || '').slice(0, 10) === today).length;
    const filteredCustomers = db.ai_organizations.filter(o => inRange(o.created_at)).length;
    const manualCreatedCustomers = db.ai_organizations.filter(o => o.registration_source === 'manual_super_admin').length;

    let activePaidCustomers = 0, activeSandboxPaidCustomers = 0, complimentaryCustomers = 0, complimentaryLifetimeCustomers = 0, partnerCustomers = 0, demoCustomers = 0, freeTrialCustomers = 0, expiredSubscriptions = 0, cancelledSubscriptions = 0, mrrUsd = 0;
    const compOrgIds = new Set();
    for (const s of db.subscriptions) {
        const st = String(s.status || 'trialing').toLowerCase();
        const pid = String(s.plan_id || 'trial').toLowerCase();
        const mode = String(s.mode || 'sandbox').toLowerCase();
        const accType = String(s.access_type || '').toLowerCase();
        const isLife = Boolean(s.is_lifetime) || accType === 'complimentary_lifetime';
        const isComp = Boolean(s.is_complimentary) || accType.includes('complimentary') || ['complimentary', 'free', 'demo', 'internal', 'voucher'].includes(mode);
        const isExp = !isLife && s.current_period_end && s.current_period_end < nowIso && st !== 'canceled';
        if (st === 'canceled' || st === 'cancelled') cancelledSubscriptions++;
        else if (st === 'expired' || isExp) expiredSubscriptions++;
        else if (accType === 'partner') { partnerCustomers++; if (isComp) compOrgIds.add(s.organization_id); }
        else if (accType === 'demo') { demoCustomers++; compOrgIds.add(s.organization_id); }
        else if (isComp) { complimentaryCustomers++; if (isLife) complimentaryLifetimeCustomers++; compOrgIds.add(s.organization_id); }
        else if (pid === 'trial' || st === 'trialing') { freeTrialCustomers++; compOrgIds.add(s.organization_id); }
        else if (st === 'active') {
            if (mode === 'sandbox') activeSandboxPaidCustomers++;
            else {
                activePaidCustomers++;
                const pl = plans[pid];
                const cmUsd = Number(s.custom_monthly_price_usd || 0);
                const caUsd = Number(s.custom_annual_price_usd || 0);
                if (cmUsd > 0 || caUsd > 0) mrrUsd += (s.billing_cycle === 'annual' && caUsd > 0) ? (caUsd / 12) : cmUsd;
                else if (pl) mrrUsd += s.billing_cycle === 'annual' ? ((pl.annualPriceUsd || pl.priceUsd * 12) / 12) : Number(pl.priceUsd || 0);
            }
        }
    }

    const activeAssistants = db.ai_assistants.filter(a => String(a.status || 'sandbox').toLowerCase() === 'active').length;
    const verifiedInstalls = db.widget_installations.filter(i => String(i.ping_status || '').toLowerCase() === 'verified');
    const verifiedAsstIds = new Set(verifiedInstalls.map(i => i.assistant_id).filter(Boolean));
    const verifiedDomainsCount = new Set(verifiedInstalls.map(i => (i.installed_domain || '').toLowerCase()).filter(Boolean)).size || verifiedAsstIds.size;

    let todaysPurchases = 0, monthlyPurchases = 0, todaysSandboxPurchases = 0, collectedRevenueUsd = 0, sandboxVolumeUsd = 0, refundsUsd = 0, refundsCount = 0;
    const dailyMap = {};
    for (const inv of db.billing_invoices) {
        if (!inRange(inv.created_at)) continue;
        const st = String(inv.status || '').toLowerCase();
        const mode = String(inv.mode || 'sandbox').toLowerCase();
        const amt = Number(inv.amount_usd || 0);
        const day = String(inv.created_at || '').slice(0, 10);
        if (day && !dailyMap[day]) dailyMap[day] = { date: day, revenueUsd: 0, sandboxUsd: 0, costUsd: 0 };
        if (st === 'refunded') {
            refundsCount++;
            if (mode !== 'sandbox') refundsUsd += amt;
            continue;
        }
        if (st !== 'paid') continue;
        if (mode === 'sandbox') {
            sandboxVolumeUsd += amt;
            if (day === today) todaysSandboxPurchases++;
            if (day) dailyMap[day].sandboxUsd += amt;
        } else {
            collectedRevenueUsd += amt;
            if (day === today) todaysPurchases++;
            if (day.startsWith(monthPrefix)) monthlyPurchases++;
            if (day) dailyMap[day].revenueUsd += amt;
        }
    }

    const pendingClaims = db.manual_payment_claims.filter(c => String(c.status || 'pending').toLowerCase() === 'pending');
    const pendingPaymentsUsd = pendingClaims.reduce((s, c) => s + Number(c.amount_usd || 0), 0);

    let aiProviderCostUsd = 0, totalMessages = 0, compCostUsd = 0, compMessages = 0, compTokIn = 0, compTokOut = 0;
    for (const e of db.usage_events) {
        if (!inRange(e.created_at)) continue;
        const c = Number(e.cost_usd || 0);
        const md = Number(e.messages_delta || 0);
        aiProviderCostUsd += c;
        totalMessages += md;
        if (compOrgIds.has(e.organization_id)) {
            compCostUsd += c; compMessages += md;
            compTokIn += Number(e.tokens_in || 0); compTokOut += Number(e.tokens_out || 0);
        }
        const day = String(e.created_at || '').slice(0, 10);
        if (day) {
            if (!dailyMap[day]) dailyMap[day] = { date: day, revenueUsd: 0, sandboxUsd: 0, costUsd: 0 };
            dailyMap[day].costUsd += c;
        }
    }

    const activeLicensesCount = (db.saas_licenses || []).filter(l => l.status === 'active' && (l.is_lifetime || !l.expiry_date || l.expiry_date >= nowIso)).length;
    const expiredLicensesCount = (db.saas_licenses || []).filter(l => l.status === 'expired' || (l.status === 'active' && !l.is_lifetime && l.expiry_date && l.expiry_date < nowIso)).length;
    const activeVouchersCount = (db.saas_vouchers || []).filter(v => v.status === 'active').length;

    const recordedOperatingExpensesUsd = db.operating_expenses
        .filter(ex => inRange(ex.created_at))
        .reduce((s, ex) => s + Number(ex.amount_usd || 0), 0);

    const unreadNotifications = db.admin_notifications.filter(n => Number(n.is_read || 0) === 0).length;
    const mrrRounded = Math.round(mrrUsd * 100) / 100;
    const grossContributionUsd = Math.round((collectedRevenueUsd - refundsUsd - aiProviderCostUsd - recordedOperatingExpensesUsd) * 100) / 100;

    return {
        totalCustomers: db.ai_organizations.length,
        filteredCustomers,
        newCustomersToday,
        activePaidCustomers,
        activeSandboxPaidCustomers,
        complimentaryCustomers,
        complimentaryLifetimeCustomers,
        partnerCustomers,
        demoCustomers,
        manualCreatedCustomers,
        freeTrialCustomers,
        expiredSubscriptions,
        cancelledSubscriptions,
        activeLicensesCount,
        expiredLicensesCount,
        activeVouchersCount,
        complimentaryUsage: {
            orgsCount: compOrgIds.size,
            messages: compMessages,
            tokensIn: compTokIn,
            tokensOut: compTokOut,
            aiCostUsd: Math.round(compCostUsd * 100000) / 100000
        },
        activeAssistants,
        totalAssistants: db.ai_assistants.length,
        verifiedInstallations: verifiedAsstIds.size,
        verifiedDomainsCount,
        todaysPurchases,
        todaysSandboxPurchases,
        monthlyPurchases,
        collectedRevenueUsd: Math.round(collectedRevenueUsd * 100) / 100,
        sandboxVolumeUsd: Math.round(sandboxVolumeUsd * 100) / 100,
        mrrUsd: mrrRounded,
        arrUsd: Math.round(mrrRounded * 12 * 100) / 100,
        pendingPaymentsCount: pendingClaims.length,
        pendingPaymentsUsd: Math.round(pendingPaymentsUsd * 100) / 100,
        refundsCount,
        refundsUsd: Math.round(refundsUsd * 100) / 100,
        aiProviderCostUsd: Math.round(aiProviderCostUsd * 100000) / 100000,
        totalMessages,
        recordedOperatingExpensesUsd: Math.round(recordedOperatingExpensesUsd * 100) / 100,
        grossContributionUsd,
        unreadNotifications,
        chartSeries: Object.values(dailyMap).sort((a, b) => a.date.localeCompare(b.date)).slice(-30)
    };
}

export function computeCommercialMetricsSnapshot(dataFilePath, filters = {}) {
    try {
        if (!dataFilePath || !fs.existsSync(dataFilePath)) return computeCommercialMetricsFromDb(emptySaasDb(), filters);
        const parsed = JSON.parse(fs.readFileSync(dataFilePath, 'utf8'));
        return computeCommercialMetricsFromDb({ ...emptySaasDb(), ...parsed }, filters);
    } catch {
        return computeCommercialMetricsFromDb(emptySaasDb(), filters);
    }
}

function normalizeAssetUrl(rawUrl) {
    const s = String(rawUrl || '').trim();
    if (!s || /^javascript:|^vbscript:|^data:image\/svg\+xml/i.test(s)) return '';
    if (s.startsWith('//')) return 'https:' + s;
    try {
        const u = new URL(s);
        if (!['http:', 'https:'].includes(u.protocol)) return '';
        const isLocal = /^(localhost|127\.0\.0\.1|0\.0\.0\.0|::1)$/i.test(u.hostname) || /^(?:192\.168\.|10\.|172\.(?:1[6-9]|2\d|3[01])\.)/.test(u.hostname);
        if (u.protocol === 'http:' && !isLocal) u.protocol = 'https:';
        return u.href;
    } catch {
        return '';
    }
}

export function createSaasRouter(dataFilePath) {
    const emptyDb = emptySaasDb;

    const pushAdminNotif = (db, { eventType, title, message, organizationId = '', assistantId = '', targetModule = 'overview', severity = 'info', meta = {} }) => {
        db.admin_notifications.unshift({
            id: `notif_${crypto.randomBytes(5).toString('hex')}`,
            event_type: eventType,
            severity,
            title,
            message,
            organization_id: organizationId,
            assistant_id: assistantId,
            target_module: targetModule,
            is_read: 0,
            meta_json: JSON.stringify(meta),
            created_at: new Date().toISOString()
        });
    };

    const computeCommercialMetrics = (db, filters = {}) => computeCommercialMetricsFromDb(db, filters);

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

    function detectPlatform(html) {
        const l = String(html || '').toLowerCase();
        if (l.includes('cdn.shopify.com') || l.includes('shopify.theme')) return 'Shopify';
        if (l.includes('woocommerce') || l.includes('wc-block')) return 'WooCommerce / WordPress';
        if (l.includes('wp-content/')) return 'WordPress';
        if (l.includes('webflow.com')) return 'Webflow';
        if (l.includes('__next_data__')) return 'Next.js / React';
        return 'Custom HTML';
    }

    function extractStructuredProducts(html, pageUrl) {
        const items = [];
        for (const m of html.matchAll(/<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)) {
            try {
                const parsed = JSON.parse(m[1].trim());
                const stack = Array.isArray(parsed) ? [...parsed] : (parsed['@graph'] ? [...parsed['@graph']] : [parsed]);
                for (const node of stack) {
                    if (!node || typeof node !== 'object') continue;
                    const t = String(node['@type'] || '');
                    if (/Product|Service|Offer|MenuItem/i.test(t) && node.name) {
                        const off = Array.isArray(node.offers) ? node.offers[0] : (node.offers || {});
                        items.push({
                            name: String(node.name).slice(0, 160),
                            category: t || 'Product',
                            price: String(off?.price ?? node.price ?? ''),
                            currency: String(off?.priceCurrency ?? node.priceCurrency ?? ''),
                            description: String(node.description || '').replace(/<[^>]+>/g, '').slice(0, 400),
                            source_url: pageUrl,
                            in_stock: 1
                        });
                    }
                }
            } catch {}
        }
        return items;
    }

    function crc32(buf) {
        let crc = 0xffffffff;
        for (let i = 0; i < buf.length; i++) {
            crc ^= buf[i];
            for (let j = 0; j < 8; j++) crc = (crc >>> 1) ^ (crc & 1 ? 0xedb88320 : 0);
        }
        return (crc ^ 0xffffffff) >>> 0;
    }

    function buildZipBuffer(files) {
        const localParts = [];
        const centralParts = [];
        let offset = 0;
        for (const f of files) {
            const nameBuf = Buffer.from(f.name, 'utf8');
            const dataBuf = Buffer.isBuffer(f.content) ? f.content : Buffer.from(String(f.content || ''), 'utf8');
            const c = crc32(dataBuf);
            const lh = Buffer.alloc(30);
            lh.writeUInt32LE(0x04034b50, 0);
            lh.writeUInt16LE(20, 4);
            lh.writeUInt16LE(0x0800, 6);
            lh.writeUInt16LE(0, 8);
            lh.writeUInt16LE(0, 10);
            lh.writeUInt16LE(0, 12);
            lh.writeUInt32LE(c, 14);
            lh.writeUInt32LE(dataBuf.length, 18);
            lh.writeUInt32LE(dataBuf.length, 22);
            lh.writeUInt16LE(nameBuf.length, 26);
            lh.writeUInt16LE(0, 28);
            localParts.push(lh, nameBuf, dataBuf);

            const ch = Buffer.alloc(46);
            ch.writeUInt32LE(0x02014b50, 0);
            ch.writeUInt16LE(20, 4);
            ch.writeUInt16LE(20, 6);
            ch.writeUInt16LE(0x0800, 8);
            ch.writeUInt16LE(0, 10);
            ch.writeUInt16LE(0, 12);
            ch.writeUInt16LE(0, 14);
            ch.writeUInt32LE(c, 16);
            ch.writeUInt32LE(dataBuf.length, 20);
            ch.writeUInt32LE(dataBuf.length, 24);
            ch.writeUInt16LE(nameBuf.length, 28);
            ch.writeUInt16LE(0, 30);
            ch.writeUInt16LE(0, 32);
            ch.writeUInt16LE(0, 34);
            ch.writeUInt16LE(0, 36);
            ch.writeUInt32LE(0, 38);
            ch.writeUInt32LE(offset, 42);
            centralParts.push(ch, nameBuf);
            offset += lh.length + nameBuf.length + dataBuf.length;
        }
        const centralBuf = Buffer.concat(centralParts);
        const eocd = Buffer.alloc(22);
        eocd.writeUInt32LE(0x06054b50, 0);
        eocd.writeUInt16LE(0, 4);
        eocd.writeUInt16LE(0, 6);
        eocd.writeUInt16LE(files.length, 8);
        eocd.writeUInt16LE(files.length, 10);
        eocd.writeUInt32LE(centralBuf.length, 12);
        eocd.writeUInt32LE(offset, 16);
        eocd.writeUInt16LE(0, 20);
        return Buffer.concat([...localParts, centralBuf, eocd]);
    }

    function sanitizeWid(wid) {
        const clean = String(wid || '').replace(/[^A-Za-z0-9_-]/g, '');
        return (clean.length >= 6 && clean.length <= 64) ? clean : '';
    }

    function buildWpPluginPhp(preWid, bizName = 'Client Assistant', siteUrl = '') {
        const widSafe = sanitizeWid(preWid);
        const bizSafe = String(bizName || 'NOVA AI').replace(/[^\w\s.\-&]/g, '').slice(0, 80);
        return `<?php\n/**\n * Plugin Name: DigitalsNova NOVA AI Assistant\n * Description: Embed your trained NOVA AI Assistant (${bizSafe}) on WordPress & WooCommerce.\n * Version: 2.0.0\n * Author: DigitalsNova\n */\nif (!defined('ABSPATH')) exit;\nclass DigitalsNova_Nova_AI_Plugin {\n    const OPTION_WIDGET_ID = 'nova_ai_widget_id';\n    const OPTION_ENABLED = 'nova_ai_enabled';\n    const PRECONFIGURED_WIDGET_ID = '${widSafe}';\n    private static $rendered = false;\n    public function __construct() {\n        add_action('wp_footer', [$this, 'render_global_embed'], 99);\n        add_shortcode('nova_ai', [$this, 'render_shortcode']);\n    }\n    public function active_widget_id() { return get_option(self::OPTION_WIDGET_ID, self::PRECONFIGURED_WIDGET_ID) ?: self::PRECONFIGURED_WIDGET_ID; }\n    private function script_tag($id) {\n        if (self::$rendered) return '';\n        $clean = preg_replace('/[^A-Za-z0-9_\\-]/', '', (string)$id);\n        if ($clean === '') return '';\n        self::$rendered = true;\n        $plat = class_exists('WooCommerce') ? 'woocommerce' : 'wordpress';\n        return '<script src="https://digitalsnova.com/nova/embed.js" data-widget-id="' . esc_attr($clean) . '" data-platform="' . esc_attr($plat) . '" async></script>';\n    }\n    public function render_global_embed() { if (!is_admin() && get_option(self::OPTION_ENABLED, '1') === '1') echo $this->script_tag($this->active_widget_id()); }\n    public function render_shortcode($atts = []) { $p = shortcode_atts(['id' => $this->active_widget_id()], $atts, 'nova_ai'); return $this->script_tag($p['id']); }\n}\nnew DigitalsNova_Nova_AI_Plugin();\n`;
    }

    function recommendPlatformKey(detected = '') {
        const p = String(detected || '').toLowerCase();
        if (p.includes('shopify')) return 'shopify';
        if (p.includes('woocommerce')) return 'woocommerce';
        if (p.includes('wordpress')) return 'wordpress';
        if (p.includes('next')) return 'nextjs';
        if (p.includes('react')) return 'react';
        if (p.includes('wix')) return 'wix';
        if (p.includes('webflow')) return 'webflow';
        return 'html';
    }

    function buildInstallCatalog(asst, embedOrigin = 'https://digitalsnova.com') {
        const wid = sanitizeWid(asst.widget_id);
        const name = String(asst.name || 'NOVA AI Assistant');
        const domain = String(asst.primary_domain || '');
        const origin = String(embedOrigin || 'https://digitalsnova.com').replace(/\/+$/, '');
        const script = `<script src="${origin}/nova/embed.js" data-widget-id="${wid}" async></script>`;
        const shopifySnippet = `{% comment %} NOVA AI (${name}) - Paste before </body> in layout/theme.liquid {% endcomment %}\n<script src="${origin}/nova/embed.js" data-widget-id="${wid}" data-platform="shopify" async></script>`;
        const reactCode = `import { useEffect } from 'react';\n\nexport default function NovaAssistant({ widgetId = '${wid}' }) {\n  useEffect(() => {\n    if (typeof document === 'undefined' || !widgetId) return;\n    const sel = 'script[data-nova-loader="' + widgetId + '"]';\n    if (!document.querySelector(sel)) {\n      const s = document.createElement('script');\n      s.src = '${origin}/nova/embed.js';\n      s.async = true;\n      s.setAttribute('data-widget-id', widgetId);\n      s.setAttribute('data-platform', 'react');\n      s.setAttribute('data-nova-loader', widgetId);\n      document.body.appendChild(s);\n    } else if (window.DigitalsNovaEmbed?.mount) {\n      window.DigitalsNovaEmbed.mount();\n    }\n    return () => { window.DigitalsNovaEmbed?.destroy?.(); };\n  }, [widgetId]);\n  return null;\n}\n`;
        const nextjsCode = `'use client';\nimport { useEffect } from 'react';\nimport Script from 'next/script';\n\nexport default function NovaAssistant({ widgetId = '${wid}' }: { widgetId?: string }) {\n  useEffect(() => () => { (window as any).DigitalsNovaEmbed?.destroy?.(); }, []);\n  return <Script id="nova-ai-embed-script" src="${origin}/nova/embed.js" data-widget-id={widgetId} data-platform="nextjs" strategy="afterInteractive" />;\n}\n`;
        const htmlExample = `<!DOCTYPE html><html><head><meta charset="utf-8"><title>${name}</title></head><body><h1>${name}</h1>\n${script}\n</body></html>\n`;
        const platforms = {
            shopify: { id: 'shopify', name: 'Shopify', badge: 'Online Store', packageLabel: 'Download Shopify Snippet (.liquid)', kitLabel: 'Download Complete Shopify Kit (.zip)', code: shopifySnippet, disclosure: 'Paste into layout/theme.liquid before </body>.', steps: ['Open Shopify Admin > Online Store > Themes.', 'Back up theme and open Edit code > layout/theme.liquid.', 'Paste snippet right before </body> and Save.'] },
            wordpress: { id: 'wordpress', name: 'WordPress', badge: '1-Click Plugin ZIP', packageLabel: 'Download Preconfigured WP Plugin (.zip)', kitLabel: 'Download Complete WordPress Kit (.zip)', code: `[nova_ai id="${wid}"]`, disclosure: 'Preconfigured with your Public Widget ID (no manual copy-paste required).', steps: ['Download ZIP.', 'WordPress Admin > Plugins > Add New > Upload Plugin.', 'Activate Plugin and Verify Installation.'] },
            woocommerce: { id: 'woocommerce', name: 'WooCommerce', badge: 'Store + Catalog Ready', packageLabel: 'Download Preconfigured WooCommerce Plugin (.zip)', kitLabel: 'Download Complete WooCommerce Kit (.zip)', code: `[nova_ai id="${wid}"]`, disclosure: 'Automatically prevents duplicate rendering on store templates.', steps: ['Download ZIP.', 'Upload & Activate in WordPress Admin > Plugins.', 'Verify Installation below.'] },
            html: { id: 'html', name: 'HTML / PHP', badge: 'Universal Script', packageLabel: 'Download HTML Example (.html)', kitLabel: 'Download HTML / PHP Kit (.zip)', code: script, disclosure: 'Paste once inside your global footer layout before </body>.', steps: ['Copy script tag.', 'Paste before </body> in shared footer.', 'Verify Installation.'] },
            react: { id: 'react', name: 'React', badge: 'StrictMode-Safe JSX', packageLabel: 'Download NovaAssistant.jsx', kitLabel: 'Download React Kit (.zip)', code: reactCode, disclosure: 'Strict Mode & SPA route-change safe.', steps: ['Save src/components/NovaAssistant.jsx.', 'Render <NovaAssistant /> inside App.jsx.', 'Deploy & Verify Installation.'] },
            nextjs: { id: 'nextjs', name: 'Next.js', badge: 'App & Pages Router', packageLabel: 'Download NovaAssistant.tsx', kitLabel: 'Download Next.js Kit (.zip)', code: nextjsCode, disclosure: 'Uses next/script strategy="afterInteractive".', steps: ['Save components/NovaAssistant.tsx.', 'Render <NovaAssistant /> in app/layout.tsx or pages/_app.tsx.', 'Deploy & Verify.'] },
            wix: { id: 'wix', name: 'Wix', badge: 'Custom Code', packageLabel: 'Download Wix Guide (.txt)', kitLabel: 'Download Wix Kit (.zip)', code: script, disclosure: 'Requires a connected custom domain and Wix paid plan with Custom Code.', steps: ['Open Wix Dashboard > Settings > Custom Code > Body - end.', 'Paste snippet & Apply.', 'Publish and Verify.'] },
            webflow: { id: 'webflow', name: 'Webflow', badge: 'Site Footer Code', packageLabel: 'Download Webflow Guide (.txt)', kitLabel: 'Download Webflow Kit (.zip)', code: script, disclosure: 'Requires Webflow paid Site Plan for Project Footer Code.', steps: ['Open Project Settings > Custom Code > Footer Code.', 'Paste snippet, Save, Publish, Verify.'] },
            other: { id: 'other', name: 'Other Platform', badge: 'Universal Embed', packageLabel: 'Download Universal Snippet (.html)', kitLabel: 'Download Universal Kit (.zip)', code: script, disclosure: 'Ensure CSP allows https://digitalsnova.com.', steps: ['Open Footer Code Injection.', 'Paste snippet before </body>.', 'Verify Installation.'] }
        };
        return { widgetId: wid, assistantName: name, domain, embedOrigin: origin, universalScript: script, htmlExample, reactCode, nextjsCode, shopifySnippet, wpShortcode: `[nova_ai id="${wid}"]`, platforms };
    }

    function buildDeveloperHandoff(asst, platformId, embedOrigin = 'https://digitalsnova.com') {
        const cat = buildInstallCatalog(asst, embedOrigin);
        const pKey = cat.platforms[platformId] ? platformId : 'html';
        const pInfo = cat.platforms[pKey];
        const body = `NOVA AI Website Installation Brief\n====================================\nAssistant Name: ${cat.assistantName}\nWebsite Domain: ${cat.domain || 'Not set'}\nPlatform: ${pInfo.name}\nPublic Widget ID: ${cat.widgetId}\n\nCode:\n${pInfo.code}\n\nSteps:\n${pInfo.steps.map((s, i) => `${i + 1}. ${s}`).join('\n')}\n\nNo API keys or secrets needed.\n`;
        return { platform: pKey, platformName: pInfo.name, subject: `Install NOVA AI Assistant on ${cat.domain || cat.assistantName} (${pInfo.name})`, body, mailto: `mailto:?subject=${encodeURIComponent(`Install NOVA AI Assistant (${pInfo.name})`)}&body=${encodeURIComponent(body)}` };
    }

    const defaultTheme = () => ({
        primaryColor: '#5B46F6', secondaryColor: '#14B8A6', headerTextColor: '#FFFFFF',
        robotBodyColor: '#FFFFFF', visorColor: '#0B1328', eyeGlowColor: '#60A5FA', accentGlowColor: '#5B46F6',
        headerTheme: 'gradient', fontFamily: 'Plus Jakarta Sans', animationEnabled: true,
        surfaceTheme: 'light', position: 'right', sizePreset: 'medium', robotSizePx: 0, bottomOffset: 20, sideOffset: 20,
        avatarMode: 'nova_robot', customLogoUrl: '', launcherGreeting: 'Hi! Need help? Ask our AI.', showLauncherGreeting: false,
        showBrandingBadge: true, showSourcesFooter: true
    });

    function buildBrandedRobot(profile = {}, asst = {}, curT = {}, curB = {}) {
        const primary = /^#[0-9a-f]{3,8}$/i.test(String(profile.detectedThemeColor || '')) ? profile.detectedThemeColor : (curT.primaryColor || '#5B46F6');
        const ind = String(profile.industry || 'General Business');
        const secMap = { 'E-Commerce & Retail': '#0EA5E9', 'Healthcare & Clinics': '#10B981', 'Restaurant & Food': '#F97316', 'Agency & B2B Services': '#14B8A6' };
        const secondary = secMap[ind] || curT.secondaryColor || '#14B8A6';
        const biz = String(profile.businessName || asst.name || 'Assistant');
        const logoNorm = normalizeAssetUrl(profile.logoUrl || curT.customLogoUrl || '');
        const theme = { ...defaultTheme(), ...curT, primaryColor: primary, secondaryColor: secondary, accentGlowColor: primary, eyeGlowColor: secondary, ...(logoNorm ? { customLogoUrl: logoNorm } : {}) };
        const prods = profile.catalogPreview || [];
        const chips = ['What products or services do you offer?', prods[0]?.name ? `Tell me pricing and details for ${prods[0].name}` : 'How does your pricing work?', 'How can I contact or order?'];
        const tpl = /commerce/i.test(ind) ? 'ecommerce' : (/health|clinic/i.test(ind) ? 'healthcare' : (/restaurant/i.test(ind) ? 'restaurant' : 'general'));
        const safetyInstruction = tpl === 'healthcare' ? 'Provide verified product/service facts accurately without diagnosing conditions, prescribing medications, or guaranteeing treatment outcomes.' : '';
        const behavior = { ...curB, assistantName: `${biz} AI`, industryTemplate: tpl, welcomeMessage: `Hi! I am the **${biz}** AI assistant. Ask about products, services, or pricing in English, Urdu, or Roman Urdu.`, suggestedQuestions: chips, enableLeadCapture: true, enableHumanHandoff: true };
        return { theme, behavior, safetyInstruction };
    }

    function evaluateReadiness(db, asst, sub = null) {
        const aid = asst.id;
        const sources = db.website_sources.filter(s => s.assistant_id === aid && s.status !== 'removed');
        const docs = db.knowledge_documents.filter(d => d.assistant_id === aid);
        const chunks = db.knowledge_chunks.filter(c => c.assistant_id === aid);
        const products = (db.structured_products || []).filter(p => p.assistant_id === aid);
        const installs = db.widget_installations.filter(i => i.assistant_id === aid);
        const prof = JSON.parse(asst.business_profile_json || '{}');
        const pagesCrawled = sources.length;
        const chunksCount = chunks.length;
        const productsCount = products.length;
        const hasWebsite = Boolean(String(asst.website_url || '').trim());
        const idHits = chunksCount ? searchChunks(db, aid, `${prof.businessName || asst.name} overview products services`, 2) : [];
        const catHits = productsCount ? searchCatalog(db, aid, 'product service price', 2) : (chunksCount ? searchChunks(db, aid, 'price service', 2) : []);
        const identityOk = chunksCount > 0 && idHits.length > 0;
        const offeringsOk = productsCount > 0 || catHits.length > 0;
        const researchCompleted = hasWebsite && (pagesCrawled > 0 || docs.length > 0) && chunksCount > 0;
        const readyForInstall = researchCompleted && identityOk;
        const domVerified = Number(asst.domain_verified) === 1 || !String(asst.primary_domain || '').trim();
        const primaryHost = normalizeHost(asst.primary_domain || '');
        const aliases = [primaryHost];
        try {
            const arr = JSON.parse(asst.domain_aliases_json || '[]');
            if (Array.isArray(arr)) arr.forEach(a => { const n = normalizeHost(a); if (n && !aliases.includes(n)) aliases.push(n); });
        } catch {}
        if (prof.shopifyPermanentDomain) {
            const sp = normalizeHost(prof.shopifyPermanentDomain);
            if (sp && !aliases.includes(sp)) aliases.push(sp);
        }
        (db.verified_domains || []).filter(vd => vd.assistant_id === aid && Number(vd.verified) === 1).forEach(vd => {
            const n = normalizeHost(vd.domain);
            if (n && !aliases.includes(n)) aliases.push(n);
        });
        const cleanAliases = aliases.filter(Boolean);

        const liveRows = [];
        const otherEnvs = [];
        let anyAiVerifiedAt = '';
        for (const r of installs) {
            if (r.ai_verified_at && !anyAiVerifiedAt) anyAiVerifiedAt = r.ai_verified_at;
            let rDiag = {};
            try { rDiag = JSON.parse(String(r.diagnostics_json || '{}')); } catch {}
            let rEnv = String(r.environment || 'live_storefront').toLowerCase() || 'live_storefront';
            const rPing = String(r.ping_status || '').toLowerCase();
            const vp = rDiag.viewport || {};
            const isHiddenVp = rPing === 'hidden_viewport' || rEnv === 'hidden_viewport' || Boolean(rDiag.documentHidden) || Boolean(rDiag.shopifyDesignMode) || (vp.width === 0 && vp.height === 0 && 'width' in vp);
            if (isHiddenVp && rEnv === 'live_storefront') rEnv = 'shopify_theme_editor';
            const rHost = normalizeHost(r.installed_domain || '');
            const rIsLive = ['live_storefront', 'shopify_domain_alias'].includes(rEnv) && !isHiddenVp;
            const hostOk = !rHost || !primaryHost || cleanAliases.includes(rHost);
            const hasProof = Boolean(rDiag.containerMounted && rDiag.robotRendered && rDiag.launcherVisible);
            const enriched = { ...r, _diag: rDiag, _env: rEnv, _host: rHost, _hostOk: hostOk, _hasRenderProof: hasProof, _isVerifiedLive: rIsLive && rPing === 'verified' && hasProof && hostOk };
            if (rIsLive) liveRows.push(enriched);
            else otherEnvs.push({ domain: rHost, environment: rEnv, pingStatus: rPing || 'hidden_viewport', lastPingAt: r.last_ping_at || '', reason: rDiag.reason || '' });
        }
        let verifiedLive = null;
        for (const lr of liveRows) {
            if (lr._isVerifiedLive && (lr._host === primaryHost || !verifiedLive)) {
                verifiedLive = lr;
                if (lr._host === primaryHost) break;
            }
        }
        const inst = verifiedLive || liveRows[0] || installs[0] || null;
        const instDiag = inst?._diag || {};
        const hasRenderProof = Boolean(inst?._hasRenderProof);
        const pingStatusRaw = String(inst?.ping_status || '');
        const pingVerified = Boolean(inst && pingStatusRaw === 'verified' && hasRenderProof && inst._hostOk);
        const installedHost = inst?._host || normalizeHost(inst?.installed_domain || '');
        let unauthHost = '';
        if (!verifiedLive) {
            const bad = liveRows.find(lr => !lr._hostOk && ['verified', 'heartbeat_only', 'render_blocked'].includes(String(lr.ping_status).toLowerCase()));
            if (bad) unauthHost = bad._host;
        }
        const domainMismatch = Boolean(unauthHost && primaryHost);
        const subSt = String(sub?.status || 'active').toLowerCase();
        const isSuspended = ['suspended', 'canceled', 'cancelled', 'expired'].includes(subSt);

        let installState = 'training_incomplete';
        if (isSuspended) installState = 'suspended';
        else if (domainMismatch) installState = 'domain_mismatch';
        else if (verifiedLive && pingVerified && asst.status === 'active' && domVerified) installState = 'live_verified';
        else if (!verifiedLive && inst && inst._env === 'live_storefront' && pingStatusRaw === 'render_blocked') installState = 'render_blocked';
        else if (!verifiedLive && inst && inst._env === 'live_storefront' && (pingStatusRaw === 'heartbeat_only' || (pingStatusRaw === 'verified' && !hasRenderProof))) installState = 'heartbeat_only';
        else if (!readyForInstall) installState = 'training_incomplete';
        else if (pingVerified) installState = 'installed_not_activated';
        else if (domVerified) installState = 'code_generated';
        else installState = 'not_installed';

        const readyLive = readyForInstall && domVerified && asst.status === 'active' && pingVerified && !isSuspended;
        const issues = [];
        if (!researchCompleted) issues.push('Zero website pages or knowledge documents are indexed yet. Run automatic research to build business knowledge.');
        if (!domVerified) issues.push('Website domain ownership is not verified yet.');
        if (domainMismatch) issues.push(`Installed widget reported unauthorized domain '${unauthHost}' instead of '${primaryHost}'.`);
        if (!verifiedLive && inst && ['live_storefront', 'shopify_domain_alias'].includes(inst._env)) {
            if (pingStatusRaw === 'render_blocked') issues.push(`Embed script loaded, but launcher is hidden or blocked (${instDiag.reason || 'CSS rule'}).`);
            else if (pingStatusRaw === 'heartbeat_only' || (pingStatusRaw === 'verified' && !hasRenderProof)) issues.push('Heartbeat ping received without visible launcher render proof yet.');
        }
        if (isSuspended) issues.push(`Subscription is '${subSt}'.`);

        let primaryNextAction = { id: 'run_research', label: 'Run Website Research', section: 'home' };
        if (!hasWebsite) primaryNextAction = { id: 'create', label: 'Create Your AI', section: 'home' };
        else if (!readyForInstall) primaryNextAction = { id: 'run_research', label: 'Run Website Research', section: 'home' };
        else if (!domVerified) primaryNextAction = { id: 'verify_website', label: 'Verify Your Website', section: 'installation' };
        else if (!pingVerified) primaryNextAction = { id: 'install_on_website', label: 'Install on Your Website', section: 'installation' };
        else if (asst.status !== 'active') primaryNextAction = { id: 'activate_live', label: 'Go Live on Website', section: 'installation' };
        else primaryNextAction = { id: 'live', label: 'Your AI Is Live', section: 'installation' };

        return {
            readyForInstall, readyLive, pagesCrawled, documentsCount: docs.length, chunksCount, productsCount,
            platform: prof.platform || 'Custom HTML', industry: prof.industry || 'General Business',
            domainVerified: domVerified, installationVerified: pingVerified, installationState: installState,
            installDiagnostics: {
                scriptLoaded: Boolean(instDiag.scriptLoaded),
                configRetrieved: Boolean(instDiag.configRetrieved),
                containerMounted: Boolean(instDiag.containerMounted),
                robotRendered: Boolean(instDiag.robotRendered),
                launcherVisible: Boolean(instDiag.launcherVisible),
                chatFunctional: Boolean(instDiag.chatFunctional || anyAiVerifiedAt),
                aiResponseSuccessful: Boolean(anyAiVerifiedAt || instDiag.aiResponseSuccessful),
                boundingBox: instDiag.boundingBox || null,
                reason: !verifiedLive ? (instDiag.reason || '') : '',
                activeDomain: installedHost,
                activeEnvironment: inst?._env || 'live_storefront',
                authorizedDomains: cleanAliases,
                otherEnvironments: otherEnvs,
                lastCheckedAt: inst?.last_verified_at || inst?.last_ping_at || ''
            },
            validationTests: {
                identity: { passed: identityOk, hits: idHits.length, label: 'Business identity & summary retrieval' },
                offerings: { passed: offeringsOk, hits: productsCount || catHits.length, label: 'Products, services & pricing retrieval' },
                contactOrPolicy: { passed: Boolean(prof.publicEmails?.length || chunksCount > 0), hits: chunksCount, label: 'Contact & policy coverage' }
            },
            stages: [
                { key: 'researched', title: '1. Business Researched', done: researchCompleted, detail: researchCompleted ? `${pagesCrawled} page(s), ${productsCount} item(s)` : 'Waiting for website research' },
                { key: 'trained', title: '2. AI Trained & Validated', done: readyForInstall, detail: readyForInstall ? `${chunksCount} knowledge chunk(s) verified` : 'Not enough indexed knowledge' },
                { key: 'live', title: '3. Live on Website', done: readyLive, detail: readyLive ? `Verified on ${installedHost}` : (domVerified ? 'Ready to install & verify' : 'Verify website ownership to go live') }
            ],
            issues, primaryNextAction
        };
    }

    async function crawlAssistantSite(db, asst, urlStr, maxP = 10) {
        const chk = await assertSafeUrl(urlStr);
        if (!chk.ok) return { ok: false, error: chk.error };
        const r = await safeFetch(chk.url);
        if (!r.ok) return { ok: false, error: r.error || 'Research fetch failed' };
        const uBase = new URL(r.url);
        const baseRoot = uBase.origin;
        const q = [r.url];
        const fallbackPaths = ['/products', '/services', '/pricing', '/about', '/contact'];
        const seen = new Set(); let pages = 0; let themeColor = '#5B46F6'; let platform = 'Custom HTML'; let allProducts = []; let logoUrl = '';
        while ((q.length || fallbackPaths.length) && pages < maxP) {
            if (!q.length && fallbackPaths.length) q.push(baseRoot + fallbackPaths.shift());
            const cur = q.shift();
            if (seen.has(cur)) continue;
            seen.add(cur);
            const pr = cur === r.url ? r : await safeFetch(cur);
            if (!pr.ok) continue;
            const ext = extractHtml(pr.body, pr.url);
            if (ext.themeColor && themeColor === '#5B46F6') themeColor = ext.themeColor;
            if (ext.platform !== 'Custom HTML') platform = ext.platform;
            allProducts.push(...ext.products);
            indexDoc(db, asst.id, 'url', ext.title, `${ext.metaDescription}\n\n${ext.text}`, pr.url);
            if (!db.website_sources.some(s => s.assistant_id === asst.id && s.canonical_url === pr.url)) {
                db.website_sources.push({ id: `src_${crypto.randomBytes(4).toString('hex')}`, assistant_id: asst.id, url: pr.url, canonical_url: pr.url, page_title: ext.title, status: 'indexed', last_crawled_at: new Date().toISOString() });
            }
            ext.links.forEach(l => { if (!seen.has(l)) q.push(l); });
            pages++;
        }
        // Safe public Shopify /products.json discovery
        const pj = await safeFetch(`${baseRoot}/products.json?limit=50`);
        if (pj.ok) {
            try {
                const parsed = JSON.parse(pj.body);
                if (Array.isArray(parsed?.products) && parsed.products.length) {
                    platform = 'Shopify';
                    for (const sp of parsed.products) {
                        const v0 = (sp.variants || [])[0] || {};
                        allProducts.push({
                            name: String(sp.title || '').slice(0, 160),
                            category: String(sp.product_type || 'Shopify Product').slice(0, 80),
                            price: String(v0.price || ''),
                            currency: 'USD',
                            description: String(sp.body_html || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 400),
                            source_url: sp.handle ? `${baseRoot}/products/${sp.handle}` : r.url,
                            in_stock: (sp.variants || []).some(v => v.available) ? 1 : 0
                        });
                    }
                }
            } catch {}
        }
        db.structured_products = (db.structured_products || []).filter(p => p.assistant_id !== asst.id);
        const uniq = new Map();
        for (const p of allProducts) { const k = String(p.name || '').toLowerCase(); if (k && !uniq.has(k)) uniq.set(k, p); }
        const savedProds = [...uniq.values()].map(p => ({ id: `spr_${crypto.randomBytes(4).toString('hex')}`, assistant_id: asst.id, organization_id: asst.organization_id, ...p, created_at: new Date().toISOString() }));
        db.structured_products.push(...savedProds);
        if (savedProds.length) indexDoc(db, asst.id, 'catalog', 'Extracted Products & Services Catalog', savedProds.map(p => `${p.name} (${p.currency} ${p.price}) [Link: ${p.source_url}]: ${p.description}`).join('\n'), chk.url);
        const industry = /shopify|cart|product/i.test(JSON.stringify(savedProds)) || platform === 'Shopify' ? 'E-Commerce & Retail' : (/clinic|doctor|patient/i.test(JSON.stringify(db.knowledge_documents.filter(d => d.assistant_id === asst.id))) ? 'Healthcare & Clinics' : 'General Business');
        const profile = { businessName: asst.name, websiteUrl: urlStr, primaryDomain: normalizeHost(urlStr), platform, industry, pagesAnalyzed: pages, productsCount: savedProds.length, catalogPreview: savedProds.slice(0, 20), detectedThemeColor: themeColor, logoUrl, coverageScore: Math.min(100, 40 + pages * 15 + (savedProds.length ? 25 : 0)), reviewRequired: true };
        asst.business_profile_json = JSON.stringify(profile);
        return { ok: pages > 0 || savedProds.length > 0, jobId: `job_${crypto.randomBytes(5).toString('hex')}`, pagesIndexed: pages, businessProfile: profile, structuredProducts: savedProds };
    }

    const extractHtml = (html, pageUrl) => {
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
        return {
            title, metaDescription, themeColor: themeM ? themeM[1] : '',
            platform: detectPlatform(html), products: extractStructuredProducts(html, pageUrl),
            links: [...new Set(links)], text: cleaned
        };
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

    function searchCatalog(db, assistantId, q, topK = 6) {
        const prods = (db.structured_products || []).filter(p => p.assistant_id === assistantId);
        const qToks = tokenize(q);
        const qLow = String(q || '').toLowerCase();
        return prods.map(p => {
            const hay = `${p.name || ''} ${p.category || ''} ${p.description || ''}`.toLowerCase();
            let s = 0;
            for (const qt of qToks) {
                if ((p.name || '').toLowerCase().includes(qt)) s += 4;
                else if (hay.includes(qt)) s += 1.5;
            }
            if (qLow.length >= 4 && hay.includes(qLow)) s += 5;
            if (!qToks.length || /product|service|price|plan|menu|offer|catalog|cost/i.test(qLow)) s = Math.max(s, 0.2);
            return { s, p };
        }).filter(x => x.s > 0).sort((a, b) => b.s - a.s).slice(0, topK).map(x => x.p);
    }

    const signTok = (typ, payload) => {
        const h = Buffer.from(JSON.stringify({ alg: 'HS256', typ })).toString('base64url');
        const p = Buffer.from(JSON.stringify(payload)).toString('base64url');
        const sig = crypto.createHmac('sha256', getSaasAuthSecret()).update(`${h}.${p}`).digest('base64url');
        return `${h}.${p}.${sig}`;
    };
    const verifyTok = (typ, raw) => {
        try {
            const [h, p, sig] = String(raw || '').split('.');
            if (!sig) return null;
            const hdr = JSON.parse(Buffer.from(h, 'base64url').toString());
            if (hdr.typ !== typ) return null;
            const expSig = crypto.createHmac('sha256', getSaasAuthSecret()).update(`${h}.${p}`).digest('base64url');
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
    const hashPassword = (pass) => {
        const salt = crypto.randomBytes(16).toString('hex');
        const dk = crypto.scryptSync(String(pass || ''), salt, 32).toString('hex');
        return `scrypt$${salt}$${dk}`;
    };
    const verifyPassword = (pass, stored) => {
        if (!stored) return false;
        if (String(stored).startsWith('scrypt$')) {
            const [, salt, dk] = String(stored).split('$');
            if (!salt || !dk) return false;
            const calc = crypto.scryptSync(String(pass || ''), salt, 32).toString('hex');
            return crypto.timingSafeEqual(Buffer.from(calc), Buffer.from(dk));
        }
        const legacy = crypto.createHash('sha256').update(String(pass || '') + getSaasAuthSecret()).digest('hex');
        return stored === legacy;
    };

    const getUser = (db) => {
        const m = String(req.headers.authorization || '').match(/Bearer\s+(.+)/i);
        const tok = verifyTok('NOVA_SAAS', m ? m[1] : '');
        if (!tok) return null;
        const user = db.ai_users.find(u => u.id === tok.uid);
        const org = db.ai_organizations.find(o => o.id === tok.orgId);
        if (!user || !org || org.status === 'suspended') return null;
        if (tok.supId) {
            const sup = (db.sa_support_sessions || []).find(s => s.id === tok.supId && s.organization_id === org.id);
            if (!sup || sup.ended_at || sup.expires_at < new Date().toISOString()) return null;
            return { user, org, tok, isSupportMode: true, supportSession: sup };
        }
        if (user.locked) return null;
        if (tok.tv !== undefined && Number(tok.tv) !== Number(user.token_version || 1)) return null;
        return { user, org, tok, isSupportMode: false, supportSession: null };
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
            const username = String(body.username || '').trim().toLowerCase().replace(/[^a-z0-9._-]/g, '') || `${email.split('@')[0]}_${crypto.randomBytes(2).toString('hex')}`;
            const pass = String(body.password || '');
            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return send(400, { ok: false, error: 'Valid email required' });
            if (pass.length < 6) return send(400, { ok: false, error: 'Password >= 6 chars required' });
            if (db.ai_users.find(u => u.email === email || (u.username && u.username === username))) return send(409, { ok: false, error: 'Email or username already registered' });
            const orgId = `org_${crypto.randomBytes(6).toString('hex')}`;
            const userId = `usr_${crypto.randomBytes(6).toString('hex')}`;
            const now = new Date().toISOString();
            const passHash = hashPassword(pass);
            const org = { id: orgId, name: body.companyName || email.split('@')[0], primary_domain: normalizeHost(body.websiteUrl || ''), phone: body.phone || '', country: body.country || '', detected_industry: '', registration_source: 'self_registered', account_type: 'trial', daily_request_cap: 500, monthly_usd_cap: 10.0, status: 'active', plan_id: 'trial', kill_switched: 0, created_at: now, updated_at: now };
            const user = { id: userId, organization_id: orgId, email, username, name: body.name || email.split('@')[0], password_hash: passHash, role: 'owner', email_verified: 0, must_change_password: 0, locked: 0, last_login_at: now, token_version: 1, created_at: now };
            const trial = db.saasSettings.plans.trial;
            db.ai_organizations.push(org);
            db.ai_users.push(user);
            db.team_members.push({ id: `tm_${crypto.randomBytes(4).toString('hex')}`, organization_id: orgId, user_id: userId, email, name: user.name, role: 'owner', status: 'active', invited_at: now });
            db.subscriptions.push({ id: `sub_${crypto.randomBytes(5).toString('hex')}`, organization_id: orgId, plan_id: 'trial', billing_cycle: 'monthly', status: 'trialing', mode: 'sandbox', access_type: 'free_trial', is_lifetime: 0, is_complimentary: 0, spend_cap_usd: 10.0, daily_limit: 200, token_limit: 250000, current_period_start: now, current_period_end: new Date(Date.now() + 14 * 86400000).toISOString(), msg_limit: trial.monthlyMessages, bot_limit: trial.maxAssistants, page_limit: trial.maxCrawlPages, kb_mb_limit: trial.kbLimitMb, created_at: now, updated_at: now });
            pushAdminNotif(db, { eventType: 'new_registration', title: 'New SaaS Registration & Trial', message: `${org.name} (${email}) registered on 14-day Free Trial.`, organizationId: orgId, targetModule: 'customers', severity: 'info' });
            writeDb(db);
            const token = signTok('NOVA_SAAS', { uid: userId, orgId, role: 'owner', tv: 1, exp: Math.floor(Date.now() / 1000) + 604800 });
            return send(200, { ok: true, token, user: { id: userId, email, username, name: user.name, role: 'owner', mustChangePassword: false }, organization: org });
        }

        if (action === 'login') {
            const ident = String(body.identifier || body.emailOrUsername || body.email || body.username || '').trim().toLowerCase();
            const user = db.ai_users.find(u => u.email === ident || (u.username && u.username === ident));
            if (!user || !verifyPassword(body.password || '', user.password_hash)) return send(401, { ok: false, error: 'Invalid credentials' });
            if (user.locked) return send(403, { ok: false, error: 'Account locked by administrator' });
            const org = db.ai_organizations.find(o => o.id === user.organization_id);
            if (!org || org.status === 'suspended') return send(403, { ok: false, error: 'Workspace suspended' });
            user.last_login_at = new Date().toISOString();
            writeDb(db);
            const token = signTok('NOVA_SAAS', { uid: user.id, orgId: org.id, role: user.role, tv: Number(user.token_version || 1), exp: Math.floor(Date.now() / 1000) + 604800 });
            return send(200, { ok: true, token, user: { id: user.id, email: user.email, username: user.username || '', name: user.name, role: user.role, mustChangePassword: Boolean(user.must_change_password) }, organization: org });
        }

        if (action === 'account_invite_preview') {
            const raw = String(urlObj.searchParams.get('token') || body.token || '');
            const h = crypto.createHash('sha256').update(raw).digest('hex');
            const inv = (db.account_invitations || []).find(i => i.token_hash === h && !i.used_at && i.expires_at >= new Date().toISOString());
            if (!inv) return send(410, { ok: false, error: 'Invitation invalid or expired' });
            const u = db.ai_users.find(x => x.id === inv.user_id);
            const o = db.ai_organizations.find(x => x.id === inv.organization_id);
            return send(200, { ok: true, email: inv.email, username: u?.username || '', name: u?.name || '', businessName: o?.name || '', expiresAt: inv.expires_at });
        }

        if (action === 'account_invite_accept') {
            const raw = String(body.token || '');
            const pass = String(body.password || '');
            if (!raw || pass.length < 8) return send(400, { ok: false, error: 'Valid token and password (8+ chars) required' });
            const h = crypto.createHash('sha256').update(raw).digest('hex');
            const inv = (db.account_invitations || []).find(i => i.token_hash === h && !i.used_at && i.expires_at >= new Date().toISOString());
            if (!inv) return send(410, { ok: false, error: 'Invitation invalid or already claimed' });
            const now = new Date().toISOString();
            inv.used_at = now;
            const u = db.ai_users.find(x => x.id === inv.user_id);
            const o = db.ai_organizations.find(x => x.id === inv.organization_id);
            u.password_hash = hashPassword(pass);
            u.must_change_password = 0; u.email_verified = 1;
            u.token_version = Number(u.token_version || 1) + 1;
            u.last_login_at = now;
            if (body.name) u.name = String(body.name).slice(0, 80);
            writeDb(db);
            const token = signTok('NOVA_SAAS', { uid: u.id, orgId: o.id, role: u.role, tv: u.token_version, exp: Math.floor(Date.now() / 1000) + 604800 });
            return send(200, { ok: true, token, user: { id: u.id, email: u.email, username: u.username || '', name: u.name, role: u.role, mustChangePassword: false }, organization: o });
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
            const pvTok = urlObj.searchParams.get('previewToken') || body.previewToken || '';
            let isStudioPreview = false;
            if (pvTok) {
                const pvDec = verifyTok('NOVA_PREVIEW', pvTok);
                if (!pvDec || pvDec.wid !== wid || pvDec.orgId !== org?.id) {
                    return send(403, { ok: false, error: 'Invalid or expired Studio preview session', previewForbidden: true });
                }
                isStudioPreview = true;
            }
            if (!isStudioPreview && (db.saasSettings.globalKillSwitch || org?.kill_switched || org?.status === 'suspended')) {
                return send(503, { ok: false, error: 'Assistant paused by administrator', paused: true });
            }
            const cfg = db.assistant_configurations.find(c => c.assistant_id === asst.id) || {};
            const pubTheme = { ...defaultTheme(), ...(JSON.parse(cfg.theme_json || '{}') || {}) };
            let theme = pubTheme;
            if (isStudioPreview && urlObj.searchParams.get('previewDraft')) {
                try {
                    const dr = JSON.parse(cfg.draft_theme_json || '{}');
                    if (dr && Object.keys(dr).length) theme = { ...defaultTheme(), ...dr };
                } catch {}
            }
            theme.customLogoUrl = normalizeAssetUrl(theme.customLogoUrl || '');
            const beh = JSON.parse(cfg.behavior_json || `{"assistantName":"${asst.name}","welcomeMessage":"Hi! Ask me anything about ${asst.name}.","suggestedQuestions":["What do you offer?","How does pricing work?"],"enableLeadCapture":true,"enableHumanHandoff":true}`);
            const cfgVersion = crypto.createHash('sha256').update(String(cfg.updated_at || asst.updated_at || '')).digest('hex').slice(0, 10);
            const convId = `conv_${crypto.randomBytes(6).toString('hex')}`;
            const visitorToken = signTok('NOVA_VISITOR', { wid, cid: convId, exp: Math.floor(Date.now() / 1000) + 86400 });
            return send(200, { ok: true, widgetId: wid, configVersion: cfgVersion, isStudioPreview, visitorToken, conversationId: convId, assistantName: beh.assistantName || asst.name, primaryDomain: asst.primary_domain, domainVerified: !!asst.domain_verified, theme, behavior: beh });
        }

        if (action === 'widget_verify_install') {
            const wid = body.widgetId || '';
            const asst = db.ai_assistants.find(a => a.widget_id === wid);
            if (!asst) return send(404, { ok: false, error: 'Widget not found' });
            const dom = normalizeHost(body.domain || req.headers.origin || '');
            let reqEnv = String(body.environment || 'live_storefront').toLowerCase();
            if (!['live_storefront', 'shopify_domain_alias', 'shopify_theme_editor', 'preview', 'studio_preview', 'hidden_viewport'].includes(reqEnv)) reqEnv = 'live_storefront';
            if (reqEnv === 'studio_preview') return send(200, { ok: true, ignored: true, reason: 'studio_preview_isolated' });
            const rawDiag = body.renderDiagnostics && typeof body.renderDiagnostics === 'object' ? body.renderDiagnostics : {};
            const vpW = Number(rawDiag.viewport?.width || 0), vpH = Number(rawDiag.viewport?.height || 0);
            const isHiddenVp = Boolean(rawDiag.documentHidden) || Boolean(rawDiag.shopifyDesignMode) || (rawDiag.viewport && (vpW < 60 || vpH < 60));
            if (rawDiag.shopifyDesignMode) reqEnv = 'shopify_theme_editor';
            else if (isHiddenVp && ['live_storefront', 'shopify_domain_alias'].includes(reqEnv)) reqEnv = 'hidden_viewport';

            const primaryHost = normalizeHost(asst.primary_domain || '');
            let aliases = [primaryHost];
            try { JSON.parse(asst.domain_aliases_json || '[]').forEach(a => { const n = normalizeHost(a); if (n && !aliases.includes(n)) aliases.push(n); }); } catch {}
            const prof = JSON.parse(asst.business_profile_json || '{}');
            if (prof.shopifyPermanentDomain) { const sp = normalizeHost(prof.shopifyPermanentDomain); if (sp && !aliases.includes(sp)) aliases.push(sp); }
            (db.verified_domains || []).filter(vd => vd.assistant_id === asst.id && Number(vd.verified) === 1).forEach(vd => { const n = normalizeHost(vd.domain); if (n && !aliases.includes(n)) aliases.push(n); });
            if (dom && dom !== primaryHost && /\.myshopify\.com$/i.test(dom) && Number(asst.domain_verified) === 1 && !aliases.includes(dom) && primaryHost) {
                try {
                    const fRes = await safeFetch(`https://${primaryHost}/`);
                    const shM = String(fRes?.body || '').match(/Shopify\.shop\s*=\s*["']([a-z0-9][a-z0-9\-]{1,80}\.myshopify\.com)["']/i);
                    const realShop = normalizeHost(shM?.[1] || '');
                    if (realShop && realShop === dom) {
                        aliases.push(realShop);
                        asst.domain_aliases_json = JSON.stringify(aliases.filter(x => x && x !== primaryHost));
                    }
                } catch {}
            }
            const isAuthDom = !dom || !primaryHost || aliases.includes(dom);
            if (isAuthDom && dom && dom !== primaryHost && reqEnv === 'live_storefront') reqEnv = 'shopify_domain_alias';
            const isLiveEnv = ['live_storefront', 'shopify_domain_alias'].includes(reqEnv) && !isHiddenVp;

            const existingInst = db.widget_installations.find(i => i.assistant_id === asst.id && normalizeHost(i.installed_domain || '') === dom && String(i.environment || 'live_storefront').toLowerCase() === reqEnv);
            let prevDiag = {};
            try { prevDiag = JSON.parse(existingInst?.diagnostics_json || '{}'); } catch {}
            let pingStatus = isHiddenVp ? 'hidden_viewport' : 'heartbeat_only';
            let verifiedBool = false;
            let diag = {};
            const nowIso = new Date().toISOString();
            if (Object.keys(rawDiag).length > 0) {
                diag = {
                    scriptLoaded: Boolean(rawDiag.scriptLoaded),
                    configRetrieved: Boolean(rawDiag.configRetrieved),
                    containerMounted: Boolean(rawDiag.containerMounted),
                    robotRendered: Boolean(rawDiag.robotRendered),
                    launcherVisible: Boolean(rawDiag.launcherVisible),
                    chatFunctional: Boolean(rawDiag.chatFunctional || prevDiag.chatFunctional),
                    aiResponseSuccessful: Boolean(prevDiag.aiResponseSuccessful || existingInst?.ai_verified_at),
                    boundingBox: rawDiag.boundingBox || null,
                    viewport: rawDiag.viewport || null,
                    environment: reqEnv,
                    reason: String(rawDiag.reason || '')
                };
                if (isHiddenVp) pingStatus = 'hidden_viewport';
                else if (!isAuthDom) {
                    pingStatus = 'domain_mismatch';
                    verifiedBool = false;
                    if (!diag.reason) diag.reason = `Unauthorized domain '${dom}' does not match verified domain '${primaryHost}'.`;
                }
                else if (diag.containerMounted && diag.robotRendered && diag.launcherVisible) { pingStatus = 'verified'; verifiedBool = true; }
                else pingStatus = 'render_blocked';
            } else if (!isAuthDom) {
                pingStatus = 'domain_mismatch';
                verifiedBool = false;
            }
            const effectiveLiveEnv = isLiveEnv && isAuthDom;
            const row = { id: existingInst?.id || `inst_${crypto.randomBytes(4).toString('hex')}`, assistant_id: asst.id, platform: body.platform || 'html', installed_domain: dom, environment: reqEnv, is_live_storefront: effectiveLiveEnv ? 1 : 0, ping_status: pingStatus, diagnostics_json: JSON.stringify(diag), ai_verified_at: existingInst?.ai_verified_at || '', last_verified_at: verifiedBool ? nowIso : (existingInst?.last_verified_at || ''), last_ping_at: nowIso };
            db.widget_installations = db.widget_installations.filter(i => i.id !== row.id);
            db.widget_installations.push(row);
            if (verifiedBool && isAuthDom && isLiveEnv) {
                pushAdminNotif(db, { eventType: 'widget_installed', title: 'Website Widget Visually Verified', message: `Widget ${asst.name} visibly rendered on ${row.installed_domain || 'external site'}.`, organizationId: asst.organization_id, assistantId: asst.id, targetModule: 'installations', severity: 'success' });
            }
            writeDb(db);
            return send(200, { ok: true, verified: verifiedBool, pingStatus, environment: reqEnv, authorizedDomain: isAuthDom, authorizedDomains: aliases.filter(Boolean), diagnostics: diag, installation: row });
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
            if (sub && ['suspended', 'canceled', 'cancelled', 'expired'].includes(String(sub.status || 'active').toLowerCase())) {
                return send(403, { ok: false, error: 'Subscription suspended or inactive', subscriptionStatus: sub.status });
            }
            const orgEvents = db.usage_events.filter(e => e.organization_id === org.id);
            const usedMsgs = orgEvents.reduce((s, e) => s + (e.messages_delta || 0), 0);
            const usedToks = orgEvents.reduce((s, e) => s + (e.tokens_in || 0) + (e.tokens_out || 0), 0);
            const usedCost = orgEvents.reduce((s, e) => s + Number(e.cost_usd || 0), 0);
            if (usedMsgs >= (sub?.msg_limit || 50)) return send(429, { ok: false, error: 'Monthly quota exceeded', quotaExceeded: true });
            if (sub?.token_limit && usedToks >= Number(sub.token_limit)) return send(429, { ok: false, error: 'Monthly token allowance exceeded', quotaExceeded: true });
            if (sub?.spend_cap_usd && usedCost >= Number(sub.spend_cap_usd)) return send(429, { ok: false, error: 'Monthly spend cap exceeded', quotaExceeded: true });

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
            const curInst = db.widget_installations.find(i => i.assistant_id === asst.id);
            if (curInst) {
                curInst.ai_verified_at = new Date().toISOString();
                let idg = {};
                try { idg = JSON.parse(curInst.diagnostics_json || '{}'); } catch {}
                idg.chatFunctional = true;
                idg.aiResponseSuccessful = true;
                curInst.diagnostics_json = JSON.stringify(idg);
            }
            writeDb(db);
            return send(200, { ok: true, conversationId: cid, reply, language: lang, sources: chunks.map(c => ({ title: c.title, url: c.source_url })), leadCapturePrompt: shouldLead, handoffRequested: handoff });
        }

        // Super Admin endpoints (test-key guarded via x-nova-sa-key in local Node or Bearer SUPER_ADMIN)
        if (action.startsWith('sa_')) {
            const saHdr = String(req.headers['x-nova-sa-key'] || '');
            let saOk = saHdr === (process.env.NOVA_SA_LOCAL_KEY || 'sa_local_verified_key');
            if (!saOk) {
                try {
                    const authHdr = String(req.headers['authorization'] || '');
                    const tok = authHdr.startsWith('Bearer ') ? authHdr.slice(7).trim() : '';
                    if (tok) {
                        const saJwt = verifyTok('NOVA', tok) || verifyTok('NOVA_AUTH', tok);
                        if (saJwt && String(saJwt.role || '').toUpperCase() === 'SUPER_ADMIN') saOk = true;
                    }
                } catch {}
            }
            if (!saOk) return send(403, { ok: false, error: 'Super Admin required' });

            const from = urlObj.searchParams.get('from') || body.from || '';
            const to = urlObj.searchParams.get('to') || body.to || '';
            const searchQ = String(urlObj.searchParams.get('q') || body.q || '').toLowerCase();
            const orgMap = Object.fromEntries(db.ai_organizations.map(o => [o.id, o]));

            if (action === 'sa_overview' || action === 'sa_commercial_overview') {
                return send(200, { ok: true, releaseStage: 'controlled_beta', livePaymentsEnabled: false, saasSettings: db.saasSettings, organizations: db.ai_organizations, subscriptions: db.subscriptions, assistants: db.ai_assistants, crawlJobs: db.crawl_jobs, domains: db.verified_domains, commercialMetrics: computeCommercialMetrics(db, { from, to }) });
            }
            if (action === 'sa_customers_list') {
                const rows = db.ai_organizations.map(o => {
                    const owner = db.ai_users.find(u => u.organization_id === o.id && u.role === 'owner') || db.ai_users.find(u => u.organization_id === o.id) || {};
                    const sub = db.subscriptions.find(s => s.organization_id === o.id) || {};
                    const paid = db.billing_invoices.filter(i => i.organization_id === o.id && i.status === 'paid' && i.mode !== 'sandbox').reduce((s, i) => s + Number(i.amount_usd || 0), 0);
                    const myAssts = db.ai_assistants.filter(a => a.organization_id === o.id);
                    const myIds = new Set(myAssts.map(a => a.id));
                    const instCount = db.widget_installations.filter(i => myIds.has(i.assistant_id) && i.ping_status === 'verified').length;
                    const uEvs = db.usage_events.filter(e => e.organization_id === o.id);
                    return {
                        ...o,
                        ownerId: owner.id || '', ownerEmail: owner.email || '', username: owner.username || '', ownerName: owner.name || '',
                        emailVerified: Boolean(owner.email_verified), userLocked: Boolean(owner.locked),
                        mustChangePassword: Boolean(owner.must_change_password), lastLoginAt: owner.last_login_at || '',
                        domainVerified: myAssts.some(a => Boolean(a.domain_verified)),
                        subscriptionStatus: sub.status || 'trialing', subscriptionMode: sub.mode || 'sandbox',
                        accessType: sub.access_type || o.account_type || 'trial',
                        isLifetime: Boolean(sub.is_lifetime), isComplimentary: Boolean(sub.is_complimentary),
                        periodEnd: sub.current_period_end || '',
                        assistantsCount: myAssts.length, installationsCount: instCount,
                        monthlyMessages: uEvs.reduce((s, e) => s + Number(e.messages_delta || 0), 0),
                        monthlyTokens: uEvs.reduce((s, e) => s + Number(e.tokens_in || 0) + Number(e.tokens_out || 0), 0),
                        monthlyCostUsd: Math.round(uEvs.reduce((s, e) => s + Number(e.cost_usd || 0), 0) * 100000) / 100000,
                        msgLimit: Number(sub.msg_limit || 50),
                        verifiedPaidUsd: Math.round(paid * 100) / 100
                    };
                }).filter(r => !searchQ || JSON.stringify(r).toLowerCase().includes(searchQ));
                return send(200, { ok: true, customers: rows });
            }
            if (action === 'sa_customer_detail') {
                const oid = urlObj.searchParams.get('organizationId') || body.organizationId;
                const org = orgMap[oid];
                if (!org) return send(404, { ok: false, error: 'Customer not found' });
                const safeUsers = db.ai_users.filter(u => u.organization_id === oid).map(({ password_hash, ...rest }) => rest);
                const myAssts = db.ai_assistants.filter(a => a.organization_id === oid).map(a => ({ ...a, config: db.assistant_configurations.find(c => c.assistant_id === a.id), productsCount: (db.structured_products || []).filter(p => p.assistant_id === a.id).length }));
                return send(200, {
                    ok: true, organization: org, users: safeUsers,
                    subscription: db.subscriptions.find(s => s.organization_id === oid) || null,
                    assistants: myAssts,
                    licenses: (db.saas_licenses || []).filter(l => l.organization_id === oid).map(({ license_code_hash, ...rest }) => rest),
                    domains: db.verified_domains.filter(d => d.organization_id === oid),
                    invoices: db.billing_invoices.filter(i => i.organization_id === oid),
                    transactions: db.financial_transactions.filter(t => t.organization_id === oid),
                    manualClaims: db.manual_payment_claims.filter(c => c.organization_id === oid),
                    usageMonth: { messages: db.usage_events.filter(e => e.organization_id === oid).reduce((s, e) => s + Number(e.messages_delta || 0), 0), costUsd: db.usage_events.filter(e => e.organization_id === oid).reduce((s, e) => s + Number(e.cost_usd || 0), 0) },
                    auditLogs: db.action_audit_logs.filter(l => l.organization_id === oid)
                });
            }
            if (action === 'sa_customer_create') {
                const email = String(body.email || '').trim().toLowerCase();
                const username = String(body.username || '').trim().toLowerCase().replace(/[^a-z0-9._-]/g, '') || `${email.split('@')[0]}_${crypto.randomBytes(2).toString('hex')}`;
                if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return send(400, { ok: false, error: 'Valid email required' });
                if (db.ai_users.find(u => u.email === email || (u.username && u.username === username))) return send(409, { ok: false, error: 'Duplicate email or username' });
                const planId = body.planId || 'business';
                const pl = db.saasSettings.plans[planId] || db.saasSettings.plans.business;
                const accessType = body.accessType || 'complimentary_monthly';
                const isLifetime = Boolean(body.isLifetime) || accessType === 'complimentary_lifetime';
                const isComp = isLifetime || accessType.includes('complimentary') || ['free_trial', 'demo', 'partner', 'internal'].includes(accessType);
                const durationDays = Math.max(1, Number(body.durationDays || 30));
                const now = new Date().toISOString();
                const orgId = `org_${crypto.randomBytes(6).toString('hex')}`;
                const userId = `usr_${crypto.randomBytes(6).toString('hex')}`;
                const credMode = body.credentialMode === 'invite' ? 'invite' : 'temp_password';
                const tempPass = credMode === 'temp_password' ? (body.tempPassword || `Nv!${crypto.randomBytes(5).toString('hex')}`) : '';
                const domNorm = normalizeHost(body.websiteUrl || '');
                const org = { id: orgId, name: body.businessName || body.companyName || email.split('@')[0], primary_domain: domNorm, phone: body.phone || '', country: body.country || '', detected_industry: '', registration_source: 'manual_super_admin', account_type: isComp ? 'complimentary' : 'paid', daily_request_cap: Number(body.dailyLimit || 500), monthly_usd_cap: Number(body.spendCapUsd || 25.0), status: body.accountStatus === 'suspended' ? 'suspended' : 'active', plan_id: planId, kill_switched: 0, created_at: now, updated_at: now };
                const user = { id: userId, organization_id: orgId, email, username, name: body.customerName || body.name || email.split('@')[0], password_hash: hashPassword(tempPass || crypto.randomBytes(16).toString('hex')), role: 'owner', email_verified: credMode === 'invite' ? 0 : 1, must_change_password: credMode === 'temp_password' ? 1 : 0, locked: 0, last_login_at: '', token_version: 1, created_at: now };
                const periodEnd = isLifetime ? '2099-12-31T23:59:59+00:00' : new Date(Date.now() + durationDays * 86400000).toISOString();
                const sub = { id: `sub_${crypto.randomBytes(5).toString('hex')}`, organization_id: orgId, plan_id: planId, billing_cycle: durationDays >= 360 ? 'annual' : 'monthly', status: accessType === 'free_trial' ? 'trialing' : 'active', mode: isComp ? 'complimentary' : 'custom', access_type: accessType, is_lifetime: isLifetime ? 1 : 0, is_complimentary: isComp ? 1 : 0, custom_monthly_price_usd: Number(body.customMonthlyPriceUsd || 0), custom_annual_price_usd: Number(body.customAnnualPriceUsd || 0), currency: body.currency || 'USD', msg_limit: Number(body.monthlyMessages || pl.monthlyMessages), bot_limit: Number(body.maxAssistants || pl.maxAssistants), page_limit: Number(body.maxCrawlPages || pl.maxCrawlPages), kb_mb_limit: Number(body.kbLimitMb || pl.kbLimitMb), token_limit: Number(body.tokenLimit || 2000000), spend_cap_usd: Number(body.spendCapUsd || 25.0), daily_limit: Number(body.dailyLimit || 500), allowed_domains_json: JSON.stringify(domNorm ? [domNorm] : []), current_period_start: now, current_period_end: periodEnd, created_at: now, updated_at: now };
                db.ai_organizations.push(org);
                db.ai_users.push(user);
                db.team_members.push({ id: `tm_${crypto.randomBytes(4).toString('hex')}`, organization_id: orgId, user_id: userId, email, name: user.name, role: 'owner', status: 'active', invited_at: now });
                db.subscriptions.push(sub);
                let inviteUrl = '';
                if (credMode === 'invite' || body.generateInviteLink) {
                    const rawInv = crypto.randomBytes(16).toString('hex');
                    db.account_invitations.push({ id: `invt_${crypto.randomBytes(4).toString('hex')}`, organization_id: orgId, user_id: userId, token_hash: crypto.createHash('sha256').update(rawInv).digest('hex'), email, expires_at: new Date(Date.now() + 7 * 86400000).toISOString(), used_at: '', created_by: 'super_admin', created_at: now });
                    inviteUrl = `/nova-ai/studio/?invite=${rawInv}`;
                }
                let createdAsst = null;
                if (body.createInitialAssistant) {
                    createdAsst = { id: `asst_${crypto.randomBytes(6).toString('hex')}`, organization_id: orgId, widget_id: `pub_nv_${crypto.randomBytes(8).toString('hex')}`, name: body.assistantName || `${org.name} AI Assistant`, website_url: body.websiteUrl || '', primary_domain: domNorm, domain_verified: 0, status: 'sandbox', onboarding_step: 2, business_profile_json: '{}', created_at: now, updated_at: now };
                    db.ai_assistants.push(createdAsst);
                    db.assistant_configurations.push({ assistant_id: createdAsst.id, theme_json: JSON.stringify(defaultTheme()), behavior_json: JSON.stringify({ assistantName: createdAsst.name, welcomeMessage: `Hi! Ask me about ${createdAsst.name}.`, suggestedQuestions: ['What services do you offer?', 'How does pricing work?'], enableLeadCapture: true, enableHumanHandoff: true }), system_instructions: '', branding_enabled: 1, updated_at: now });
                }
                db.action_audit_logs.unshift({ id: `aud_${crypto.randomBytes(5).toString('hex')}`, organization_id: orgId, actor_id: 'super_admin', event_type: 'sa.customer_create', target: email, status: 'ok', created_at: now });
                pushAdminNotif(db, { eventType: 'manual_account_created', title: 'Manual Customer Account Created', message: `${org.name} (${email}) created by Super Admin (${accessType}).`, organizationId: orgId, targetModule: 'customers', severity: 'success' });
                writeDb(db);
                return send(200, {
                    ok: true, organization: org,
                    user: { id: user.id, email: user.email, username: user.username, name: user.name, mustChangePassword: Boolean(user.must_change_password) },
                    subscription: sub, assistant: createdAsst,
                    oneTimeTempPassword: credMode === 'temp_password' ? tempPass : null,
                    inviteUrl,
                    onboardingSummary: { businessName: org.name, username: user.username, email: user.email, studioLoginUrl: '/nova-ai/studio/', subscriptionPlan: pl.name, accessType, validity: isLifetime ? 'Lifetime' : periodEnd.slice(0, 10), websiteDomain: domNorm || 'Pending', assistantName: createdAsst?.name || `${org.name} AI Assistant` }
                });
            }
            if (action === 'sa_customer_update') {
                const org = orgMap[body.organizationId];
                if (!org) return send(404, { ok: false, error: 'Org not found' });
                if (body.status) org.status = body.status;
                if (body.phone !== undefined) org.phone = body.phone;
                if (body.country !== undefined) org.country = body.country;
                if (body.locked !== undefined || body.emailVerified !== undefined) {
                    db.ai_users.filter(u => u.organization_id === org.id).forEach(u => {
                        if (body.locked !== undefined) u.locked = body.locked ? 1 : 0;
                        if (body.emailVerified !== undefined) u.email_verified = body.emailVerified ? 1 : 0;
                    });
                }
                writeDb(db);
                return send(200, { ok: true, organization: org });
            }
            if (action === 'sa_customer_reset_password') {
                const u = db.ai_users.find(x => x.organization_id === body.organizationId && x.role === 'owner') || db.ai_users.find(x => x.organization_id === body.organizationId);
                if (!u) return send(404, { ok: false, error: 'User not found' });
                const tempPass = `NvR!${crypto.randomBytes(5).toString('hex')}`;
                u.password_hash = hashPassword(tempPass);
                u.must_change_password = 1;
                u.token_version = Number(u.token_version || 1) + 1;
                db.action_audit_logs.unshift({ id: `aud_${crypto.randomBytes(5).toString('hex')}`, organization_id: u.organization_id, actor_id: 'super_admin', event_type: 'sa.password_reset', target: u.email, status: 'ok', created_at: new Date().toISOString() });
                pushAdminNotif(db, { eventType: 'password_reset', title: 'Password Reset by Super Admin', message: `Reset password & revoked sessions for ${u.email}.`, organizationId: u.organization_id, targetModule: 'customers', severity: 'warning' });
                writeDb(db);
                return send(200, { ok: true, email: u.email, username: u.username || '', oneTimeTempPassword: tempPass, mustChangePassword: true });
            }
            if (action === 'sa_customer_revoke_sessions') {
                const users = db.ai_users.filter(x => x.organization_id === body.organizationId);
                users.forEach(u => { u.token_version = Number(u.token_version || 1) + 1; });
                writeDb(db);
                return send(200, { ok: true, revokedUsers: users.length });
            }
            if (action === 'sa_customer_send_invite') {
                const u = db.ai_users.find(x => x.organization_id === body.organizationId);
                if (!u) return send(404, { ok: false, error: 'User not found' });
                const rawInv = crypto.randomBytes(16).toString('hex');
                const exp = new Date(Date.now() + Math.max(1, Number(body.validDays || 7)) * 86400000).toISOString();
                db.account_invitations.push({ id: `invt_${crypto.randomBytes(4).toString('hex')}`, organization_id: u.organization_id, user_id: u.id, token_hash: crypto.createHash('sha256').update(rawInv).digest('hex'), email: u.email, expires_at: exp, used_at: '', created_by: 'super_admin', created_at: new Date().toISOString() });
                writeDb(db);
                return send(200, { ok: true, inviteUrl: `/nova-ai/studio/?invite=${rawInv}`, expiresAt: exp, email: u.email });
            }
            if (action === 'sa_subscription_update' || action === 'sa_complimentary_grant') {
                const sub = db.subscriptions.find(s => s.organization_id === body.organizationId);
                if (!sub) return send(404, { ok: false, error: 'Subscription not found' });
                const now = new Date().toISOString();
                if (body.status) sub.status = body.status;
                else if (action === 'sa_complimentary_grant') sub.status = 'active';
                if (body.planId && db.saasSettings.plans[body.planId]) {
                    const pl = db.saasSettings.plans[body.planId];
                    Object.assign(sub, { plan_id: body.planId, msg_limit: pl.monthlyMessages, bot_limit: pl.maxAssistants, page_limit: pl.maxCrawlPages, kb_mb_limit: pl.kbLimitMb });
                    if (orgMap[body.organizationId]) orgMap[body.organizationId].plan_id = body.planId;
                }
                if (body.accessType) {
                    const isLife = Boolean(body.isLifetime) || body.accessType === 'complimentary_lifetime';
                    const isComp = isLife || body.accessType.includes('complimentary') || ['free_trial', 'demo', 'partner', 'internal'].includes(body.accessType);
                    Object.assign(sub, { access_type: body.accessType, is_lifetime: isLife ? 1 : 0, is_complimentary: isComp ? 1 : 0, mode: isComp ? 'complimentary' : 'custom', current_period_start: body.startDate || now, current_period_end: isLife ? '2099-12-31T23:59:59+00:00' : (body.expiryDate || new Date(Date.now() + Number(body.durationDays || 30) * 86400000).toISOString()) });
                    if (orgMap[body.organizationId]) orgMap[body.organizationId].account_type = isComp ? 'complimentary' : 'paid';
                }
                if (body.monthlyMessages || body.msgLimit) sub.msg_limit = Number(body.monthlyMessages || body.msgLimit);
                if (body.maxAssistants || body.botLimit) sub.bot_limit = Number(body.maxAssistants || body.botLimit);
                if (body.maxCrawlPages || body.pageLimit) sub.page_limit = Number(body.maxCrawlPages || body.pageLimit);
                if (body.tokenLimit) sub.token_limit = Number(body.tokenLimit);
                if (body.spendCapUsd !== undefined) sub.spend_cap_usd = Number(body.spendCapUsd);
                if (body.dailyLimit) sub.daily_limit = Number(body.dailyLimit);
                if (body.extendDays) sub.current_period_end = new Date(Math.max(Date.now(), new Date(sub.current_period_end || Date.now()).getTime()) + Number(body.extendDays) * 86400000).toISOString();
                sub.updated_at = now;
                if (action === 'sa_complimentary_grant') pushAdminNotif(db, { eventType: 'complimentary_grant', title: 'Complimentary Access Granted', message: `Granted ${sub.access_type} (${sub.plan_id}) to ${body.organizationId}.`, organizationId: body.organizationId, targetModule: 'complimentary', severity: 'success' });
                writeDb(db);
                return send(200, { ok: true, subscription: sub });
            }
            if (action === 'sa_complimentary_usage') {
                const cm = computeCommercialMetrics(db, { from, to });
                const rows = db.subscriptions.filter(s => s.is_complimentary || s.plan_id === 'trial' || ['complimentary', 'free', 'demo', 'internal', 'voucher'].includes(s.mode)).map(s => {
                    const evs = db.usage_events.filter(e => e.organization_id === s.organization_id);
                    return { organizationId: s.organization_id, organizationName: orgMap[s.organization_id]?.name || s.organization_id, planId: s.plan_id, accessType: s.access_type || s.mode, isLifetime: Boolean(s.is_lifetime), status: s.status, periodEnd: s.current_period_end, msgLimit: Number(s.msg_limit || 50), tokenLimit: Number(s.token_limit || 250000), spendCapUsd: Number(s.spend_cap_usd || 25), messagesUsed: evs.reduce((a, e) => a + Number(e.messages_delta || 0), 0), tokensUsed: evs.reduce((a, e) => a + Number(e.tokens_in || 0) + Number(e.tokens_out || 0), 0), aiCostUsd: Math.round(evs.reduce((a, e) => a + Number(e.cost_usd || 0), 0) * 100000) / 100000, paidRevenueUsd: 0 };
                });
                return send(200, { ok: true, accounts: rows, summary: cm.complimentaryUsage, paidRevenueContributionUsd: 0 });
            }
            if (action === 'sa_licenses_list') {
                const rows = (db.saas_licenses || []).map(({ license_code_hash, ...rest }) => ({ ...rest, organizationName: rest.organization_id ? (orgMap[rest.organization_id]?.name || rest.organization_id) : 'Unassigned', history: JSON.parse(rest.history_json || '[]') }));
                return send(200, { ok: true, licenses: rows });
            }
            if (action === 'sa_license_generate') {
                const rawHex = crypto.randomBytes(8).toString('hex').toUpperCase();
                const plainCode = `DNVA-${rawHex.slice(0, 4)}-${rawHex.slice(4, 8)}-${rawHex.slice(8, 12)}-${rawHex.slice(12, 16)}`;
                const masked = `DNVA-${rawHex.slice(0, 4)}-****-****-${rawHex.slice(12, 16)}`;
                const now = new Date().toISOString();
                const planId = body.planId || 'business';
                const pl = db.saasSettings.plans[planId] || db.saasSettings.plans.business;
                const isLife = Boolean(body.isLifetime) || body.accessType === 'complimentary_lifetime';
                const expDate = isLife ? '2099-12-31T23:59:59+00:00' : (body.expiryDate || new Date(Date.now() + Number(body.durationDays || 365) * 86400000).toISOString());
                const row = { id: `lic_${crypto.randomBytes(5).toString('hex')}`, license_code_hash: crypto.createHash('sha256').update(plainCode).digest('hex'), masked_code: masked, organization_id: body.organizationId || '', user_id: '', plan_id: planId, access_type: body.accessType || 'complimentary_lifetime', status: 'active', is_lifetime: isLife ? 1 : 0, activation_date: now, expiry_date: expDate, allowed_domains_json: JSON.stringify(body.allowedDomains || []), max_assistants: Number(body.maxAssistants || pl.maxAssistants), monthly_messages: Number(body.monthlyMessages || pl.monthlyMessages), token_limit: Number(body.tokenLimit || 2000000), max_crawl_pages: Number(body.maxCrawlPages || pl.maxCrawlPages), kb_mb_limit: Number(body.kbMbLimit || pl.kbLimitMb), spend_cap_usd: Number(body.spendCapUsd || 25.0), entitlements_json: JSON.stringify(body.entitlements || { removeBranding: true, integrations: true }), assigned_by: 'super_admin', activated_at: (body.organizationId && body.assignImmediately) ? now : '', history_json: JSON.stringify([{ event: 'generated', at: now }]), created_at: now, updated_at: now };
                db.saas_licenses.unshift(row);
                if (body.organizationId && body.assignImmediately) {
                    const sub = db.subscriptions.find(s => s.organization_id === body.organizationId);
                    if (sub) Object.assign(sub, { plan_id: planId, status: 'active', mode: 'complimentary', access_type: row.access_type, is_lifetime: row.is_lifetime, is_complimentary: 1, current_period_start: now, current_period_end: expDate, msg_limit: row.monthly_messages, bot_limit: row.max_assistants, page_limit: row.max_crawl_pages, token_limit: row.token_limit, spend_cap_usd: row.spend_cap_usd, updated_at: now });
                    if (orgMap[body.organizationId]) Object.assign(orgMap[body.organizationId], { plan_id: planId, account_type: 'complimentary' });
                }
                pushAdminNotif(db, { eventType: 'complimentary_grant', title: 'License Generated', message: `Generated ${masked} (${planId}).`, organizationId: body.organizationId || '', targetModule: 'licenses', severity: 'success' });
                writeDb(db);
                const { license_code_hash, ...safe } = row;
                return send(200, { ok: true, license: safe, oneTimeActivationCode: plainCode });
            }
            if (action === 'sa_license_update') {
                const lic = (db.saas_licenses || []).find(l => l.id === body.licenseId);
                if (!lic) return send(404, { ok: false, error: 'License not found' });
                const now = new Date().toISOString();
                const hist = JSON.parse(lic.history_json || '[]');
                if (body.status) {
                    lic.status = body.status;
                    hist.push({ event: `status_${body.status}`, at: now });
                    const sub = db.subscriptions.find(s => s.organization_id === lic.organization_id);
                    if (sub && (body.status === 'suspended' || body.status === 'active')) sub.status = body.status;
                }
                if (body.extendDays) {
                    lic.expiry_date = new Date(Math.max(Date.now(), new Date(lic.expiry_date || Date.now()).getTime()) + Number(body.extendDays) * 86400000).toISOString();
                    lic.is_lifetime = 0;
                    hist.push({ event: `extended_${body.extendDays}d`, at: now });
                }
                if (body.assignOrganizationId) { lic.organization_id = body.assignOrganizationId; lic.activated_at = now; hist.push({ event: `assigned_${body.assignOrganizationId}`, at: now }); }
                if (body.monthlyMessages) lic.monthly_messages = Number(body.monthlyMessages);
                if (body.spendCapUsd !== undefined) lic.spend_cap_usd = Number(body.spendCapUsd);
                lic.history_json = JSON.stringify(hist); lic.updated_at = now;
                writeDb(db);
                const { license_code_hash, ...safe } = lic;
                return send(200, { ok: true, license: safe });
            }
            if (action === 'sa_vouchers_list') return send(200, { ok: true, vouchers: db.saas_vouchers || [] });
            if (action === 'sa_voucher_create') {
                const code = String(body.code || `NOVA-${crypto.randomBytes(3).toString('hex')}-${crypto.randomBytes(2).toString('hex')}`).trim().toUpperCase();
                if ((db.saas_vouchers || []).find(v => v.code === code)) return send(409, { ok: false, error: 'Voucher code exists' });
                const vType = body.voucherType || 'complimentary_single';
                const row = { id: `vc_${crypto.randomBytes(4).toString('hex')}`, code, voucher_type: vType, plan_id: body.planId || 'business', access_type: body.accessType || 'complimentary_monthly', duration_days: Number(body.durationDays || 30), is_lifetime: body.isLifetime ? 1 : 0, discount_percent: Number(body.discountPercent || (vType === 'discount_100' ? 100 : 0)), discount_amount_usd: Number(body.discountAmountUsd || 0), max_redemptions: Number(body.maxRedemptions || (vType === 'complimentary_single' ? 1 : 25)), redemption_count: 0, target_org_id: body.targetOrgId || '', allowed_domain: normalizeHost(body.allowedDomain || ''), expires_at: body.expiresAt || '', entitlements_json: JSON.stringify(body.entitlements || {}), status: 'active', created_by: 'super_admin', created_at: new Date().toISOString() };
                db.saas_vouchers.unshift(row);
                writeDb(db);
                return send(200, { ok: true, voucher: row });
            }
            if (action === 'sa_voucher_toggle') {
                const v = (db.saas_vouchers || []).find(x => x.id === body.voucherId);
                if (!v) return send(404, { ok: false, error: 'Voucher not found' });
                v.status = v.status === 'active' ? 'disabled' : 'active';
                writeDb(db);
                return send(200, { ok: true, status: v.status });
            }
            if (action === 'sa_assistant_create') {
                const org = orgMap[body.organizationId];
                if (!org) return send(404, { ok: false, error: 'Org not found' });
                const now = new Date().toISOString();
                const asst = { id: `asst_${crypto.randomBytes(6).toString('hex')}`, organization_id: org.id, widget_id: `pub_nv_${crypto.randomBytes(8).toString('hex')}`, name: body.name || `${org.name} AI Assistant`, website_url: body.websiteUrl || '', primary_domain: normalizeHost(body.websiteUrl || org.primary_domain || ''), domain_verified: 0, status: 'sandbox', onboarding_step: 2, business_profile_json: '{}', created_at: now, updated_at: now };
                const theme = { ...defaultTheme(), ...(body.theme || {}) };
                const behavior = { assistantName: asst.name, welcomeMessage: `Hi! Welcome to **${asst.name}**. How can I help?`, suggestedQuestions: ['What do you offer?', 'How does pricing work?'], enableLeadCapture: true, enableHumanHandoff: true };
                db.ai_assistants.push(asst);
                db.assistant_configurations.push({ assistant_id: asst.id, theme_json: JSON.stringify(theme), behavior_json: JSON.stringify(behavior), system_instructions: body.systemInstructions || '', branding_enabled: 1, updated_at: now });
                writeDb(db);
                return send(200, { ok: true, assistant: asst, theme, behavior });
            }
            if (action === 'sa_research_start') {
                const asst = db.ai_assistants.find(a => a.id === body.assistantId);
                if (!asst) return send(404, { ok: false, error: 'Assistant not found' });
                const urlStr = body.url || asst.website_url;
                const maxP = Math.min(Number(body.maxPages || 10), asst.domain_verified || body.sandboxPreview ? 20 : 3);
                const r = await crawlAssistantSite(db, asst, urlStr, maxP);
                if (!r.ok) return send(422, { ok: false, error: r.error || 'Research fetch failed' });
                if (orgMap[asst.organization_id] && r.businessProfile?.industry) orgMap[asst.organization_id].detected_industry = r.businessProfile.industry;
                writeDb(db);
                return send(200, r);
            }
            if (action === 'sa_assistant_one_click_setup') {
                const org = orgMap[body.organizationId];
                if (!org) return send(404, { ok: false, error: 'Customer org not found' });
                let siteUrl = String(body.websiteUrl || body.url || '').trim();
                if (!siteUrl) return send(400, { ok: false, error: 'Website URL required' });
                if (!/^https?:\/\//i.test(siteUrl)) siteUrl = 'https://' + siteUrl;
                const domain = normalizeHost(siteUrl);
                const now = new Date().toISOString();
                let asst = body.assistantId ? db.ai_assistants.find(a => a.id === body.assistantId) : null;
                if (!asst) {
                    asst = { id: `asst_${crypto.randomBytes(6).toString('hex')}`, organization_id: org.id, widget_id: `pub_nv_${crypto.randomBytes(8).toString('hex')}`, name: body.name || `${org.name} AI`, website_url: siteUrl, primary_domain: domain, domain_verified: 0, status: 'sandbox', onboarding_step: 2, business_profile_json: '{}', created_at: now, updated_at: now };
                    db.ai_assistants.push(asst);
                    db.assistant_configurations.push({ assistant_id: asst.id, theme_json: JSON.stringify(defaultTheme()), behavior_json: JSON.stringify({ assistantName: asst.name, enableLeadCapture: true, enableHumanHandoff: true }), system_instructions: '', branding_enabled: 1, updated_at: now });
                } else { asst.website_url = siteUrl; asst.primary_domain = domain; }
                if (body.extraNotes) indexDoc(db, asst.id, 'instruction', 'Owner Instructions', body.extraNotes, siteUrl);
                const sub = db.subscriptions.find(s => s.organization_id === org.id);
                const crawlResult = await crawlAssistantSite(db, asst, siteUrl, Math.min(Number(body.maxPages || 15), sub?.page_limit || 15));
                const cfg = db.assistant_configurations.find(c => c.assistant_id === asst.id);
                const branded = buildBrandedRobot(crawlResult.businessProfile || {}, asst, JSON.parse(cfg.theme_json || '{}'), JSON.parse(cfg.behavior_json || '{}'));
                cfg.theme_json = JSON.stringify(branded.theme); cfg.behavior_json = JSON.stringify(branded.behavior);
                cfg.system_instructions = [body.extraNotes || '', branded.safetyInstruction || ''].filter(Boolean).join('\n');
                cfg.updated_at = new Date().toISOString();
                if (orgMap[org.id] && crawlResult.businessProfile?.industry) orgMap[org.id].detected_industry = crawlResult.businessProfile.industry;
                const readiness = evaluateReadiness(db, asst, sub);
                asst.onboarding_step = readiness.readyLive ? 12 : (readiness.readyForInstall ? 8 : (crawlResult.ok ? 4 : 2));
                writeDb(db);
                return send(200, { ok: true, assistant: asst, crawlResult, businessProfile: crawlResult.businessProfile || {}, structuredProducts: crawlResult.structuredProducts || [], theme: branded.theme, behavior: branded.behavior, readiness, recommendedPlatform: recommendPlatformKey(readiness.platform), installCatalog: buildInstallCatalog(asst, body.embedOrigin || 'https://digitalsnova.com') });
            }
            if (action === 'sa_assistant_save_config') {
                const asst = db.ai_assistants.find(a => a.id === body.assistantId);
                if (!asst) return send(404, { ok: false, error: 'Assistant not found' });
                if (body.status === 'active' && !asst.domain_verified && asst.primary_domain) return send(403, { ok: false, error: 'Domain verification required' });
                if (body.status) asst.status = body.status;
                if (body.name) asst.name = body.name;
                const cfg = db.assistant_configurations.find(c => c.assistant_id === asst.id);
                const curT = { ...defaultTheme(), ...JSON.parse(cfg.theme_json || '{}'), ...(body.theme || {}) };
                const curB = { ...JSON.parse(cfg.behavior_json || '{}'), ...(body.behavior || {}) };
                cfg.theme_json = JSON.stringify(curT); cfg.behavior_json = JSON.stringify(curB); cfg.updated_at = new Date().toISOString();
                asst.updated_at = cfg.updated_at;
                writeDb(db);
                return send(200, { ok: true, assistant: asst, theme: curT, behavior: curB });
            }
            if (action === 'sa_widget_code') {
                const asst = db.ai_assistants.find(a => a.id === (urlObj.searchParams.get('assistantId') || body.assistantId));
                if (!asst) return send(404, { ok: false, error: 'Assistant not found' });
                const cfg = db.assistant_configurations.find(c => c.assistant_id === asst.id) || {};
                const inst = db.widget_installations.find(i => i.assistant_id === asst.id);
                const sub = db.subscriptions.find(s => s.organization_id === asst.organization_id);
                const readiness = evaluateReadiness(db, asst, sub);
                const host = urlObj.searchParams.get('embedOrigin') || 'https://digitalsnova.com';
                const cat = buildInstallCatalog(asst, host);
                return send(200, {
                    ok: true, assistantId: asst.id, assistantName: asst.name, widgetId: asst.widget_id,
                    primaryDomain: asst.primary_domain, domainVerified: Boolean(asst.domain_verified),
                    status: asst.status, configVersion: crypto.createHash('sha256').update(String(cfg.updated_at || asst.updated_at || '')).digest('hex').slice(0, 10),
                    installationStatus: readiness.installationState, installedDomain: inst?.installed_domain || '', lastHeartbeat: inst?.last_ping_at || '',
                    recommendedPlatform: recommendPlatformKey(readiness.platform), readiness, installCatalog: cat,
                    embedScript: cat.universalScript, wordpressShortcode: cat.wpShortcode, wordpressPluginUrl: '/downloads/digitalsnova-nova-ai.zip',
                    instructions: { html: cat.universalScript, wordpress: cat.wpShortcode, shopify: cat.shopifySnippet, react_nextjs: cat.nextjsCode, webflow_wix: cat.universalScript }
                });
            }
            if (action === 'sa_install_kit_download') {
                const asst = db.ai_assistants.find(a => a.id === (urlObj.searchParams.get('assistantId') || body.assistantId));
                if (!asst) return send(404, { ok: false, error: 'Assistant not found' });
                const plat = String(urlObj.searchParams.get('platform') || 'html').toLowerCase().replace(/[^a-z]/g, '');
                const mode = String(urlObj.searchParams.get('mode') || 'package');
                const origin = urlObj.searchParams.get('embedOrigin') || 'https://digitalsnova.com';
                const cat = buildInstallCatalog(asst, origin);
                const ho = buildDeveloperHandoff(asst, plat, origin);
                const slug = String(asst.primary_domain || asst.name || 'assistant').toLowerCase().replace(/[^a-z0-9-]+/g, '-').replace(/^-|-$/g, '') || 'assistant';
                if (mode === 'kit' || plat === 'wordpress' || plat === 'woocommerce') {
                    const files = (plat === 'wordpress' || plat === 'woocommerce')
                        ? [{ name: 'digitalsnova-nova-ai/digitalsnova-nova-ai.php', content: buildWpPluginPhp(asst.widget_id, asst.name, asst.website_url) }, { name: 'digitalsnova-nova-ai/readme.txt', content: ho.body }]
                        : [{ name: 'README.txt', content: ho.body }, { name: plat === 'shopify' ? 'digitalsnova-shopify-snippet.liquid' : (plat === 'react' ? 'NovaAssistant.jsx' : (plat === 'nextjs' ? 'NovaAssistant.tsx' : 'nova-widget-example.html')), content: plat === 'shopify' ? cat.shopifySnippet : (plat === 'react' ? cat.reactCode : (plat === 'nextjs' ? cat.nextjsCode : cat.htmlExample)) }];
                    if (mode === 'kit') files.push({ name: 'INSTALLATION-BRIEF.txt', content: ho.body });
                    const buf = buildZipBuffer(files);
                    res.writeHead(200, { 'Content-Type': 'application/zip', 'Content-Disposition': `attachment; filename="${plat === 'wordpress' || plat === 'woocommerce' ? `digitalsnova-nova-ai-${slug}.zip` : `nova-ai-${plat}-kit-${slug}.zip`}"` });
                    return res.end(buf);
                }
                const single = { shopify: ['digitalsnova-shopify-snippet.liquid', cat.shopifySnippet], react: ['NovaAssistant.jsx', cat.reactCode], nextjs: ['NovaAssistant.tsx', cat.nextjsCode], html: ['nova-widget-example.html', cat.htmlExample] }[plat] || ['nova-widget-example.html', cat.htmlExample];
                res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8', 'Content-Disposition': `attachment; filename="${single[0]}"` });
                return res.end(single[1]);
            }
            if (action === 'sa_support_enter') {
                const org = orgMap[body.organizationId];
                const owner = db.ai_users.find(u => u.organization_id === body.organizationId);
                if (!org || !owner) return send(404, { ok: false, error: 'Org not found' });
                const now = new Date().toISOString();
                const mins = Math.max(5, Math.min(120, Number(body.durationMinutes || 30)));
                const exp = new Date(Date.now() + mins * 60000).toISOString();
                const supId = `sup_${crypto.randomBytes(5).toString('hex')}`;
                const readOnly = body.readOnly === undefined ? true : Boolean(body.readOnly);
                const supToken = signTok('NOVA_SAAS', { uid: owner.id, orgId: org.id, role: owner.role, supId, supAdmin: 'Super Admin', readOnly, exp: Math.floor(Date.now() / 1000) + mins * 60 });
                db.sa_support_sessions.unshift({ id: supId, admin_uid: 'super_admin', admin_name: 'Super Admin', organization_id: org.id, reason: body.reason || 'Workspace inspection', read_only: readOnly ? 1 : 0, token_hash: crypto.createHash('sha256').update(supToken).digest('hex'), expires_at: exp, ended_at: '', created_at: now });
                db.action_audit_logs.unshift({ id: `aud_${crypto.randomBytes(5).toString('hex')}`, organization_id: org.id, actor_id: 'super_admin', event_type: 'sa.support_enter', target: org.id, status: 'ok', detail_json: JSON.stringify({ reason: body.reason || '', readOnly }), created_at: now });
                writeDb(db);
                return send(200, { ok: true, sessionId: supId, supportToken: supToken, studioUrl: `/nova-ai/studio/?supportToken=${encodeURIComponent(supToken)}`, organizationName: org.name, readOnly, expiresAt: exp });
            }
            if (action === 'sa_support_exit') {
                const s = (db.sa_support_sessions || []).find(x => x.id === body.sessionId);
                if (s) s.ended_at = new Date().toISOString();
                writeDb(db);
                return send(200, { ok: true });
            }
            if (action === 'sa_support_sessions') {
                return send(200, { ok: true, sessions: (db.sa_support_sessions || []).map(({ token_hash, ...s }) => ({ ...s, organizationName: orgMap[s.organization_id]?.name || s.organization_id })) });
            }
            if (action === 'sa_purchases_list' || action === 'sa_invoices_list') {
                const rows = db.billing_invoices.map(i => ({ ...i, organizationName: orgMap[i.organization_id]?.name || i.organization_id }))
                    .filter(r => (!searchQ || JSON.stringify(r).toLowerCase().includes(searchQ)));
                return send(200, { ok: true, invoices: rows, purchases: rows });
            }
            if (action === 'sa_invoice_refund') {
                const inv = db.billing_invoices.find(i => i.id === body.invoiceId);
                if (!inv) return send(404, { ok: false, error: 'Invoice not found' });
                inv.status = 'refunded';
                db.financial_transactions.push({ id: `txn_${crypto.randomBytes(4).toString('hex')}`, organization_id: inv.organization_id, invoice_id: inv.id, type: 'refund', payment_method: 'refund', amount_usd: Number(inv.amount_usd || 0), currency: 'USD', status: 'refunded', mode: inv.mode || 'sandbox', reference: `REFUND-${inv.id}`, created_at: new Date().toISOString() });
                writeDb(db);
                return send(200, { ok: true });
            }
            if (action === 'sa_transactions_list') {
                const rows = db.financial_transactions.map(t => ({ ...t, organizationName: orgMap[t.organization_id]?.name || t.organization_id }))
                    .filter(r => !searchQ || JSON.stringify(r).toLowerCase().includes(searchQ));
                return send(200, { ok: true, transactions: rows });
            }
            if (action === 'sa_revenue_report') {
                return send(200, { ok: true, report: computeCommercialMetrics(db, { from, to }) });
            }
            if (action === 'sa_assistants_list') {
                const rows = db.ai_assistants.map(a => ({ ...a, organizationName: orgMap[a.organization_id]?.name || a.organization_id, lastCrawlStatus: 'completed', pagesIndexed: db.website_sources.filter(s => s.assistant_id === a.id).length }))
                    .filter(r => !searchQ || JSON.stringify(r).toLowerCase().includes(searchQ));
                return send(200, { ok: true, assistants: rows, crawlJobs: db.crawl_jobs });
            }
            if (action === 'sa_installations_list') {
                const asstMap = Object.fromEntries(db.ai_assistants.map(a => [a.id, a]));
                const rows = db.widget_installations.map(i => {
                    const a = asstMap[i.assistant_id] || {};
                    let diag = {}; try { diag = JSON.parse(i.diagnostics_json || '{}'); } catch {}
                    return { ...i, assistantName: a.name || i.assistant_id, widgetId: a.widget_id || '', organizationName: orgMap[a.organization_id]?.name || '', domainVerified: a.domain_verified || 0, diagnostics: diag };
                });
                return send(200, { ok: true, installations: rows, verifiedDomains: db.verified_domains });
            }
            if (action === 'sa_usage_costs') {
                const cm = computeCommercialMetrics(db, { from, to });
                const byOrgMap = {};
                for (const e of db.usage_events) {
                    if (!byOrgMap[e.organization_id]) byOrgMap[e.organization_id] = { organizationId: e.organization_id, organizationName: orgMap[e.organization_id]?.name || e.organization_id, messages: 0, tokensIn: 0, tokensOut: 0, costUsd: 0 };
                    byOrgMap[e.organization_id].messages += Number(e.messages_delta || 0);
                    byOrgMap[e.organization_id].tokensIn += Number(e.tokens_in || 0);
                    byOrgMap[e.organization_id].tokensOut += Number(e.tokens_out || 0);
                    byOrgMap[e.organization_id].costUsd += Number(e.cost_usd || 0);
                }
                return send(200, { ok: true, usageByOrg: Object.values(byOrgMap), operatingExpenses: db.operating_expenses, summary: cm });
            }
            if (action === 'sa_expense_add') {
                const amt = Number(body.amountUsd || 0);
                if (!body.title || amt <= 0) return send(400, { ok: false, error: 'Title and positive amount required' });
                const row = { id: `exp_${crypto.randomBytes(4).toString('hex')}`, title: body.title, category: body.category || 'infrastructure', amount_usd: Math.round(amt * 100) / 100, month_key: new Date().toISOString().slice(0, 7), notes: body.notes || '', created_by: 'super_admin', created_at: new Date().toISOString() };
                db.operating_expenses.unshift(row);
                writeDb(db);
                return send(200, { ok: true, expense: row });
            }
            if (action === 'sa_expense_delete') {
                db.operating_expenses = db.operating_expenses.filter(e => e.id !== body.expenseId);
                writeDb(db);
                return send(200, { ok: true });
            }
            if (action === 'sa_manual_payments_list') {
                const rows = db.manual_payment_claims.map(c => ({ ...c, organizationName: orgMap[c.organization_id]?.name || c.organization_id }));
                return send(200, { ok: true, claims: rows });
            }
            if (action === 'sa_manual_payment_verify') {
                const claim = db.manual_payment_claims.find(c => c.id === body.claimId);
                if (!claim) return send(404, { ok: false, error: 'Claim not found' });
                if (claim.status !== 'pending') return send(409, { ok: false, error: 'Already reviewed' });
                const decision = body.decision === 'rejected' ? 'rejected' : 'verified';
                const now = new Date().toISOString();
                claim.status = decision; claim.reviewed_by = 'super_admin'; claim.review_note = body.note || ''; claim.reviewed_at = now;
                if (decision === 'verified') {
                    const pl = db.saasSettings.plans[claim.plan_id] || db.saasSettings.plans.starter;
                    const sub = db.subscriptions.find(s => s.organization_id === claim.organization_id);
                    if (sub) {
                        Object.assign(sub, { plan_id: claim.plan_id, billing_cycle: claim.billing_cycle || 'monthly', status: 'active', mode: 'manual_verified', current_period_start: now, current_period_end: new Date(Date.now() + ((claim.billing_cycle === 'annual' ? 365 : 30) * 86400000)).toISOString(), msg_limit: pl.monthlyMessages, bot_limit: pl.maxAssistants, page_limit: pl.maxCrawlPages, kb_mb_limit: pl.kbLimitMb, updated_at: now });
                    }
                    if (orgMap[claim.organization_id]) orgMap[claim.organization_id].plan_id = claim.plan_id;
                    const invId = `inv_${crypto.randomBytes(4).toString('hex')}`;
                    db.billing_invoices.unshift({ id: invId, organization_id: claim.organization_id, subscription_id: sub?.id || '', plan_id: claim.plan_id, amount_usd: Number(claim.amount_usd), currency: 'USD', status: 'paid', mode: 'manual_verified', stripe_event_id: `manual_${claim.reference_id}`, created_at: now });
                    db.financial_transactions.unshift({ id: `txn_${crypto.randomBytes(4).toString('hex')}`, organization_id: claim.organization_id, subscription_id: sub?.id || '', invoice_id: invId, type: 'manual_payment', payment_method: claim.payment_method, amount_usd: Number(claim.amount_usd), currency: 'USD', status: 'paid', mode: 'manual_verified', reference: claim.reference_id, created_at: now });
                    pushAdminNotif(db, { eventType: 'verified_purchase', title: 'Manual Payment Verified', message: `Verified ${claim.payment_method} ref #${claim.reference_id} ($${claim.amount_usd}).`, organizationId: claim.organization_id, targetModule: 'invoices', severity: 'success' });
                }
                writeDb(db);
                return send(200, { ok: true, decision });
            }
            if (action === 'sa_notifications_list') {
                return send(200, { ok: true, notifications: db.admin_notifications, unreadCount: db.admin_notifications.filter(n => Number(n.is_read || 0) === 0).length });
            }
            if (action === 'sa_notifications_read') {
                db.admin_notifications.forEach(n => { if (body.all || n.id === body.notificationId) n.is_read = 1; });
                writeDb(db);
                return send(200, { ok: true });
            }
            if (action === 'sa_support_list') {
                const rows = db.support_tickets.map(t => ({ ...t, organizationName: orgMap[t.organization_id]?.name || t.organization_id }));
                return send(200, { ok: true, tickets: rows });
            }
            if (action === 'sa_support_update') {
                const t = db.support_tickets.find(x => x.id === body.ticketId);
                if (t) { t.status = body.status || 'resolved'; t.admin_reply = body.adminReply || ''; t.updated_at = new Date().toISOString(); }
                writeDb(db);
                return send(200, { ok: true });
            }
            if (action === 'sa_audit_logs') {
                return send(200, { ok: true, logs: db.action_audit_logs });
            }
            if (action === 'sa_export_csv') {
                const expType = urlObj.searchParams.get('type') || 'invoices';
                const tableMap = {
                    customers: 'ai_organizations',
                    subscriptions: 'subscriptions',
                    transactions: 'financial_transactions',
                    purchases: 'billing_invoices',
                    invoices: 'billing_invoices',
                    expenses: 'operating_expenses',
                    assistants: 'ai_assistants'
                };
                const rows = db[tableMap[expType] || 'billing_invoices'] || [];
                const csvEsc = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;
                let csv = 'empty\r\n';
                if (rows.length) {
                    const cols = Object.keys(rows[0]);
                    csv = cols.map(csvEsc).join(',') + '\r\n' + rows.map(r => cols.map(c => csvEsc(r[c])).join(',')).join('\r\n') + '\r\n';
                }
                res.writeHead(200, { 'Content-Type': 'text/csv; charset=utf-8', 'Content-Disposition': `attachment; filename="nova_saas_${expType}.csv"` });
                return res.end(csv);
            }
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
            const safeU = { id: auth.user.id, email: auth.user.email, username: auth.user.username || '', name: auth.user.name, role: auth.user.role, emailVerified: Boolean(auth.user.email_verified), mustChangePassword: Boolean(auth.user.must_change_password) };
            return send(200, {
                ok: true, user: safeU, organization: auth.org, subscription: sub,
                usage: { month: new Date().toISOString().slice(0, 7), messages: usedMsgs },
                assistants: db.ai_assistants.filter(a => a.organization_id === auth.org.id),
                licenses: (db.saas_licenses || []).filter(l => l.organization_id === auth.org.id).map(({ license_code_hash, ...r }) => r),
                team: db.team_members.filter(m => m.organization_id === auth.org.id),
                supportMode: auth.isSupportMode ? { active: true, adminName: auth.supportSession?.admin_name || 'Super Admin', readOnly: Boolean(auth.supportSession?.read_only), expiresAt: auth.supportSession?.expires_at || '' } : null
            });
        }
        if (auth.isSupportMode && auth.supportSession?.read_only && req.method === 'POST' && !body.confirmSupportWrite) {
            return send(403, { ok: false, error: 'Support mode is read-only. Confirm modifications explicitly.', supportReadOnly: true });
        }
        if (action === 'account_change_password') {
            const newPass = String(body.newPassword || '');
            if (newPass.length < 8) return send(400, { ok: false, error: 'Password >= 8 chars required' });
            if (!auth.user.must_change_password && !verifyPassword(body.currentPassword || '', auth.user.password_hash)) return send(403, { ok: false, error: 'Current password mismatch' });
            auth.user.password_hash = hashPassword(newPass);
            auth.user.must_change_password = 0;
            auth.user.token_version = Number(auth.user.token_version || 1) + 1;
            writeDb(db);
            const tok = signTok('NOVA_SAAS', { uid: auth.user.id, orgId: auth.org.id, role: auth.user.role, tv: auth.user.token_version, exp: Math.floor(Date.now() / 1000) + 604800 });
            return send(200, { ok: true, token: tok, mustChangePassword: false });
        }
        if (action === 'billing_redeem_code') {
            const rawCode = String(body.code || '').trim().toUpperCase();
            if (!rawCode) return send(400, { ok: false, error: 'Activation or voucher code required' });
            const now = new Date().toISOString();
            const codeHash = crypto.createHash('sha256').update(rawCode).digest('hex');
            const lic = (db.saas_licenses || []).find(l => l.license_code_hash === codeHash);
            if (lic) {
                if (lic.status !== 'active') return send(403, { ok: false, error: 'License suspended or revoked' });
                if (!lic.is_lifetime && lic.expiry_date && lic.expiry_date < now) return send(403, { ok: false, error: 'License expired' });
                if (lic.organization_id && lic.organization_id !== auth.org.id) return send(403, { ok: false, error: 'License assigned to another organization' });
                if (lic.activated_at && lic.organization_id === auth.org.id) return send(409, { ok: false, error: 'License already activated' });
                lic.organization_id = auth.org.id; lic.user_id = auth.user.id; lic.activated_at = now; lic.updated_at = now;
                const sub = db.subscriptions.find(s => s.organization_id === auth.org.id);
                if (sub) Object.assign(sub, { plan_id: lic.plan_id, status: 'active', mode: 'complimentary', access_type: lic.access_type || 'complimentary_lifetime', is_lifetime: lic.is_lifetime, is_complimentary: 1, current_period_start: now, current_period_end: lic.is_lifetime ? '2099-12-31T23:59:59+00:00' : (lic.expiry_date || now), msg_limit: lic.monthly_messages, bot_limit: lic.max_assistants, page_limit: lic.max_crawl_pages, token_limit: lic.token_limit, spend_cap_usd: lic.spend_cap_usd, updated_at: now });
                Object.assign(auth.org, { plan_id: lic.plan_id, account_type: 'complimentary' });
                pushAdminNotif(db, { eventType: 'license_redeemed', title: 'License Redeemed', message: `${auth.org.name} activated ${lic.masked_code}.`, organizationId: auth.org.id, targetModule: 'licenses', severity: 'success' });
                writeDb(db);
                return send(200, { ok: true, redeemedType: 'license', planId: lic.plan_id, subscription: sub });
            }
            const v = (db.saas_vouchers || []).find(x => x.code === rawCode);
            if (!v || v.status !== 'active') return send(404, { ok: false, error: 'Invalid or inactive voucher' });
            if (v.expires_at && v.expires_at < now) return send(403, { ok: false, error: 'Voucher expired' });
            if (v.redemption_count >= v.max_redemptions) return send(409, { ok: false, error: 'Voucher redemption limit reached' });
            if (v.target_org_id && v.target_org_id !== auth.org.id) return send(403, { ok: false, error: 'Restricted to another account' });
            if ((db.voucher_redemptions || []).find(r => r.voucher_id === v.id && r.organization_id === auth.org.id)) return send(409, { ok: false, error: 'Already redeemed by workspace' });
            v.redemption_count++;
            if (v.redemption_count >= v.max_redemptions) v.status = 'exhausted';
            db.voucher_redemptions.push({ id: `vr_${crypto.randomBytes(4).toString('hex')}`, voucher_id: v.id, organization_id: auth.org.id, user_id: auth.user.id, code: rawCode, redeemed_at: now });
            const pl = db.saasSettings.plans[v.plan_id] || db.saasSettings.plans.business;
            const sub = db.subscriptions.find(s => s.organization_id === auth.org.id);
            const isFullFree = ['complimentary_single', 'discount_100', 'partner_code', 'custom_activation'].includes(v.voucher_type) || Number(v.discount_percent) >= 100;
            if (sub) Object.assign(sub, { plan_id: v.plan_id, status: 'active', mode: isFullFree ? 'complimentary' : 'voucher', access_type: v.access_type || 'complimentary_monthly', is_lifetime: v.is_lifetime ? 1 : 0, is_complimentary: isFullFree ? 1 : 0, current_period_start: now, current_period_end: v.is_lifetime ? '2099-12-31T23:59:59+00:00' : new Date(Date.now() + Number(v.duration_days || 30) * 86400000).toISOString(), msg_limit: pl.monthlyMessages, bot_limit: pl.maxAssistants, page_limit: pl.maxCrawlPages, updated_at: now });
            Object.assign(auth.org, { plan_id: v.plan_id, account_type: isFullFree ? 'complimentary' : 'paid' });
            writeDb(db);
            return send(200, { ok: true, redeemedType: 'voucher', voucherType: v.voucher_type, planId: v.plan_id, subscription: sub });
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
            const sub = db.subscriptions.find(s => s.organization_id === auth.org.id);
            const readiness = evaluateReadiness(db, asst, sub);
            const host = urlObj.searchParams.get('embedOrigin') || 'https://digitalsnova.com';
            return send(200, {
                ok: true, assistant: asst, configuration: db.assistant_configurations.find(c => c.assistant_id === aid),
                verifiedDomains: db.verified_domains.filter(d => d.assistant_id === aid),
                sources: db.website_sources.filter(s => s.assistant_id === aid),
                crawlJobs: db.crawl_jobs.filter(j => j.assistant_id === aid),
                documents: db.knowledge_documents.filter(d => d.assistant_id === aid),
                installations: db.widget_installations.filter(i => i.assistant_id === aid),
                structuredProducts: (db.structured_products || []).filter(p => p.assistant_id === aid),
                readiness, recommendedPlatform: recommendPlatformKey(readiness.platform), installCatalog: buildInstallCatalog(asst, host)
            });
        }

        if (action === 'assistant_one_click_setup') {
            let siteUrl = String(body.websiteUrl || body.url || '').trim();
            if (!siteUrl) return send(400, { ok: false, error: 'Website URL required' });
            if (!/^https?:\/\//i.test(siteUrl)) siteUrl = 'https://' + siteUrl;
            const domain = normalizeHost(siteUrl);
            const now = new Date().toISOString();
            const sub = db.subscriptions.find(s => s.organization_id === auth.org.id);
            let asst = body.assistantId ? db.ai_assistants.find(a => a.id === body.assistantId && a.organization_id === auth.org.id) : null;
            if (!asst && !body.createNew) {
                const orgAssts = db.ai_assistants.filter(a => a.organization_id === auth.org.id);
                asst = orgAssts.find(a => normalizeHost(a.primary_domain || a.website_url) === domain)
                    || (orgAssts.length >= (sub?.bot_limit || 1) && orgAssts.length === 1 ? orgAssts[0] : null);
            }
            if (!asst) {
                const count = db.ai_assistants.filter(a => a.organization_id === auth.org.id).length;
                if (count >= (sub?.bot_limit || 1)) return send(402, { ok: false, error: `Plan limit (${sub.bot_limit} assistant max) reached` });
                const nm = body.name || body.assistantName || `${domain.split('.')[0]} AI`;
                asst = { id: `asst_${crypto.randomBytes(6).toString('hex')}`, organization_id: auth.org.id, widget_id: `pub_nv_${crypto.randomBytes(8).toString('hex')}`, name: nm, website_url: siteUrl, primary_domain: domain, domain_verified: 0, status: 'sandbox', onboarding_step: 2, business_profile_json: '{}', created_at: now, updated_at: now };
                db.ai_assistants.push(asst);
                db.assistant_configurations.push({ assistant_id: asst.id, theme_json: JSON.stringify(defaultTheme()), behavior_json: JSON.stringify({ assistantName: nm, enableLeadCapture: true, enableHumanHandoff: true }), system_instructions: '', branding_enabled: 1, updated_at: now });
            } else { asst.website_url = siteUrl; asst.primary_domain = domain; }
            if (body.extraNotes) indexDoc(db, asst.id, 'instruction', 'Business Owner Instructions', body.extraNotes, siteUrl);
            const crawlResult = await crawlAssistantSite(db, asst, siteUrl, Math.min(sub?.page_limit || 15, Number(body.maxPages || 15)));
            const cfg = db.assistant_configurations.find(c => c.assistant_id === asst.id);
            const branded = buildBrandedRobot(crawlResult.businessProfile || {}, asst, JSON.parse(cfg.theme_json || '{}'), JSON.parse(cfg.behavior_json || '{}'));
            cfg.theme_json = JSON.stringify(branded.theme); cfg.behavior_json = JSON.stringify(branded.behavior);
            cfg.system_instructions = [body.extraNotes || '', branded.safetyInstruction || ''].filter(Boolean).join('\n');
            cfg.updated_at = new Date().toISOString();
            if (crawlResult.businessProfile?.industry) auth.org.detected_industry = crawlResult.businessProfile.industry;
            const readiness = evaluateReadiness(db, asst, sub);
            asst.onboarding_step = readiness.readyLive ? 12 : (readiness.readyForInstall ? 8 : (crawlResult.ok ? 4 : 2));
            writeDb(db);
            return send(200, {
                ok: true, assistant: asst, crawlResult, businessProfile: crawlResult.businessProfile || {},
                structuredProducts: crawlResult.structuredProducts || [], theme: branded.theme, behavior: branded.behavior,
                readiness, recommendedPlatform: recommendPlatformKey(readiness.platform),
                installCatalog: buildInstallCatalog(asst, body.embedOrigin || 'https://digitalsnova.com')
            });
        }

        if (action === 'install_kit_data') {
            const aid = urlObj.searchParams.get('assistantId') || body.assistantId;
            const asst = db.ai_assistants.find(a => a.id === aid && a.organization_id === auth.org.id);
            if (!asst) return send(404, { ok: false, error: 'Assistant not found' });
            const sub = db.subscriptions.find(s => s.organization_id === auth.org.id);
            const readiness = evaluateReadiness(db, asst, sub);
            const recPlat = recommendPlatformKey(readiness.platform);
            const selPlat = urlObj.searchParams.get('platform') || recPlat;
            const origin = urlObj.searchParams.get('embedOrigin') || 'https://digitalsnova.com';
            return send(200, { ok: true, recommendedPlatform: recPlat, readiness, installCatalog: buildInstallCatalog(asst, origin), developerHandoff: buildDeveloperHandoff(asst, selPlat, origin) });
        }

        if (action === 'install_developer_handoff') {
            const aid = urlObj.searchParams.get('assistantId') || body.assistantId;
            const asst = db.ai_assistants.find(a => a.id === aid && a.organization_id === auth.org.id);
            if (!asst) return send(404, { ok: false, error: 'Assistant not found' });
            return send(200, { ok: true, handoff: buildDeveloperHandoff(asst, body.platform || urlObj.searchParams.get('platform') || 'html', body.embedOrigin || 'https://digitalsnova.com') });
        }

        if (action === 'install_kit_download') {
            const aid = urlObj.searchParams.get('assistantId') || body.assistantId;
            const asst = db.ai_assistants.find(a => a.id === aid && a.organization_id === auth.org.id);
            if (!asst) return send(404, { ok: false, error: 'Assistant not found' });
            const plat = String(urlObj.searchParams.get('platform') || 'html').toLowerCase().replace(/[^a-z]/g, '');
            const mode = String(urlObj.searchParams.get('mode') || 'package');
            const origin = urlObj.searchParams.get('embedOrigin') || 'https://digitalsnova.com';
            const cat = buildInstallCatalog(asst, origin);
            const ho = buildDeveloperHandoff(asst, plat, origin);
            const slug = String(asst.primary_domain || asst.name || 'assistant').toLowerCase().replace(/[^a-z0-9-]+/g, '-').replace(/^-|-$/g, '') || 'assistant';
            if (mode === 'kit' || plat === 'wordpress' || plat === 'woocommerce') {
                const files = (plat === 'wordpress' || plat === 'woocommerce')
                    ? [{ name: 'digitalsnova-nova-ai/digitalsnova-nova-ai.php', content: buildWpPluginPhp(asst.widget_id, asst.name, asst.website_url) }, { name: 'digitalsnova-nova-ai/readme.txt', content: ho.body }]
                    : [{ name: 'README.txt', content: ho.body }, { name: plat === 'shopify' ? 'digitalsnova-shopify-snippet.liquid' : (plat === 'react' ? 'NovaAssistant.jsx' : (plat === 'nextjs' ? 'NovaAssistant.tsx' : 'nova-widget-example.html')), content: plat === 'shopify' ? cat.shopifySnippet : (plat === 'react' ? cat.reactCode : (plat === 'nextjs' ? cat.nextjsCode : cat.htmlExample)) }];
                if (mode === 'kit') files.push({ name: 'INSTALLATION-BRIEF.txt', content: ho.body });
                const buf = buildZipBuffer(files);
                res.writeHead(200, { 'Content-Type': 'application/zip', 'Content-Disposition': `attachment; filename="${plat === 'wordpress' || plat === 'woocommerce' ? `digitalsnova-nova-ai-${slug}.zip` : `nova-ai-${plat}-kit-${slug}.zip`}"` });
                return res.end(buf);
            }
            const single = { shopify: ['digitalsnova-shopify-snippet.liquid', cat.shopifySnippet], react: ['NovaAssistant.jsx', cat.reactCode], nextjs: ['NovaAssistant.tsx', cat.nextjsCode], html: ['nova-widget-example.html', cat.htmlExample] }[plat] || ['nova-widget-example.html', cat.htmlExample];
            res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8', 'Content-Disposition': `attachment; filename="${single[0]}"` });
            return res.end(single[1]);
        }

        if (action === 'preview_session') {
            const asst = db.ai_assistants.find(a => a.id === (urlObj.searchParams.get('assistantId') || body.assistantId) && a.organization_id === auth.org.id);
            if (!asst) return send(404, { ok: false, error: 'Assistant not found' });
            const cfg = db.assistant_configurations.find(c => c.assistant_id === asst.id) || {};
            const pubTheme = { ...defaultTheme(), ...(JSON.parse(cfg.theme_json || '{}') || {}) };
            let draftTheme = pubTheme;
            try {
                const dr = JSON.parse(cfg.draft_theme_json || '{}');
                if (dr && Object.keys(dr).length) draftTheme = { ...defaultTheme(), ...dr };
            } catch {}
            const previewToken = signTok('NOVA_PREVIEW', { wid: asst.widget_id, aid: asst.id, orgId: auth.org.id, exp: Math.floor(Date.now() / 1000) + 7200 });
            return send(200, { ok: true, previewToken, widgetId: asst.widget_id, assistantId: asst.id, publishedTheme: pubTheme, draftTheme });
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
            let pubTheme = { ...defaultTheme(), ...(JSON.parse(cfg.theme_json || '{}') || {}) };
            let draftTheme = pubTheme;
            try {
                const dr = JSON.parse(cfg.draft_theme_json || '{}');
                if (dr && Object.keys(dr).length) draftTheme = { ...defaultTheme(), ...dr };
            } catch {}
            const curB = JSON.parse(cfg.behavior_json || '{}');
            const saveMode = String(body.saveMode || 'publish').toLowerCase();
            const isDraftOnly = saveMode === 'draft';
            const san = (t) => {
                t.customLogoUrl = normalizeAssetUrl(t.customLogoUrl || '');
                t.robotSizePx = Number(t.robotSizePx) > 0 ? Math.max(48, Math.min(140, Math.round(Number(t.robotSizePx)))) : 0;
                t.bottomOffset = Number.isFinite(Number(t.bottomOffset)) ? Math.max(0, Math.min(180, Math.round(Number(t.bottomOffset)))) : 20;
                t.sideOffset = Number.isFinite(Number(t.sideOffset)) ? Math.max(0, Math.min(180, Math.round(Number(t.sideOffset)))) : 20;
                t.showLauncherGreeting = Boolean(t.showLauncherGreeting);
                return t;
            };
            if (saveMode === 'reset') {
                draftTheme = san(defaultTheme());
                if (body.publishReset) pubTheme = { ...draftTheme };
            } else if (body.theme) {
                const merged = san({ ...(isDraftOnly ? draftTheme : pubTheme), ...body.theme });
                draftTheme = merged;
                if (!isDraftOnly) pubTheme = merged;
            } else if (!isDraftOnly && body.publishDraft) {
                pubTheme = san({ ...draftTheme });
            }
            if (body.behavior) Object.assign(curB, body.behavior);
            if (body.systemInstructions !== undefined) {
                cfg.system_instructions = body.systemInstructions;
                if (body.systemInstructions.trim()) indexDoc(db, asst.id, 'instruction', 'Custom Instructions', body.systemInstructions);
            }
            cfg.draft_theme_json = JSON.stringify(draftTheme);
            if (!isDraftOnly) {
                cfg.theme_json = JSON.stringify(pubTheme);
                cfg.updated_at = new Date().toISOString();
            }
            cfg.behavior_json = JSON.stringify(curB);
            writeDb(db);
            return send(200, { ok: true, saveMode, assistant: asst, theme: isDraftOnly ? draftTheme : pubTheme, publishedTheme: pubTheme, draftTheme, behavior: curB });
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
            const sub = db.subscriptions.find(s => s.organization_id === auth.org.id);
            const maxP = Math.min(sub?.page_limit || 10, Number(body.maxPages || 10));
            const cr = await crawlAssistantSite(db, asst, startUrl, maxP);
            if (!cr.ok) {
                db.crawl_jobs.push({ id: `job_${crypto.randomBytes(5).toString('hex')}`, assistant_id: asst.id, status: 'failed', mode: 'http', pages_found: 0, pages_indexed: 0, error_message: cr.error || 'Fetch failed', started_at: new Date().toISOString(), finished_at: new Date().toISOString() });
                writeDb(db);
                return send(422, { ok: false, error: cr.error || 'Fetch failed' });
            }
            const job = { id: cr.jobId, assistant_id: asst.id, status: 'completed', mode: 'http', pages_found: cr.pagesIndexed, pages_indexed: cr.pagesIndexed, started_at: new Date().toISOString(), finished_at: new Date().toISOString() };
            db.crawl_jobs.push(job);
            const readiness = evaluateReadiness(db, asst, sub);
            if (asst.onboarding_step < 6) asst.onboarding_step = readiness.readyLive ? 12 : (readiness.readyForInstall ? 8 : 4);
            writeDb(db);
            return send(200, {
                ...cr,
                jobId: job.id,
                assistant: asst,
                readiness,
                documents: db.knowledge_documents.filter(d => d.assistant_id === asst.id),
                recommendedPlatform: recommendPlatformKey(readiness.platform),
                installCatalog: buildInstallCatalog(asst, body.embedOrigin || 'https://digitalsnova.com')
            });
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
        if (action === 'billing_manual_submit') {
            const pl = db.saasSettings.plans[body.planId];
            if (!pl || body.planId === 'trial') return send(400, { ok: false, error: 'Paid plan required for manual verification claim' });
            if (!body.referenceId) return send(400, { ok: false, error: 'Reference ID required' });
            const claim = {
                id: `mpc_${crypto.randomBytes(5).toString('hex')}`,
                organization_id: auth.org.id,
                user_id: auth.user.id,
                plan_id: body.planId,
                billing_cycle: body.billingCycle === 'annual' ? 'annual' : 'monthly',
                amount_usd: body.billingCycle === 'annual' ? Number(pl.annualPriceUsd || pl.priceUsd * 12) : Number(pl.priceUsd),
                amount_pkr: Number(body.amountPkr || 0),
                payment_method: body.paymentMethod || 'meezan_bank',
                reference_id: body.referenceId,
                proof_note: body.proofNote || '',
                status: 'pending',
                reviewed_by: '',
                review_note: '',
                reviewed_at: '',
                created_at: new Date().toISOString()
            };
            db.manual_payment_claims.unshift(claim);
            pushAdminNotif(db, { eventType: 'manual_payment_pending', title: 'Manual Payment Proof Submitted', message: `${auth.org.name} submitted ref #${claim.reference_id} ($${claim.amount_usd}). Pending admin review.`, organizationId: auth.org.id, targetModule: 'manual-payments', severity: 'warning' });
            writeDb(db);
            return send(200, { ok: true, claim });
        }
        if (action === 'support_ticket_create') {
            const t = { id: `tkt_${crypto.randomBytes(4).toString('hex')}`, organization_id: auth.org.id, user_email: auth.user.email, subject: body.subject || 'Support Request', message: body.message || '', priority: body.priority || 'normal', status: 'open', admin_reply: '', created_at: new Date().toISOString(), updated_at: new Date().toISOString() };
            db.support_tickets.unshift(t);
            pushAdminNotif(db, { eventType: 'support_ticket', title: 'New Support Ticket', message: `${auth.org.name}: ${t.subject}`, organizationId: auth.org.id, targetModule: 'support', severity: 'warning' });
            writeDb(db);
            return send(200, { ok: true, ticket: t });
        }
        if (action === 'support_tickets_list') return send(200, { ok: true, tickets: db.support_tickets.filter(t => t.organization_id === auth.org.id) });

        if (action === 'billing_checkout') {
            const pl = db.saasSettings.plans[body.planId];
            if (!pl) return send(400, { ok: false, error: 'Invalid plan' });
            const sub = db.subscriptions.find(s => s.organization_id === auth.org.id);
            const now = new Date().toISOString();
            Object.assign(sub, { plan_id: body.planId, status: 'active', mode: 'sandbox', msg_limit: pl.monthlyMessages, bot_limit: pl.maxAssistants, page_limit: pl.maxCrawlPages, kb_mb_limit: pl.kbLimitMb, updated_at: now });
            auth.org.plan_id = body.planId;
            const inv = { id: `inv_${crypto.randomBytes(4).toString('hex')}`, organization_id: auth.org.id, subscription_id: sub.id, plan_id: body.planId, amount_usd: pl.priceUsd, currency: 'USD', status: 'paid', mode: 'sandbox', created_at: now };
            db.billing_invoices.push(inv);
            db.financial_transactions.push({ id: `txn_${crypto.randomBytes(4).toString('hex')}`, organization_id: auth.org.id, subscription_id: sub.id, invoice_id: inv.id, type: 'sandbox_test', payment_method: 'sandbox_card', amount_usd: pl.priceUsd, currency: 'USD', status: 'paid', mode: 'sandbox', reference: inv.id, created_at: now });
            pushAdminNotif(db, { eventType: 'sandbox_purchase', title: 'Sandbox Checkout Simulated', message: `${auth.org.name} tested ${pl.name} ($${pl.priceUsd}) in sandbox.`, organizationId: auth.org.id, targetModule: 'subscriptions', severity: 'info' });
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
