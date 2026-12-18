import hmac
import json
import os
import threading
import time
from collections import defaultdict
from pathlib import Path

from fastapi import APIRouter, FastAPI, HTTPException, Request as FastAPIRequest
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel, Field

from backend.analyzer import analyze, detect_cross_page_duplicates
from backend.classifier_dns import build_action_plan
from backend.fetch import fetch, normalize_host, robots_and_sitemap, validate
from backend.integrations import (
    assess_editorial_aeo_geo_eeat,
    fetch_pagespeed_insights,
    generate_ai_fix_plan,
    get_connector_status,
    run_copilot,
)
from backend.knowledge import load_knowledge_engine
from backend.orchestrator import build_sitewide_summary, start_unified_audit_job
from backend.responsive import audit_responsive
from backend.storage import (
    count_active_jobs,
    create_share_link,
    get_audit_by_id,
    get_audit_job,
    list_audit_history,
    request_cancel_audit_job,
    resolve_owner_hash,
    resolve_share_link,
    save_audit_report,
    upsert_task,
)

app = FastAPI(title='RankPulse AI — Powered by DigitalsNova', version='4.0.0')

_CONCURRENCY_SEM = threading.Semaphore(int(os.getenv('RANKPULSE_MAX_CONCURRENT', '4')))
_RATE_LOCK = threading.Lock()
_IP_HITS: dict[str, list[float]] = defaultdict(list)


class AuditRequest(BaseModel):
    url: str = Field(default='', max_length=2048)
    keyword: str = Field(default='', max_length=200)
    pages: int = Field(default=3, ge=1, le=25)
    selectedUrls: list[str] | None = None
    strategy: str = Field(default='mobile', pattern='^(mobile|desktop|both)$')
    fullSweep: bool = False
    runResponsive: bool = True
    viewports: list[int] | None = None
    auditData: dict | None = None
    competitors: list[str] | None = None
    question: str = Field(default='', max_length=1500)
    auditId: str = Field(default='', max_length=64)
    jobId: str = Field(default='', max_length=64)
    ruleId: str = Field(default='', max_length=64)
    pageUrl: str = Field(default='', max_length=2048)
    title: str = Field(default='', max_length=300)
    priority: str = Field(default='medium', max_length=30)
    status: str = Field(default='fixed', max_length=30)
    days: int = Field(default=7, ge=1, le=30)


def _check_rate_limit(req: FastAPIRequest):
    if os.getenv('RANKPULSE_DISABLE_RATELIMIT') == '1':
        return
    ip = req.client.host if req.client else 'unknown'
    now = time.time()
    limit = int(os.getenv('RANKPULSE_RATE_LIMIT_PER_MIN', '25'))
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


def _owner(req: FastAPIRequest) -> str:
    return resolve_owner_hash(
        req.headers.get('x-rankpulse-session', '') or req.query_params.get('sessionId', ''),
        req.client.host if req.client else 'cli',
        req.headers.get('user-agent', ''),
    )


def _audit_single_url(url: str, keyword: str, r_info: dict | None = None, expand_sitemaps: bool = True) -> dict:
    r_data = r_info or robots_and_sitemap(url, expand_sitemaps=expand_sitemaps)
    if r_data.get('rankpulseAllowed') is False:
        raise ValueError('Crawler permission blocked in robots.txt for RankPulseAudit')
    final_url, status, headers, body, hops, fetch_ms, resolved_ip = fetch(url)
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
        resolved_ip=resolved_ip,
    )


router = APIRouter()


@router.get('/health')
def health():
    engine = load_knowledge_engine()
    return {
        'ok': True,
        'service': 'RankPulse AI — Powered by DigitalsNova',
        'subtitle': 'AI-Powered SEO & Website Intelligence',
        'version': '4.0.0',
        'runtime': 'python_fastapi_playwright',
        'rulesCount': len(engine.get('rules', [])),
        'lastVerifiedDate': engine.get('lastVerifiedDate'),
        'chromiumResponsiveWorker': True,
        'connectors': get_connector_status(),
    }


@router.get('/rules')
def rules_catalog():
    return load_knowledge_engine()


@router.get('/connectors')
def connectors():
    return {'ok': True, 'connectors': get_connector_status()}


@router.get('/share')
def get_share(token: str = ''):
    res = resolve_share_link(token)
    if not res:
        raise HTTPException(status_code=404, detail='Shared report not found or expired')
    return {'ok': True, **res}


@router.post('/audit')
def run_audit(payload: AuditRequest, req: FastAPIRequest):
    _verify_proxy_secret(req)
    _check_rate_limit(req)
    if not _CONCURRENCY_SEM.acquire(timeout=1.5):
        raise HTTPException(status_code=429, detail='Scanner busy; please retry shortly.')
    try:
        validate(payload.url)
        r_info = robots_and_sitemap(payload.url)
        first = _audit_single_url(payload.url, payload.keyword, r_info=r_info)
        first['editorialIntelligence'] = assess_editorial_aeo_geo_eeat(first)
        if first['editorialIntelligence'].get('aiActive') and 'sectionMeta' in first:
            for ecat in ('Content Quality', 'AEO', 'GEO', 'E-E-A-T'):
                if ecat in first['sectionMeta']:
                    first['sectionMeta'][ecat]['status'] = 'AI-Assisted (Human Check)' if ecat == 'E-E-A-T' else 'AI-Assisted'
        pages = [first]
        failures = []
        if payload.selectedUrls:
            orig_host = normalize_host(first['url'].split('/')[2] if '//' in first['url'] else '')
            candidates = [
                u for u in dict.fromkeys(payload.selectedUrls)
                if u != first['url'] and '://' in u and normalize_host(u.split('/')[2]) == orig_host
            ][:24]
        else:
            candidates = [u for u in first.get('internal', []) if u != first['url']][: payload.pages - 1]
        for sub_url in candidates:
            try:
                pages.append(_audit_single_url(sub_url, payload.keyword, r_info=r_info))
            except Exception as exc:
                failures.append({'url': sub_url, 'error': str(exc)[:220]})
        report = {
            'ok': True,
            'version': '4.0.0',
            'pages': pages,
            'failures': failures,
            'robotsAndSitemap': r_info,
            'duplicates': detect_cross_page_duplicates(pages),
            'sitewideSummary': build_sitewide_summary(pages, detect_cross_page_duplicates(pages), failures),
            'actionPlan': build_action_plan(pages),
            'knowledgeEngineVersion': load_knowledge_engine().get('schemaVersion'),
            'connectors': get_connector_status(),
        }
        report['auditId'] = save_audit_report(first['url'], payload.keyword, report, owner_hash=_owner(req))
        return report
    except HTTPException:
        raise
    except Exception as exc:
        raise HTTPException(status_code=400, detail=str(exc)[:300]) from exc
    finally:
        _CONCURRENCY_SEM.release()


@router.post('/job_start')
def job_start(payload: AuditRequest, req: FastAPIRequest):
    _verify_proxy_secret(req)
    _check_rate_limit(req)
    oh = _owner(req)
    if count_active_jobs(oh) >= 2:
        raise HTTPException(status_code=429, detail='Maximum 2 concurrent website audit jobs active per workspace. Wait or cancel a running job.')
    try:
        return {
            'ok': True,
            **start_unified_audit_job(
                oh,
                payload.url,
                keyword=payload.keyword,
                pages_limit=min(25, max(1, payload.pages)),
                competitors=payload.competitors or [],
                run_responsive=payload.runResponsive,
            ),
        }
    except Exception as exc:
        raise HTTPException(status_code=400, detail=str(exc)[:250]) from exc


@router.get('/job_status')
def job_status(req: FastAPIRequest, jobId: str = ''):
    _verify_proxy_secret(req)
    row = get_audit_job(jobId, _owner(req))
    if not row:
        raise HTTPException(status_code=404, detail='Audit job not found in this workspace')
    stages = {}
    try:
        stages = json.loads(row['stages_json']) if row.get('stages_json') else {}
    except Exception:
        pass
    out = {
        'ok': True,
        'jobId': row['job_id'],
        'status': row['status'],
        'progressPct': int(row.get('progress_pct') or 0),
        'currentStage': row.get('current_stage') or 'discovery',
        'cancelRequested': bool(row.get('cancel_requested')),
        'stages': stages,
        'auditId': row.get('audit_id') or '',
        'error': row.get('error') or '',
    }
    if row['status'] == 'completed' and row.get('result_json'):
        out['report'] = json.loads(row['result_json'])
    return out


@router.post('/job_cancel')
def job_cancel(payload: AuditRequest, req: FastAPIRequest):
    _verify_proxy_secret(req)
    jid = (payload.jobId or req.query_params.get('jobId', '')).strip()
    if not jid:
        raise HTTPException(status_code=400, detail='jobId is required')
    ok = request_cancel_audit_job(jid, _owner(req))
    if not ok:
        raise HTTPException(status_code=404, detail='Audit job not found')
    return {'ok': True, 'jobId': jid, 'status': 'cancelled'}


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
        return audit_responsive(payload.url, viewports=payload.viewports, full_sweep=payload.fullSweep)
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
        page_data = payload.auditData if (payload.auditData and payload.auditData.get('url')) else _audit_single_url(payload.url, payload.keyword)
        return {'ok': True, **generate_ai_fix_plan(page_data, target_rule_id=payload.ruleId)}
    except Exception as exc:
        raise HTTPException(status_code=400, detail=f'AI draft unavailable: {str(exc)[:200]}') from exc


@router.post('/editorial_assess')
def run_editorial(payload: AuditRequest, req: FastAPIRequest):
    _verify_proxy_secret(req)
    _check_rate_limit(req)
    try:
        page_data = payload.auditData if (payload.auditData and payload.auditData.get('url')) else _audit_single_url(payload.url, payload.keyword)
        return {'ok': True, 'editorialIntelligence': assess_editorial_aeo_geo_eeat(page_data)}
    except Exception as exc:
        raise HTTPException(status_code=400, detail=f'Editorial assessment unavailable: {str(exc)[:200]}') from exc


@router.post('/copilot')
def copilot(payload: AuditRequest, req: FastAPIRequest):
    _verify_proxy_secret(req)
    _check_rate_limit(req)
    if not payload.question.strip():
        raise HTTPException(status_code=400, detail='Question cannot be empty')
    return run_copilot(payload.question, payload.auditData or {})


@router.post('/compare')
def compare(payload: AuditRequest, req: FastAPIRequest):
    _verify_proxy_secret(req)
    _check_rate_limit(req)
    urls = list(dict.fromkeys([u for u in [payload.url] + (payload.competitors or []) if u]))[:4]
    if len(urls) < 2:
        raise HTTPException(status_code=400, detail='Provide primary URL plus at least 1 competitor URL')
    rows, errs = [], []
    for u in urls:
        try:
            validate(u)
            pg = _audit_single_url(u, payload.keyword, expand_sitemaps=False)
            rows.append({
                'url': pg['url'], 'platform': pg['platform'], 'overall': pg['overall'], 'statusCode': pg['statusCode'],
                'fetchMs': pg['fetchMs'], 'htmlKb': round(pg['htmlBytes'] / 1024, 1), 'wordCount': pg['wordCount'],
                'h1': pg['h1'], 'title': pg['title'], 'schemaTypes': pg['schemaTypes'],
                'internalLinks': (pg.get('linksSummary') or {}).get('internalCount', 0),
                'images': (pg.get('imagesSummary') or {}).get('total', 0),
                'missingAlt': (pg.get('imagesSummary') or {}).get('missingAlt', 0),
                'hsts': (pg.get('publicDns') or {}).get('hsts', False),
                'analytics': (pg.get('socialTracking') or {}).get('analyticsTags', []),
            })
        except Exception as exc:
            errs.append({'url': u, 'error': str(exc)[:180]})
    return {'ok': True, 'comparison': rows, 'errors': errs}


@router.post('/task_toggle')
def task_toggle(payload: AuditRequest, req: FastAPIRequest):
    if not payload.auditId or not payload.ruleId:
        raise HTTPException(status_code=400, detail='auditId and ruleId required')
    return {'ok': True, 'task': upsert_task(payload.auditId, _owner(req), payload.ruleId, payload.pageUrl, payload.title, payload.priority, payload.status)}


@router.post('/share_create')
def share_create(payload: AuditRequest, req: FastAPIRequest):
    try:
        return {'ok': True, **create_share_link(payload.auditId, _owner(req), payload.days)}
    except ValueError as exc:
        raise HTTPException(status_code=404, detail=str(exc)) from exc


@router.get('/history')
def get_history(req: FastAPIRequest, limit: int = 20, id: str = ''):
    oh = _owner(req)
    if id:
        item = get_audit_by_id(id, oh)
        if not item:
            raise HTTPException(status_code=404, detail='Audit record not found in your workspace')
        return {'ok': True, **item}
    return {'ok': True, 'items': list_audit_history(oh, limit=limit)}


@router.get('/history/{audit_id}')
def get_history_item(audit_id: str, req: FastAPIRequest):
    item = get_audit_by_id(audit_id, _owner(req))
    if not item:
        raise HTTPException(status_code=404, detail='Audit record not found')
    return {'ok': True, **item}


app.include_router(router, prefix='/api')
app.include_router(router, prefix='/api/rankpulse')

_frontend_dir = Path(__file__).resolve().parents[1] / 'frontend'
if _frontend_dir.is_dir():
    app.mount('/', StaticFiles(directory=_frontend_dir, html=True), name='frontend')
