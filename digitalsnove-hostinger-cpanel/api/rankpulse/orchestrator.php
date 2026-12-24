<?php
// RankPulse AI — Centralized Unified 1-Click Audit Orchestrator (DAG Stages, Concurrency, Cancellation & Sitewide Synthesis)

require_once __DIR__ . '/analyzer.php';
require_once __DIR__ . '/integrations.php';
require_once __DIR__ . '/storage.php';
require_once __DIR__ . '/copilot_engine.php';

function rpDefaultPipelineStages(bool $hasCompetitors = false): array {
    return [
        'discovery' => ['label' => 'Website Discovery & Recursive Sitemaps', 'dependsOn' => [], 'status' => 'queued', 'detail' => 'Pending'],
        'pages_audit' => ['label' => 'Multi-Page On-Page, Technical, Schema, Links & DNS', 'dependsOn' => ['discovery'], 'status' => 'queued', 'detail' => 'Waiting for discovery'],
        'ai_editorial' => ['label' => 'AI Content, AEO, GEO, E-E-A-T & Smart Fixer', 'dependsOn' => ['pages_audit'], 'status' => 'queued', 'detail' => 'Waiting for page analysis'],
        'responsive_browser' => ['label' => 'Desktop/Tablet/Mobile Rendering & axe-core Accessibility', 'dependsOn' => ['discovery'], 'status' => 'queued', 'detail' => 'Waiting for discovery'],
        'performance_cwv' => ['label' => 'Mobile & Desktop Core Web Vitals (PSI v5)', 'dependsOn' => ['discovery'], 'status' => 'queued', 'detail' => 'Waiting for discovery'],
        'competitors' => ['label' => 'Competitor Side-by-Side Comparison', 'dependsOn' => ['pages_audit'], 'status' => $hasCompetitors ? 'queued' : 'skipped', 'detail' => $hasCompetitors ? 'Queued' : 'No competitor URLs provided'],
        'finalize' => ['label' => 'Website-Wide Scoring, Action Plan & Full Report', 'dependsOn' => ['pages_audit', 'ai_editorial', 'responsive_browser', 'performance_cwv', 'competitors'], 'status' => 'queued', 'detail' => 'Waiting for modules'],
    ];
}

function rpRecalculatePageMetrics(array &$page): void {
    $summary = rpComputeWeightedSummary($page['checks'] ?? []);
    $page['scores'] = $summary['scores'];
    $page['sectionMeta'] = $summary['sectionMeta'];
    $page['overall'] = $summary['overall'];
    $page['counts'] = $summary['counts'];
    $page['coveragePct'] = $summary['coveragePct'];
    $page['confidence'] = $summary['confidence'];
    $priOrder = ['critical' => 0, 'high' => 1, 'medium' => 2, 'low' => 3, 'info' => 4];
    $recs = array_values(array_filter($page['checks'] ?? [], fn($c) => in_array($c['state'] ?? '', ['critical', 'review'], true)));
    usort($recs, fn($a, $b) => ($a['state'] === 'critical' ? 0 : 1) <=> ($b['state'] === 'critical' ? 0 : 1) ?: (($priOrder[$a['severity']] ?? 3) <=> ($priOrder[$b['severity']] ?? 3)));
    $page['priorityRecommendations'] = array_map(fn($r) => [
        'ruleId' => $r['ruleId'],
        'name' => $r['name'],
        'category' => $r['category'],
        'priority' => in_array($r['severity'], ['critical', 'high'], true) ? 'High Priority' : ($r['severity'] === 'medium' ? 'Medium Priority' : 'Low Priority'),
        'state' => $r['state'],
        'fix' => $r['fix'],
    ], array_slice($recs, 0, 14));
}

function rpMergeRuntimeModules(array &$page, ?array $respData, ?array $psiBoth, ?array $editorial): void {
    if ($respData && !empty($respData['chromiumEnabled'])) {
        $resList = array_values(array_filter($respData['results'] ?? [], fn($r) => empty($r['error'])));
        $ovVws = []; $smallTaps = 0; $broken = 0; $axeMax = null;
        foreach ($resList as $r) {
            if (intval($r['documentWidth'] ?? 0) > intval($r['width'] ?? 0) + 2) $ovVws[] = $r['viewport'];
            $smallTaps += intval($r['smallButtons'] ?? 0);
            $broken += intval($r['brokenImages'] ?? 0);
            if (!empty($r['axe']) && isset($r['axe']['violationsCount']) && $r['axe']['violationsCount'] !== null) {
                $v = intval($r['axe']['violationsCount']);
                $axeMax = $axeMax === null ? $v : max($axeMax, $v);
            }
        }
        foreach ($page['checks'] as &$c) {
            if (($c['ruleId'] ?? '') === 'RESP-VISUAL-INSPECT' && !empty($resList)) {
                $c['state'] = (!empty($ovVws) || $smallTaps > 0 || $broken > 0) ? 'review' : 'pass';
                $c['evidence'] = 'Chromium tested ' . count($resList) . ' viewports; overflow=' . (!empty($ovVws) ? implode(',', $ovVws) : 'none') . "; tap targets <24px={$smallTaps}; broken imgs={$broken}";
            } elseif (($c['ruleId'] ?? '') === 'A11Y-AXE-BROWSER' && $axeMax !== null) {
                $c['state'] = $axeMax === 0 ? 'pass' : 'review';
                $c['evidence'] = "axe-core WCAG 2.2 browser scan detected {$axeMax} violation category(ies).";
            }
        }
        unset($c);
    }

    if ($psiBoth) {
        $mob = is_array($psiBoth['mobile'] ?? null) ? $psiBoth['mobile'] : $psiBoth;
        $dsk = is_array($psiBoth['desktop'] ?? null) ? $psiBoth['desktop'] : null;
        $mOk = !empty($mob['available']);
        $dOk = !empty($dsk['available']);
        foreach ($page['checks'] as &$c) {
            if (($c['ruleId'] ?? '') === 'PERF-PSI-CWV') {
                if ($mOk || $dOk) {
                    $mp = $mOk ? ($mob['lighthouseScores']['performance'] ?? null) : null;
                    $dp = $dOk ? ($dsk['lighthouseScores']['performance'] ?? null) : null;
                    $lcp = $mOk ? ($mob['labMetrics']['lcp'] ?? null) : null;
                    $cls = $mOk ? ($mob['labMetrics']['cls'] ?? null) : null;
                    $low = ($mp !== null && $mp < 75) || ($dp !== null && $dp < 80);
                    $c['state'] = $low ? 'review' : 'pass';
                    $c['evidence'] = 'Mobile Perf=' . ($mp ?? 'n/a') . '%, Desktop Perf=' . ($dp ?? 'n/a') . '% · Mobile LCP=' . ($lcp ?? 'n/a') . ', CLS=' . ($cls ?? 'n/a');
                } else {
                    $c['state'] = 'unknown';
                    $c['evidence'] = 'Not Tested (' . ($mob['reason'] ?? 'Unavailable') . ')';
                }
            }
        }
        unset($c);
    }

    if ($editorial) {
        $page['editorialIntelligence'] = $editorial;
        if (!empty($editorial['aiActive'])) {
            foreach ($page['checks'] as &$c) {
                $cat = $c['category'] ?? '';
                if ($cat === 'Content Quality' && !empty($editorial['contentQuality']['severity'])) $c['state'] = $editorial['contentQuality']['severity'];
                elseif ($cat === 'AEO' && !empty($editorial['aeo']['severity'])) $c['state'] = $editorial['aeo']['severity'];
                elseif (($c['ruleId'] ?? '') === 'GEO-ENTITY-CITATIONS' && !empty($editorial['geo']['severity'])) $c['state'] = $editorial['geo']['severity'];
                elseif ($cat === 'E-E-A-T' && !empty($editorial['eeat']['severity'])) $c['state'] = $editorial['eeat']['severity'];
            }
            unset($c);
        }
    }

    rpRecalculatePageMetrics($page);
    if (!empty($editorial['aiActive']) && is_array($page['sectionMeta'] ?? null)) {
        foreach (['Content Quality', 'AEO', 'GEO', 'E-E-A-T'] as $ecat) {
            if (isset($page['sectionMeta'][$ecat])) {
                $page['sectionMeta'][$ecat]['status'] = ($ecat === 'E-E-A-T') ? 'AI-Assisted (Human Check)' : 'AI-Assisted';
            }
        }
    }
}

function rpBuildSitewideSummary(array $pages, array $duplicates, array $failures): array {
    $scores = [];
    $crit = 0; $warn = 0; $pass = 0;
    foreach ($pages as $p) {
        if (isset($p['overall']) && is_numeric($p['overall'])) $scores[] = intval($p['overall']);
        $crit += intval($p['counts']['critical'] ?? 0);
        $warn += intval($p['counts']['warning'] ?? 0);
        $pass += intval($p['counts']['pass'] ?? 0);
    }
    return [
        'sitewideScore' => !empty($scores) ? intval(round(array_sum($scores) / count($scores))) : null,
        'pagesAudited' => count($pages),
        'pagesDiscovered' => count($pages[0]['childPagesDiscovered'] ?? []),
        'failedPages' => count($failures),
        'totalCritical' => $crit,
        'totalWarnings' => $warn,
        'totalPassed' => $pass,
        'duplicateTitlesCount' => count($duplicates['duplicateTitles'] ?? []),
        'duplicateDescriptionsCount' => count($duplicates['duplicateDescriptions'] ?? []),
    ];
}

function rpStartOrchestratedJob(string $dataDir, string $ownerHash, string $url, string $keyword, int $pagesLimit, array $competitors, array $opts = []): array {
    rpResolveSafeUrl($url);
    $rInfo = rpCheckRobotsAndSitemap($url);
    if ($rInfo['rankpulseAllowed'] === false) {
        throw new InvalidArgumentException('robots.txt disallows automated crawling by RankPulseAudit on this URL.');
    }
    $res = rpFetchUrl($url);
    $ct = strtolower((string)($res['headers']['content-type'] ?? ''));
    if ($ct !== '' && !str_contains($ct, 'html') && !str_contains($ct, 'xhtml')) {
        throw new InvalidArgumentException("Target returned non-HTML content ({$ct}).");
    }
    $first = rpAnalyzeHtml($res['body'], $res['finalUrl'], $res['status'], $res['headers'], $rInfo, $keyword, $res['redirectHops'], $res['fetchMs'], $res['resolvedIp'] ?? '');

    $comps = array_slice(array_values(array_unique(array_filter(array_map('trim', $competitors)))), 0, 3);
    $stages = rpDefaultPipelineStages(!empty($comps));
    $stages['discovery']['status'] = 'completed';
    $stages['discovery']['detail'] = 'Discovered ' . count($first['childPagesDiscovered'] ?? []) . ' URLs (Sitemap entries: ' . intval($rInfo['sitemapEntryCount'] ?? 0) . ')';
    $stages['pages_audit']['status'] = $pagesLimit > 1 ? 'running' : 'completed';
    $stages['pages_audit']['detail'] = $pagesLimit > 1 ? "Homepage audited · queueing sub-pages (up to {$pagesLimit})..." : '1 page audited';

    $job = rpCreateAuditJob($dataDir, $ownerHash, $first['url'], $keyword, $pagesLimit, $comps, $stages);
    $ctx = ['pages' => [$first], 'failures' => [], 'rInfo' => $rInfo, 'respData' => null, 'psiData' => null, 'editorial' => null, 'smartFixer' => null, 'compareData' => null, 'opts' => $opts];
    rpUpdateAuditJob($dataDir, $job['jobId'], [
        'status' => 'running',
        'progress_pct' => 22,
        'current_stage' => $pagesLimit > 1 ? 'pages_audit' : 'ai_editorial',
        'stages_json' => json_encode($stages, JSON_UNESCAPED_UNICODE),
        'context_json' => json_encode($ctx, JSON_UNESCAPED_UNICODE),
    ]);
    $job['status'] = 'running';
    $job['progressPct'] = 22;
    $job['currentStage'] = $pagesLimit > 1 ? 'pages_audit' : 'ai_editorial';
    $job['stages'] = $stages;
    return $job;
}

function rpAdvancePhpOrchestratedJob(string $dataDir, array $job, string $ownerHash): array {
    if (!in_array($job['status'], ['queued', 'running'], true)) return $job;
    if (intval($job['cancel_requested'] ?? 0) === 1) {
        rpUpdateAuditJob($dataDir, $job['job_id'], ['status' => 'cancelled']);
        $job['status'] = 'cancelled';
        return $job;
    }

    $stages = json_decode((string)$job['stages_json'], true) ?: rpDefaultPipelineStages(false);
    $ctx = json_decode((string)$job['context_json'], true) ?: [];
    $pages = $ctx['pages'] ?? [];
    $first = $pages[0] ?? null;
    if (!$first) {
        rpUpdateAuditJob($dataDir, $job['job_id'], ['status' => 'failed', 'error' => 'Missing initial discovery context.']);
        $job['status'] = 'failed';
        return $job;
    }
    $keyword = (string)($job['keyword'] ?? '');
    $pagesLimit = max(1, intval($job['pages_limit'] ?? 3));
    $rInfo = $ctx['rInfo'] ?? [];

    // Advance next pending DAG stage cleanly on this step
    if (($stages['pages_audit']['status'] ?? '') !== 'completed') {
        $candidates = array_slice(array_values(array_filter($first['internal'] ?? [], fn($u) => $u !== $first['url'])), 0, $pagesLimit - 1);
        $failures = $ctx['failures'] ?? [];
        foreach ($candidates as $subU) {
            try {
                $sr = rpFetchUrl($subU, 2000000, 7);
                $sct = strtolower((string)($sr['headers']['content-type'] ?? ''));
                if ($sct === '' || str_contains($sct, 'html') || str_contains($sct, 'xhtml')) {
                    $pages[] = rpAnalyzeHtml($sr['body'], $sr['finalUrl'], $sr['status'], $sr['headers'], $rInfo, $keyword, $sr['redirectHops'], $sr['fetchMs'], $sr['resolvedIp'] ?? '');
                }
            } catch (Throwable $ex) {
                $failures[] = ['url' => $subU, 'error' => substr($ex->getMessage(), 0, 180)];
            }
        }
        $ctx['pages'] = $pages;
        $ctx['failures'] = $failures;
        $stages['pages_audit']['status'] = 'completed';
        $stages['pages_audit']['detail'] = 'Audited ' . count($pages) . ' eligible page(s) (' . count($failures) . ' failed)';
        $stages['ai_editorial']['status'] = 'running';
        $stages['ai_editorial']['detail'] = 'Running AI Content, AEO, GEO, E-E-A-T & 9-Part Smart Fixer...';
        rpUpdateAuditJob($dataDir, $job['job_id'], [
            'progress_pct' => 45, 'current_stage' => 'ai_editorial',
            'stages_json' => json_encode($stages, JSON_UNESCAPED_UNICODE),
            'context_json' => json_encode($ctx, JSON_UNESCAPED_UNICODE),
        ]);
    } elseif (($stages['ai_editorial']['status'] ?? '') !== 'completed') {
        $ed = rpAssessEditorialAeoGeoEeat($first, $dataDir);
        $sf = rpGenerateAiFixPlan($first, $dataDir);
        $ctx['editorial'] = $ed;
        $ctx['smartFixer'] = $sf;
        $stages['ai_editorial']['status'] = 'completed';
        $stages['ai_editorial']['detail'] = !empty($ed['aiActive']) ? 'AI-Assisted + 9-Part Fixer ready' : 'Deterministic Assessment + 9-Part Fixer ready';
        $stages['responsive_browser']['status'] = 'running';
        $stages['responsive_browser']['detail'] = 'Running Desktop/Tablet/Mobile Browser Rendering & axe-core...';
        rpUpdateAuditJob($dataDir, $job['job_id'], [
            'progress_pct' => 64, 'current_stage' => 'responsive_browser',
            'stages_json' => json_encode($stages, JSON_UNESCAPED_UNICODE),
            'context_json' => json_encode($ctx, JSON_UNESCAPED_UNICODE),
        ]);
    } elseif (!in_array($stages['responsive_browser']['status'] ?? '', ['completed', 'not_tested'], true)) {
        $prox = rpTryReverseProxy('responsive', 'POST', ['url' => $first['url'], 'viewports' => [375, 768, 1280], 'fullSweep' => false]);
        if ($prox !== null && !empty($prox['data']['chromiumEnabled'])) {
            $ctx['respData'] = $prox['data'];
            $shots = count(array_filter($prox['data']['results'] ?? [], fn($x) => !empty($x['screenshot'])));
            $stages['responsive_browser']['status'] = 'completed';
            $stages['responsive_browser']['detail'] = "Rendered {$shots}/3 viewports + axe-core WCAG";
        } else {
            $ctx['respData'] = ['ok' => true, 'mode' => 'static_dom_fallback', 'chromiumEnabled' => false, 'viewportMeta' => '', 'note' => 'Not Tested: Connect Chromium visual worker (RANKPULSE_PY_BACKEND_URL) for Desktop/Tablet/Mobile screenshots & axe-core.', 'results' => []];
            $stages['responsive_browser']['status'] = 'not_tested';
            $stages['responsive_browser']['detail'] = 'Not Tested (Chromium worker disconnected)';
        }
        $stages['performance_cwv']['status'] = 'running';
        $stages['performance_cwv']['detail'] = 'Querying Mobile & Desktop Google PageSpeed Insights v5...';
        rpUpdateAuditJob($dataDir, $job['job_id'], [
            'progress_pct' => 78, 'current_stage' => 'performance_cwv',
            'stages_json' => json_encode($stages, JSON_UNESCAPED_UNICODE),
            'context_json' => json_encode($ctx, JSON_UNESCAPED_UNICODE),
        ]);
    } elseif (!in_array($stages['performance_cwv']['status'] ?? '', ['completed', 'not_tested'], true)) {
        $psi = rpFetchPageSpeedInsights($first['url'], 'both');
        $ctx['psiData'] = $psi;
        if (!empty($psi['available'])) {
            $stages['performance_cwv']['status'] = 'completed';
            $stages['performance_cwv']['detail'] = 'Mobile & Desktop PSI CWV captured';
        } else {
            $stages['performance_cwv']['status'] = 'not_tested';
            $stages['performance_cwv']['detail'] = $psi['reason'] ?: 'Not Tested (PSI quota unavailable)';
        }
        $hasComp = !empty(json_decode((string)($job['competitors_json'] ?? '[]'), true));
        rpUpdateAuditJob($dataDir, $job['job_id'], [
            'progress_pct' => 88, 'current_stage' => $hasComp ? 'competitors' : 'finalize',
            'stages_json' => json_encode($stages, JSON_UNESCAPED_UNICODE),
            'context_json' => json_encode($ctx, JSON_UNESCAPED_UNICODE),
        ]);
    } elseif (($stages['competitors']['status'] ?? '') === 'queued' || ($stages['competitors']['status'] ?? '') === 'running') {
        $compUrls = json_decode((string)($job['competitors_json'] ?? '[]'), true) ?: [];
        $rows = [[
            'url' => $first['url'], 'platform' => $first['platform'], 'overall' => $first['overall'],
            'statusCode' => $first['statusCode'], 'fetchMs' => $first['fetchMs'],
            'htmlKb' => round(($first['htmlBytes'] ?? 0) / 1024, 1), 'wordCount' => $first['wordCount'],
            'h1' => $first['h1'], 'title' => $first['title'], 'schemaTypes' => $first['schemaTypes'],
            'internalLinks' => $first['linksSummary']['internalCount'] ?? 0, 'images' => $first['imagesSummary']['total'] ?? 0,
            'missingAlt' => $first['imagesSummary']['missingAlt'] ?? 0, 'hsts' => $first['publicDns']['hsts'] ?? false,
            'analytics' => $first['socialTracking']['analyticsTags'] ?? [],
        ]];
        $errs = [];
        foreach (array_slice($compUrls, 0, 3) as $cu) {
            try {
                rpResolveSafeUrl($cu);
                $cri = rpCheckRobotsAndSitemap($cu, false);
                $cfr = rpFetchUrl($cu, 2000000, 8);
                $cpg = rpAnalyzeHtml($cfr['body'], $cfr['finalUrl'], $cfr['status'], $cfr['headers'], $cri, $keyword, $cfr['redirectHops'], $cfr['fetchMs'], $cfr['resolvedIp'] ?? '');
                $rows[] = [
                    'url' => $cpg['url'], 'platform' => $cpg['platform'], 'overall' => $cpg['overall'],
                    'statusCode' => $cpg['statusCode'], 'fetchMs' => $cpg['fetchMs'],
                    'htmlKb' => round(($cpg['htmlBytes'] ?? 0) / 1024, 1), 'wordCount' => $cpg['wordCount'],
                    'h1' => $cpg['h1'], 'title' => $cpg['title'], 'schemaTypes' => $cpg['schemaTypes'],
                    'internalLinks' => $cpg['linksSummary']['internalCount'] ?? 0, 'images' => $cpg['imagesSummary']['total'] ?? 0,
                    'missingAlt' => $cpg['imagesSummary']['missingAlt'] ?? 0, 'hsts' => $cpg['publicDns']['hsts'] ?? false,
                    'analytics' => $cpg['socialTracking']['analyticsTags'] ?? [],
                ];
            } catch (Throwable $ce) { $errs[] = ['url' => $cu, 'error' => substr($ce->getMessage(), 0, 140)]; }
        }
        $ctx['compareData'] = ['ok' => true, 'comparison' => $rows, 'errors' => $errs];
        $stages['competitors']['status'] = 'completed';
        $stages['competitors']['detail'] = 'Compared ' . count($rows) . ' sites';
        rpUpdateAuditJob($dataDir, $job['job_id'], [
            'progress_pct' => 94, 'current_stage' => 'finalize',
            'stages_json' => json_encode($stages, JSON_UNESCAPED_UNICODE),
            'context_json' => json_encode($ctx, JSON_UNESCAPED_UNICODE),
        ]);
    } else {
        // Finalize Website-Wide Report & Action Plan + Google Rulebook Copilot / SERP Gaps
        rpMergeRuntimeModules($first, $ctx['respData'] ?? null, $ctx['psiData'] ?? null, $ctx['editorial'] ?? null);
        $pages[0] = $first;
        $failures = $ctx['failures'] ?? [];
        $dups = rpDetectDuplicates($pages);
        $ap = rpBuildActionPlan($pages);
        $sitewide = rpBuildSitewideSummary($pages, $dups, $failures);
        $eng = rpLoadKnowledgeEngine();

        $opts = is_array($ctx['opts'] ?? null) ? $ctx['opts'] : [];
        $compUrls = json_decode((string)($job['competitors_json'] ?? '[]'), true) ?: [];
        $wsId = (string)($opts['workspaceId'] ?? '');
        $country = (string)($opts['country'] ?? 'PK');
        $city = (string)($opts['city'] ?? '');
        $antiCannib = rpIndexSitemapAndDetectCannibalization($dataDir, $first, $rInfo, $wsId, !empty($opts['isSuperAdmin']) ? 6 : 2);
        $compGap = rpAnalyzeSerpAndCompetitors($first, $keyword, $compUrls, $country, $city);
        $localSeo = rpBuildLocalSeoAudit($first, $country, $city, (string)($opts['clientName'] ?? ''));
        $copilot = rpRunGoogleRulebookCopilot($dataDir, $first, $antiCannib, $compGap, $localSeo, $keyword, (string)($opts['brandTone'] ?? 'authoritative'), (string)($opts['businessCategory'] ?? ''));

        $stages['finalize']['status'] = 'completed';
        $stages['finalize']['detail'] = 'Complete SEO/AEO/GEO Copilot report ready';

        $report = [
            'ok' => true, 'version' => '5.0.0-copilot', 'jobId' => $job['job_id'], 'orchestratedAt' => date('c'),
            'pages' => $pages, 'failures' => $failures, 'robotsAndSitemap' => $rInfo,
            'duplicates' => $dups, 'sitewideSummary' => $sitewide, 'actionPlan' => $ap,
            'smartFixerPlan' => $ctx['smartFixer'] ?? null,
            'responsiveData' => $ctx['respData'] ?? null, 'psiData' => $ctx['psiData'] ?? null,
            'compareData' => $ctx['compareData'] ?? null,
            'antiCannibalization' => $antiCannib,
            'serpAndCompetitors' => $compGap,
            'copilot' => $copilot,
            'creditsRemaining' => $opts['creditsRemaining'] ?? null,
            'knowledgeEngineVersion' => $eng['schemaVersion'] ?? '4.0.0',
            'pageCap' => intval($job['pages_limit'] ?? 5),
            'connectors' => rpGetConnectorStatus($dataDir),
            'pipelineStages' => $stages,
        ];
        $aid = rpSaveAuditReport($dataDir, $first['url'], $keyword, $report, $ownerHash, [
            'userId' => $opts['userId'] ?? '',
            'workspaceId' => $wsId,
        ]);
        $report['auditId'] = $aid;
        rpUpdateAuditJob($dataDir, $job['job_id'], [
            'status' => 'completed', 'progress_pct' => 100, 'current_stage' => 'finalize',
            'stages_json' => json_encode($stages, JSON_UNESCAPED_UNICODE),
            'audit_id' => $aid, 'result_json' => json_encode($report, JSON_UNESCAPED_UNICODE),
        ]);
    }
    return rpGetAuditJob($dataDir, $job['job_id'], $ownerHash, true) ?: $job;
}
