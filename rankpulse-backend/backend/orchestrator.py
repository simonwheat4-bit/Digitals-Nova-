import json
import os
import threading
from concurrent.futures import ThreadPoolExecutor
from datetime import datetime, timezone

from backend.analyzer import analyze, detect_cross_page_duplicates
from backend.classifier_dns import build_action_plan, compute_weighted_summary
from backend.fetch import fetch, normalize_host, robots_and_sitemap, validate
from backend.integrations import (
    assess_editorial_aeo_geo_eeat,
    fetch_pagespeed_insights,
    generate_ai_fix_plan,
    get_connector_status,
)
from backend.knowledge import load_knowledge_engine
from backend.responsive import audit_responsive
from backend.storage import (
    create_audit_job,
    get_audit_job,
    save_audit_report,
    update_audit_job,
)

_EXECUTOR = ThreadPoolExecutor(max_workers=int(os.getenv('RANKPULSE_JOB_WORKERS', '4')))
_PRIORITY_RANK = {'critical': 0, 'high': 1, 'medium': 2, 'low': 3, 'info': 4}


def default_pipeline_stages(has_competitors: bool = False) -> dict:
    return {
        'discovery': {'label': 'Website Discovery & Recursive Sitemaps', 'dependsOn': [], 'status': 'queued', 'detail': 'Pending'},
        'pages_audit': {'label': 'Multi-Page On-Page, Technical, Schema, Links & DNS', 'dependsOn': ['discovery'], 'status': 'queued', 'detail': 'Waiting for discovery'},
        'ai_editorial': {'label': 'AI Content, AEO, GEO, E-E-A-T & Smart Fixer', 'dependsOn': ['pages_audit'], 'status': 'queued', 'detail': 'Waiting for page analysis'},
        'responsive_browser': {'label': 'Desktop/Tablet/Mobile Rendering & axe-core Accessibility', 'dependsOn': ['discovery'], 'status': 'queued', 'detail': 'Waiting for discovery'},
        'performance_cwv': {'label': 'Mobile & Desktop Core Web Vitals (PSI v5)', 'dependsOn': ['discovery'], 'status': 'queued', 'detail': 'Waiting for discovery'},
        'competitors': {'label': 'Competitor Side-by-Side Comparison', 'dependsOn': ['pages_audit'], 'status': 'queued' if has_competitors else 'skipped', 'detail': 'Queued' if has_competitors else 'No competitor URLs provided'},
        'finalize': {'label': 'Website-Wide Scoring, Action Plan & Full Report', 'dependsOn': ['pages_audit', 'ai_editorial', 'responsive_browser', 'performance_cwv', 'competitors'], 'status': 'queued', 'detail': 'Waiting for modules'},
    }


def _recalculate_page_metrics(page: dict) -> None:
    summary = compute_weighted_summary(page.get('checks', []))
    page['scores'] = summary['scores']
    page['sectionMeta'] = summary['sectionMeta']
    page['overall'] = summary['overall']
    page['counts'] = summary['counts']
    page['coveragePct'] = summary['coveragePct']
    page['confidence'] = summary['confidence']
    recs = sorted(
        [c for c in page.get('checks', []) if c.get('state') in ('critical', 'review')],
        key=lambda x: (0 if x.get('state') == 'critical' else 1, _PRIORITY_RANK.get(x.get('severity', 'medium'), 3)),
    )
    page['priorityRecommendations'] = [
        {
            'ruleId': r['ruleId'],
            'name': r['name'],
            'category': r['category'],
            'priority': 'High Priority' if r['severity'] in ('critical', 'high') else ('Medium Priority' if r['severity'] == 'medium' else 'Low Priority'),
            'state': r['state'],
            'fix': r['fix'],
        }
        for r in recs[:14]
    ]


def merge_runtime_modules_into_primary_page(page: dict, resp_data: dict | None, psi_both: dict | None, editorial: dict | None) -> None:
    checks = page.get('checks', [])
    if resp_data and resp_data.get('chromiumEnabled'):
        res_list = [r for r in (resp_data.get('results') or []) if not r.get('error')]
        overflow_vws = [r['viewport'] for r in res_list if r.get('documentWidth', 0) > r.get('width', 0) + 2]
        small_taps = sum(int(r.get('smallButtons') or 0) for r in res_list)
        broken_imgs = sum(int(r.get('brokenImages') or 0) for r in res_list)
        axe_rows = [r.get('axe') for r in res_list if isinstance(r.get('axe'), dict) and r['axe'].get('violationsCount') is not None]
        axe_max = max((int(a['violationsCount']) for a in axe_rows), default=None)

        for c in checks:
            if c.get('ruleId') == 'RESP-VISUAL-INSPECT' and res_list:
                c['state'] = 'review' if (overflow_vws or small_taps > 0 or broken_imgs > 0) else 'pass'
                c['evidence'] = f"Chromium tested {len(res_list)} viewports ({[r['viewport'] for r in res_list]}); overflow={overflow_vws or 'none'}; tap targets <24px={small_taps}; broken imgs={broken_imgs}"
            elif c.get('ruleId') == 'A11Y-AXE-BROWSER' and axe_max is not None:
                c['state'] = 'pass' if axe_max == 0 else 'review'
                c['evidence'] = f"axe-core WCAG 2.2 browser scan across Chromium viewports detected {axe_max} rule violation category(ies)."

    if psi_both:
        mob = psi_both.get('mobile') if isinstance(psi_both.get('mobile'), dict) else psi_both
        dsk = psi_both.get('desktop') if isinstance(psi_both.get('desktop'), dict) else None
        m_ok = bool(mob and mob.get('available'))
        d_ok = bool(dsk and dsk.get('available'))
        for c in checks:
            if c.get('ruleId') == 'PERF-PSI-CWV':
                if m_ok or d_ok:
                    mp = (mob.get('lighthouseScores') or {}).get('performance') if m_ok else None
                    dp = (dsk.get('lighthouseScores') or {}).get('performance') if d_ok else None
                    lcp = (mob.get('labMetrics') or {}).get('lcp') if m_ok else None
                    cls_v = (mob.get('labMetrics') or {}).get('cls') if m_ok else None
                    low_perf = (mp is not None and mp < 75) or (dp is not None and dp < 80)
                    c['state'] = 'review' if low_perf else 'pass'
                    c['evidence'] = f"Mobile Perf={mp if mp is not None else 'n/a'}%, Desktop Perf={dp if dp is not None else 'n/a'}% · Mobile LCP={lcp or 'n/a'}, CLS={cls_v or 'n/a'}"
                else:
                    reason = (mob or {}).get('reason') or 'Unavailable'
                    c['state'] = 'unknown'
                    c['evidence'] = f'Not Tested ({reason})'

    if editorial:
        page['editorialIntelligence'] = editorial
        if editorial.get('aiActive'):
            for c in checks:
                cat = c.get('category')
                if cat == 'Content Quality' and editorial.get('contentQuality'):
                    c['state'] = editorial['contentQuality'].get('severity', c['state'])
                elif cat == 'AEO' and editorial.get('aeo'):
                    c['state'] = editorial['aeo'].get('severity', c['state'])
                elif cat == 'GEO' and c.get('ruleId') == 'GEO-ENTITY-CITATIONS' and editorial.get('geo'):
                    c['state'] = editorial['geo'].get('severity', c['state'])
                elif cat == 'E-E-A-T' and editorial.get('eeat'):
                    c['state'] = editorial['eeat'].get('severity', c['state'])

    _recalculate_page_metrics(page)
    if editorial and editorial.get('aiActive') and isinstance(page.get('sectionMeta'), dict):
        for ecat in ('Content Quality', 'AEO', 'GEO', 'E-E-A-T'):
            if ecat in page['sectionMeta']:
                page['sectionMeta'][ecat]['status'] = 'AI-Assisted (Human Check)' if ecat == 'E-E-A-T' else 'AI-Assisted'


def build_sitewide_summary(pages: list[dict], duplicates: dict, failures: list[dict]) -> dict:
    valid_scores = [int(p['overall']) for p in pages if isinstance(p.get('overall'), (int, float))]
    avg_score = round(sum(valid_scores) / len(valid_scores)) if valid_scores else None
    total_crit = sum(int((p.get('counts') or {}).get('critical', 0)) for p in pages)
    total_warn = sum(int((p.get('counts') or {}).get('warning', 0)) for p in pages)
    total_pass = sum(int((p.get('counts') or {}).get('pass', 0)) for p in pages)
    discovered = len(pages[0].get('childPagesDiscovered', [])) if pages else 0
    return {
        'sitewideScore': avg_score,
        'pagesAudited': len(pages),
        'pagesDiscovered': discovered,
        'failedPages': len(failures),
        'totalCritical': total_crit,
        'totalWarnings': total_warn,
        'totalPassed': total_pass,
        'duplicateTitlesCount': len(duplicates.get('duplicateTitles') or []),
        'duplicateDescriptionsCount': len(duplicates.get('duplicateDescriptions') or []),
    }


def _check_cancelled(job_id: str, owner_hash: str) -> bool:
    row = get_audit_job(job_id, owner_hash, is_admin=True)
    return bool(not row or int(row.get('cancel_requested') or 0) == 1 or row.get('status') == 'cancelled')


def _save_stage_progress(job_id: str, stages: dict, current_stage: str, pct: int):
    update_audit_job(
        job_id,
        status='running',
        current_stage=current_stage,
        progress_pct=pct,
        stages_json=json.dumps(stages, ensure_ascii=False),
    )


def _execute_job_worker(job_id: str, owner_hash: str, url: str, keyword: str, pages_limit: int, competitors: list[str], run_responsive: bool):
    stages = default_pipeline_stages(has_competitors=bool(competitors))
    try:
        # 1. Discovery & Recursive Sitemaps
        stages['discovery']['status'] = 'running'
        stages['discovery']['detail'] = f'Validating {url} and crawling robots.txt / XML sitemap indexes...'
        _save_stage_progress(job_id, stages, 'discovery', 12)

        validate(url)
        r_info = robots_and_sitemap(url)
        if r_info.get('rankpulseAllowed') is False:
            raise ValueError('robots.txt disallows crawling by RankPulseAudit')
        final_u, status, headers, body, hops, fetch_ms, resolved_ip = fetch(url)
        ct = headers.get('content-type', '').lower()
        if 'html' not in ct and 'xhtml' not in ct:
            raise ValueError(f'Target returned non-HTML content-type: {ct or "unknown"}')

        first_page = analyze(
            body.decode('utf-8', 'replace'),
            final_u,
            status=status,
            headers=headers,
            google_allowed=r_info.get('googlebotAllowed'),
            keyword=keyword,
            robots_info=r_info,
            redirect_hops=hops,
            fetch_ms=fetch_ms,
            resolved_ip=resolved_ip,
        )
        stages['discovery']['status'] = 'completed'
        stages['discovery']['detail'] = f"Discovered {len(first_page.get('childPagesDiscovered', []))} URLs (Sitemap entries: {r_info.get('sitemapEntryCount', 0)})"

        if _check_cancelled(job_id, owner_hash):
            return

        # Launch Responsive & PSI workers in parallel cleanly while crawling subpages
        stages['responsive_browser']['status'] = 'running'
        stages['responsive_browser']['detail'] = 'Rendering 375px, 768px & 1280px viewports + axe-core WCAG...'
        stages['performance_cwv']['status'] = 'running'
        stages['performance_cwv']['detail'] = 'Querying Mobile & Desktop Google PageSpeed Insights v5...'
        stages['pages_audit']['status'] = 'running'
        stages['pages_audit']['detail'] = f'Auditing eligible discovered pages (1 / {pages_limit})...'
        _save_stage_progress(job_id, stages, 'pages_audit', 32)

        resp_fut = _EXECUTOR.submit(audit_responsive, first_page['url'], [375, 768, 1280], False) if run_responsive else None
        psi_fut = _EXECUTOR.submit(fetch_pagespeed_insights, first_page['url'], 'both')

        # 2. Eligible Sub-Pages Audit (bounded concurrency + cancel check)
        pages = [first_page]
        failures = []
        candidates = [u for u in first_page.get('internal', []) if u != first_page['url']][: max(0, pages_limit - 1)]
        for idx, sub_u in enumerate(candidates, start=2):
            if _check_cancelled(job_id, owner_hash):
                return
            try:
                stages['pages_audit']['detail'] = f'Auditing eligible page {idx} of {len(candidates) + 1}...'
                _save_stage_progress(job_id, stages, 'pages_audit', min(52, 32 + idx * 5))
                fu, fst, fhdr, fbody, fhops, fms, fip = fetch(sub_u, timeout=10.0)
                fct = fhdr.get('content-type', '').lower()
                if 'html' in fct or 'xhtml' in fct:
                    pages.append(analyze(fbody.decode('utf-8', 'replace'), fu, status=fst, headers=fhdr, google_allowed=r_info.get('googlebotAllowed'), keyword=keyword, robots_info=r_info, redirect_hops=fhops, fetch_ms=fms, resolved_ip=fip))
            except Exception as exc:
                failures.append({'url': sub_u, 'error': str(exc)[:200]})
        stages['pages_audit']['status'] = 'completed'
        stages['pages_audit']['detail'] = f'Audited {len(pages)} eligible page(s) ({len(failures)} failed)'

        if _check_cancelled(job_id, owner_hash):
            return

        # 3. AI-Assisted Content, AEO, GEO, E-E-A-T & Smart Fixer Plan
        stages['ai_editorial']['status'] = 'running'
        stages['ai_editorial']['detail'] = 'Running AI-assisted editorial assessment & 9-part Smart Fixer...'
        _save_stage_progress(job_id, stages, 'ai_editorial', 64)
        editorial = assess_editorial_aeo_geo_eeat(first_page)
        smart_fixer = generate_ai_fix_plan(first_page)
        stages['ai_editorial']['status'] = 'completed'
        stages['ai_editorial']['detail'] = 'AI-Assisted + 9-Part Fixer ready' if editorial.get('aiActive') else 'Deterministic Assessment + 9-Part Fixer ready (No AI Key)'

        if _check_cancelled(job_id, owner_hash):
            return

        # 4. Collect Responsive Browser + axe-core Worker Result
        resp_data = None
        if resp_fut:
            try:
                _save_stage_progress(job_id, stages, 'responsive_browser', 76)
                resp_data = resp_fut.result(timeout=85)
                ok_shots = len([x for x in (resp_data.get('results') or []) if x.get('screenshot')])
                stages['responsive_browser']['status'] = 'completed'
                stages['responsive_browser']['detail'] = f'Rendered {ok_shots}/3 viewports + axe-core WCAG'
            except Exception as exc:
                stages['responsive_browser']['status'] = 'not_tested'
                stages['responsive_browser']['detail'] = f'Not Tested ({str(exc)[:100]})'
        else:
            stages['responsive_browser']['status'] = 'not_tested'
            stages['responsive_browser']['detail'] = 'Not Tested (Responsive worker disabled in test options)'

        # 5. Collect Mobile & Desktop PSI CWV Result
        psi_both = None
        try:
            _save_stage_progress(job_id, stages, 'performance_cwv', 84)
            psi_both = psi_fut.result(timeout=40)
            if psi_both.get('available'):
                stages['performance_cwv']['status'] = 'completed'
                stages['performance_cwv']['detail'] = 'Mobile & Desktop PSI CWV captured'
            else:
                stages['performance_cwv']['status'] = 'not_tested'
                stages['performance_cwv']['detail'] = psi_both.get('reason') or 'Quota/API unavailable (Not Tested)'
        except Exception as exc:
            stages['performance_cwv']['status'] = 'not_tested'
            stages['performance_cwv']['detail'] = f'Not Tested ({str(exc)[:100]})'

        if _check_cancelled(job_id, owner_hash):
            return

        # 6. Competitors Comparison
        compare_res = None
        if competitors:
            stages['competitors']['status'] = 'running'
            stages['competitors']['detail'] = f'Comparing against {len(competitors)} competitor(s)...'
            _save_stage_progress(job_id, stages, 'competitors', 90)
            comp_rows, comp_errs = [{
                'url': first_page['url'], 'platform': first_page['platform'], 'overall': first_page['overall'],
                'statusCode': first_page['statusCode'], 'fetchMs': first_page['fetchMs'],
                'htmlKb': round(first_page['htmlBytes'] / 1024, 1), 'wordCount': first_page['wordCount'],
                'h1': first_page['h1'], 'title': first_page['title'], 'schemaTypes': first_page['schemaTypes'],
                'internalLinks': (first_page.get('linksSummary') or {}).get('internalCount', 0),
                'images': (first_page.get('imagesSummary') or {}).get('total', 0),
                'missingAlt': (first_page.get('imagesSummary') or {}).get('missingAlt', 0),
                'hsts': (first_page.get('publicDns') or {}).get('hsts', False),
                'analytics': (first_page.get('socialTracking') or {}).get('analyticsTags', []),
            }], []
            for cu in competitors[:3]:
                if _check_cancelled(job_id, owner_hash):
                    return
                try:
                    validate(cu)
                    cfu, cfst, cfhdr, cfbody, cfhops, cfms, cfip = fetch(cu, timeout=9.0)
                    cpg = analyze(cfbody.decode('utf-8', 'replace'), cfu, status=cfst, headers=cfhdr, keyword=keyword, redirect_hops=cfhops, fetch_ms=cfms, resolved_ip=cfip)
                    comp_rows.append({
                        'url': cpg['url'], 'platform': cpg['platform'], 'overall': cpg['overall'],
                        'statusCode': cpg['statusCode'], 'fetchMs': cpg['fetchMs'],
                        'htmlKb': round(cpg['htmlBytes'] / 1024, 1), 'wordCount': cpg['wordCount'],
                        'h1': cpg['h1'], 'title': cpg['title'], 'schemaTypes': cpg['schemaTypes'],
                        'internalLinks': (cpg.get('linksSummary') or {}).get('internalCount', 0),
                        'images': (cpg.get('imagesSummary') or {}).get('total', 0),
                        'missingAlt': (cpg.get('imagesSummary') or {}).get('missingAlt', 0),
                        'hsts': (cpg.get('publicDns') or {}).get('hsts', False),
                        'analytics': (cpg.get('socialTracking') or {}).get('analyticsTags', []),
                    })
                except Exception as exc:
                    comp_errs.append({'url': cu, 'error': str(exc)[:140]})
            compare_res = {'ok': True, 'comparison': comp_rows, 'errors': comp_errs}
            stages['competitors']['status'] = 'completed'
            stages['competitors']['detail'] = f'Compared {len(comp_rows)} sites'

        # 7. Merge & Finalize Unified Website-Wide Report
        stages['finalize']['status'] = 'running'
        stages['finalize']['detail'] = 'Calculating website-wide scores, action plan & full report...'
        _save_stage_progress(job_id, stages, 'finalize', 95)

        merge_runtime_modules_into_primary_page(first_page, resp_data, psi_both, editorial)
        duplicates = detect_cross_page_duplicates(pages)
        action_plan = build_action_plan(pages)
        sitewide_summary = build_sitewide_summary(pages, duplicates, failures)
        eng = load_knowledge_engine()

        report = {
            'ok': True,
            'version': '4.0.0',
            'jobId': job_id,
            'orchestratedAt': datetime.now(timezone.utc).isoformat(),
            'pages': pages,
            'failures': failures,
            'robotsAndSitemap': r_info,
            'duplicates': duplicates,
            'sitewideSummary': sitewide_summary,
            'actionPlan': action_plan,
            'smartFixerPlan': smart_fixer,
            'responsiveData': resp_data,
            'psiData': psi_both,
            'compareData': compare_res,
            'knowledgeEngineVersion': eng.get('schemaVersion'),
            'connectors': get_connector_status(),
            'pipelineStages': stages,
        }
        report['auditId'] = save_audit_report(first_page['url'], keyword, report, owner_hash=owner_hash)
        stages['finalize']['status'] = 'completed'
        stages['finalize']['detail'] = f"Complete report saved (ID: {report['auditId']})"

        if _check_cancelled(job_id, owner_hash):
            return
        update_audit_job(
            job_id,
            status='completed',
            progress_pct=100,
            current_stage='finalize',
            stages_json=json.dumps(stages, ensure_ascii=False),
            audit_id=report['auditId'],
            result_json=json.dumps(report, ensure_ascii=False),
        )
    except Exception as exc:
        update_audit_job(
            job_id,
            status='failed',
            stages_json=json.dumps(stages, ensure_ascii=False),
            error=str(exc)[:300],
        )


def start_unified_audit_job(owner_hash: str, url: str, keyword: str = '', pages_limit: int = 3, competitors: list[str] | None = None, run_responsive: bool = True) -> dict:
    validate(url)
    comps = [u.strip() for u in (competitors or []) if u and u.strip()][:3]
    stages = default_pipeline_stages(has_competitors=bool(comps))
    job = create_audit_job(owner_hash, url, keyword, pages_limit, comps, stages)
    _EXECUTOR.submit(_execute_job_worker, job['jobId'], owner_hash, url, keyword, pages_limit, comps, run_responsive)
    return job
