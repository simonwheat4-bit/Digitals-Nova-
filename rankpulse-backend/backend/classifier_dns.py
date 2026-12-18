import os
import re
from urllib.parse import urlsplit


def detect_technologies(html: str, headers: dict) -> list[dict]:
    low_h = {k.lower(): str(v) for k, v in (headers or {}).items()}
    server = low_h.get('server', '')
    techs = []

    def add(name, category, icon, confidence, details, version=''):
        techs.append({
            'name': name,
            'category': category,
            'icon': icon,
            'version': version,
            'confidence': confidence,
            'details': details,
        })

    if re.search(r'cdn\.shopify\.com|Shopify\.shop', html, re.I):
        add('Shopify', 'Ecommerce / CMS', '🛍️', 'high', 'Matched Shopify CDN / storefront script')
    if re.search(r'/wp-content/|/wp-includes/', html, re.I):
        m = re.search(r'content="WordPress\s*([0-9.]+)"', html, re.I)
        add('WordPress', 'CMS', '📝', 'high', 'Matched wp-content/wp-includes asset paths', m.group(1) if m else '')
    if re.search(r'wp-content/plugins/woocommerce|woocommerce', html, re.I):
        add('WooCommerce', 'Ecommerce', '🛒', 'high' if 'wp-content/plugins/woocommerce' in html else 'medium', 'Matched WooCommerce storefront markup')
    if re.search(r'/static/version\d+/|Magento_|mage/cookies', html, re.I):
        add('Magento', 'Ecommerce', '🧱', 'medium', 'Matched Magento static/JS patterns')
    if re.search(r'static\.wixstatic\.com|wix-warmup-data', html, re.I):
        add('Wix', 'CMS / Builder', '✨', 'high', 'Matched Wix static CDN & warmup payload')
    if re.search(r'website-files\.com|data-wf-domain|Webflow', html, re.I):
        add('Webflow', 'CMS / Builder', '🎨', 'high', 'Matched Webflow assets / data-wf attributes')
    if re.search(r'static1\.squarespace\.com|Squarespace\.Constants', html, re.I):
        add('Squarespace', 'CMS / Builder', '⬛', 'high', 'Matched Squarespace CDN / runtime constants')
    if re.search(r'/_next/static|__NEXT_DATA__', html, re.I):
        add('Next.js', 'Framework', '▲', 'high', 'Matched Next.js build chunks & payload')
    if re.search(r'data-reactroot|__REACT_DEVTOOLS|react-dom', html, re.I):
        add('React', 'JS Library', '⚛️', 'medium', 'Matched React runtime / root markers')
    if re.search(r'ng-version=|app-root', html, re.I):
        m = re.search(r'ng-version="([0-9.]+)"', html, re.I)
        add('Angular', 'Framework', '🅰️', 'high' if m else 'medium', 'Matched Angular DOM markers', m.group(1) if m else '')
    if re.search(r'__vue__|data-v-[a-f0-9]{6}', html, re.I):
        add('Vue.js', 'Framework', '💚', 'medium', 'Matched Vue scoped CSS/runtime markers')
    if re.search(r'jquery(?:-\d+\.\d+\.\d+)?(?:\.min)?\.js', html, re.I):
        m = re.search(r'jquery[-/](\d+\.\d+\.\d+)', html, re.I)
        add('jQuery', 'JS Library', '📜', 'high', 'Matched jQuery script asset', m.group(1) if m else '')
    if re.search(r'bootstrap(?:\.min)?\.css|bootstrap\.bundle', html, re.I):
        add('Bootstrap', 'CSS Framework', '🅱️', 'high', 'Matched Bootstrap CSS/JS bundle')
    if re.search(r'tailwindcss|tailwind\.min\.css|--tw-ring-color', html, re.I):
        add('Tailwind CSS', 'CSS Framework', '🌬️', 'medium', 'Matched Tailwind CSS utilities')
    if 'cloudflare' in server.lower() or low_h.get('cf-ray') or '__cf_bm' in low_h.get('set-cookie', ''):
        add('Cloudflare', 'CDN / Edge Security', '☁️', 'high', 'Matched Cloudflare Server / CF-Ray headers')
    if re.search(r'googletagmanager\.com/gtag/js\?id=G-|gtag\(\s*["\']config["\']\s*,\s*["\']G-', html, re.I):
        add('Google Analytics (GA4)', 'Analytics', '📊', 'high', 'Detected GA4 measurement script (G-*)')
    if re.search(r'googletagmanager\.com/gtm\.js', html, re.I):
        add('Google Tag Manager', 'Tag Manager', '🏷️', 'high', 'Detected GTM container script')
    if re.search(r'connect\.facebook\.net/.+/fbevents\.js|fbq\(["\']init', html, re.I):
        add('Meta Pixel', 'Advertising Pixel', '📘', 'high', 'Detected Facebook / Meta Pixel script')
    if re.search(r'clarity\.ms/tag/', html, re.I):
        add('Microsoft Clarity', 'Session Analytics', '🔍', 'high', 'Detected Microsoft Clarity tracking tag')
    if re.search(r'static\.hotjar\.com/c/hotjar', html, re.I):
        add('Hotjar', 'Heatmap Analytics', '🔥', 'high', 'Detected Hotjar tracking script')
    if re.search(r'googleadservices\.com/pagead|gtag\(.+AW-', html, re.I):
        add('Google Ads Tag', 'Advertising', '🎯', 'high', 'Detected Google Ads conversion tag (AW-*)')
    if low_h.get('strict-transport-security'):
        add('HSTS', 'Transport Security', '🔒', 'high', 'Strict-Transport-Security header active')
    if 'h3=' in low_h.get('alt-svc', '').lower():
        add('HTTP/3 (QUIC)', 'Protocol', '⚡', 'high', 'Advertised via Alt-Svc header')

    if not any(t['category'] in ('Ecommerce / CMS', 'CMS', 'CMS / Builder', 'Framework') for t in techs):
        add('Custom HTML / PHP', 'Web Architecture', '💻', 'medium', 'No third-party SaaS CMS signature detected')
    return techs


def classify_site_and_page(html: str, url: str, techs: list[dict]) -> dict:
    path = (urlsplit(url).path or '/').lower()
    is_ecom = any(t['name'] in ('Shopify', 'WooCommerce', 'Magento') for t in techs) or bool(
        re.search(r'(cdn\.shopify\.com/s/|Shopify\.shop\s*=|wp-content/plugins/woocommerce|/cart/add|add_to_cart|data-product-id|schema\.org/Product|"@type"\s*:\s*"Product")', html, re.I)
    )
    is_ymyl = bool(re.search(r'\b(supplement|nutraceutical|vitamin|dosage|clinic|doctor|patient|medical|pharmacy|medicine|healthcare|therapy|diagnos|invest|loan|legal)\b', html, re.I))

    if re.search(r'/checkout(/|$)', path):
        page_type = 'checkout'
    elif re.search(r'/cart(/|$)', path):
        page_type = 'cart'
    elif re.search(r'/(account|login|my-account)(/|$)', path):
        page_type = 'account'
    elif path in ('/', ''):
        page_type = 'home'
    elif re.search(r'/products?/[^/]+', path) or ('"@type":"Product"' in html or '"@type": "Product"' in html):
        page_type = 'product'
    elif re.search(r'/collections?/|/category/|/shop/?$', path):
        page_type = 'collection'
    elif re.search(r'/contact', path):
        page_type = 'contact'
    elif re.search(r'/about', path):
        page_type = 'about'
    elif re.search(r'/location|/branch', path):
        page_type = 'location'
    elif re.search(r'/service', path):
        page_type = 'service'
    elif re.search(r'/blog|/news|/article', path):
        page_type = 'article'
    else:
        page_type = 'landing'

    secondary = None
    if is_ecom:
        biz = 'ecommerce'
        if re.search(r'\b(clinic|hospital|pharmacy|medical|patient|dermatology|hair transplant)\b', html, re.I):
            secondary = 'healthcare'
    elif re.search(r'\b(clinic|hospital|pharmacy|medical|patient|dermatology)\b', html, re.I):
        biz = 'healthcare'
    elif re.search(r'\b(software|saas|cloud|pos system|platform|dashboard|api)\b', html, re.I):
        biz = 'saas'
    elif re.search(r'\b(agency|seo service|digital marketing|web development|consulting)\b', html, re.I):
        biz = 'agency'
    elif re.search(r'\b(restaurant|cafe|store|branch|visit us|opening hours|near you)\b', html, re.I):
        biz = 'local'
    else:
        biz = 'corporate'

    primary_platform = next((t['name'] for t in techs if t['category'] in ('Ecommerce / CMS', 'CMS', 'CMS / Builder', 'Framework', 'Web Architecture')), 'Custom HTML / PHP')
    return {
        'platform': primary_platform,
        'businessType': biz,
        'secondaryIndustry': secondary,
        'pageType': page_type,
        'isEcommerceSite': is_ecom,
        'isYmylContext': is_ymyl,
    }


def fetch_public_dns_info(host: str, headers: dict, public_ip: str = '') -> dict:
    clean_host = (host or '').lower().strip().rstrip('.')
    parts = clean_host.split('.')
    apex = '.'.join(parts[-2:]) if len(parts) >= 2 else clean_host
    low_h = {k.lower(): str(v) for k, v in (headers or {}).items()}
    ct = low_h.get('content-type', '')
    charset_m = re.search(r'charset=([^\s;]+)', ct, re.I)

    out = {
        'publicIp': public_ip,
        'publicIpNote': 'Public DNS A/AAAA address (may reflect CDN/edge proxy such as Cloudflare, not exposed origin server IP).',
        'nameservers': [],
        'webServer': low_h.get('server', 'Undisclosed'),
        'charset': charset_m.group(1) if charset_m else 'UTF-8 (assumed)',
        'protocolHint': 'HTTP/3 (Alt-Svc)' if 'h3=' in low_h.get('alt-svc', '').lower() else 'HTTPS / HTTP',
        'hsts': bool(low_h.get('strict-transport-security')),
        'spfRecord': '',
        'dmarcRecord': '',
    }
    if os.getenv('RANKPULSE_SKIP_DNS_LOOKUP') == '1' or clean_host in ('127.0.0.1', 'localhost', ''):
        return out

    try:
        import dns.resolver
        res = dns.resolver.Resolver()
        res.timeout = 2.0
        res.lifetime = 2.5
        try:
            out['nameservers'] = sorted([str(r.target).rstrip('.') for r in res.resolve(apex, 'NS')])[:6]
        except Exception:
            pass
        try:
            for r in res.resolve(apex, 'TXT'):
                txt = ''.join(s.decode('utf-8', 'ignore') for s in getattr(r, 'strings', []))
                if txt.lower().startswith('v=spf1'):
                    out['spfRecord'] = txt
                    break
        except Exception:
            pass
        try:
            for r in res.resolve(f'_dmarc.{apex}', 'TXT'):
                txt = ''.join(s.decode('utf-8', 'ignore') for s in getattr(r, 'strings', []))
                if 'v=dmarc1' in txt.lower():
                    out['dmarcRecord'] = txt
                    break
        except Exception:
            pass
    except Exception:
        pass
    return out


def is_crawl_trap_url(url: str) -> bool:
    p = urlsplit(url)
    low = (p.path + '?' + (p.query or '')).lower()
    if re.search(r'/(cart|checkout|my-account|wp-admin|wp-login|logout|signin|register|add-to-cart)(/|$|\?)', low):
        return True
    if p.query and len(p.query) > 120:
        return True
    if re.search(r'[?&](sort=|filter=|facet=|session|sid=|replytocom=|add-to-cart=)', low):
        return True
    return False


SECTION_WEIGHTS = {
    'On-Page SEO': 20,
    'Technical SEO': 20,
    'Content Quality': 15,
    'Performance & CWV': 10,
    'AEO': 10,
    'GEO': 10,
    'E-E-A-T': 5,
    'Usability & Responsive': 5,
    'Accessibility': 5,
}


def compute_weighted_summary(checks: list[dict]) -> dict:
    counts = {'critical': 0, 'warning': 0, 'pass': 0, 'manual': 0, 'unavailable': 0, 'na': 0}
    by_cat: dict[str, list[dict]] = {}
    for c in checks:
        st = c.get('state', 'unknown')
        if st == 'critical':
            counts['critical'] += 1
        elif st == 'review':
            counts['warning'] += 1
        elif st == 'pass':
            counts['pass'] += 1
        elif st == 'manual':
            counts['manual'] += 1
        elif st == 'unknown':
            counts['unavailable'] += 1
        else:
            counts['na'] += 1
        by_cat.setdefault(c.get('category', 'General'), []).append(c)

    scores = {}
    section_meta = {}
    weighted_sum = 0.0
    weighted_denom = 0.0
    for cat, items in by_cat.items():
        scored = [x for x in items if x.get('state') in ('pass', 'review', 'critical') and int(x.get('weight', 0)) > 0]
        unk_cnt = sum(1 for x in items if x.get('state') == 'unknown')
        man_cnt = sum(1 for x in items if x.get('state') == 'manual')
        na_cnt = sum(1 for x in items if x.get('state') == 'na')
        if scored:
            earned = sum(
                float(x['weight']) if x['state'] == 'pass' else (0.5 * float(x['weight']) if x['state'] == 'review' else 0.0)
                for x in scored
            )
            tw = sum(int(x['weight']) for x in scored)
            pct = round(100 * earned / tw) if tw > 0 else None
            scores[cat] = pct
            status_lbl = 'Partial Coverage' if (unk_cnt > 0 or man_cnt > 0) else 'Tested'
            section_meta[cat] = {'score': pct, 'status': status_lbl, 'evaluated': len(scored), 'unknown': unk_cnt, 'manual': man_cnt}
            if pct is not None and cat in SECTION_WEIGHTS:
                w = SECTION_WEIGHTS[cat]
                weighted_sum += pct * w
                weighted_denom += w
        else:
            scores[cat] = None
            status_lbl = 'Not Tested' if unk_cnt > 0 else ('Needs Review' if man_cnt > 0 else ('N/A' if na_cnt > 0 else 'Insufficient Data'))
            section_meta[cat] = {'score': None, 'status': status_lbl, 'evaluated': 0, 'unknown': unk_cnt, 'manual': man_cnt}

    overall = round(weighted_sum / weighted_denom) if weighted_denom >= 35 else None
    automated_evaluated = counts['critical'] + counts['warning'] + counts['pass']
    total_applicable = automated_evaluated + counts['manual'] + counts['unavailable']
    coverage_pct = round(100 * automated_evaluated / max(1, total_applicable))
    confidence = 'High' if coverage_pct >= 75 else ('Medium' if coverage_pct >= 50 else 'Partial')
    return {
        'scores': scores,
        'sectionMeta': section_meta,
        'overall': overall,
        'counts': counts,
        'coveragePct': coverage_pct,
        'confidence': confidence,
        'internalWeights': SECTION_WEIGHTS,
    }


def build_action_plan(pages: list[dict]) -> dict:
    sprints = {'day7': [], 'day30': [], 'day60': [], 'day90': []}
    seen = set()
    for p in pages:
        for c in p.get('checks', []):
            if c.get('state') not in ('critical', 'review'):
                continue
            key = f"{c.get('ruleId')}|{p.get('url')}"
            if key in seen:
                continue
            seen.add(key)
            sev = c.get('severity', 'medium')
            cat = c.get('category', '')
            role = 'Backend / DevOps' if cat in ('Technical SEO', 'Performance & CWV', 'Security', 'Structured Data') else ('UX / Frontend' if cat in ('Usability & Responsive', 'Accessibility', 'UX & CRO') else 'SEO / Content')
            item = {
                'ruleId': c.get('ruleId'),
                'page': p.get('url'),
                'issue': c.get('name'),
                'priority': sev.capitalize(),
                'fix': c.get('fix'),
                'effort': 'Quick Win (1-2h)' if sev in ('critical', 'low') else 'Medium (0.5-1d)',
                'benefitCategory': cat,
                'confidence': c.get('confidenceLevel', 'medium'),
                'ownerRole': role,
                'dependencies': 'Verify HTTP 200 & robots.txt crawl access first' if cat not in ('Technical SEO', 'Security') else 'DNS / server template access',
                'verificationMethod': f"Re-audit {p.get('url')} in RankPulse AI & verify rule {c.get('ruleId')} returns PASS.",
            }
            if sev == 'critical':
                sprints['day7'].append(item)
            elif sev == 'high':
                sprints['day30'].append(item)
            elif sev == 'medium':
                sprints['day60'].append(item)
            else:
                sprints['day90'].append(item)
    return {k: v[:15] for k, v in sprints.items()}
