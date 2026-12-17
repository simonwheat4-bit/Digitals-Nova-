import json
import re
from urllib.parse import urljoin, urlsplit

from bs4 import BeautifulSoup

from backend.classifier_dns import (
    build_action_plan,
    classify_site_and_page,
    compute_weighted_summary,
    detect_technologies,
    fetch_public_dns_info,
    is_crawl_trap_url,
)
from backend.fetch import normalize_host
from backend.knowledge import build_finding, load_knowledge_engine


def _make_cms_fixes(rule_id: str, platform: str, url: str) -> dict:
    p_low = (platform or '').lower()
    if rule_id in ('ONPAGE-TITLE', 'ONPAGE-META-DESC'):
        cms_note = (
            'Shopify Admin -> Online Store -> Preferences (Homepage) or Product/Page -> Search engine listing -> Edit.'
            if 'shopify' in p_low else
            ('WordPress -> Yoast SEO / Rank Math meta box on page editor.' if 'wordpress' in p_low else 'Edit <title> and <meta name="description"> inside page <head> template.')
        )
        return {
            'cmsSpecific': cms_note,
            'codeSnippet': '<title>Clear Descriptive Topic | Brand Name</title>\n<meta name="description" content="Concise summary describing specific value on this page.">',
        }
    if rule_id in ('TECH-CANONICAL',):
        return {
            'cmsSpecific': 'Verify theme.liquid uses {{ canonical_url }} on Shopify or Yoast/RankMath canonical URL in WordPress.',
            'codeSnippet': f'<link rel="canonical" href="{url}">',
        }
    if rule_id in ('ECOM-PRODUCT-OFFER', 'SCHEMA-JSONLD-VALID'):
        return {
            'cmsSpecific': 'Shopify OS 2.0 themes emit structured_data filters in main-product.liquid; WooCommerce emits schema automatically or via Rank Math.',
            'codeSnippet': '<script type="application/ld+json">\n{\n  "@context": "https://schema.org",\n  "@type": "Product",\n  "name": "Example Product Name",\n  "offers": {"@type": "Offer", "price": "100.00", "priceCurrency": "USD", "availability": "https://schema.org/InStock"}\n}\n</script>',
        }
    return {
        'cmsSpecific': f'Update template or server configuration for {platform} and re-audit cleanly.',
        'codeSnippet': '',
    }


def _enrich_finding(finding: dict, selectors: str, snippet: str, methodology: str, cms_fixes: dict) -> dict:
    finding['details'] = {
        'selectors': selectors,
        'htmlSnippet': snippet[:500],
        'methodology': methodology,
    }
    finding['cmsFixes'] = cms_fixes
    return finding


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
    resolved_ip: str = '',
) -> dict:
    soup = BeautifulSoup(html or '', 'html.parser')
    headers = {k.lower(): v for k, v in (headers or {}).items()}
    r_info = robots_info or {}
    if google_allowed is None:
        google_allowed = r_info.get('googlebotAllowed')
    hops = redirect_hops or []

    parsed_url = urlsplit(url)
    base_host = normalize_host(parsed_url.hostname or '')
    techs = detect_technologies(html or '', headers)
    cls_info = classify_site_and_page(html or '', url, techs)
    platform = cls_info['platform']
    page_type = cls_info['pageType']
    public_dns = fetch_public_dns_info(parsed_url.hostname or '', headers, public_ip=resolved_ip)

    checks: list[dict] = []

    def emit(rule_id: str, state: str, evidence: str, selectors: str = '', snippet: str = '', methodology: str = '', custom_fix: str | None = None):
        f = build_finding(rule_id, state, evidence, custom_fix=custom_fix)
        _enrich_finding(f, selectors, snippet, methodology or f['detectionMethod'], _make_cms_fixes(rule_id, platform, url))
        f['affectedUrl'] = url
        checks.append(f)

    # 1. Technical SEO
    emit('TECH-HTTP-200', 'pass' if status == 200 else 'critical', f'HTTP {status} · Final URL: {url}', 'HTTP Status Header', f'Status: {status}')
    emit('TECH-HTTPS', 'pass' if parsed_url.scheme == 'https' else 'critical', f'Resolved scheme: {parsed_url.scheme}', 'URL Scheme', url)

    rob_tags = [x.get('content', '') for x in soup.find_all('meta', attrs={'name': re.compile(r'^(robots|googlebot)$', re.I)})]
    x_rob = headers.get('x-robots-tag', '')
    combined_rob = (' '.join(rob_tags) + ' ' + x_rob).strip()
    is_noindexed = bool(re.search(r'\b(noindex|none)\b', combined_rob, re.I))
    emit(
        'TECH-NOINDEX',
        'na' if page_type in ('cart', 'checkout', 'account') else ('critical' if is_noindexed else 'pass'),
        combined_rob or 'No blocking noindex/none directives present',
        'meta[name="robots"], meta[name="googlebot"], X-Robots-Tag',
        combined_rob[:300],
    )
    emit(
        'TECH-ROBOTS-TXT',
        'unknown' if google_allowed is None else ('pass' if google_allowed else 'critical'),
        f"Googlebot allowed: {google_allowed} | robots.txt status: {r_info.get('robotsStatus', 'n/a')}",
        '/robots.txt',
        f"Googlebot={google_allowed}, RankPulseAudit={r_info.get('rankpulseAllowed')}",
    )

    canon_tags = soup.select('link[rel~=canonical]')
    canon_href = canon_tags[0].get('href', '').strip() if canon_tags else ''
    canon_ok = len(canon_tags) == 1 and canon_href.startswith(('http://', 'https://'))
    emit('TECH-CANONICAL', 'pass' if canon_ok else 'review', f"Count={len(canon_tags)} · Canonical={canon_href or 'Not declared'}", 'link[rel="canonical"]', str(canon_tags[0])[:300] if canon_tags else 'None')
    emit('TECH-REDIRECT-CHAIN', 'pass' if len(hops) <= 1 else 'review', f"{len(hops)} redirect hop(s)" if hops else 'Direct 0 redirect hops', 'HTTP 3xx Redirects', json.dumps(hops[:4]))

    sm_valid = r_info.get('sitemapValidXml')
    emit('TECH-SITEMAP', 'pass' if sm_valid is True else ('unknown' if sm_valid is None else 'review'), f"Sitemap: {r_info.get('sitemapCheckedUrl') or 'Not found'} · Entries: {r_info.get('sitemapEntryCount', 0)}", 'robots.txt Sitemap / /sitemap.xml', str(r_info.get('sitemapsDeclared', [])))

    path_str = parsed_url.path or '/'
    clean_url_ok = not re.search(r'(%20|_|\.(php|asp|aspx)$|[A-Z])', path_str) and len(parsed_url.query or '') < 80
    emit('TECH-URL-HYGIENE', 'pass' if clean_url_ok else 'review', f"Path={path_str} · Query length={len(parsed_url.query or '')}", 'Request Path', url)

    main_node = soup.find('main') or soup.find('article') or soup.body or soup
    vis_clone = BeautifulSoup(str(main_node), 'html.parser')
    for rem in vis_clone.select('script,style,noscript'):
        rem.decompose()
    visible_text = vis_clone.get_text(' ', strip=True)
    words = visible_text.split()
    word_count = len(words)
    soft_404_m = re.search(r'\b(page not found|404 error|nothing was found|cannot be found)\b', visible_text, re.I)
    emit('TECH-SOFT404-HINT', 'review' if (status == 200 and soft_404_m and word_count < 160) else 'pass', f'Words={word_count} · Not-found phrase={bool(soft_404_m)}', 'main text')

    # 2. On-Page SEO
    title = soup.title.get_text(' ', strip=True) if soup.title else ''
    t_len = len(title)
    emit('ONPAGE-TITLE', 'pass' if bool(title) else 'review', f'{t_len} chars · {title}' if title else 'Missing <title>', 'head > title', f'<title>{title}</title>' if title else '')

    desc_tag = soup.find('meta', attrs={'name': re.compile(r'^description$', re.I)})
    desc = desc_tag.get('content', '').strip() if desc_tag else ''
    emit('ONPAGE-META-DESC', 'pass' if bool(desc) else 'review', f'{len(desc)} chars · {desc[:180]}' if desc else 'Missing <meta name="description">', 'meta[name="description"]', desc[:300])

    h1_texts = [x.get_text(' ', strip=True) for x in soup.find_all('h1') if x.get_text(' ', strip=True)]
    emit('ONPAGE-H1-TOPIC', 'pass' if h1_texts else 'review', f'{len(h1_texts)} H1 element(s): {h1_texts[:3]}' if h1_texts else 'No visible <h1> heading found', 'h1', ' | '.join(h1_texts[:3]))

    headings_summary = {f'h{i}': 0 for i in range(1, 7)}
    heading_outline = []
    prev_lvl = 0
    skips = 0
    for ht in soup.find_all(['h1', 'h2', 'h3', 'h4', 'h5', 'h6']):
        txt = ht.get_text(' ', strip=True)
        if not txt:
            continue
        lvl = int(ht.name[1])
        headings_summary[ht.name] += 1
        if len(heading_outline) < 25:
            heading_outline.append({'tag': ht.name.upper(), 'text': txt[:120]})
        if prev_lvl and (lvl - prev_lvl) > 1:
            skips += 1
        prev_lvl = lvl
    emit('ONPAGE-HEADING-ORDER', 'pass' if (sum(headings_summary.values()) > 0 and skips == 0) else 'review', f"Totals={json.dumps(headings_summary)} · Level skips={skips}", 'h1..h6', json.dumps(heading_outline[:8], ensure_ascii=False))

    kw = keyword.strip()
    if kw:
        kw_low = kw.lower()
        matches = len(re.findall(re.escape(kw_low), visible_text.lower()))
        kw_tokens = max(1, len(kw_low.split()))
        density = round((matches * kw_tokens / max(1, word_count)) * 100, 2)
        in_title = kw_low in title.lower()
        in_h1 = any(kw_low in h.lower() for h in h1_texts)
        in_desc = kw_low in desc.lower()
        emit('ONPAGE-KEYWORD-ALIGNMENT', 'review' if (density > 4.5 or (not in_title and not in_h1)) else 'pass', f"inTitle={in_title}, inH1={in_h1}, inDesc={in_desc}, matches={matches} (~{density}% density)", 'title, h1, description, body')
    else:
        emit('ONPAGE-KEYWORD-ALIGNMENT', 'na', 'No target keyword provided; optional alignment check skipped')

    # 3. Links & Child Pages Discovery
    internal_list = []
    internal_seen = set()
    external_list = []
    external_seen = set()
    nofollow_count = 0
    sponsored_count = 0
    ugc_count = 0
    generic_anchors = 0
    child_pages_discovered = []

    for a in soup.select('a[href]'):
        raw_href = (a.get('href') or '').strip()
        if not raw_href or raw_href.startswith(('mailto:', 'tel:', 'javascript:', '#')):
            continue
        abs_u = urljoin(url, raw_href).split('#')[0]
        sp = urlsplit(abs_u)
        if sp.scheme not in ('http', 'https'):
            continue
        anchor = a.get_text(' ', strip=True)
        rels = [r.lower() for r in (a.get('rel') or [])]
        if 'nofollow' in rels:
            nofollow_count += 1
        if 'sponsored' in rels:
            sponsored_count += 1
        if 'ugc' in rels:
            ugc_count += 1

        if normalize_host(sp.hostname or '') == base_host:
            if abs_u not in internal_seen:
                internal_seen.add(abs_u)
                internal_list.append(abs_u)
                c_cls = classify_site_and_page('', abs_u, techs)
                child_pages_discovered.append({
                    'url': abs_u,
                    'pageType': c_cls['pageType'],
                    'excludedTrap': is_crawl_trap_url(abs_u),
                })
            if anchor.lower() in ('click here', 'read more', 'learn more', 'more', 'here'):
                generic_anchors += 1
        else:
            if abs_u not in external_seen:
                external_seen.add(abs_u)
                external_list.append({'url': abs_u, 'anchor': anchor[:80], 'rel': ','.join(rels)})

    emit('LINKS-INTERNAL-DEPTH', 'pass' if (internal_list and generic_anchors <= 2) else 'review', f'Internal unique={len(internal_list)}, External unique={len(external_list)}, Nofollow={nofollow_count}, Generic anchors={generic_anchors}', 'a[href]')

    # 4. Content Quality, AEO, GEO, E-E-A-T (Explicit Manual Review — no invented metrics)
    paragraphs = [x.get_text(' ', strip=True) for x in vis_clone.find_all('p') if len(x.get_text(' ', strip=True)) > 20]
    lists_tables = len(vis_clone.select('ul,ol,table'))
    subheadings = headings_summary['h2'] + headings_summary['h3'] + headings_summary['h4']
    emit('CONTENT-STRUCTURE-CLARITY', 'manual', f'{word_count} words · {subheadings} subheadings · {lists_tables} lists/tables (observational structure; manual helpfulness review required)', 'main p, h2..h4, ul, ol, table')

    q_headings = sum(1 for o in heading_outline if o['text'].endswith('?') or re.match(r'^(what|how|why|when|where|which|who|can|does|is)\b', o['text'], re.I))
    faq_detected = bool(re.search(r'\bfaq\b|frequently asked|FAQPage', html, re.I))
    emit('AEO-ANSWER-STRUCTURE', 'manual', f'Question headings={q_headings} · FAQ markers={faq_detected} · Opening summary: {(paragraphs[0][:220] if paragraphs else "None detected")}', 'headings, details, p', (paragraphs[0][:240] if paragraphs else ''))

    snippet_flags = re.findall(r'\b(nosnippet|max-snippet:[^,\s"\']+)', combined_rob, re.I)
    emit('GEO-AI-CRAWLER-CITATIONS', 'manual', f"Google-Extended allowed={r_info.get('googleExtendedAllowed')} · Preview flags={snippet_flags or 'none'} · External citation links={len(external_list)}", 'robots.txt Google-Extended, meta robots, external links')

    # JSON-LD extraction early so author/schema checks see types
    jsonld_scripts = soup.select('script[type="application/ld+json"]')
    ld_errors = 0
    ld_types: list[str] = []
    has_product = False
    has_offer = False
    has_local = False
    has_video_obj = False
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
                        for tv in t_list:
                            if tv not in ld_types:
                                ld_types.append(tv)
                            tl = str(tv).lower()
                            if tl == 'product':
                                has_product = True
                            if tl in ('offer', 'aggregateoffer') and ('price' in node or 'lowPrice' in node):
                                has_offer = True
                            if 'localbusiness' in tl or tl in ('restaurant', 'medicalclinic', 'store', 'pharmacy', 'dentist'):
                                has_local = True
                            if tl == 'videoobject':
                                has_video_obj = True
                    if 'offers' in node:
                        has_offer = True
                    stack.extend(node.values())
                elif isinstance(node, list):
                    stack.extend(node)
        except (ValueError, TypeError):
            ld_errors += 1

    has_author = bool(soup.select_one('[rel=author], meta[name=author], [itemprop=author]') or any(x in ('Person', 'Author') for x in ld_types))
    trust_links = [u for u in internal_list if re.search(r'/(about|contact|privacy|terms|team|policy|refund|shipping)', u, re.I)]
    emit('EEAT-TRANSPARENCY-YMYL', 'manual', f"Author meta/schema={has_author} · Trust/policy links={len(trust_links)} · YMYL health/finance signals={cls_info['isYmylContext']}", '[rel=author], /about, /contact, /privacy', json.dumps(trust_links[:6]))

    # 5. Responsive & Accessibility
    vp_tag = soup.find('meta', attrs={'name': re.compile(r'^viewport$', re.I)})
    vp_content = vp_tag.get('content', '') if vp_tag else ''
    blocks_zoom = bool(re.search(r'(user-scalable\s*=\s*(no|0)|maximum-scale\s*=\s*1(\.0)?(\s|,|$))', vp_content, re.I))
    emit('RESP-VIEWPORT', 'pass' if ('width=device-width' in vp_content.lower() and not blocks_zoom) else 'review', f'viewport="{vp_content or "Missing"}" · blocksZoom={blocks_zoom}', 'meta[name="viewport"]', str(vp_tag)[:200] if vp_tag else 'Missing')
    emit('RESP-VISUAL-INSPECT', 'manual', 'Run Visual Inspector tab to launch real headless Chromium across 320px–2560px with axe-core WCAG inspection.', 'Chromium Visual Worker')

    has_main = bool(soup.find('main'))
    unlabeled_inputs = sum(
        1 for inp in soup.select('input:not([type=hidden]):not([type=submit]):not([type=button]), select, textarea')
        if not (inp.get('aria-label') or inp.get('aria-labelledby') or inp.find_parent('label') or (inp.get('id') and soup.find('label', attrs={'for': inp['id']})))
    )
    empty_interactive = 0
    for ctrl in soup.select('button, a[href]'):
        if not ctrl.get_text(' ', strip=True) and not ctrl.get('aria-label') and not ctrl.get('title'):
            ia = ctrl.find('img', attrs={'alt': True})
            if not ia or not ia.get('alt', '').strip():
                empty_interactive += 1
    emit('A11Y-LANDMARKS-LABELS', 'pass' if (has_main and unlabeled_inputs == 0 and empty_interactive == 0) else 'review', f'<main>={has_main}, unlabeled form fields={unlabeled_inputs}, empty links/buttons={empty_interactive}', 'main, label, button, a[href]')

    # 6. Performance & CWV Readiness
    html_bytes = len((html or '').encode('utf-8'))
    enc = headers.get('content-encoding', 'none')
    cache_ctrl = headers.get('cache-control', 'none')
    emit('PERF-TTFB-COMPRESSION', 'pass' if (fetch_ms <= 1200 and html_bytes <= 500_000) else 'review', f'Fetch={fetch_ms}ms · HTML={round(html_bytes / 1024, 1)}KB · Encoding={enc} · Cache-Control={cache_ctrl}', 'HTTP Response Timing & Headers')

    blocking_scripts = sum(1 for sc in (soup.head.select('script[src]') if soup.head else []) if not sc.has_attr('defer') and not sc.has_attr('async') and sc.get('type', '').lower() != 'module')
    stylesheets = len(soup.select('link[rel~=stylesheet]'))
    emit('PERF-RENDER-BLOCKING', 'pass' if blocking_scripts <= 2 else 'review', f'{blocking_scripts} blocking <script src> in <head>; {stylesheets} stylesheet(s)', 'head > script[src]:not([defer]):not([async])')
    emit('PERF-PSI-CWV', 'unknown', 'Use PageSpeed Insights section (mobile & desktop) when PSI_API_KEY / quota is available for CrUX & Lighthouse data.', 'Google PSI v5 API')

    # 7. UX/CRO & Social/Tracking
    ctas = len([el for el in soup.select('a, button') if re.search(r'(get started|free|quote|contact|book|buy|add to cart|shop|auditor|consult|demo)', el.get_text(' ', strip=True), re.I)])
    has_contact = bool(re.search(r'mailto:|tel:|/contact', html, re.I))
    emit('UX-CRO-CONVERSION', 'manual', f'{ctas} action CTA candidates · Contact link present={has_contact} · Forms={len(soup.find_all("form"))}', 'a, button, form')

    og_title = (soup.find('meta', attrs={'property': 'og:title'}) or {}).get('content', '')
    og_desc = (soup.find('meta', attrs={'property': 'og:description'}) or {}).get('content', '')
    og_img = (soup.find('meta', attrs={'property': 'og:image'}) or {}).get('content', '')
    tw_card = (soup.find('meta', attrs={'name': 'twitter:card'}) or {}).get('content', '')
    social_profiles = [x['url'] for x in external_list if re.search(r'(facebook\.com|instagram\.com|linkedin\.com|x\.com|twitter\.com|youtube\.com|tiktok\.com)', x['url'], re.I)]
    analytics_tags = [t['name'] for t in techs if t['category'] in ('Analytics', 'Tag Manager', 'Advertising Pixel', 'Session Analytics', 'Heatmap Analytics', 'Advertising')]
    emit('SOCIAL-OG-TRACKING', 'pass' if (og_title and og_desc and og_img) else 'review', f'og:title={bool(og_title)}, og:desc={bool(og_desc)}, og:image={bool(og_img)}, twitter:card={bool(tw_card)} · Profiles={len(social_profiles)} · Tracking={analytics_tags}', 'meta[property^="og:"], meta[name="twitter:card"]')

    # 8. Specialized SEO: Local, Ecommerce, International, Image, Video, Structured Data
    is_local_biz = cls_info['businessType'] in ('local', 'healthcare') or has_local
    has_phone = bool(re.search(r'tel:|\+?\d[\d\-\s]{7,}\d', html))
    has_maps = bool(re.search(r'maps\.google|goo\.gl/maps|g\.page', html, re.I))
    emit('LOCAL-BUSINESS-NAP', 'pass' if (has_local and has_phone) else ('review' if is_local_biz else 'na'), f'LocalBusiness schema={has_local}, phone={has_phone}, Google Maps link={has_maps}' if is_local_biz else 'Not applicable (non-local storefront default)', 'LocalBusiness JSON-LD, tel:')

    has_ecom_policies = bool(re.search(r'shipping|return|refund', html, re.I))
    emit('ECOM-PRODUCT-OFFER', ('pass' if (has_product and has_offer) else 'review') if cls_info['isEcommerceSite'] else 'na', f'Ecommerce={cls_info["isEcommerceSite"]} · Product={has_product}, Offer/price={has_offer}, Policies={has_ecom_policies}' if cls_info['isEcommerceSite'] else 'Not applicable (not an ecommerce site/page)', 'Product/Offer JSON-LD')

    html_el = soup.find('html')
    html_lang = (html_el.get('lang', '').strip() if html_el else '')
    hreflangs = soup.select('link[rel~=alternate][hreflang]')
    invalid_hl = [hl.get('hreflang', '').strip() for hl in hreflangs if not re.match(r'^(x-default|[a-z]{2}(-[a-z]{2})?)$', hl.get('hreflang', '').strip(), re.I)]
    lang_ok = bool(re.match(r'^[a-z]{2,3}(-[a-z0-9]{2,4})?$', html_lang, re.I))
    emit('INTL-LANG-HREFLANG', 'pass' if (lang_ok and not invalid_hl) else 'review', f'<html lang="{html_lang or "Missing"}"> · hreflang links={len(hreflangs)} · invalid={invalid_hl}', 'html[lang], link[hreflang]')

    imgs = soup.find_all('img')
    missing_alt = sum(1 for im in imgs if not im.has_attr('alt'))
    deco_empty_alt = sum(1 for im in imgs if im.has_attr('alt') and im.get('alt', '').strip() == '')
    missing_dims = sum(1 for im in imgs if not (im.has_attr('width') and im.has_attr('height')))
    srcset_count = sum(1 for im in imgs if im.has_attr('srcset'))
    modern_imgs = sum(1 for im in imgs if re.search(r'\.(webp|avif)(\?|$)', im.get('src', ''), re.I))
    emit('IMG-ALT-CLS-RESPONSIVE', 'na' if not imgs else ('pass' if (missing_alt == 0 and missing_dims <= max(1, len(imgs) // 3)) else 'review'), f'Images={len(imgs)} · missing alt attr={missing_alt} (decorative empty alt={deco_empty_alt}) · missing width/height={missing_dims} · srcset={srcset_count} · webp/avif={modern_imgs}', 'img[alt], img[width][height], img[srcset]')

    vids = len(soup.select('video, iframe[src*="youtube"], iframe[src*="youtu.be"], iframe[src*="vimeo"]'))
    emit('VIDEO-DISCOVERABILITY', 'na' if vids == 0 else ('pass' if has_video_obj else 'review'), f'{vids} embedded video(s); VideoObject schema={has_video_obj}' if vids else 'No embedded videos detected on page', 'video, iframe, VideoObject')

    microdata_count = len(soup.select('[itemscope]'))
    emit('SCHEMA-JSONLD-VALID', 'review' if ld_errors else ('pass' if (jsonld_scripts or microdata_count) else 'review'), f'{len(jsonld_scripts)} JSON-LD block(s) ({ld_errors} invalid) · {microdata_count} Microdata node(s) · @types={ld_types}', 'script[type="application/ld+json"], [itemscope]')

    # 9. Security Headers & Public DNS (Passive public info)
    sec_hits = {
        'hsts': bool(headers.get('strict-transport-security')),
        'nosniff': 'nosniff' in headers.get('x-content-type-options', '').lower(),
        'frameProtection': bool(headers.get('x-frame-options') or 'frame-ancestors' in headers.get('content-security-policy', '').lower()),
        'referrerPolicy': bool(headers.get('referrer-policy')),
        'spf': bool(public_dns.get('spfRecord')),
        'dmarc': bool(public_dns.get('dmarcRecord')),
    }
    emit('SEC-HEADERS-DNS', 'pass' if (sec_hits['hsts'] and sec_hits['nosniff'] and (sec_hits['spf'] or sec_hits['dmarc'])) else 'review', json.dumps(sec_hits), 'HTTP Response Security Headers & DNS TXT')

    summary = compute_weighted_summary(checks)
    priority_order = {'critical': 0, 'high': 1, 'medium': 2, 'low': 3, 'info': 4}
    priority_recs = sorted(
        [c for c in checks if c['state'] in ('critical', 'review')],
        key=lambda x: (0 if x['state'] == 'critical' else 1, priority_order.get(x['severity'], 3)),
    )

    return {
        'url': url,
        'statusCode': status,
        'fetchMs': fetch_ms,
        'htmlBytes': html_bytes,
        'redirectHops': hops,
        'title': title,
        'description': desc,
        'h1': h1_texts[0] if h1_texts else '',
        'canonical': canon_href,
        'schemaTypes': ld_types,
        'keyword': keyword,
        'wordCount': word_count,
        'classification': cls_info,
        'platform': platform,
        'technologies': techs,
        'publicDns': public_dns,
        'headingsSummary': headings_summary,
        'headingOutline': heading_outline,
        'linksSummary': {
            'internalCount': len(internal_list),
            'externalCount': len(external_list),
            'nofollowCount': nofollow_count,
            'sponsoredCount': sponsored_count,
            'ugcCount': ugc_count,
            'genericAnchorsCount': generic_anchors,
            'topInternalLinks': internal_list[:30],
            'topExternalLinks': external_list[:20],
        },
        'imagesSummary': {
            'total': len(imgs),
            'missingAlt': missing_alt,
            'decorativeEmptyAlt': deco_empty_alt,
            'missingDimensions': missing_dims,
            'srcsetCount': srcset_count,
            'modernFormatCount': modern_imgs,
        },
        'socialTracking': {
            'ogTitle': og_title,
            'ogDescription': og_desc,
            'ogImage': og_img,
            'twitterCard': tw_card,
            'socialProfiles': social_profiles[:10],
            'analyticsTags': analytics_tags,
        },
        'childPagesDiscovered': child_pages_discovered[:120],
        'internalCount': len(internal_list),
        'externalCount': len(external_list),
        'internal': [c['url'] for c in child_pages_discovered if not c['excludedTrap']][:100],
        'checks': checks,
        'priorityRecommendations': [
            {
                'ruleId': r['ruleId'],
                'name': r['name'],
                'category': r['category'],
                'priority': 'High Priority' if r['severity'] in ('critical', 'high') else ('Medium Priority' if r['severity'] == 'medium' else 'Low Priority'),
                'state': r['state'],
                'fix': r['fix'],
            }
            for r in priority_recs[:14]
        ],
        'scores': summary['scores'],
        'overall': summary['overall'],
        'counts': summary['counts'],
        'coveragePct': summary['coveragePct'],
        'confidence': summary['confidence'],
        'internalWeights': summary['internalWeights'],
        'actionPlan': build_action_plan([{'url': url, 'checks': checks}]),
        'drafts': {
            'title': f"{(h1_texts[0] if h1_texts else title)} | Optimized Title Draft"[:65] if (h1_texts or title) else '',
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
