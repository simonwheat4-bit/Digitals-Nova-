import hmac
import os
import threading
import time
from collections import defaultdict
from pathlib import Path

from fastapi import APIRouter, FastAPI, HTTPException, Request as FastAPIRequest
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel, Field

from backend.analyzer import analyze, detect_cross_page_duplicates
from backend.fetch import fetch, robots_and_sitemap, validate
from backend.integrations import fetch_pagespeed_insights, generate_ai_fix_plan
from backend.knowledge import load_knowledge_engine
from backend.responsive import audit_responsive
from backend.storage import get_audit_by_id, list_audit_history, save_audit_report

app = FastAPI(title='RankPulse AI — Powered by DigitalsNova', version='2.0.0')

_CONCURRENCY_SEM = threading.Semaphore(int(os.getenv('RANKPULSE_MAX_CONCURRENT', '4')))
_RATE_LOCK = threading.Lock()
_IP_HITS: dict[str, list[float]] = defaultdict(list)


class AuditRequest(BaseModel):
    url: str = Field(max_length=2048)
    keyword: str = Field(default='', max_length=200)
    pages: int = Field(default=1, ge=1, le=10)
    strategy: str = Field(default='mobile', pattern='^(mobile|desktop)$')
    auditData: dict | None = None


def _check_rate_limit(req: FastAPIRequest):
    if os.getenv('RANKPULSE_DISABLE_RATELIMIT') == '1':
        return
    ip = req.client.host if req.client else 'unknown'
    now = time.time()
    limit = int(os.getenv('RANKPULSE_RATE_LIMIT_PER_MIN', '20'))
    with _RATE_LOCK:
        hits = [t for t in _IP_HITS[ip] if now - t < 60.0]
        if len(hits) >= limit:
            raise HTTPException(status_code=429, detail='Rate limit exceeded. Wait a minute before running another scan.')
        hits.append(now)
        _IP_HITS[ip] = hits


def _verify_proxy_secret(req: FastAPIRequest):
    expected = os.getenv('RANKPULSE_PROXY_SECRET', '').strip()
    if expected:
        got = req.headers.get('x-rankpulse-proxy-secret', '')
        if not hmac.compare_digest(got, expected):
            raise HTTPException(status_code=403, detail='Invalid proxy secret')


def _audit_single_url(url: str, keyword: str, r_info: dict | None = None) -> dict:
    r_data = r_info or robots_and_sitemap(url)
    if r_data.get('rankpulseAllowed') is False:
        raise ValueError('Crawler permission blocked in robots.txt for RankPulseAudit')
    final_url, status, headers, body, hops, fetch_ms = fetch(url)
    ct = headers.get('content-type', '').lower()
    if 'html' not in ct and 'xhtml' not in ct:
        raise ValueError(f'Target returned non-HTML content-type: {ct or "unknown"}')
    return analyze(
        body.decode('utf-8', 'replace'),
        final_url,
        status=status,
        headers=headers,
        google_allowed=r_data.get('googlebotAllowed'),
        keyword=keyword,
        robots_info=r_data,
        redirect_hops=hops,
        fetch_ms=fetch_ms,
    )


router = APIRouter()


@router.get('/health')
def health():
    engine = load_knowledge_engine()
    return {
        'ok': True,
        'service': 'RankPulse AI — Powered by DigitalsNova',
        'version': '2.0.0',
        'rulesCount': len(engine.get('rules', [])),
        'lastVerifiedDate': engine.get('lastVerifiedDate'),
        'chromiumResponsiveEnabled': True,
    }


@router.get('/rules')
def rules_catalog():
    return load_knowledge_engine()


@router.post('/audit')
def run_audit(payload: AuditRequest, req: FastAPIRequest):
    _verify_proxy_secret(req)
    _check_rate_limit(req)
    if not _CONCURRENCY_SEM.acquire(timeout=1.5):
        raise HTTPException(status_code=429, detail='Scanner busy; please retry in a few seconds.')
    try:
        validate(payload.url)
        r_info = robots_and_sitemap(payload.url)
        first = _audit_single_url(payload.url, payload.keyword, r_info=r_info)
        pages = [first]
        failures = []
        candidates = [u for u in first.get('internal', []) if u != first['url']][: payload.pages - 1]
        for sub_url in candidates:
            try:
                pages.append(_audit_single_url(sub_url, payload.keyword, r_info=r_info))
            except Exception as exc:
                failures.append({'url': sub_url, 'error': str(exc)[:220]})
        duplicates = detect_cross_page_duplicates(pages)
        report = {
            'ok': True,
            'pages': pages,
            'failures': failures,
            'robotsAndSitemap': r_info,
            'duplicates': duplicates,
            'knowledgeEngineVersion': load_knowledge_engine().get('schemaVersion'),
        }
        report['auditId'] = save_audit_report(first['url'], payload.keyword, report)
        return report
    except HTTPException:
        raise
    except Exception as exc:
        raise HTTPException(status_code=400, detail=str(exc)[:300]) from exc
    finally:
        _CONCURRENCY_SEM.release()


@router.post('/responsive')
def run_responsive(payload: AuditRequest, req: FastAPIRequest):
    _verify_proxy_secret(req)
    _check_rate_limit(req)
    if not _CONCURRENCY_SEM.acquire(timeout=1.5):
        raise HTTPException(status_code=429, detail='Scanner busy; please retry shortly.')
    try:
        validate(payload.url)
        r_info = robots_and_sitemap(payload.url)
        if r_info.get('rankpulseAllowed') is False:
            raise ValueError('Crawler permission blocked in robots.txt')
        return audit_responsive(payload.url)
    except Exception as exc:
        raise HTTPException(status_code=400, detail=str(exc)[:300]) from exc
    finally:
        _CONCURRENCY_SEM.release()


@router.post('/pagespeed')
def run_pagespeed(payload: AuditRequest, req: FastAPIRequest):
    _verify_proxy_secret(req)
    _check_rate_limit(req)
    try:
        return fetch_pagespeed_insights(payload.url, strategy=payload.strategy)
    except Exception as exc:
        raise HTTPException(status_code=400, detail=str(exc)[:250]) from exc


@router.post('/ai')
def run_ai(payload: AuditRequest, req: FastAPIRequest):
    _verify_proxy_secret(req)
    _check_rate_limit(req)
    try:
        if payload.auditData and isinstance(payload.auditData, dict) and payload.auditData.get('url'):
            page_data = payload.auditData
        else:
            validate(payload.url)
            page_data = _audit_single_url(payload.url, payload.keyword)
        return generate_ai_fix_plan(page_data)
    except Exception as exc:
        raise HTTPException(status_code=400, detail=f'AI draft unavailable: {str(exc)[:200]}') from exc


@router.get('/history')
def get_history(limit: int = 20):
    return {'ok': True, 'items': list_audit_history(limit)}


@router.get('/history/{audit_id}')
def get_history_item(audit_id: str):
    item = get_audit_by_id(audit_id)
    if not item:
        raise HTTPException(status_code=404, detail='Audit record not found')
    return {'ok': True, **item}


app.include_router(router, prefix='/api')
app.include_router(router, prefix='/api/rankpulse')

_frontend_dir = Path(__file__).resolve().parents[1] / 'frontend'
if _frontend_dir.is_dir():
    app.mount('/', StaticFiles(directory=_frontend_dir, html=True), name='frontend')
