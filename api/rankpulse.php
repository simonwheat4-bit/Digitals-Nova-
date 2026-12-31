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
require_once __DIR__ . '/rankpulse/saas.php';
require_once __DIR__ . '/rankpulse/copilot_engine.php';

rpLoadDotEnvOnce();
dnHandleCorsPreflight();
dnSendApiHeaders('GET, POST, OPTIONS');
if (php_sapi_name() !== 'cli' && !headers_sent()) {
    header('Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With, X-Tenant-Subdomain, X-RankPulse-Session, X-RankPulse-Auth');
    header('Access-Control-Allow-Credentials: true');
}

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

if ($route === 'plans') {
    rpJsonOut(['ok' => true, 'plans' => array_values(rpGetPlansCatalog())]);
}

if ($route === 'connectors') {
    rpJsonOut(['ok' => true, 'connectors' => rpGetConnectorStatus($dataDir)]);
}

if ($route === 'payment_webhook') {
    if ($method !== 'POST') rpJsonErr('POST required for payment webhook.', 405);
    try {
        rpJsonOut(rpHandlePaymentWebhook($dataDir, (string)$rawBody));
    } catch (Throwable $ex) {
        rpJsonErr($ex->getMessage(), 400);
    }
}

if ($route === 'share') {
    $tok = trim((string)($_GET['token'] ?? ''));
    if ($tok === '') rpJsonErr('Missing share token.', 400);
    $res = rpResolveShareLink($dataDir, $tok);
    if (!$res) rpJsonErr('Shared audit report not found or link expired.', 404);
    rpJsonOut(['ok' => true] + $res);
}

$ownerHash = rpResolveOwnerHash();
$actor = rpResolveActor($dataDir);
$isSuperAdmin = !empty($actor['isSuperAdmin']);

if ($route === 'auth_me') {
    rpJsonOut(['ok' => true, 'actor' => $actor, 'plans' => array_values(rpGetPlansCatalog())]);
}

if ($route === 'auth_logout') {
    rpSetUserCookie('', 0);
    if (function_exists('dnClearNovaAuthCookie')) dnClearNovaAuthCookie();
    rpJsonOut(['ok' => true]);
}

if ($route === 'admin_status') {
    if (!$isSuperAdmin) rpJsonErr('Super Admin authentication required for RankPulse Admin metrics.', 403);
    $eng = rpLoadKnowledgeEngine();
    rpJsonOut([
        'ok' => true,
        'stats' => rpGetAdminStats($dataDir),
        'connectors' => rpGetConnectorStatus($dataDir),
        'knowledgeEngine' => ['version' => $eng['schemaVersion'] ?? '4.0.0', 'rulesCount' => count($eng['rules'] ?? []), 'lastVerifiedDate' => $eng['lastVerifiedDate'] ?? ''],
    ]);
}

if ($route === 'admin_users') {
    if (!$isSuperAdmin) rpJsonErr('Super Admin authentication required.', 403);
    rpJsonOut(['ok' => true, 'users' => rpAdminListUsers($dataDir), 'plans' => array_values(rpGetPlansCatalog())]);
}

if ($route === 'admin_payments') {
    if (!$isSuperAdmin) rpJsonErr('Super Admin authentication required.', 403);
    rpJsonOut(['ok' => true, 'payments' => rpAdminListPayments($dataDir)]);
}

if ($route === 'admin_cron_jobs') {
    if (!$isSuperAdmin) rpJsonErr('Super Admin authentication required.', 403);
    $pdo = rpOpenDb($dataDir);
    $jobs = $pdo ? ($pdo->query('SELECT j.*, w.client_name, w.website_url FROM rp_scheduled_jobs j LEFT JOIN rp_workspaces w ON w.id = j.workspace_id ORDER BY j.next_run_at ASC')->fetchAll(PDO::FETCH_ASSOC) ?: []) : [];
    rpJsonOut(['ok' => true, 'jobs' => $jobs]);
}

if ($route === 'admin_audits') {
    if (!$isSuperAdmin) rpJsonErr('Super Admin authentication required.', 403);
    rpJsonOut(['ok' => true, 'items' => rpListAuditHistory($dataDir, $ownerHash, true, 50)]);
}

if ($route === 'workspace_list') {
    rpJsonOut(['ok' => true, 'workspaces' => rpListWorkspaces($dataDir, $actor)]);
}

if ($route === 'workspace_snapshots') {
    if (!$actor['authenticated']) rpJsonErr('Authentication required.', 401);
    $wsId = trim((string)($_GET['workspaceId'] ?? ''));
    $domain = rpNormalizeHost(trim((string)($_GET['domain'] ?? '')));
    $pdo = rpOpenDb($dataDir);
    $snaps = [];
    if ($pdo) {
        if ($wsId !== '') {
            $st = $pdo->prepare('SELECT * FROM rp_sitemap_snapshots WHERE workspace_id = ? ORDER BY scanned_at DESC LIMIT 60');
            $st->execute([$wsId]);
            $snaps = $st->fetchAll(PDO::FETCH_ASSOC) ?: [];
        } elseif ($domain !== '') {
            $st = $pdo->prepare('SELECT * FROM rp_sitemap_snapshots WHERE domain = ? ORDER BY scanned_at DESC LIMIT 60');
            $st->execute([$domain]);
            $snaps = $st->fetchAll(PDO::FETCH_ASSOC) ?: [];
        }
    }
    rpJsonOut(['ok' => true, 'snapshots' => $snaps]);
}

if ($route === 'cron_run') {
    $cronSecret = trim((string)(getenv('RANKPULSE_CRON_SECRET') ?: ''));
    $given = trim((string)($_GET['secret'] ?? ($body['secret'] ?? ($_SERVER['HTTP_X_CRON_SECRET'] ?? ''))));
    if (!$isSuperAdmin && ($cronSecret === '' || !hash_equals($cronSecret, $given))) {
        rpJsonErr('Unauthorized cron execution.', 403);
    }
    $superActor = [
        'authenticated' => true, 'role' => 'SUPER_ADMIN', 'isSuperAdmin' => true, 'userId' => 'cron_system',
        'plan' => 'agency', 'planConfig' => ['maxPagesPerScan' => 25, 'maxCompetitors' => 3, 'features' => ['copyPasteFixes' => true, 'jsonLdDownload' => true, 'pdfExport' => true, 'serpXray' => true, 'scheduledScans' => true, 'whiteLabel' => true]],
    ];
    rpJsonOut(rpRunDueScheduledAudits($dataDir, $superActor));
}

if ($route === 'tasks_list') {
    rpJsonOut(['ok' => true, 'dismissed' => rpListDismissedByOwner($dataDir, $ownerHash)]);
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
        $rawRep = json_decode((string)$job['result_json'], true);
        if (is_array($rawRep)) $out['report'] = rpApplyPlanRedactions($rawRep, $actor);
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
    if ($route === 'auth_register') {
        $reg = rpRegisterSaasUser($dataDir, (string)($body['name'] ?? ''), (string)($body['email'] ?? ''), (string)($body['password'] ?? ''));
        $_COOKIE['rp_user_token'] = $reg['token'];
        $freshActor = rpResolveActor($dataDir);
        rpJsonOut(['ok' => true, 'token' => $reg['token'], 'user' => $reg['user'], 'actor' => $freshActor]);
    }

    if ($route === 'auth_login') {
        $log = rpLoginSaasUser($dataDir, (string)($body['email'] ?? ''), (string)($body['password'] ?? ''));
        $_COOKIE['rp_user_token'] = $log['token'];
        $freshActor = rpResolveActor($dataDir);
        rpJsonOut(['ok' => true, 'token' => $log['token'], 'user' => $log['user'], 'actor' => $freshActor]);
    }

    if ($route === 'admin_login') {
        $ident = trim((string)($body['username'] ?? ($body['email'] ?? '')));
        $pw = trim((string)($body['password'] ?? ''));
        $chk = dnVerifySuperAdminLogin($dataDir, $ident, $pw);
        if (empty($chk['matched']) || empty($chk['ok'])) {
            rpJsonErr('Invalid Super Admin credentials.', 401);
        }
        $sa = $chk['sa'];
        $saUser = [
            'id' => $sa['id'] ?? 'u_ubaid',
            'name' => $sa['name'] ?? 'Ubaid Ur Rehman (Platform Owner)',
            'username' => $sa['username'] ?? 'ubaid',
            'email' => $sa['email'] ?? '',
            'role' => 'SUPER_ADMIN',
        ];
        $tok = dnIssueNovaAuthToken($saUser, $dataDir);
        dnSetNovaAuthCookie($tok, 43200);
        rpJsonOut(['ok' => true, 'token' => $tok, 'user' => $saUser]);
    }

    if ($route === 'admin_user_update') {
        if (!$isSuperAdmin) rpJsonErr('Super Admin authentication required.', 403);
        $uid = trim((string)($body['userId'] ?? ''));
        if ($uid === '') rpJsonErr('userId required.');
        rpJsonOut(['ok' => true, 'user' => rpAdminUpdateUser($dataDir, $uid, $body)]);
    }

    if ($route === 'admin_payment_review') {
        if (!$isSuperAdmin) rpJsonErr('Super Admin authentication required.', 403);
        $rid = trim((string)($body['requestId'] ?? ''));
        $dec = trim((string)($body['decision'] ?? 'approve'));
        if ($rid === '') rpJsonErr('requestId required.');
        rpJsonOut(['ok' => true] + rpAdminReviewPayment($dataDir, $actor, $rid, $dec));
    }

    if ($route === 'checkout_create') {
        rpJsonOut(['ok' => true] + rpCreateCheckoutOrManualRequest(
            $dataDir, $actor,
            (string)($body['plan'] ?? ''),
            (string)($body['method'] ?? 'bank_transfer'),
            (string)($body['reference'] ?? ''),
            (string)($body['notes'] ?? '')
        ));
    }

    if ($route === 'workspace_save') {
        rpJsonOut(['ok' => true, 'workspace' => rpSaveWorkspace($dataDir, $actor, $body)]);
    }

    if ($route === 'workspace_delete') {
        $wsId = trim((string)($body['id'] ?? ''));
        if ($wsId === '') rpJsonErr('Workspace id required.');
        rpJsonOut(['ok' => true, 'deleted' => rpDeleteWorkspace($dataDir, $actor, $wsId)]);
    }

    if ($route === 'copilot_audit') {
        rpJsonOut(rpRunFullCopilotAudit($dataDir, $actor, $body));
    }

    if ($route === 'verify_fix') {
        $body['pages'] = 1;
        $rep = rpRunFullCopilotAudit($dataDir, $actor, $body);
        $auditId = (string)($body['previousAuditId'] ?? ($rep['auditId'] ?? ''));
        $targetRuleId = trim((string)($body['ruleId'] ?? ''));
        $prevAudit = ($auditId !== '') ? rpGetAuditById($dataDir, $auditId, $ownerHash, $isSuperAdmin) : null;
        $prevChecks = [];
        $beforeOverall = intval($body['beforeScore'] ?? ($prevAudit['summary']['overall'] ?? ($prevAudit['report']['pages'][0]['overall'] ?? 0)));
        if (!empty($prevAudit['report']['pages'][0]['checks'])) {
            foreach ($prevAudit['report']['pages'][0]['checks'] as $pck) {
                if (!empty($pck['ruleId'])) {
                    $prevChecks[$pck['ruleId']] = $pck;
                }
            }
        }
        $afterChecks = $rep['pages'][0]['checks'] ?? [];
        $fixedDiff = [];
        $stillOpenDiff = [];
        $regressedDiff = [];
        $resolved = false;
        foreach ($afterChecks as $ck) {
            $rid = (string)($ck['ruleId'] ?? '');
            $afterState = (string)($ck['state'] ?? 'unknown');
            $beforeState = (string)($prevChecks[$rid]['state'] ?? '');
            $wasFail = in_array($beforeState, ['critical', 'review'], true);
            $nowPass = in_array($afterState, ['pass', 'na'], true);
            if ($wasFail && $nowPass) {
                $fixedDiff[] = ['ruleId' => $rid, 'name' => $ck['name'] ?? $rid, 'beforeState' => $beforeState, 'afterState' => $afterState];
            } elseif ($beforeState === 'pass' && in_array($afterState, ['critical', 'review'], true)) {
                $regressedDiff[] = ['ruleId' => $rid, 'name' => $ck['name'] ?? $rid, 'beforeState' => $beforeState, 'afterState' => $afterState];
            } elseif (in_array($afterState, ['critical', 'review'], true)) {
                $stillOpenDiff[] = ['ruleId' => $rid, 'name' => $ck['name'] ?? $rid, 'state' => $afterState];
            }
            if ($targetRuleId !== '' && $rid === $targetRuleId && $nowPass) {
                $resolved = true;
                if ($auditId !== '') {
                    rpUpsertTask($dataDir, $auditId, $ownerHash, $targetRuleId, $rep['pages'][0]['url'], $ck['name'] ?? $targetRuleId, $ck['severity'] ?? 'medium', 'fixed');
                    $pdo = rpOpenDb($dataDir);
                    if ($pdo) {
                        $pdo->prepare('UPDATE rp_tasks SET verified_fixed = 1, verified_at = ? WHERE audit_id = ? AND rule_id = ?')
                            ->execute([date('c'), $auditId, $targetRuleId]);
                    }
                }
            }
        }
        $afterOverall = intval($rep['copilot']['scores']['overall'] ?? ($rep['pages'][0]['overall'] ?? 0));
        $rep['verifiedRule'] = ['ruleId' => $targetRuleId, 'resolved' => $resolved];
        $rep['verificationDiff'] = [
            'previousAuditId' => $auditId,
            'beforeOverall' => $beforeOverall,
            'afterOverall' => $afterOverall,
            'scoreDelta' => $afterOverall - $beforeOverall,
            'fixed' => $fixedDiff,
            'stillOpen' => $stillOpenDiff,
            'regressed' => $regressedDiff,
            'verifiedAt' => date('c'),
        ];
        rpJsonOut($rep);
    }

    if ($route === 'job_start') {
        if ($targetUrl === '') rpJsonErr('Please enter a valid public http(s) URL.');
        $comps = is_array($body['competitors'] ?? null) ? $body['competitors'] : [];
        $maxPlanPages = intval($actor['planConfig']['maxPagesPerScan'] ?? ($isSuperAdmin ? 25 : 1));
        $jobLimit = max(1, min($maxPlanPages, intval($body['pages'] ?? ($isSuperAdmin ? 5 : $maxPlanPages))));
        if (getenv('RANKPULSE_PROXY_ALL') === '1') {
            $proxied = rpTryReverseProxy('job_start', 'POST', [
                'url' => $targetUrl, 'keyword' => $keyword, 'pages' => $jobLimit, 'competitors' => $comps,
            ]);
            if ($proxied !== null) rpJsonOut($proxied['data'], $proxied['status']);
        }
        if (rpCountActiveJobs($dataDir, $ownerHash) >= 2) {
            rpJsonErr('Maximum 2 concurrent audit jobs active per workspace. Wait or cancel a running job.', 429);
        }
        $creditInfo = rpConsumeScanCredit($dataDir, $actor);
        $opts = [
            'country' => strtoupper(substr(trim((string)($body['country'] ?? 'PK')), 0, 8)),
            'city' => trim(strip_tags((string)($body['city'] ?? ''))),
            'workspaceId' => trim((string)($body['workspaceId'] ?? '')),
            'clientName' => trim(strip_tags((string)($body['clientName'] ?? ''))),
            'brandTone' => trim(strip_tags((string)($body['brandTone'] ?? 'authoritative'))),
            'businessCategory' => trim(strip_tags((string)($body['businessCategory'] ?? ''))),
            'userId' => $actor['userId'] ?? '',
            'isSuperAdmin' => $isSuperAdmin,
            'creditsRemaining' => $creditInfo['creditsRemaining'] ?? 0,
        ];
        rpJsonOut(['ok' => true] + rpStartOrchestratedJob($dataDir, $ownerHash, $targetUrl, $keyword, $jobLimit, $comps, $opts));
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
        $report['auditId'] = rpSaveAuditReport($dataDir, $first['url'], $keyword, $report, $ownerHash, ['userId' => $actor['userId'] ?? '']);
        rpJsonOut(rpApplyPlanRedactions($report, $actor));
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

    if ($route === 'task_toggle' || $route === 'dismiss_issue') {
        $aid = trim((string)($body['auditId'] ?? 'default_ws'));
        $rid = trim((string)($body['ruleId'] ?? ''));
        $purl = trim((string)($body['pageUrl'] ?? ''));
        $title = trim((string)($body['title'] ?? $rid));
        $pri = trim((string)($body['priority'] ?? 'medium'));
        $defaultSt = ($route === 'dismiss_issue') ? 'ignored' : 'fixed';
        $st = trim((string)($body['status'] ?? $defaultSt));
        if ($rid === '') rpJsonErr('ruleId is required.');
        rpJsonOut(['ok' => true, 'task' => rpUpsertTask($dataDir, $aid ?: 'default_ws', $ownerHash, $rid, $purl, $title, $pri, $st)]);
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
    rpJsonErr($ex->getMessage() . ' [' . basename($ex->getFile()) . ':' . $ex->getLine() . ']', 400);
}
