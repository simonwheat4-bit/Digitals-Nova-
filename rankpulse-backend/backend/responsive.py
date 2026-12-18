import base64
from concurrent.futures import ThreadPoolExecutor
import os
import re
from pathlib import Path
from urllib.parse import urljoin

from backend.fetch import fetch

AXE_PATH = Path(__file__).resolve().parents[1] / 'vendor' / 'axe.min.js'
DEFAULT_CHROME_CANDIDATES = [
    os.getenv('CHROME_PATH', ''),
    r'C:\Program Files\Google\Chrome\Application\chrome.exe',
    r'C:\Program Files (x86)\Google\Chrome\Application\chrome.exe',
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser',
    '/usr/bin/google-chrome',
]

ALL_STANDARD_VIEWPORTS = [320, 360, 375, 390, 414, 430, 768, 1024, 1280, 1366, 1440, 1920, 2560]
CORE_VIEWPORTS = [375, 768, 1280]


def _find_browser_executable() -> str | None:
    for c in DEFAULT_CHROME_CANDIDATES:
        if c and Path(c).is_file():
            return c
    return None


def audit_responsive(url: str, viewports: list[int] | None = None, full_sweep: bool = False) -> dict:
    from playwright.sync_api import sync_playwright

    widths = viewports if viewports else (ALL_STANDARD_VIEWPORTS if full_sweep else CORE_VIEWPORTS)
    widths = [max(280, min(3840, int(w))) for w in widths[:14]]
    results = []
    asset_cache: dict[str, tuple[int, dict, bytes]] = {}
    try:
        fin_u, doc_st, doc_h, doc_b, _, _, _ = fetch(url, 2_500_000, timeout=8.0)
        asset_cache[url] = (doc_st, doc_h, doc_b)
        asset_cache[fin_u] = (doc_st, doc_h, doc_b)
        html_str = doc_b.decode('utf-8', 'ignore')
        raw_refs = re.findall(r'''(?:href|src)=["']([^"'#]+)["']''', html_str, re.I)
        preload_urls = []
        for rr in raw_refs:
            ab = urljoin(fin_u, rr.strip())
            if ab.startswith(('http://', 'https://')) and not any(k in ab.lower() for k in ('doubleclick', 'facebook', 'clarity.ms', 'hotjar', 'google-analytics', 'googletagmanager', 'klaviyo', 'tiktok', 'snapchat')):
                if any(ext in ab.lower() for ext in ('.css', '.js', '.png', '.jpg', '.jpeg', '.webp', '.svg', 'cdn/shop')):
                    preload_urls.append(ab)
        preload_urls = list(dict.fromkeys(preload_urls))[:32]
        def _warm(u):
            try:
                _, st, h, b, _, _, _ = fetch(u, 1_500_000, timeout=3.5)
                return u, (st, h, b)
            except Exception:
                return u, (0, {}, b'')
        if preload_urls:
            with ThreadPoolExecutor(max_workers=8) as pool:
                for ku, val in pool.map(_warm, preload_urls):
                    asset_cache[ku] = val
    except Exception:
        pass
    axe_src = AXE_PATH.read_text(encoding='utf-8') if AXE_PATH.is_file() else ''
    exe_path = _find_browser_executable()

    with sync_playwright() as p:
        launch_kwargs = {
            'args': [
                '--no-sandbox',
                '--disable-setuid-sandbox',
                '--disable-dev-shm-usage',
                '--disable-background-networking',
                '--disable-quic',
                '--host-resolver-rules=MAP * ~NOTFOUND',
            ]
        }
        if exe_path:
            launch_kwargs['executable_path'] = exe_path
        browser = p.chromium.launch(**launch_kwargs)
        try:
            desktop_word_count = 0
            for idx, width in enumerate(widths):
                ctx = browser.new_context(
                    viewport={'width': width, 'height': 900},
                    service_workers='block',
                    accept_downloads=False,
                    java_script_enabled=True,
                )
                page = ctx.new_page()
                budget = [0]
                console_errors = []
                failed_requests = []
                page.on('pageerror', lambda err: console_errors.append(str(err)[:180]))
                page.on('console', lambda msg: console_errors.append(msg.text[:180]) if msg.type == 'error' else None)

                def route(r):
                    try:
                        budget[0] += 1
                        if budget[0] > 45 or r.request.method != 'GET':
                            return r.abort()
                        if r.request.frame != page.main_frame:
                            return r.abort()
                        r_url = r.request.url
                        if r_url.startswith('data:') or r_url.startswith('blob:'):
                            return r.continue_()
                        r_low = r_url.lower()
                        if r.request.resource_type in ('font', 'media', 'websocket', 'eventsource', 'manifest', 'other') or any(k in r_low for k in ('doubleclick', 'facebook.com/tr', 'connect.facebook.net', 'clarity.ms', 'hotjar', 'google-analytics', 'googletagmanager', 'klaviyo', 'tiktok', 'snapchat')):
                            return r.abort()
                        if r_url in asset_cache:
                            status, h, b = asset_cache[r_url]
                            if status == 0:
                                return r.abort()
                        else:
                            try:
                                _, status, h, b, _, _, _ = fetch(r_url, 1_500_000, timeout=2.5)
                                if len(asset_cache) < 200:
                                    asset_cache[r_url] = (status, h, b)
                            except Exception:
                                if len(asset_cache) < 200:
                                    asset_cache[r_url] = (0, {}, b'')
                                return r.abort()
                        r.fulfill(
                            status=status,
                            headers={k: v for k, v in h.items() if k in ('content-type', 'cache-control')},
                            body=b,
                        )
                    except Exception:
                        failed_requests.append(r.request.url[:140])
                        r.abort()

                ctx.route('**/*', route)
                try:
                    page.goto(url, wait_until='domcontentloaded', timeout=28000 if idx == 0 else 15000)
                    page.wait_for_timeout(250)
                    metrics = page.evaluate(
                        '''() => {
                            const vw = window.innerWidth;
                            const vh = window.innerHeight;
                            const docW = document.documentElement.scrollWidth;
                            const overflowBoxes = [];
                            document.querySelectorAll('body *').forEach(e => {
                                if (overflowBoxes.length >= 16) return;
                                const r = e.getBoundingClientRect();
                                const cs = getComputedStyle(e);
                                if (r.width > 0 && r.height > 0 && cs.visibility !== 'hidden' && (r.right > vw + 2 || r.left < -2)) {
                                    overflowBoxes.push({
                                        type: 'horizontal_overflow',
                                        selector: e.tagName.toLowerCase() + (e.id ? '#' + e.id : '') + (e.className && typeof e.className === 'string' ? '.' + e.className.trim().split(/\\s+/)[0] : ''),
                                        rect: { x: Math.round(r.left), y: Math.round(r.top), width: Math.round(r.width), height: Math.round(r.height) },
                                        detail: `Extends past viewport (${Math.round(r.right)}px > ${vw}px)`
                                    });
                                }
                            });
                            const clippedOrDistorted = [];
                            document.querySelectorAll('img').forEach(im => {
                                if (clippedOrDistorted.length >= 10) return;
                                const r = im.getBoundingClientRect();
                                if (r.width > 0 && r.height > 0 && im.naturalWidth > 0 && im.naturalHeight > 0) {
                                    const natRatio = im.naturalWidth / im.naturalHeight;
                                    const renRatio = r.width / r.height;
                                    if (Math.abs(natRatio - renRatio) / Math.max(natRatio, renRatio) > 0.35) {
                                        clippedOrDistorted.push({
                                            type: 'distorted_image',
                                            selector: 'img' + (im.id ? '#' + im.id : ''),
                                            rect: { x: Math.round(r.left), y: Math.round(r.top), width: Math.round(r.width), height: Math.round(r.height) },
                                            detail: `Rendered aspect mismatch (${renRatio.toFixed(2)} vs natural ${natRatio.toFixed(2)})`
                                        });
                                    }
                                }
                            });
                            const popupObstruction = [...document.querySelectorAll('div, section, aside')].some(el => {
                                const cs = getComputedStyle(el);
                                const r = el.getBoundingClientRect();
                                return cs.position === 'fixed' && cs.display !== 'none' && cs.visibility !== 'hidden' && (r.width * r.height) > (vw * vh * 0.42);
                            });
                            const smallTargets = [];
                            document.querySelectorAll('button, a[href], input:not([type=hidden]), select').forEach(e => {
                                const r = e.getBoundingClientRect();
                                if (r.width > 0 && r.height > 0 && (r.width < 24 || r.height < 24) && smallTargets.length < 15) {
                                    smallTargets.push({
                                        type: 'small_tap_target',
                                        selector: e.tagName.toLowerCase() + (e.id ? '#' + e.id : ''),
                                        rect: { x: Math.round(r.left), y: Math.round(r.top), width: Math.round(r.width), height: Math.round(r.height) },
                                        detail: `${Math.round(r.width)}x${Math.round(r.height)}px < 24x24px WCAG 2.2`
                                    });
                                }
                            });
                            const brokenImages = [...document.querySelectorAll('img')].filter(im => im.complete && im.getAttribute('src') && im.naturalWidth === 0).length;
                            const tinyTextCount = [...document.querySelectorAll('p,li,span,a')].filter(e => {
                                const cs = getComputedStyle(e);
                                return e.innerText && e.innerText.trim().length > 3 && parseFloat(cs.fontSize || '16') < 12;
                            }).length;
                            const stickyHdr = [...document.querySelectorAll('header, nav')].some(h => {
                                const cs = getComputedStyle(h);
                                return (cs.position === 'fixed' || cs.position === 'sticky') && h.getBoundingClientRect().height > 160;
                            });
                            const wordCount = (document.body?.innerText || '').trim().split(/\\s+/).filter(Boolean).length;
                            return { width: vw, documentWidth: docW, overflow: overflowBoxes, distortedImages: clippedOrDistorted, popupObstruction, smallTargets, smallButtons: smallTargets.length, brokenImages, tinyTextCount, oversizedStickyHeader: stickyHdr, wordCount };
                        }'''
                    )

                    axe_summary = None
                    if axe_src and idx in (0, len(widths) - 1):
                        try:
                            page.add_script_tag(content=axe_src)
                            axe_raw = page.evaluate('async () => await axe.run(document, { resultTypes: ["violations"] })')
                            violations = axe_raw.get('violations', [])[:15]
                            axe_summary = {
                                'violationsCount': len(axe_raw.get('violations', [])),
                                'violations': [
                                    {
                                        'id': v.get('id'),
                                        'impact': v.get('impact'),
                                        'description': v.get('description'),
                                        'helpUrl': v.get('helpUrl'),
                                        'nodesCount': len(v.get('nodes', [])),
                                        'sampleTargets': [n.get('target', [''])[0] for n in v.get('nodes', [])[:3]],
                                    }
                                    for v in violations
                                ],
                            }
                        except Exception as axe_exc:
                            axe_summary = {'violationsCount': None, 'error': str(axe_exc)[:120]}

                    if width >= 1200:
                        desktop_word_count = metrics['wordCount']
                    parity_warning = bool(desktop_word_count > 100 and width <= 430 and metrics['wordCount'] < desktop_word_count * 0.55)

                    has_issues = metrics['documentWidth'] > width + 2 or metrics['brokenImages'] > 0
                    results.append({
                        **metrics,
                        'viewport': width,
                        'screenshot': base64.b64encode(page.screenshot(timeout=12000)).decode('ascii'),
                        'state': 'review' if has_issues else 'pass',
                        'axe': axe_summary,
                        'contentParityWarning': parity_warning,
                        'consoleErrorsCount': len(console_errors),
                        'consoleErrorsSample': console_errors[:5],
                        'blockedOrFailedAssets': len(failed_requests),
                    })
                except Exception as exc:
                    results.append({'viewport': width, 'state': 'unknown', 'error': str(exc)[:250]})
                finally:
                    ctx.close()
        finally:
            browser.close()

    return {
        'ok': True,
        'mode': 'chromium_js_sandbox_axe',
        'chromiumEnabled': True,
        'emulationNotice': 'Rendered in isolated sandboxed headless Chromium (desktop viewport emulation; physical touch devices & network speeds may differ).',
        'results': results,
    }
