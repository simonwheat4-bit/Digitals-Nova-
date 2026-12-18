<?php
// ==============================================================================
// RankPulse AI — Powered by DigitalsNova
// Isolated Enterprise Website Intelligence & SEO API / Reverse-Proxy Router
// Routes: health, rules, connectors, audit, responsive, pagespeed, ai, copilot,
//         compare, history, task_toggle, share_create, share, admin_status
// ==============================================================================

require_once __DIR__ . '/bootstrap.php';
if (is_file(__DIR__ . '/nova-core.php')) {
    require_once __DIR__ . '/nova-core.php';
}
require_once __DIR__ . '/rankpulse/knowledge.php';
require_once __DIR__ . '/rankpulse/fetcher.php';
require_once __DIR__ . '/rankpulse/classifier_dns.php';
require_once __DIR__ . '/rankpulse/analyzer.php';
require_once __DIR__ . '/rankpulse/storage.php';
require_once __DIR__ . '/rankpulse/integrations.php';
require_once __DIR__ . '/rankpulse/orchestrator.php';

dnHandleCorsPreflight();
dnSendApiHeaders('GET, POST, OPTIONS');

$dataDir = dnResolveDataDir();
$method = strtoupper($_SERVER['REQUEST_METHOD'] ?? 'GET');
$route = trim((string)($_GET['route'] ?? ($_GET['action'] ?? '')), '/');
if ($route === '') $route = 'health';

$rawBody = @file_get_contents('php://input');
$body = json_decode($rawBody ?: '{}', true);
if (!is_array($body)) $body = [];

function rpJsonOut(array $data, int $code = 200): void {
    http_response_code($code);
    echo json_encode($data, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit();
}

function rpJsonErr(string $msg, int $code = 400): void {
    rpJsonOut(['ok' => false, 'detail' => $msg, 'error' => $msg], $code);
}

function rpIsAuthenticatedSuperAdmin(string $dataDir): bool {
    $tok = function_exists('dnExtractNovaAuthToken') ? dnExtractNovaAuthToken() : '';
    if (!$tok) {
        $hdr = (string)($_SERVER['HTTP_AUTHORIZATION'] ?? '');
        if (preg_match('/Bearer\s+(\S+)/i', $hdr, $m)) $tok = $m[1];
    }
    if ($tok && function_exists('dnVerifyNovaAuthToken')) {
        $p = @dnVerifyNovaAuthToken($tok, $dataDir);
        if (is_array($p) && in_array(strtoupper((string)($p['role'] ?? '')), ['SUPER_ADMIN', 'SUPERADMIN'], true)) return true;
    }
    return false;
}

if (in_array($route, ['responsive'], true) || ($route === 'audit' && getenv('RANKPULSE_PROXY_ALL') === '1')) {
    $proxied = rpTryReverseProxy($route, $method, $body);
    if ($proxied !== null) rpJsonOut($proxied['data'], $proxied['status']);
}

if ($route === 'health') {
    $eng = rpLoadKnowledgeEngine();
    $pyConfigured = trim((string)(getenv('RANKPULSE_PY_BACKEND_URL') ?: '')) !== '';
    rpJsonOut([
        'ok' => true,
        'service' => 'RankPulse AI — Powered by DigitalsNova',
        'subtitle' => 'AI-Powered SEO & Website Intelligence',
        'version' => '4.0.0',
        'runtime' => 'isolated_php_sqlite',
        'rulesCount' => count($eng['rules'] ?? []),
        'lastVerifiedDate' => $eng['lastVerifiedDate'] ?? '2026-12-18',
        'chromiumResponsiveWorker' => $pyConfigured,
        'connectors' => rpGetConnectorStatus($dataDir),
    ]);
}

if ($route === 'rules') {
    rpJsonOut(rpLoadKnowledgeEngine());
}

if ($route === 'connectors') {
    rpJsonOut(['ok' => true, 'connectors' => rpGetConnectorStatus($dataDir)]);
}

if ($route === 'share') {
    $tok = trim((string)($_GET['token'] ?? ''));
    if ($tok === '') rpJsonErr('Missing share token.', 400);
    $res = rpResolveShareLink($dataDir, $tok);
    if (!$res) rpJsonErr('Shared audit report not found or link expired.', 404);
    rpJsonOut(['ok' => true] + $res);
}

$ownerHash = rpResolveOwnerHash();
$isSuperAdmin = rpIsAuthenticatedSuperAdmin($dataDir);

if ($route === 'admin_status') {
    if (!$isSuperAdmin) rpJsonErr('Super Admin authentication required for RankPulse Admin metrics.', 403);
    $eng = rpLoadKnowledgeEngine();
    rpJsonOut([
        'ok' => true,
        'stats' => rpGetAdminStats($dataDir),
        'connectors' => rpGetConnectorStatus($dataDir),
        'knowledgeEngine' => ['version' => $eng['schemaVersion'] ?? '3.0.0', 'rulesCount' => count($eng['rules'] ?? []), 'lastVerifiedDate' => $eng['lastVerifiedDate'] ?? ''],
    ]);
}

if ($route === 'history') {
    $id = trim((string)($_GET['id'] ?? ''));
    if ($id !== '') {
        $item = rpGetAuditById($dataDir, $id, $ownerHash, $isSuperAdmin);
        if (!$item) rpJsonErr('Audit record not found in your workspace.', 404);
        rpJsonOut(['ok' => true] + $item);
    }
    $limit = intval($_GET['limit'] ?? 15);
    rpJsonOut(['ok' => true, 'items' => rpListAuditHistory($dataDir, $ownerHash, $isSuperAdmin, $limit)]);
}

if ($route === 'job_status') {
    if (getenv('RANKPULSE_PROXY_ALL') === '1') {
        $proxied = rpTryReverseProxy('job_status?jobId=' . rawurlencode((string)($_GET['jobId'] ?? '')), 'GET', []);
        if ($proxied !== null) rpJsonOut($proxied['data'], $proxied['status']);
    }
    $jid = trim((string)($_GET['jobId'] ?? ''));
    if ($jid === '') rpJsonErr('jobId is required.', 400);
    $job = rpGetAuditJob($dataDir, $jid, $ownerHash, $isSuperAdmin);
    if (!$job) rpJsonErr('Audit job not found in this workspace.', 404);
    if (in_array($job['status'], ['queued', 'running'], true)) {
        $job = rpAdvancePhpOrchestratedJob($dataDir, $job, $ownerHash);
    }
    $stages = json_decode((string)($job['stages_json'] ?? '{}'), true) ?: [];
    $out = [
        'ok' => true,
        'jobId' => $job['job_id'],
        'status' => $job['status'],
        'progressPct' => intval($job['progress_pct'] ?? 0),
        'currentStage' => $job['current_stage'] ?? 'discovery',
        'cancelRequested' => intval($job['cancel_requested'] ?? 0) === 1,
        'stages' => $stages,
        'auditId' => $job['audit_id'] ?? '',
        'error' => $job['error'] ?? '',
    ];
    if ($job['status'] === 'completed' && !empty($job['result_json'])) {
        $out['report'] = json_decode((string)$job['result_json'], true);
    }
    rpJsonOut($out);
}

if ($method !== 'POST') {
    rpJsonErr('POST request required.', 405);
}

if (!rpCheckRateLimit($dataDir, 25)) {
    rpJsonErr('Free audit rate limit reached (25 requests/minute). Wait briefly and try again.', 429);
}

$targetUrl = trim((string)($body['url'] ?? ''));
$keyword = substr(trim((string)($body['keyword'] ?? '')), 0, 200);
$maxAllowedPages = $isSuperAdmin ? 25 : 5;
$pagesRequested = max(1, min($maxAllowedPages, intval($body['pages'] ?? 1)));
$strategy = in_array(($body['strategy'] ?? 'mobile'), ['desktop', 'both'], true) ? $body['strategy'] : 'mobile';

try {
    if ($route === 'job_start') {
        if ($targetUrl === '') rpJsonErr('Please enter a valid public http(s) URL.');
        $comps = is_array($body['competitors'] ?? null) ? $body['competitors'] : [];
        $jobLimit = max(1, min($maxAllowedPages, intval($body['pages'] ?? 3)));
        if (getenv('RANKPULSE_PROXY_ALL') === '1') {
            $proxied = rpTryReverseProxy('job_start', 'POST', [
                'url' => $targetUrl, 'keyword' => $keyword, 'pages' => $jobLimit, 'competitors' => $comps,
            ]);
            if ($proxied !== null) rpJsonOut($proxied['data'], $proxied['status']);
        }
        if (rpCountActiveJobs($dataDir, $ownerHash) >= 2) {
            rpJsonErr('Maximum 2 concurrent audit jobs active per workspace. Wait or cancel a running job.', 429);
        }
        rpJsonOut(['ok' => true] + rpStartOrchestratedJob($dataDir, $ownerHash, $targetUrl, $keyword, $jobLimit, $comps));
    }

    if ($route === 'job_cancel') {
        $jid = trim((string)($body['jobId'] ?? ($_GET['jobId'] ?? '')));
        if ($jid === '') rpJsonErr('jobId is required.');
        if (getenv('RANKPULSE_PROXY_ALL') === '1') {
            $proxied = rpTryReverseProxy('job_cancel', 'POST', ['jobId' => $jid]);
            if ($proxied !== null) rpJsonOut($proxied['data'], $proxied['status']);
        }
        if (!rpCancelAuditJob($dataDir, $jid, $ownerHash, $isSuperAdmin)) rpJsonErr('Audit job not found.', 404);
        rpJsonOut(['ok' => true, 'jobId' => $jid, 'status' => 'cancelled']);
    }

    if ($route === 'audit') {
        if ($targetUrl === '') rpJsonErr('Please enter a valid public http(s) URL.');
        rpResolveSafeUrl($targetUrl);
        $rInfo = rpCheckRobotsAndSitemap($targetUrl);
        if ($rInfo['rankpulseAllowed'] === false) {
            rpJsonErr('robots.txt disallows automated crawling by RankPulseAudit on this URL.', 403);
        }
        $res = rpFetchUrl($targetUrl);
        $ct = strtolower((string)($res['headers']['content-type'] ?? ''));
        if ($ct !== '' && !str_contains($ct, 'html') && !str_contains($ct, 'xhtml')) {
            rpJsonErr("Target returned non-HTML content ({$ct}).");
        }
        $first = rpAnalyzeHtml($res['body'], $res['finalUrl'], $res['status'], $res['headers'], $rInfo, $keyword, $res['redirectHops'], $res['fetchMs'], $res['resolvedIp'] ?? '');
        $first['editorialIntelligence'] = rpAssessEditorialAeoGeoEeat($first, $dataDir);
        if (!empty($first['editorialIntelligence']['aiActive']) && isset($first['sectionMeta'])) {
            foreach (['Content Quality', 'AEO', 'GEO', 'E-E-A-T'] as $ecat) {
                if (isset($first['sectionMeta'][$ecat])) {
                    $first['sectionMeta'][$ecat]['status'] = ($ecat === 'E-E-A-T') ? 'AI-Assisted (Human Check)' : 'AI-Assisted';
                }
            }
        }
        $pages = [$first];
        $failures = [];
        $selectedUrls = is_array($body['selectedUrls'] ?? null) ? $body['selectedUrls'] : [];
        $origHost = rpNormalizeHost((string)(parse_url($first['url'], PHP_URL_HOST) ?? ''));
        if (!empty($selectedUrls)) {
            $candidates = [];
            foreach ($selectedUrls as $su) {
                $suStr = trim((string)$su);
                if ($suStr !== '' && $suStr !== $first['url'] && rpNormalizeHost((string)(parse_url($suStr, PHP_URL_HOST) ?? '')) === $origHost) {
                    $candidates[] = $suStr;
                }
            }
            $candidates = array_slice(array_values(array_unique($candidates)), 0, $maxAllowedPages - 1);
        } else {
            $candidates = array_slice(array_values(array_filter($first['internal'] ?? [], fn($u) => $u !== $first['url'])), 0, $pagesRequested - 1);
        }
        foreach ($candidates as $subU) {
            try {
                $sr = rpFetchUrl($subU, 2000000, 8);
                $sct = strtolower((string)($sr['headers']['content-type'] ?? ''));
                if ($sct === '' || str_contains($sct, 'html') || str_contains($sct, 'xhtml')) {
                    $pages[] = rpAnalyzeHtml($sr['body'], $sr['finalUrl'], $sr['status'], $sr['headers'], $rInfo, $keyword, $sr['redirectHops'], $sr['fetchMs'], $sr['resolvedIp'] ?? '');
                }
            } catch (Throwable $ex) {
                $failures[] = ['url' => $subU, 'error' => substr($ex->getMessage(), 0, 200)];
            }
        }
        $eng = rpLoadKnowledgeEngine();
        $dups = rpDetectDuplicates($pages);
        $report = [
            'ok' => true,
            'version' => '4.0.0',
            'pages' => $pages,
            'failures' => $failures,
            'robotsAndSitemap' => $rInfo,
            'duplicates' => $dups,
            'sitewideSummary' => rpBuildSitewideSummary($pages, $dups, $failures),
            'actionPlan' => rpBuildActionPlan($pages),
            'knowledgeEngineVersion' => $eng['schemaVersion'] ?? '4.0.0',
            'pageCap' => $maxAllowedPages,
            'connectors' => rpGetConnectorStatus($dataDir),
        ];
        $report['auditId'] = rpSaveAuditReport($dataDir, $first['url'], $keyword, $report, $ownerHash);
        rpJsonOut($report);
    }

    if ($route === 'responsive') {
        if ($targetUrl === '') rpJsonErr('Please enter a valid public http(s) URL.');
        rpResolveSafeUrl($targetUrl);
        $res = rpFetchUrl($targetUrl);
        $dom = new DOMDocument();
        libxml_use_internal_errors(true);
        @$dom->loadHTML('<?xml encoding="UTF-8">' . $res['body']);
        libxml_clear_errors();
        $xp = new DOMXPath($dom);
        $vp = '';
        foreach ($xp->query('//meta[@name]') as $m) {
            if (strtolower((string)$m->getAttribute('name')) === 'viewport') $vp = (string)$m->getAttribute('content');
        }
        $imgs = $xp->query('//img');
        $srcsetCount = 0; $pictureCount = $xp->query('//picture')->length;
        foreach ($imgs as $im) if ($im->hasAttribute('srcset')) $srcsetCount++;
        $mediaQueries = preg_match_all('/@media\s*\(/i', $res['body']);
        rpJsonOut([
            'ok' => true,
            'mode' => 'static_dom_fallback',
            'chromiumEnabled' => false,
            'viewportMeta' => $vp ?: 'Missing',
            'responsiveSignals' => [
                'hasViewportWidthDevice' => stripos($vp, 'width=device-width') !== false,
                'blocksUserZoom' => (bool)preg_match('/(user-scalable\s*=\s*(no|0)|maximum-scale\s*=\s*1(\.0)?)/i', $vp),
                'totalImages' => $imgs->length,
                'responsiveSrcsetImages' => $srcsetCount,
                'pictureElements' => $pictureCount,
                'inlineCssMediaQueries' => intval($mediaQueries),
            ],
            'note' => 'Static Chromium multi-viewport screenshots & axe-core accessibility rendering run via external isolated worker (RANKPULSE_PY_BACKEND_URL). Live DOM viewport signals reported above without fabricated screenshots.',
            'results' => [],
        ]);
    }

    if ($route === 'pagespeed') {
        if ($targetUrl === '') rpJsonErr('Please enter a valid public http(s) URL.');
        rpJsonOut(['ok' => true] + rpFetchPageSpeedInsights($targetUrl, $strategy));
    }

    if ($route === 'ai' || $route === 'editorial_assess') {
        $auditData = is_array($body['auditData'] ?? null) ? $body['auditData'] : null;
        if (!$auditData || empty($auditData['url'])) {
            if ($targetUrl === '') rpJsonErr('Provide auditData or a valid URL.');
            rpResolveSafeUrl($targetUrl);
            $rInfo = rpCheckRobotsAndSitemap($targetUrl);
            $res = rpFetchUrl($targetUrl);
            $auditData = rpAnalyzeHtml($res['body'], $res['finalUrl'], $res['status'], $res['headers'], $rInfo, $keyword, $res['redirectHops'], $res['fetchMs'], $res['resolvedIp'] ?? '');
        }
        if ($route === 'editorial_assess') {
            rpJsonOut(['ok' => true, 'editorialIntelligence' => rpAssessEditorialAeoGeoEeat($auditData, $dataDir)]);
        }
        $targetRule = trim((string)($body['ruleId'] ?? ''));
        rpJsonOut(['ok' => true] + rpGenerateAiFixPlan($auditData, $dataDir, $targetRule));
    }

    if ($route === 'copilot') {
        $q = trim((string)($body['question'] ?? ($body['message'] ?? '')));
        if ($q === '') rpJsonErr('Question cannot be empty.');
        $auditData = is_array($body['auditData'] ?? null) ? $body['auditData'] : [];
        rpJsonOut(rpRunCopilot($q, $auditData, $dataDir));
    }

    if ($route === 'compare') {
        $compUrls = is_array($body['competitors'] ?? null) ? $body['competitors'] : [];
        $urls = array_slice(array_values(array_unique(array_filter(array_merge([$targetUrl], $compUrls)))), 0, 4);
        if (count($urls) < 2) rpJsonErr('Enter your site URL and at least 1 valid competitor URL.');
        $rows = []; $errs = [];
        foreach ($urls as $u) {
            try {
                rpResolveSafeUrl($u);
                $ri = rpCheckRobotsAndSitemap($u, false);
                if ($ri['rankpulseAllowed'] === false) throw new RuntimeException('Disallowed in robots.txt');
                $fr = rpFetchUrl($u, 2000000, 10);
                $pg = rpAnalyzeHtml($fr['body'], $fr['finalUrl'], $fr['status'], $fr['headers'], $ri, $keyword, $fr['redirectHops'], $fr['fetchMs'], $fr['resolvedIp'] ?? '');
                $rows[] = [
                    'url' => $pg['url'],
                    'platform' => $pg['platform'],
                    'overall' => $pg['overall'],
                    'statusCode' => $pg['statusCode'],
                    'fetchMs' => $pg['fetchMs'],
                    'htmlKb' => round(($pg['htmlBytes'] ?? 0) / 1024, 1),
                    'wordCount' => $pg['wordCount'],
                    'h1' => $pg['h1'],
                    'title' => $pg['title'],
                    'schemaTypes' => $pg['schemaTypes'],
                    'internalLinks' => $pg['linksSummary']['internalCount'] ?? 0,
                    'images' => $pg['imagesSummary']['total'] ?? 0,
                    'missingAlt' => $pg['imagesSummary']['missingAlt'] ?? 0,
                    'hsts' => $pg['publicDns']['hsts'] ?? false,
                    'analytics' => $pg['socialTracking']['analyticsTags'] ?? [],
                ];
            } catch (Throwable $ex) {
                $errs[] = ['url' => $u, 'error' => substr($ex->getMessage(), 0, 180)];
            }
        }
        rpJsonOut(['ok' => true, 'comparison' => $rows, 'errors' => $errs]);
    }

    if ($route === 'task_toggle') {
        $aid = trim((string)($body['auditId'] ?? ''));
        $rid = trim((string)($body['ruleId'] ?? ''));
        $purl = trim((string)($body['pageUrl'] ?? ''));
        $title = trim((string)($body['title'] ?? $rid));
        $pri = trim((string)($body['priority'] ?? 'medium'));
        $st = trim((string)($body['status'] ?? 'fixed'));
        if ($aid === '' || $rid === '') rpJsonErr('auditId and ruleId required.');
        rpJsonOut(['ok' => true, 'task' => rpUpsertTask($dataDir, $aid, $ownerHash, $rid, $purl, $title, $pri, $st)]);
    }

    if ($route === 'share_create') {
        $aid = trim((string)($body['auditId'] ?? ''));
        $days = intval($body['days'] ?? 7);
        if ($aid === '') rpJsonErr('auditId is required.');
        rpJsonOut(['ok' => true] + rpCreateShareLink($dataDir, $aid, $ownerHash, $days));
    }

    rpJsonErr("Unknown RankPulse API route: {$route}", 404);
} catch (InvalidArgumentException $ex) {
    rpJsonErr($ex->getMessage(), 400);
} catch (Throwable $ex) {
    rpJsonErr($ex->getMessage(), 400);
}
