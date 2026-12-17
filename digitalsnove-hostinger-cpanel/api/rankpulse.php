<?php
// ==============================================================================
// RankPulse AI — Powered by DigitalsNova
// Isolated Website Intelligence & SEO Audit API / Reverse-Proxy Router
// Routes: /api/rankpulse/{health|rules|audit|responsive|pagespeed|ai|history}
// ==============================================================================

require_once __DIR__ . '/bootstrap.php';
if (is_file(__DIR__ . '/nova-core.php')) {
    require_once __DIR__ . '/nova-core.php';
}
require_once __DIR__ . '/rankpulse/knowledge.php';
require_once __DIR__ . '/rankpulse/fetcher.php';
require_once __DIR__ . '/rankpulse/analyzer.php';
require_once __DIR__ . '/rankpulse/storage.php';
require_once __DIR__ . '/rankpulse/integrations.php';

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

// Optional isolated reverse proxy when RANKPULSE_PY_BACKEND_URL is configured
if (in_array($route, ['responsive'], true) || ($route === 'audit' && getenv('RANKPULSE_PROXY_ALL') === '1')) {
    $proxied = rpTryReverseProxy($route, $method, $body);
    if ($proxied !== null) {
        rpJsonOut($proxied['data'], $proxied['status']);
    }
}

if ($route === 'health') {
    $eng = rpLoadKnowledgeEngine();
    $pyConfigured = trim((string)(getenv('RANKPULSE_PY_BACKEND_URL') ?: '')) !== '';
    rpJsonOut([
        'ok' => true,
        'service' => 'RankPulse AI — Powered by DigitalsNova',
        'version' => '2.0.0',
        'runtime' => 'isolated_php_sqlite',
        'rulesCount' => count($eng['rules'] ?? []),
        'lastVerifiedDate' => $eng['lastVerifiedDate'] ?? '2026-12-17',
        'chromiumResponsiveWorker' => $pyConfigured,
    ]);
}

if ($route === 'rules') {
    rpJsonOut(rpLoadKnowledgeEngine());
}

if ($route === 'history') {
    $id = trim((string)($_GET['id'] ?? ''));
    if ($id !== '') {
        $item = rpGetAuditById($dataDir, $id);
        if (!$item) rpJsonErr('Audit record not found.', 404);
        rpJsonOut(['ok' => true] + $item);
    }
    $limit = intval($_GET['limit'] ?? 15);
    rpJsonOut(['ok' => true, 'items' => rpListAuditHistory($dataDir, $limit)]);
}

if ($method !== 'POST') {
    rpJsonErr('POST request required for audit operations.', 405);
}

if (!rpCheckRateLimit($dataDir, 20)) {
    rpJsonErr('Free audit rate limit reached (20 requests/minute). Please wait briefly and try again.', 429);
}

$targetUrl = trim((string)($body['url'] ?? ''));
$keyword = substr(trim((string)($body['keyword'] ?? '')), 0, 200);
$pagesRequested = max(1, min(5, intval($body['pages'] ?? 1))); // Free web tier capped at 5 pages per run
$strategy = ($body['strategy'] ?? 'mobile') === 'desktop' ? 'desktop' : 'mobile';

try {
    if ($route === 'audit') {
        if ($targetUrl === '') rpJsonErr('Please enter a valid public http(s) URL.');
        rpResolveSafeUrl($targetUrl);
        $rInfo = rpCheckRobotsAndSitemap($targetUrl);
        if ($rInfo['rankpulseAllowed'] === false) {
            rpJsonErr('robots.txt disallows automated crawling by RankPulseAudit on this path.', 403);
        }
        $res = rpFetchUrl($targetUrl);
        $ct = strtolower((string)($res['headers']['content-type'] ?? ''));
        if ($ct !== '' && !str_contains($ct, 'html') && !str_contains($ct, 'xhtml')) {
            rpJsonErr("Target URL did not return HTML content (got {$ct}).");
        }
        $first = rpAnalyzeHtml($res['body'], $res['finalUrl'], $res['status'], $res['headers'], $rInfo, $keyword, $res['redirectHops'], $res['fetchMs']);
        $pages = [$first];
        $failures = [];
        $candidates = array_slice(array_values(array_filter($first['internal'] ?? [], fn($u) => $u !== $first['url'])), 0, $pagesRequested - 1);
        foreach ($candidates as $subU) {
            try {
                $sr = rpFetchUrl($subU, 2000000, 8);
                $sct = strtolower((string)($sr['headers']['content-type'] ?? ''));
                if ($sct === '' || str_contains($sct, 'html') || str_contains($sct, 'xhtml')) {
                    $pages[] = rpAnalyzeHtml($sr['body'], $sr['finalUrl'], $sr['status'], $sr['headers'], $rInfo, $keyword, $sr['redirectHops'], $sr['fetchMs']);
                }
            } catch (Throwable $ex) {
                $failures[] = ['url' => $subU, 'error' => substr($ex->getMessage(), 0, 200)];
            }
        }
        $eng = rpLoadKnowledgeEngine();
        $report = [
            'ok' => true,
            'pages' => $pages,
            'failures' => $failures,
            'robotsAndSitemap' => $rInfo,
            'duplicates' => rpDetectDuplicates($pages),
            'knowledgeEngineVersion' => $eng['schemaVersion'] ?? '2.0.0',
            'freeTierPageCap' => 5,
        ];
        $report['auditId'] = rpSaveAuditReport($dataDir, $first['url'], $keyword, $report);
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
        foreach ($imgs as $im) { if ($im->hasAttribute('srcset')) $srcsetCount++; }
        $mediaQueries = preg_match_all('/@media\s*\(/i', $res['body']);
        rpJsonOut([
            'ok' => true,
            'mode' => 'static_dom_fallback',
            'chromiumEnabled' => false,
            'viewportMeta' => $vp ?: 'Missing',
            'responsiveSignals' => [
                'hasViewportWidthDevice' => stripos($vp, 'width=device-width') !== false,
                'totalImages' => $imgs->length,
                'responsiveSrcsetImages' => $srcsetCount,
                'pictureElements' => $pictureCount,
                'inlineCssMediaQueries' => intval($mediaQueries),
            ],
            'note' => 'Static Chromium 9-viewport screenshot rendering requires connecting the isolated RankPulse Python/Playwright worker (RANKPULSE_PY_BACKEND_URL). Above results reflect genuine live DOM responsive markup.',
            'results' => [],
        ]);
    }

    if ($route === 'pagespeed') {
        if ($targetUrl === '') rpJsonErr('Please enter a valid public http(s) URL.');
        rpJsonOut(['ok' => true] + rpFetchPageSpeedInsights($targetUrl, $strategy));
    }

    if ($route === 'ai') {
        $auditData = is_array($body['auditData'] ?? null) ? $body['auditData'] : null;
        if (!$auditData || empty($auditData['url'])) {
            if ($targetUrl === '') rpJsonErr('Provide auditData or a valid URL.');
            rpResolveSafeUrl($targetUrl);
            $rInfo = rpCheckRobotsAndSitemap($targetUrl);
            $res = rpFetchUrl($targetUrl);
            $auditData = rpAnalyzeHtml($res['body'], $res['finalUrl'], $res['status'], $res['headers'], $rInfo, $keyword, $res['redirectHops'], $res['fetchMs']);
        }
        rpJsonOut(['ok' => true] + rpGenerateAiFixPlan($auditData, $dataDir));
    }

    rpJsonErr("Unknown RankPulse API route: {$route}", 404);
} catch (InvalidArgumentException $ex) {
    rpJsonErr($ex->getMessage(), 400);
} catch (Throwable $ex) {
    rpJsonErr($ex->getMessage(), 400);
}
