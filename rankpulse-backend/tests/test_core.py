import json
import os
import tempfile
from pathlib import Path

import pytest
from fastapi.testclient import TestClient

from backend.analyzer import analyze, detect_cross_page_duplicates
from backend.fetch import robots_and_sitemap, validate
from backend.knowledge import load_knowledge_engine
from backend.main import app


def test_knowledge_engine_schema():
    engine = load_knowledge_engine()
    rules = engine['rules']
    assert len(rules) >= 28
    required_keys = {
        'ruleId', 'name', 'category', 'classification', 'description',
        'detectionMethod', 'evidenceSchema', 'severity', 'applicablePageTypes',
        'recommendedSolution', 'officialSourceUrl', 'lastVerifiedDate',
        'confidenceLevel', 'verificationMode', 'weight',
    }
    valid_classes = {'official_requirement', 'recommended_best_practice', 'industry_research', 'experimental_heuristic'}
    for r in rules:
        assert required_keys.issubset(r.keys()), f"Missing fields in {r.get('ruleId')}"
        assert r['classification'] in valid_classes
        assert r['lastVerifiedDate'] == '2026-12-17'


def test_noindex_and_manual_separation():
    html = '<html lang="en"><head><title>Example Medical Clinic</title><meta name="robots" content="noindex"></head><body><main><h1>Example</h1><p>Short paragraph for testing clarity and helpfulness.</p></main></body></html>'
    a = analyze(html, 'https://example.com/page', google_allowed=True)
    noindex_check = next(c for c in a['checks'] if c['ruleId'] == 'TECH-NOINDEX-CHECK')
    assert noindex_check['state'] == 'critical'
    assert a['scores']['AEO & GEO'] is None
    assert a['scores']['Trust & E-E-A-T'] is None
    assert next(c for c in a['checks'] if c['ruleId'] == 'AEO-ANSWER-CLARITY')['verificationMode'] == 'manual'


def test_ecommerce_schema_hreflang_a11y_perf():
    html = '''
    <html>
      <head>
        <title>Buy Vitamin C</title>
        <script src="/blocking.js"></script>
        <script type="application/ld+json">{bad json</script>
      </head>
      <body>
        <img src="bottle.jpg">
        <button></button>
        <form><input type="text" name="email"></form>
        <button>Add to cart - PKR 1500</button>
        <form action="/cart/add" method="post" class="add_to_cart"></form>
      </body>
    </html>
    '''
    a = analyze(html, 'https://shop.example.com/products/vit-c', headers={}, google_allowed=True)
    by_id = {c['ruleId']: c for c in a['checks']}
    assert by_id['SCHEMA-JSONLD-SYNTAX']['state'] == 'review'
    assert by_id['A11Y-IMG-ALT']['state'] == 'review'
    assert by_id['A11Y-LANDMARKS']['state'] == 'review'
    assert by_id['ECOM-PRODUCT-SCHEMA']['state'] == 'review'
    assert by_id['INTL-HTML-LANG']['state'] == 'review'
    assert by_id['PERF-CLS-DIMENSIONS']['state'] == 'review'
    assert by_id['RESP-VIEWPORT']['state'] == 'review'


def test_valid_ecommerce_and_hreflang_pass():
    html = '''
    <html lang="en">
      <head>
        <title>Cartilox Tablets — Phlox Nutraceuticals Official Store</title>
        <meta name="description" content="Clinically balanced glucosamine and chondroitin supplement for joint flexibility and comfort in Pakistan.">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <link rel="canonical" href="https://shop.example.com/products/cartilox">
        <link rel="alternate" hreflang="en" href="https://shop.example.com/products/cartilox">
        <link rel="alternate" hreflang="x-default" href="https://shop.example.com/products/cartilox">
        <meta property="og:title" content="Cartilox Tablets">
        <meta property="og:description" content="Joint health supplement">
        <meta property="og:image" content="https://shop.example.com/img.jpg">
        <script defer src="/app.js"></script>
        <script type="application/ld+json">
          {"@context":"https://schema.org","@type":"Product","name":"Cartilox","offers":{"@type":"Offer","price":"2000","priceCurrency":"PKR"}}
        </script>
      </head>
      <body>
        <main>
          <h1>Cartilox Joint Support Tablets</h1>
          <h2>Key Benefits</h2>
          <img src="c.jpg" width="400" height="400" alt="Cartilox bottle">
          <a href="/collections/all">Browse Supplements</a>
          <button>Add to cart PKR 2000</button>
        </main>
      </body>
    </html>
    '''
    a = analyze(html, 'https://shop.example.com/products/cartilox', headers={'strict-transport-security': 'max-age=31536000', 'x-content-type-options': 'nosniff'}, google_allowed=True, robots_info={'googlebotAllowed': True, 'robotsStatus': 200, 'sitemapValidXml': True, 'sitemapEntryCount': 12, 'sitemapCheckedUrl': 'https://shop.example.com/sitemap.xml'}, fetch_ms=120)
    by_id = {c['ruleId']: c for c in a['checks']}
    for rid in ['TECH-HTTP-200', 'TECH-HTTPS', 'TECH-CANONICAL', 'TECH-SITEMAP', 'ONPAGE-TITLE', 'ONPAGE-META-DESC', 'ONPAGE-H1-PRIMARY', 'ONPAGE-HEADING-ORDER', 'ECOM-PRODUCT-SCHEMA', 'INTL-HTML-LANG', 'INTL-HREFLANG', 'A11Y-IMG-ALT', 'A11Y-LANDMARKS', 'PERF-RENDER-BLOCKING', 'PERF-CLS-DIMENSIONS', 'RESP-VIEWPORT', 'SEC-HEADERS']:
        assert by_id[rid]['state'] == 'pass', f"{rid} unexpectedly {by_id[rid]}"


def test_cross_page_duplicates():
    dups = detect_cross_page_duplicates([
        {'url': 'https://ex.com/a', 'title': 'Same Title', 'description': 'Same Desc'},
        {'url': 'https://ex.com/b', 'title': 'Same Title', 'description': 'Same Desc'},
    ])
    assert len(dups['duplicateTitles']) == 1
    assert len(dups['duplicateDescriptions']) == 1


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
def test_ssrf_private_and_reserved_blocked(url):
    with pytest.raises(ValueError):
        validate(url)


def test_fastapi_routes_and_sqlite_history(monkeypatch, tmp_path):
    db_file = tmp_path / 'test_rp.sqlite'
    monkeypatch.setenv('RANKPULSE_DB_PATH', str(db_file))
    monkeypatch.setenv('RANKPULSE_DISABLE_RATELIMIT', '1')
    client = TestClient(app)

    assert client.get('/api/rankpulse/health').status_code == 200
    rules_resp = client.get('/api/rankpulse/rules')
    assert rules_resp.status_code == 200
    assert len(rules_resp.json()['rules']) >= 28

    # SSRF blocked on API
    assert client.post('/api/rankpulse/audit', json={'url': 'http://127.0.0.1'}).status_code == 400

    # Extractive AI fixer using passed auditData (without re-crawling)
    ai_resp = client.post('/api/rankpulse/ai', json={
        'url': 'https://example.com/',
        'auditData': {
            'url': 'https://example.com/',
            'title': 'Example Store',
            'description': '',
            'h1': 'Welcome to Example Store',
            'drafts': {'title': 'Example Store | Official', 'description': 'Shop verified essentials online.'},
            'checks': [{'ruleId': 'ONPAGE-META-DESC', 'severity': 'medium', 'state': 'review', 'name': 'Meta Desc', 'evidence': 'Missing', 'fix': 'Add description', 'officialSourceUrl': 'https://developers.google.com/search/docs/fundamentals/seo-starter-guide'}],
        },
    })
    assert ai_resp.status_code == 200
    assert 'extractive' in ai_resp.json()['mode']
