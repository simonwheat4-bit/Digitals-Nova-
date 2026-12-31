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


def test_unified_job_orchestration_concurrency_and_cancel(monkeypatch, tmp_path):
    db_file = tmp_path / 'rp_v4_jobs.sqlite'
    monkeypatch.setenv('RANKPULSE_DB_PATH', str(db_file))
    monkeypatch.setenv('RANKPULSE_DISABLE_RATELIMIT', '1')
    monkeypatch.setenv('RANKPULSE_SKIP_DNS_LOOKUP', '1')
    monkeypatch.setenv('RANKPULSE_ALLOW_TEST_LOCALHOST', '1')

    # Mock outbound network calls cleanly so orchestrator DAG finishes deterministically
    import backend.orchestrator as orch
    sample_html = '<html lang="en"><head><title>Orchestrated Site</title><meta name="description" content="Clean desc"><meta name="viewport" content="width=device-width, initial-scale=1"></head><body><main><h1>Hello World</h1><p>Helpful unique overview content describing verified services clearly.</p><a href="/about">About</a><a href="/contact">Contact</a></main></body></html>'
    monkeypatch.setattr(orch, 'validate', lambda u: None)
    monkeypatch.setattr(orch, 'robots_and_sitemap', lambda u: {'rankpulseAllowed': True, 'googlebotAllowed': True, 'googleExtendedAllowed': True, 'robotsStatus': 200, 'sitemapValidXml': True, 'sitemapEntryCount': 2, 'sitemapUrlsSample': ['https://orch-test.example.com/about']})
    monkeypatch.setattr(orch, 'fetch', lambda u, timeout=12.0: (u, 200, {'content-type': 'text/html', 'strict-transport-security': 'max-age=31536000'}, sample_html.encode(), [], 40, '93.184.216.34'))
    monkeypatch.setattr(orch, 'fetch_pagespeed_insights', lambda u, strategy='both': {'available': True, 'strategy': 'both', 'mobile': {'available': True, 'lighthouseScores': {'performance': 92}, 'labMetrics': {'lcp': '1.8s', 'cls': '0.02'}}, 'desktop': {'available': True, 'lighthouseScores': {'performance': 98}, 'labMetrics': {'lcp': '0.9s', 'cls': '0.01'}}})

    client = TestClient(app)
    s_hdr = {'X-RankPulse-Session': 'session_orch_worker_01'}
    st_res = client.post('/api/rankpulse/job_start', json={'url': 'https://orch-test.example.com/', 'pages': 2, 'runResponsive': False}, headers=s_hdr)
    assert st_res.status_code == 200
    jid = st_res.json()['jobId']
    assert 'discovery' in st_res.json()['stages'] and 'finalize' in st_res.json()['stages']

    import time
    final_data = None
    for _ in range(40):
        poll = client.get(f'/api/rankpulse/job_status?jobId={jid}', headers=s_hdr).json()
        if poll['status'] in ('completed', 'failed'):
            final_data = poll
            break
        time.sleep(0.1)
    assert final_data and final_data['status'] == 'completed'
    rep = final_data['report']
    assert rep['sitewideSummary']['pagesAudited'] == 2
    assert rep['psiData']['mobile']['lighthouseScores']['performance'] == 92
    assert rep['smartFixerPlan'] is not None
    # Verify cancellation endpoint works cleanly
    from backend.storage import create_audit_job
    c_job = create_audit_job(st_res.json().get('ownerHash') or orch.load_knowledge_engine() and __import__('backend.storage', fromlist=['resolve_owner_hash']).resolve_owner_hash('session_cancel_01'), 'https://example.com/', '', 1, [], orch.default_pipeline_stages())
    c_res = client.post('/api/rankpulse/job_cancel', json={'jobId': c_job['jobId']}, headers={'X-RankPulse-Session': 'session_cancel_01'})
    assert c_res.status_code == 200 and c_res.json()['status'] == 'cancelled'


def test_html_fixture_noindex_canonical_and_alt_checks(monkeypatch):
    monkeypatch.setenv('RANKPULSE_SKIP_DNS_LOOKUP', '1')
    bad_html = '''
    <html>
      <head>
        <meta name="robots" content="noindex, nofollow">
        <link rel="canonical" href="https://other-domain.example.net/duplicate">
        <link rel="alternate" hreflang="en-ae" href="https://fixture.example.com/ae/">
      </head>
      <body>
        <main>
          <h1>First Heading</h1>
          <h1>Duplicate H1 Heading</h1>
          <img src="hero.jpg">
        </main>
      </body>
    </html>
    '''
    res = analyze(bad_html, 'https://fixture.example.com/landing', google_allowed=True)
    by_id = {c['ruleId']: c for c in res['checks']}
    assert by_id['ONPAGE-TITLE']['state'] in ('critical', 'review')
    assert by_id['ONPAGE-META-DESC']['state'] in ('critical', 'review')
    assert res['headingsSummary']['h1'] == 2
    assert res['imagesSummary']['missingAlt'] >= 1
    assert 'noindex' in str(res.get('metaRobots') or '').lower() or any('noindex' in str(c.get('evidence', '')).lower() for c in res['checks'])


def test_html_fixture_robots_blocked_and_psi_unavailable(monkeypatch):
    monkeypatch.setenv('RANKPULSE_SKIP_DNS_LOOKUP', '1')
    html = '<html lang="en"><head><title>Blocked Page</title><meta name="description" content="Clean desc"></head><body><main><h1>Blocked Page</h1></main></body></html>'
    res = analyze(html, 'https://blocked.example.com/', google_allowed=False, robots_info={'googlebotAllowed': False, 'robotsStatus': 200, 'sitemapValidXml': False})
    by_id = {c['ruleId']: c for c in res['checks']}
    assert any(c['state'] in ('critical', 'review') and 'robot' in (c['ruleId'] + c['name']).lower() for c in res['checks'])
    assert res['scores']['Performance & CWV'] is None or res['sectionMeta']['Performance & CWV']['status'] != 'Tested'

    from backend import integrations
    monkeypatch.setattr(integrations, 'validate', lambda u: None)
    monkeypatch.delenv('PSI_API_KEY', raising=False)
    monkeypatch.delenv('GOOGLE_PAGESPEED_API_KEY', raising=False)
    class MockResp:
        status_code = 429
        def json(self): return {'error': {'message': 'Quota exceeded'}}
    monkeypatch.setattr(integrations.httpx, 'get', lambda *a, **kw: MockResp())
    psi = integrations.fetch_pagespeed_insights('https://blocked.example.com/', strategy='mobile')
    assert psi['available'] is False

