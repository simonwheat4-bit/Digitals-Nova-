import pytest
from fastapi.testclient import TestClient

from backend.analyzer import analyze, detect_cross_page_duplicates
from backend.classifier_dns import classify_site_and_page, detect_technologies, is_crawl_trap_url
from backend.fetch import validate
from backend.knowledge import load_knowledge_engine
from backend.main import app


def test_knowledge_engine_v4_no_arbitrary_quotas():
    engine = load_knowledge_engine()
    rules = engine['rules']
    assert len(rules) >= 34
    assert engine['schemaVersion'] == '4.0.0'
    valid_classes = {'official_requirement', 'official_recommendation', 'recommended_best_practice', 'industry_research', 'experimental_heuristic'}
    for r in rules:
        assert r['classification'] in valid_classes
        assert r['lastVerifiedDate'] == '2026-12-18'


def test_technology_business_and_page_classification():
    html = '''
    <html lang="en">
      <head>
        <script src="https://cdn.shopify.com/s/files/1/store.js"></script>
        <script src="https://www.googletagmanager.com/gtag/js?id=G-ABC123"></script>
        <script type="application/ld+json">{"@context":"https://schema.org","@type":"Product","name":"Cartilox"}</script>
      </head>
      <body>Shopify.shop = "phlox.myshopify.com"; Supplement vitamin dosage clinic.</body>
    </html>
    '''
    techs = detect_technologies(html, {'server': 'cloudflare', 'strict-transport-security': 'max-age=31536000', 'alt-svc': 'h3=":443"'})
    names = {t['name'] for t in techs}
    assert {'Shopify', 'Google Analytics (GA4)', 'Cloudflare', 'HSTS', 'HTTP/3 (QUIC)'}.issubset(names)
    cls = classify_site_and_page(html, 'https://phloxofficial.com/products/cartilox', techs)
    assert cls['platform'] == 'Shopify'
    assert cls['businessType'] == 'ecommerce'
    assert cls['pageType'] == 'product'
    assert cls['isYmylContext'] is True
    assert is_crawl_trap_url('https://phloxofficial.com/cart') is True
    assert is_crawl_trap_url('https://phloxofficial.com/checkout') is True
    assert is_crawl_trap_url('https://phloxofficial.com/products/cartilox') is False


def test_v4_section10_accuracy_regressions(monkeypatch):
    monkeypatch.setenv('RANKPULSE_SKIP_DNS_LOOKUP', '1')
    # Regression test: Shopify homepage with announcement bar, Organization schema, single unlabeled control
    html = '''
    <html lang="en">
      <head>
        <title>Phlox Storefront Home</title>
        <meta name="description" content="Trusted supplements storefront.">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <script src="https://cdn.shopify.com/s/files/1/store.js"></script>
        <script type="application/ld+json">{"@context":"https://schema.org","@type":"Organization","name":"Phlox"}</script>
      </head>
      <body>
        <div class="announcement-bar"><p>FREE SHIPPING ON ORDERS OVER PKR 3000!</p></div>
        <header><nav><a href="/collections/all">Shop All</a><button type="button" class="icon-btn"></button></nav></header>
        <main>
          <h1>Wellness Formulated Cleanly</h1>
          <p>Explore science-backed nutritional supplements designed to support daily wellness with transparent sourcing.</p>
          <a href="/about">About Us</a><a href="/contact">Contact</a><a href="/policies/refund-policy">Returns</a>
        </main>
      </body>
    </html>
    '''
    a = analyze(html, 'https://phlox-test.example.com/', google_allowed=True)
    by_id = {c['ruleId']: c for c in a['checks']}
    # Responsive must NOT report 100% when Playwright did not run
    assert a['scores']['Usability & Responsive'] is None
    assert a['sectionMeta']['Usability & Responsive']['status'] == 'Not Tested'
    # E-commerce homepage must NOT trigger ECOM-PRODUCT-OFFER warning
    assert by_id['ECOM-PRODUCT-OFFER']['state'] == 'na'
    assert by_id['ECOM-MERCHANT-IDENTITY']['state'] == 'pass'
    # Announcement bar MUST NOT pollute cleanMainParagraphs intro
    assert 'FREE SHIPPING' not in (a['drafts']['intro'] or '')
    assert 'science-backed nutritional supplements' in (a['drafts']['intro'] or '')
    # Accessibility must NOT collapse to 0% when landmarks pass & 1 icon button misses aria-label
    assert a['scores']['Accessibility'] is not None and a['scores']['Accessibility'] > 0
    # Single-page audit must state Not Tested for cross-page duplicates
    dup = detect_cross_page_duplicates([a])
    assert 'Not Tested' in dup['status']


def test_valid_ecommerce_passes_without_arbitrary_word_count(monkeypatch):
    monkeypatch.setenv('RANKPULSE_SKIP_DNS_LOOKUP', '1')
    html = '''
    <html lang="en">
      <head>
        <title>Cartilox Joint Tablets</title>
        <meta name="description" content="Official supplement product details.">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <link rel="canonical" href="https://shop.example.com/products/cartilox">
        <meta property="og:title" content="Cartilox"><meta property="og:description" content="Desc"><meta property="og:image" content="https://shop.example.com/i.jpg">
        <script type="application/ld+json">
          {"@context":"https://schema.org","@type":"Product","name":"Cartilox","offers":{"@type":"Offer","price":"2000","priceCurrency":"PKR"}}
        </script>
      </head>
      <body>
        <main>
          <h1>Cartilox</h1>
          <img src="c.webp" width="400" height="400" alt="Cartilox bottle">
          <a href="/collections/all">Browse Supplements</a>
          <form action="/cart/add"><button type="submit">Add to cart</button></form>
        </main>
      </body>
    </html>
    '''
    a = analyze(html, 'https://shop.example.com/products/cartilox', headers={'strict-transport-security': 'max-age=31536000', 'x-content-type-options': 'nosniff'}, google_allowed=True, robots_info={'googlebotAllowed': True, 'robotsStatus': 200, 'sitemapValidXml': True, 'sitemapEntryCount': 10, 'sitemapCheckedUrl': 'https://shop.example.com/sitemap.xml'}, fetch_ms=95)
    by_id = {c['ruleId']: c for c in a['checks']}
    assert by_id['ECOM-PRODUCT-OFFER']['state'] == 'pass'
    assert by_id['ONPAGE-TITLE']['state'] == 'pass'
    assert by_id['ONPAGE-META-DESC']['state'] == 'pass'
    assert a['headingsSummary']['h1'] == 1
    assert len(a['actionPlan']['day7']) == 0


@pytest.mark.parametrize('url', [
    'http://127.0.0.1',
    'http://169.254.169.254/latest/meta-data/',
    'http://100.64.0.1/',
    'http://[::ffff:127.0.0.1]/',
    'file:///etc/passwd',
    'http://[::1]',
    'http://user:pass@example.com/',
    'https://example.com:8443/',
])
def test_ssrf_blocked(url):
    with pytest.raises(ValueError):
        validate(url)


def test_tenant_isolation_tasks_share_copilot(monkeypatch, tmp_path):
    db_file = tmp_path / 'rp_v3_test.sqlite'
    monkeypatch.setenv('RANKPULSE_DB_PATH', str(db_file))
    monkeypatch.setenv('RANKPULSE_DISABLE_RATELIMIT', '1')
    monkeypatch.setenv('RANKPULSE_SKIP_DNS_LOOKUP', '1')
    client = TestClient(app)

    from backend.storage import resolve_owner_hash, save_audit_report
    oh_a = resolve_owner_hash('session_alpha_123456')
    aid = save_audit_report('https://example.com/', 'seo', {'pages': [{'url': 'https://example.com/', 'platform': 'Shopify', 'overall': 85, 'scores': {'Technical SEO': 100}, 'counts': {'critical': 0, 'warning': 1, 'pass': 10}, 'checks': []}]}, owner_hash=oh_a)

    # Tenant B cannot read Tenant A's history or create share links for Tenant A
    h_b = client.get('/api/rankpulse/history', headers={'X-RankPulse-Session': 'session_beta_999999'})
    assert h_b.status_code == 200
    assert len(h_b.json()['items']) == 0
    deny_share = client.post('/api/rankpulse/share_create', json={'auditId': aid}, headers={'X-RankPulse-Session': 'session_beta_999999'})
    assert deny_share.status_code == 404

    # Tenant A sees own audit, toggles task, creates share link, resolves noindex share
    h_a = client.get('/api/rankpulse/history', headers={'X-RankPulse-Session': 'session_alpha_123456'})
    assert len(h_a.json()['items']) == 1
    tsk = client.post('/api/rankpulse/task_toggle', json={'auditId': aid, 'ruleId': 'TECH-SITEMAP', 'pageUrl': 'https://example.com/', 'status': 'fixed'}, headers={'X-RankPulse-Session': 'session_alpha_123456'})
    assert tsk.status_code == 200 and tsk.json()['task']['status'] == 'fixed'
    sh = client.post('/api/rankpulse/share_create', json={'auditId': aid, 'days': 7}, headers={'X-RankPulse-Session': 'session_alpha_123456'})
    assert sh.status_code == 200
    tok = sh.json()['token']
    resolved = client.get(f'/api/rankpulse/share?token={tok}')
    assert resolved.status_code == 200 and resolved.json()['noindexEnforced'] is True

    # Bilingual English + Roman Urdu SEO Copilot + Deterministic 9-part Fixer + Connectors no-leak
    cop = client.post('/api/rankpulse/copilot', json={'question': 'SEO kaise fix karo?', 'auditData': {'url': 'https://example.com/', 'platform': 'Shopify', 'checks': [{'ruleId': 'ONPAGE-TITLE', 'name': 'Title', 'state': 'review', 'severity': 'high', 'fix': 'Update title'}]}}, headers={'X-RankPulse-Session': 'session_alpha_123456'})
    assert cop.status_code == 200 and cop.json()['language'] == 'roman_urdu'
    fix_res = client.post('/api/rankpulse/ai', json={'url': 'https://example.com/', 'ruleId': 'ONPAGE-TITLE', 'auditData': {'url': 'https://example.com/', 'platform': 'Shopify', 'checks': [{'ruleId': 'ONPAGE-TITLE', 'name': 'Title', 'state': 'review', 'severity': 'high', 'fix': 'Update title'}]}}, headers={'X-RankPulse-Session': 'session_alpha_123456'})
    assert fix_res.status_code == 200 and len(fix_res.json()['plan']['priorityFixes']) == 1
    conn = client.get('/api/rankpulse/connectors').json()['connectors']
    assert 'provider' not in conn['aiProvider']  # never leak vendor name publicly
