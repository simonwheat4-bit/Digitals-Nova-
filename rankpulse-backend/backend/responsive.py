import base64
from backend.fetch import fetch


def audit_responsive(url: str, viewports: list[int] | None = None) -> dict:
    from playwright.sync_api import sync_playwright

    widths = viewports or [320, 360, 390, 430, 768, 1024, 1366, 1920, 2560]
    results = []
    # Cache fetched assets across all viewports for the same run (strictly via pinned-IP fetch())
    asset_cache: dict[str, tuple[int, dict, bytes]] = {}

    with sync_playwright() as p:
        browser = p.chromium.launch(
            args=[
                '--no-sandbox',
                '--disable-background-networking',
                '--disable-quic',
                '--host-resolver-rules=MAP * ~NOTFOUND',
            ]
        )
        try:
            for width in widths:
                ctx = browser.new_context(
                    viewport={'width': width, 'height': 900},
                    service_workers='block',
                    accept_downloads=False,
                    java_script_enabled=False,
                )
                page = ctx.new_page()
                budget = [0]

                def route(r):
                    try:
                        budget[0] += 1
                        if budget[0] > 90 or r.request.method != 'GET':
                            return r.abort()
                        r_url = r.request.url
                        if r_url in asset_cache:
                            status, h, b = asset_cache[r_url]
                        else:
                            _, status, h, b, _, _ = fetch(r_url, 3_000_000, timeout=10.0)
                            if len(asset_cache) < 120:
                                asset_cache[r_url] = (status, h, b)
                        r.fulfill(
                            status=status,
                            headers={k: v for k, v in h.items() if k in ('content-type', 'cache-control')},
                            body=b,
                        )
                    except Exception:
                        r.abort()

                ctx.route('**/*', route)
                try:
                    page.goto(url, wait_until='domcontentloaded', timeout=25000)
                    data = page.evaluate(
                        '''() => {
                            const vw = window.innerWidth;
                            const docW = document.documentElement.scrollWidth;
                            const overflow = [...document.querySelectorAll('body *')].filter(e => {
                                const r = e.getBoundingClientRect();
                                return r.width > 0 && r.height > 0 && (r.right > vw + 2 || r.left < -2);
                            }).slice(0, 20).map(e => ({ tag: e.tagName, id: e.id || '', cls: String(e.className || '').slice(0, 120), right: Math.round(e.getBoundingClientRect().right) }));
                            const smallTargets = [...document.querySelectorAll('button,a,input,select')].filter(e => {
                                const r = e.getBoundingClientRect();
                                return r.width > 0 && r.height > 0 && (r.width < 24 || r.height < 24);
                            }).length;
                            const tinyTextCount = [...document.querySelectorAll('p,li,span,a')].filter(e => {
                                const cs = getComputedStyle(e);
                                return e.innerText && e.innerText.trim().length > 3 && parseFloat(cs.fontSize || '16') < 12;
                            }).length;
                            return { width: vw, documentWidth: docW, overflow, smallButtons: smallTargets, tinyTextCount };
                        }'''
                    )
                    data.update(
                        viewport=width,
                        screenshot=base64.b64encode(page.screenshot(timeout=10000)).decode('ascii'),
                        state='review' if data['documentWidth'] > width + 2 else 'pass',
                    )
                    results.append(data)
                except Exception as exc:
                    results.append({'viewport': width, 'state': 'unknown', 'error': str(exc)[:250]})
                finally:
                    ctx.close()
        finally:
            browser.close()

    return {
        'mode': 'chromium_static',
        'results': results,
        'note': 'Static rendered Chromium layout with site JavaScript disabled for SSRF isolation. Interactive JS states & real mobile devices require separate manual verification.',
    }
