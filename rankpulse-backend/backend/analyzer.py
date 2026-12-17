import json
import re
from urllib.parse import urljoin, urlsplit

from bs4 import BeautifulSoup

from backend.fetch import normalize_host
from backend.knowledge import build_finding, load_knowledge_engine


def _safe_scores(checks: list[dict]) -> tuple[dict, int | None]:
    engine = load_knowledge_engine()
    scores = {}
    for cat in engine.get('categories', []):
        items = [c for c in checks if c['category'] == cat and c['state'] in ('pass', 'review', 'critical') and c['weight'] > 0]
        if items:
            passed_w = sum(c['weight'] for c in items if c['state'] == 'pass')
            total_w = sum(c['weight'] for c in items)
            scores[cat] = round(100 * passed_w / total_w) if total_w > 0 else None
        else:
            scores[cat] = None

    all_scored = [c for c in checks if c['state'] in ('pass', 'review', 'critical') and c['weight'] > 0]
    overall = round(100 * sum(c['weight'] for c in all_scored if c['state'] == 'pass') / sum(c['weight'] for c in all_scored)) if all_scored else None
    return scores, overall


def analyze(
    html: str,
    url: str,
    status: int = 200,
    headers: dict | None = None,
    google_allowed=None,
    keyword: str = '',
    robots_info: dict | None = None,
    redirect_hops: list | None = None,
    fetch_ms: int = 0,
) -> dict:
    soup = BeautifulSoup(html or '', 'html.parser')
    headers = {k.lower(): v for k, v in (headers or {}).items()}
    r_info = robots_info or {}
    if google_allowed is None:
        google_allowed = r_info.get('googlebotAllowed')
    hops = redirect_hops or []
    checks = []

    parsed_url = urlsplit(url)
    base_host = normalize_host(parsed_url.hostname or '')

    # 1. Technical SEO
    checks.append(
        build_finding(
            'TECH-HTTP-200',
            'pass' if status == 200 else 'critical',
            f'Status: {status} | Final URL: {url} | Redirect hops: {len(hops)}',
        )
    )
    checks.append(
        build_finding(
            'TECH-HTTPS',
            'pass' if parsed_url.scheme == 'https' else 'critical',
            f'Scheme: {parsed_url.scheme} ({url})',
        )
    )
    rob_tags = ' '.join(x.get('content', '') for x in soup.find_all('meta', attrs={'name': re.compile(r'^(robots|googlebot)$', re.I)}))
    x_rob = headers.get('x-robots-tag', '')
    combined_rob = (rob_tags + ' ' + x_rob).strip()
    is_noindexed = bool(re.search(r'\b(noindex|none)\b', combined_rob, re.I))
    checks.append(
        build_finding(
            'TECH-NOINDEX-CHECK',
            'critical' if is_noindexed else 'pass',
            combined_rob or 'No noindex or none directive detected',
        )
    )
    checks.append(
        build_finding(
            'TECH-ROBOTS-TXT',
            'unknown' if google_allowed is None else ('pass' if google_allowed else 'critical'),
            f"Googlebot allowed: {google_allowed} (robots.txt HTTP {r_info.get('robotsStatus', 'n/a')})",
        )
    )

    canon_tags = soup.select('link[rel~=canonical]')
    canon_href = canon_tags[0].get('href', '').strip() if canon_tags else ''
    canon_valid = len(canon_tags) == 1 and canon_href.startswith(('http://', 'https://'))
    checks.append(
        build_finding(
            'TECH-CANONICAL',
            'pass' if canon_valid else 'review',
            f"Count: {len(canon_tags)} | Canonical: {canon_href or 'Not declared'}",
        )
    )
    checks.append(
        build_finding(
            'TECH-REDIRECT-CHAIN',
            'pass' if len(hops) <= 1 else 'review',
            f'{len(hops)} redirect hop(s): {json.dumps(hops[:4])}' if hops else 'Direct 0 redirect hops',
        )
    )
    sm_valid = r_info.get('sitemapValidXml')
    checks.append(
        build_finding(
            'TECH-SITEMAP',
            'pass' if sm_valid is True else ('unknown' if sm_valid is None else 'review'),
            f"URL: {r_info.get('sitemapCheckedUrl') or 'Not found'} | Entries: {r_info.get('sitemapEntryCount', 0)}",
        )
    )

    # 2. On-Page SEO
    title = soup.title.get_text(' ', strip=True) if soup.title else ''
    title_len = len(title)
    title_ok = bool(title) and 15 <= title_len <= 70
    checks.append(
        build_finding(
            'ONPAGE-TITLE',
            'pass' if title_ok else 'review',
            f'{title_len} chars: {title}' if title else 'Missing <title>',
        )
    )

    desc_tag = soup.find('meta', attrs={'name': re.compile(r'^description$', re.I)})
    desc = desc_tag.get('content', '').strip() if desc_tag else ''
    desc_ok = bool(desc) and 50 <= len(desc) <= 170
    checks.append(
        build_finding(
            'ONPAGE-META-DESC',
            'pass' if desc_ok else 'review',
            f'{len(desc)} chars: {desc[:180]}' if desc else 'Missing meta description',
        )
    )

    h1_list = [x.get_text(' ', strip=True) for x in soup.find_all('h1') if x.get_text(' ', strip=True)]
    checks.append(
        build_finding(
            'ONPAGE-H1-PRIMARY',
            'pass' if len(h1_list) == 1 else 'review',
            f'{len(h1_list)} H1 tag(s): {h1_list[:3]}' if h1_list else 'No H1 element found',
        )
    )

    heading_tags = soup.find_all(['h1', 'h2', 'h3', 'h4', 'h5', 'h6'])
    prev_lvl = 0
    skips = 0
    for ht in heading_tags:
        lvl = int(ht.name[1])
        if prev_lvl and (lvl - prev_lvl) > 1:
            skips += 1
        prev_lvl = lvl
    checks.append(
        build_finding(
            'ONPAGE-HEADING-ORDER',
            'pass' if heading_tags and skips == 0 else 'review',
            f'{len(heading_tags)} headings analyzed; {skips} skipped heading level jump(s)',
        )
    )

    links_raw = []
    generic_anchors = 0
    for a in soup.select('a[href]'):
        abs_u = urljoin(url, a.get('href', '')).split('#')[0]
        sp = urlsplit(abs_u)
        if sp.scheme in ('http', 'https'):
            links_raw.append((abs_u, normalize_host(sp.hostname or '') == base_host, a.get_text(' ', strip=True).lower()))
            if normalize_host(sp.hostname or '') == base_host and a.get_text(' ', strip=True).lower() in ('click here', 'read more', 'learn more', 'more', 'here'):
                generic_anchors += 1

    internal = list(dict.fromkeys(u for u, is_int, _ in links_raw if is_int))
    external = list(dict.fromkeys(u for u, is_int, _ in links_raw if not is_int))
    checks.append(
        build_finding(
            'ONPAGE-INTERNAL-LINKS',
            'pass' if internal and generic_anchors <= 2 else 'review',
            f'{len(internal)} unique internal URL(s); {generic_anchors} generic anchor label(s)',
        )
    )

    og_title = (soup.find('meta', attrs={'property': 'og:title'}) or {}).get('content', '')
    og_desc = (soup.find('meta', attrs={'property': 'og:description'}) or {}).get('content', '')
    og_img = (soup.find('meta', attrs={'property': 'og:image'}) or {}).get('content', '')
    tw_card = (soup.find('meta', attrs={'name': 'twitter:card'}) or {}).get('content', '')
    checks.append(
        build_finding(
            'ONPAGE-SOCIAL-OG',
            'pass' if (og_title and og_desc and og_img) else 'review',
            f'og:title={bool(og_title)}, og:description={bool(og_desc)}, og:image={bool(og_img)}, twitter:card={bool(tw_card)}',
        )
    )

    main_node = soup.find('main') or soup.find('article') or soup.body or soup
    visible_text = main_node.get_text(' ', strip=True)
    words = visible_text.split()
    word_count = len(words)
    if keyword.strip():
        kw = keyword.strip().lower()
        matches = len(re.findall(re.escape(kw), visible_text.lower()))
        kw_tokens = max(1, len(kw.split()))
        density = round((matches * kw_tokens / max(1, word_count)) * 100, 2)
        checks.append(
            build_finding(
                'ONPAGE-KEYWORD-REPETITION',
                'review' if density > 4.0 else 'pass',
                f"Keyword '{keyword.strip()}': {matches} occurrence(s) across {word_count} words (~{density}% density)",
            )
        )
    else:
        checks.append(
            build_finding(
                'ONPAGE-KEYWORD-REPETITION',
                'na',
                'No target keyword provided; skipped repetition heuristic',
            )
        )

    # 3. Structured Data & E-Commerce
    jsonld_scripts = soup.select('script[type="application/ld+json"]')
    ld_errors = 0
    ld_types = []
    has_product_schema = False
    has_offer_price = False
    for sc in jsonld_scripts:
        try:
            obj = json.loads(sc.get_text())
            stack = [obj]
            while stack:
                node = stack.pop()
                if isinstance(node, dict):
                    t = node.get('@type')
                    if t:
                        t_list = t if isinstance(t, list) else [str(t)]
                        ld_types.extend(t_list)
                        if any(str(x).lower() == 'product' for x in t_list):
                            has_product_schema = True
                        if any(str(x).lower() in ('offer', 'aggregateoffer') for x in t_list) and ('price' in node or 'lowPrice' in node):
                            has_offer_price = True
                    if 'offers' in node:
                        has_offer_price = True
                    stack.extend(node.values())
                elif isinstance(node, list):
                    stack.extend(node)
        except (ValueError, TypeError):
            ld_errors += 1

    checks.append(
        build_finding(
            'SCHEMA-JSONLD-SYNTAX',
            'review' if ld_errors else ('pass' if jsonld_scripts else 'na'),
            f'{len(jsonld_scripts)} JSON-LD block(s); {ld_errors} parse error(s); types: {list(dict.fromkeys(ld_types))}',
        )
    )
    checks.append(
        build_finding(
            'SCHEMA-CONTENT-PARITY',
            'manual' if jsonld_scripts else 'na',
            f'Detected @types {list(dict.fromkeys(ld_types))} — verify markup claims match visible UI copy.' if jsonld_scripts else 'No JSON-LD blocks present',
        )
    )

    is_ecom_page = bool(re.search(r'(cdn\.shopify\.com/s/|Shopify\.shop\s*=|wp-content/plugins/woocommerce|/cart/add|add_to_cart|single_add_to_cart_button|data-product-id|schema\.org/Product|"@type"\s*:\s*"Product")', html, re.I))
    checks.append(
        build_finding(
            'ECOM-PRODUCT-SCHEMA',
            ('pass' if (has_product_schema and has_offer_price) else 'review') if is_ecom_page else 'na',
            f'Ecommerce signals={is_ecom_page}; Product schema={has_product_schema}; Offer/price={has_offer_price}'
            if is_ecom_page
            else 'Page does not exhibit ecommerce storefront signals',
        )
    )

    # 4. International SEO
    html_el = soup.find('html')
    html_lang = (html_el.get('lang', '').strip() if html_el else '')
    checks.append(
        build_finding(
            'INTL-HTML-LANG',
            'pass' if bool(re.match(r'^[a-z]{2,3}(-[a-z0-9]{2,4})?$', html_lang, re.I)) else 'review',
            f'<html lang="{html_lang}">' if html_lang else 'Missing <html lang> attribute',
        )
    )
    hreflangs = soup.select('link[rel~=alternate][hreflang]')
    if hreflangs:
        codes = [x.get('hreflang', '').strip() for x in hreflangs]
        invalid_codes = [c for c in codes if not re.match(r'^(x-default|[a-z]{2}(-[a-z]{2})?)$', c, re.I)]
        has_xdef = any(c.lower() == 'x-default' for c in codes)
        checks.append(
            build_finding(
                'INTL-HREFLANG',
                'pass' if not invalid_codes and has_xdef else 'review',
                f'{len(codes)} hreflang link(s); x-default={has_xdef}; invalid={invalid_codes}',
            )
        )
    else:
        checks.append(
            build_finding(
                'INTL-HREFLANG',
                'na',
                'No hreflang alternates declared (single-locale default)',
            )
        )

    # 5. Accessibility
    imgs = soup.find_all('img')
    missing_alt = [im.get('src', '') for im in imgs if not im.has_attr('alt')]
    checks.append(
        build_finding(
            'A11Y-IMG-ALT',
            'review' if missing_alt else ('pass' if imgs else 'na'),
            f'{len(missing_alt)} missing alt attribute(s) across {len(imgs)} image(s)',
        )
    )

    has_main = bool(soup.find('main'))
    unlabeled_inputs = 0
    for inp in soup.select('input:not([type=hidden]):not([type=submit]):not([type=button]), select, textarea'):
        has_lbl = bool(inp.get('aria-label') or inp.get('aria-labelledby') or inp.find_parent('label'))
        if not has_lbl and inp.get('id'):
            has_lbl = bool(soup.find('label', attrs={'for': inp['id']}))
        if not has_lbl:
            unlabeled_inputs += 1
    empty_interactive = 0
    for ctrl in soup.select('button, a[href]'):
        if not ctrl.get_text(' ', strip=True) and not ctrl.get('aria-label') and not ctrl.get('title'):
            img_alt = ctrl.find('img', attrs={'alt': True})
            if not img_alt or not img_alt.get('alt', '').strip():
                empty_interactive += 1
    checks.append(
        build_finding(
            'A11Y-LANDMARKS',
            'pass' if (has_main and unlabeled_inputs == 0 and empty_interactive == 0) else 'review',
            f'<main>={has_main}; unlabeled form controls={unlabeled_inputs}; empty links/buttons={empty_interactive}',
        )
    )

    # 6. Performance & CWV Readiness
    html_bytes = len((html or '').encode('utf-8'))
    enc = headers.get('content-encoding', 'none')
    cache_ctrl = headers.get('cache-control', 'none')
    checks.append(
        build_finding(
            'PERF-TTFB-PAYLOAD',
            'pass' if (fetch_ms <= 1200 and html_bytes <= 500_000) else 'review',
            f'Server fetch={fetch_ms}ms | HTML={round(html_bytes / 1024, 1)}KB | Encoding={enc} | Cache-Control={cache_ctrl}',
        )
    )

    head = soup.head
    blocking_scripts = 0
    stylesheets = len(soup.select('link[rel~=stylesheet]'))
    if head:
        for sc in head.select('script[src]'):
            if not sc.has_attr('defer') and not sc.has_attr('async') and sc.get('type', '').lower() != 'module':
                blocking_scripts += 1
    checks.append(
        build_finding(
            'PERF-RENDER-BLOCKING',
            'pass' if blocking_scripts <= 2 else 'review',
            f'{blocking_scripts} render-blocking <script src> in <head>; {stylesheets} stylesheet link(s)',
        )
    )

    missing_dims = [im.get('src', '') for im in imgs if not (im.has_attr('width') and im.has_attr('height'))]
    checks.append(
        build_finding(
            'PERF-CLS-DIMENSIONS',
            'na' if not imgs else ('pass' if len(missing_dims) == 0 else 'review'),
            f'{len(missing_dims)} of {len(imgs)} image(s) missing explicit width/height attributes' if imgs else 'No <img> elements found',
        )
    )
    checks.append(
        build_finding(
            'PERF-PSI-CWV',
            'unknown',
            'Live CrUX / Lighthouse CWV metrics run via Google PageSpeed Insights v5 panel when API key/quota is available.',
        )
    )

    # 7. Responsive & Mobile
    vp_tag = soup.find('meta', attrs={'name': re.compile(r'^viewport$', re.I)})
    vp_content = vp_tag.get('content', '') if vp_tag else ''
    blocks_zoom = bool(re.search(r'(user-scalable\s*=\s*(no|0)|maximum-scale\s*=\s*1(\.0)?(\s|,|$))', vp_content, re.I))
    checks.append(
        build_finding(
            'RESP-VIEWPORT',
            'pass' if ('width=device-width' in vp_content.lower() and not blocks_zoom) else 'review',
            f'viewport="{vp_content or "Missing"}" | blocksZoom={blocks_zoom}',
        )
    )
    checks.append(
        build_finding(
            'RESP-MULTI-VIEWPORT',
            'manual',
            'Run Responsive Lab tab to verify rendered 320px–2560px Chromium layout overflow & tap targets.',
        )
    )

    # 8. Security
    sec_hits = {
        'hsts': bool(headers.get('strict-transport-security')),
        'nosniff': 'nosniff' in headers.get('x-content-type-options', '').lower(),
        'frameProtection': bool(headers.get('x-frame-options') or 'frame-ancestors' in headers.get('content-security-policy', '').lower()),
        'referrerPolicy': bool(headers.get('referrer-policy')),
    }
    checks.append(
        build_finding(
            'SEC-HEADERS',
            'pass' if sum(sec_hits.values()) >= 2 else 'review',
            json.dumps(sec_hits),
        )
    )

    # 9. AEO, GEO & Trust E-E-A-T (Manual review required — zero fabricated scores)
    subheadings = [x.get_text(' ', strip=True) for x in main_node.find_all(['h2', 'h3', 'h4']) if x.get_text(' ', strip=True)]
    paragraphs = [x.get_text(' ', strip=True) for x in main_node.find_all('p') if len(x.get_text(' ', strip=True)) > 20]
    faq_detected = bool(re.search(r'\bfaq\b|frequently asked|FAQPage', html, re.I))
    checks.append(
        build_finding(
            'AEO-ANSWER-CLARITY',
            'manual',
            f'{word_count} words | FAQ signals={faq_detected} | Opening summary: {(paragraphs[0][:220] if paragraphs else "None detected")}',
        )
    )
    checks.append(
        build_finding(
            'GEO-CITATIONS-DEPTH',
            'manual',
            f'{len(subheadings)} subheading(s); {len(external)} external destination link(s); verify original data & citations manually.',
        )
    )
    has_author = bool(soup.select_one('[rel=author], meta[name=author], [itemprop=author]') or any(x in ('Person', 'Author') for x in ld_types))
    trust_links = [u for u in internal if re.search(r'/(about|contact|privacy|terms|team|policy)', u, re.I)]
    checks.append(
        build_finding(
            'TRUST-EEAT',
            'manual',
            f'Author metadata={has_author}; discoverable trust/policy links={len(trust_links)} ({trust_links[:4]})',
        )
    )

    scores, overall = _safe_scores(checks)
    platform = (
        'Shopify'
        if ('cdn.shopify.com' in html or 'Shopify.shop' in html)
        else ('WordPress / WooCommerce' if 'wp-content' in html else ('Next.js' if '/_next/static' in html else 'Custom / HTML'))
    )

    return {
        'url': url,
        'statusCode': status,
        'fetchMs': fetch_ms,
        'htmlBytes': html_bytes,
        'redirectHops': hops,
        'title': title,
        'description': desc,
        'h1': h1_list[0] if h1_list else '',
        'canonical': canon_href,
        'schemaTypes': list(dict.fromkeys(ld_types)),
        'keyword': keyword,
        'wordCount': word_count,
        'internalCount': len(internal),
        'externalCount': len(external),
        'internal': internal[:100],
        'checks': checks,
        'scores': scores,
        'overall': overall,
        'platform': platform,
        'drafts': {
            'title': f"{(h1_list[0] if h1_list else title)} | Optimized Title Draft"[:65] if (h1_list or title) else '',
            'description': (paragraphs[0][:155] if paragraphs else desc)[:160],
            'intro': paragraphs[0] if paragraphs else '',
        },
        'note': load_knowledge_engine().get('disclaimer'),
    }


def detect_cross_page_duplicates(pages: list[dict]) -> dict:
    title_map: dict[str, list[str]] = {}
    desc_map: dict[str, list[str]] = {}
    for p in pages:
        t = (p.get('title') or '').strip()
        d = (p.get('description') or '').strip()
        if t:
            title_map.setdefault(t, []).append(p['url'])
        if d:
            desc_map.setdefault(d, []).append(p['url'])
    return {
        'duplicateTitles': [{'title': k, 'urls': v} for k, v in title_map.items() if len(v) > 1],
        'duplicateDescriptions': [{'description': k, 'urls': v} for k, v in desc_map.items() if len(v) > 1],
    }
