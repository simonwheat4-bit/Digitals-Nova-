/**
 * NOVA AI Isolated Headless JS-Rendering Crawl Worker
 * Runs separately from shared PHP hosting; authenticates requests via X-Nova-Worker-Signature HMAC-SHA256.
 * Strict SSRF protection: validates DNS IPs before opening & aborts subrequests to private/admin/checkout targets.
 */
import http from 'http';
import crypto from 'crypto';
import dns from 'dns/promises';
import net from 'net';
import puppeteer from 'puppeteer-core';

const PORT = Number(process.env.NOVA_WORKER_PORT || 8788);
const SECRET = process.env.NOVA_JS_WORKER_SECRET || 'nova_worker_dev_secret';
const CHROME_PATH = process.env.CHROME_PATH || 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

function isPrivateIp(ip) {
    if (!net.isIP(ip)) return true;
    if (ip === '::1' || ip.startsWith('fc') || ip.startsWith('fd') || ip.startsWith('fe80:')) return true;
    const parts = ip.split('.').map(Number);
    if (parts.length !== 4) return false;
    const [a, b] = parts;
    if (a === 10 || a === 127 || a === 0) return true;
    if (a === 169 && b === 254) return true;
    if (a === 172 && b >= 16 && b <= 31) return true;
    if (a === 192 && b === 168) return true;
    return false;
}

async function assertSafeUrl(raw) {
    let u;
    try { u = new URL(raw); } catch { return false; }
    if (!['http:', 'https:'].includes(u.protocol)) return false;
    if (u.username || u.password) return false;
    if (/^(localhost|.*\.local|.*\.internal)$/i.test(u.hostname) && process.env.NOVA_ALLOW_LOCAL_MOCK !== '1') return false;
    if (/\/(wp-admin|wp-login|admin|checkout|cart|my-account|billing|payment)/i.test(u.pathname)) return false;
    try {
        const res = await dns.lookup(u.hostname, { all: true });
        if (!res.length) return false;
        if (process.env.NOVA_ALLOW_LOCAL_MOCK !== '1' && res.some(r => isPrivateIp(r.address))) return false;
        return u.toString();
    } catch { return false; }
}

async function crawlJsPage(targetUrl, maxPages = 5) {
    const safeStart = await assertSafeUrl(targetUrl);
    if (!safeStart) throw new Error('SSRF validation rejected start URL');
    const browser = await puppeteer.launch({
        executablePath: CHROME_PATH,
        headless: 'new',
        args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-dev-shm-usage']
    });
    const pagesOut = [];
    try {
        const page = await browser.newPage();
        await page.setRequestInterception(true);
        page.on('request', async req => {
            const rType = req.resourceType();
            if (['image', 'font', 'media'].includes(rType)) return req.abort();
            const safe = await assertSafeUrl(req.url());
            if (!safe) return req.abort();
            req.continue();
        });
        await page.goto(safeStart, { waitUntil: 'networkidle2', timeout: 15000 });
        const extracted = await page.evaluate(() => {
            const title = document.title || location.pathname;
            const themeMeta = document.querySelector('meta[name="theme-color"]')?.getAttribute('content') || '';
            const clone = document.body.cloneNode(true);
            clone.querySelectorAll('script,style,noscript,svg').forEach(el => el.remove());
            const text = (clone.innerText || '').replace(/\s+\n/g, '\n').trim().slice(0, 25000);
            return { url: location.href, title, themeColor: themeMeta, text };
        });
        pagesOut.push(extracted);
    } finally {
        await browser.close();
    }
    return pagesOut.slice(0, maxPages);
}

const server = http.createServer(async (req, res) => {
    if (req.method !== 'POST') {
        res.writeHead(405, { 'Content-Type': 'application/json' });
        return res.end(JSON.stringify({ error: 'Method Not Allowed' }));
    }
    let body = '';
    for await (const chunk of req) body += chunk;
    try {
        const payload = JSON.parse(body || '{}');
        const sig = String(req.headers['x-nova-worker-signature'] || '');
        const expected = crypto.createHmac('sha256', SECRET).update(`${payload.url}|${payload.maxPages || 5}`).digest('hex');
        if (sig !== expected) {
            res.writeHead(403, { 'Content-Type': 'application/json' });
            return res.end(JSON.stringify({ error: 'Invalid worker signature' }));
        }
        const pages = await crawlJsPage(payload.url, Math.min(10, Number(payload.maxPages || 5)));
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ ok: true, mode: 'js_worker', pages }));
    } catch (err) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ ok: false, error: err.message }));
    }
});

if (process.argv[1] && process.argv[1].endsWith('crawl-worker.mjs') && !process.env.NOVA_WORKER_NO_LISTEN) {
    server.listen(PORT, '127.0.0.1', () => console.log(`[NOVA JS Worker] Listening on 127.0.0.1:${PORT}`));
}

export { isPrivateIp, assertSafeUrl, crawlJsPage };
