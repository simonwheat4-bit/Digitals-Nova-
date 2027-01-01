<?php
// RankPulse AI — SaaS Auth, RBAC (USER vs SUPER_ADMIN), Credits, Workspaces, Billing & Cron

require_once __DIR__ . '/storage.php';

function rpLoadDotEnvOnce(): void {
    static $loaded = false;
    if ($loaded) return;
    $loaded = true;
    $candidates = [
        dirname(__DIR__, 2) . '/.env',
        dirname(__DIR__, 3) . '/.env',
    ];
    foreach ($candidates as $envFile) {
        if (!is_file($envFile) || !is_readable($envFile)) continue;
        $lines = @file($envFile, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES);
        if (!is_array($lines)) continue;
        foreach ($lines as $line) {
            $trim = trim($line);
            if ($trim === '' || str_starts_with($trim, '#') || !str_contains($trim, '=')) continue;
            [$k, $v] = array_map('trim', explode('=', $trim, 2));
            $v = trim($v, "\"'");
            if ($k !== '' && preg_match('/^[A-Z0-9_]+$/', $k) && getenv($k) === false) {
                @putenv("{$k}={$v}");
                $_ENV[$k] = $v;
            }
        }
        break;
    }
}

function rpGetPlansCatalog(): array {
    return [
        'free' => [
            'id' => 'free',
            'name' => 'Free Preview',
            'priceUsd' => 0,
            'monthlyCredits' => 2,
            'maxPagesPerScan' => 1,
            'maxCompetitors' => 1,
            'maxWorkspaces' => 0,
            'features' => [
                'copyPasteFixes' => false,
                'jsonLdDownload' => false,
                'pdfExport' => false,
                'serpXray' => false,
                'scheduledScans' => false,
                'whiteLabel' => false,
            ],
            'highlights' => ['2 preview scans / month', '0-100 SEO, AEO & GEO scores', 'Top issue list (fixes redacted)', 'Upgrade anytime'],
        ],
        'starter' => [
            'id' => 'starter',
            'name' => 'Starter',
            'priceUsd' => 29,
            'monthlyCredits' => 25,
            'maxPagesPerScan' => 5,
            'maxCompetitors' => 2,
            'maxWorkspaces' => 2,
            'features' => [
                'copyPasteFixes' => true,
                'jsonLdDownload' => true,
                'pdfExport' => true,
                'serpXray' => true,
                'scheduledScans' => false,
                'whiteLabel' => false,
            ],
            'highlights' => ['25 full SEO/AEO/GEO audits/mo', 'Full copy-paste fixes & JSON-LD', '1-click Branded PDF export', 'Up to 2 saved site workspaces'],
        ],
        'pro' => [
            'id' => 'pro',
            'name' => 'Pro Copilot',
            'priceUsd' => 79,
            'monthlyCredits' => 100,
            'maxPagesPerScan' => 10,
            'maxCompetitors' => 3,
            'maxWorkspaces' => 8,
            'features' => [
                'copyPasteFixes' => true,
                'jsonLdDownload' => true,
                'pdfExport' => true,
                'serpXray' => true,
                'scheduledScans' => true,
                'whiteLabel' => false,
            ],
            'highlights' => ['100 full audits/mo (10 pages/scan)', 'Live SERP X-Ray & Competitor Gaps', 'Anti-cannibalization & Fresh Topics', 'Weekly automated audits + Re-verify'],
        ],
        'agency' => [
            'id' => 'agency',
            'name' => 'Agency Suite',
            'priceUsd' => 199,
            'monthlyCredits' => 400,
            'maxPagesPerScan' => 25,
            'maxCompetitors' => 3,
            'maxWorkspaces' => 50,
            'features' => [
                'copyPasteFixes' => true,
                'jsonLdDownload' => true,
                'pdfExport' => true,
                'serpXray' => true,
                'scheduledScans' => true,
                'whiteLabel' => true,
            ],
            'highlights' => ['400 full audits/mo (25 pages/scan)', '50 multi-client workspaces', 'White-label PDF client reports', 'Weekly & bi-weekly recurring cron'],
        ],
    ];
}

function rpExtractBearer(): string {
    $hdr = (string)($_SERVER['HTTP_AUTHORIZATION'] ?? ($_SERVER['REDIRECT_HTTP_AUTHORIZATION'] ?? ''));
    if (preg_match('/Bearer\s+([A-Za-z0-9\-_\.]+)/i', $hdr, $m)) return $m[1];
    $xAuth = trim((string)($_SERVER['HTTP_X_RANKPULSE_AUTH'] ?? ''));
    return $xAuth;
}

function rpIssueUserToken(array $user, string $dataDir, int $ttlSeconds = 604800): string {
    $now = time();
    $payload = [
        'uid' => $user['id'],
        'email' => $user['email'],
        'name' => $user['name'],
        'role' => strtoupper((string)($user['role'] ?? 'USER')),
        'plan' => (string)($user['plan'] ?? 'free'),
        'iat' => $now,
        'exp' => $now + $ttlSeconds,
    ];
    $h = dnBase64UrlEncode(json_encode(['alg' => 'HS256', 'typ' => 'RP_USER']));
    $p = dnBase64UrlEncode(json_encode($payload));
    $sig = dnBase64UrlEncode(hash_hmac('sha256', $h . '.' . $p, dnGetNovaAuthSecret($dataDir), true));
    return $h . '.' . $p . '.' . $sig;
}

function rpVerifyUserToken(string $token, string $dataDir): ?array {
    if ($token === '' || substr_count($token, '.') !== 2) return null;
    [$h, $p, $sig] = explode('.', trim($token), 3);
    $expected = dnBase64UrlEncode(hash_hmac('sha256', $h . '.' . $p, dnGetNovaAuthSecret($dataDir), true));
    if (!hash_equals($expected, $sig)) return null;
    $dec = json_decode((string)dnBase64UrlDecode($p), true);
    if (!is_array($dec) || empty($dec['uid']) || intval($dec['exp'] ?? 0) < time()) return null;
    return $dec;
}

function rpSetUserCookie(string $token, int $ttl = 604800): void {
    if (php_sapi_name() === 'cli' || headers_sent()) return;
    $isHttps = (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off') || (($_SERVER['SERVER_PORT'] ?? '') == 443);
    @setcookie('rp_user_token', $token, [
        'expires' => $ttl > 0 ? (time() + $ttl) : (time() - 3600),
        'path' => '/',
        'secure' => $isHttps,
        'httponly' => true,
        'samesite' => 'Lax',
    ]);
}

function rpResolveActor(string $dataDir): array {
    $bearer = rpExtractBearer();
    $scope = strtolower(trim((string)($_SERVER['HTTP_X_RANKPULSE_SCOPE'] ?? '')));
    $userTok = '';
    if ($bearer !== '' && rpVerifyUserToken($bearer, $dataDir)) {
        $userTok = $bearer;
    } elseif (!empty($_COOKIE['rp_user_token']) && rpVerifyUserToken((string)$_COOKIE['rp_user_token'], $dataDir)) {
        $userTok = (string)$_COOKIE['rp_user_token'];
    }

    // If caller explicitly uses public SaaS scope with a valid USER token, never shadow with SUPER_ADMIN cookie
    if ($userTok === '' || $scope !== 'public') {
        $adminTok = function_exists('dnExtractNovaAuthToken') ? dnExtractNovaAuthToken() : '';
        if (!$adminTok && $bearer !== '') $adminTok = $bearer;
        if ($adminTok !== '' && function_exists('dnVerifyNovaAuthToken')) {
            $adm = @dnVerifyNovaAuthToken($adminTok, $dataDir);
            if (is_array($adm) && in_array(strtoupper((string)($adm['role'] ?? '')), ['SUPER_ADMIN', 'SUPERADMIN'], true)) {
                return [
                    'authenticated' => true,
                    'role' => 'SUPER_ADMIN',
                    'isSuperAdmin' => true,
                    'userId' => (string)($adm['uid'] ?? 'u_ubaid'),
                    'email' => (string)($adm['username'] ?? 'ubaid'),
                    'name' => (string)($adm['name'] ?? 'Super Admin'),
                    'plan' => 'agency',
                    'planConfig' => [
                        'id' => 'super_admin',
                        'name' => 'Agency Super Admin (Unlimited)',
                        'priceUsd' => 0,
                        'monthlyCredits' => -1,
                        'maxPagesPerScan' => 25,
                        'maxCompetitors' => 3,
                        'maxWorkspaces' => 9999,
                        'features' => [
                            'copyPasteFixes' => true, 'jsonLdDownload' => true, 'pdfExport' => true,
                            'serpXray' => true, 'scheduledScans' => true, 'whiteLabel' => true,
                        ],
                    ],
                    'creditsRemaining' => -1,
                    'creditsUsed' => 0,
                    'creditsMonthly' => -1,
                    'subscriptionStatus' => 'active',
                ];
            }
        }
    }

    if ($userTok === '') {
        $userTok = $bearer !== '' ? $bearer : (string)($_COOKIE['rp_user_token'] ?? '');
    }
    if ($userTok !== '') {
        $claims = rpVerifyUserToken($userTok, $dataDir);
        if ($claims) {
            $pdo = rpOpenDb($dataDir);
            $row = null;
            if ($pdo) {
                $stmt = $pdo->prepare('SELECT * FROM rp_users WHERE id = ?');
                $stmt->execute([$claims['uid']]);
                $row = $stmt->fetch(PDO::FETCH_ASSOC);
            }
            if ($row) {
                $plans = rpGetPlansCatalog();
                $planId = isset($plans[$row['plan']]) ? $row['plan'] : 'free';
                // Auto-reset monthly credits if credit_reset_at passed
                $resetTs = strtotime((string)$row['credit_reset_at']);
                if ($resetTs && $resetTs < time() && $pdo) {
                    $nextReset = gmdate('c', strtotime('+30 days'));
                    $pdo->prepare('UPDATE rp_users SET credits_used = 0, credit_reset_at = ?, updated_at = ? WHERE id = ?')
                        ->execute([$nextReset, date('c'), $row['id']]);
                    $row['credits_used'] = 0;
                    $row['credit_reset_at'] = $nextReset;
                }
                $effectivePlanId = ($row['subscription_status'] === 'active') ? $planId : 'free';
                $cfg = $plans[$effectivePlanId];
                $monthlyCap = max(intval($row['credits_monthly']), intval($cfg['monthlyCredits']));
                if ($effectivePlanId === 'free') $monthlyCap = $plans['free']['monthlyCredits'];
                $used = intval($row['credits_used']);
                return [
                    'authenticated' => true,
                    'role' => 'USER',
                    'isSuperAdmin' => false,
                    'userId' => $row['id'],
                    'email' => $row['email'],
                    'name' => $row['name'],
                    'plan' => $effectivePlanId,
                    'rawPlan' => $row['plan'],
                    'planConfig' => $cfg,
                    'creditsUsed' => $used,
                    'creditsMonthly' => $monthlyCap,
                    'creditsRemaining' => max(0, $monthlyCap - $used),
                    'subscriptionStatus' => $row['subscription_status'],
                    'creditResetAt' => $row['credit_reset_at'],
                ];
            }
        }
    }

    // Anonymous guest preview teaser
    $plans = rpGetPlansCatalog();
    $cfg = $plans['free'];
    $guestKey = rpResolveGuestKey();
    $used = rpGetGuestScansUsed($dataDir, $guestKey);
    return [
        'authenticated' => false,
        'role' => 'GUEST',
        'isSuperAdmin' => false,
        'userId' => '',
        'guestKey' => $guestKey,
        'email' => '',
        'name' => 'Guest Preview',
        'plan' => 'free',
        'planConfig' => $cfg,
        'creditsUsed' => $used,
        'creditsMonthly' => $cfg['monthlyCredits'],
        'creditsRemaining' => max(0, $cfg['monthlyCredits'] - $used),
        'subscriptionStatus' => 'preview',
    ];
}

function rpResolveGuestKey(): string {
    $ip = (string)($_SERVER['REMOTE_ADDR'] ?? 'cli');
    $sid = trim((string)($_SERVER['HTTP_X_RANKPULSE_SESSION'] ?? ''));
    return hash('sha256', $ip . '|' . ($sid ?: 'anon') . '|rp_guest_quota');
}

function rpGetGuestScansUsed(string $dataDir, string $guestKey): int {
    $pdo = rpOpenDb($dataDir);
    if (!$pdo) return 0;
    $month = gmdate('Y-m');
    $stmt = $pdo->prepare('SELECT scans_used, month_key FROM rp_guest_usage WHERE guest_key = ?');
    $stmt->execute([$guestKey]);
    $row = $stmt->fetch(PDO::FETCH_ASSOC);
    if (!$row || ($row['month_key'] ?? '') !== $month) return 0;
    return intval($row['scans_used'] ?? 0);
}

function rpRegisterSaasUser(string $dataDir, string $name, string $email, string $password): array {
    $emailClean = strtolower(trim($email));
    $nameClean = trim(strip_tags($name));
    if ($nameClean === '' || strlen($nameClean) < 2) throw new InvalidArgumentException('Please enter your name.');
    if (!filter_var($emailClean, FILTER_VALIDATE_EMAIL)) throw new InvalidArgumentException('Please enter a valid work email.');
    if (strlen($password) < 8) throw new InvalidArgumentException('Password must be at least 8 characters.');

    $pdo = rpOpenDb($dataDir);
    if (!$pdo) throw new RuntimeException('Database unavailable.');
    $chk = $pdo->prepare('SELECT id FROM rp_users WHERE email = ?');
    $chk->execute([$emailClean]);
    if ($chk->fetch()) throw new InvalidArgumentException('An account with this email already exists. Please sign in.');

    $plans = rpGetPlansCatalog();
    $free = $plans['free'];
    $id = 'rpu_' . bin2hex(random_bytes(6));
    $hash = password_hash($password, PASSWORD_DEFAULT);
    $now = date('c');
    $reset = gmdate('c', strtotime('+30 days'));

    $pdo->prepare('INSERT INTO rp_users(id, email, name, password_hash, role, plan, credits_monthly, credits_used, credit_reset_at, subscription_status, created_at, updated_at) VALUES(?,?,?,?,?,?,?,?,?,?,?,?)')
        ->execute([$id, $emailClean, $nameClean, $hash, 'USER', 'free', $free['monthlyCredits'], 0, $reset, 'active', $now, $now]);

    $user = ['id' => $id, 'email' => $emailClean, 'name' => $nameClean, 'role' => 'USER', 'plan' => 'free'];
    $token = rpIssueUserToken($user, $dataDir);
    rpSetUserCookie($token);
    if (function_exists('dnSendTransactionalEmail') && function_exists('dnBuildTransactionalEmailHtml')) {
        $rpCustHtml = dnBuildTransactionalEmailHtml(
            'Welcome to RankPulse AI',
            'Hello ' . $nameClean . ',',
            [
                'Your RankPulse AI SEO & GEO Workspace account has been created with monthly free preview audit credits.',
                'Open the RankPulse AI workspace to run website intelligence audits and inspect SEO/AEO/GEO diagnostics.'
            ],
            ['Account Email' => $emailClean, 'Plan' => 'Free Preview', 'Monthly Credits' => (string)$free['monthlyCredits']],
            ['label' => 'Open RankPulse AI', 'url' => 'https://digitalsnova.com/tools/rankpulse-ai/']
        );
        dnSendTransactionalEmail($dataDir, 'RANKPULSE_WELCOME', $emailClean, 'Welcome to RankPulse AI by DigitalsNova', $rpCustHtml, ['userId' => $id]);
    }
    if (function_exists('dnNotifyOwnerSafely')) {
        $rpOwnerHtml = function_exists('dnBuildTransactionalEmailHtml')
            ? dnBuildTransactionalEmailHtml('New RankPulse AI SaaS User', 'New Signup Alert', ['A new user signed up for RankPulse AI.'], ['Name' => $nameClean, 'Email' => $emailClean, 'Plan' => 'Free Preview'], ['label' => 'Open RankPulse Admin', 'url' => 'https://digitalsnova.com/admin/rankpulse/'])
            : '<p>New RankPulse user: ' . htmlspecialchars($emailClean) . '</p>';
        dnNotifyOwnerSafely($dataDir, 'RANKPULSE_REGISTER', 'New RankPulse AI SaaS User Signup', $rpOwnerHtml, ['userId' => $id, 'replyToEmail' => $emailClean, 'replyToName' => $nameClean]);
    }
    return ['token' => $token, 'user' => $user];
}

function rpLoginSaasUser(string $dataDir, string $email, string $password): array {
    $emailClean = strtolower(trim($email));
    $pdo = rpOpenDb($dataDir);
    if (!$pdo) throw new RuntimeException('Database unavailable.');
    $stmt = $pdo->prepare('SELECT * FROM rp_users WHERE email = ?');
    $stmt->execute([$emailClean]);
    $row = $stmt->fetch(PDO::FETCH_ASSOC);
    if (!$row || !password_verify($password, (string)$row['password_hash'])) {
        throw new InvalidArgumentException('Invalid email or password.');
    }
    $user = ['id' => $row['id'], 'email' => $row['email'], 'name' => $row['name'], 'role' => $row['role'], 'plan' => $row['plan']];
    $token = rpIssueUserToken($user, $dataDir);
    rpSetUserCookie($token);
    return ['token' => $token, 'user' => $user];
}

function rpConsumeScanCredit(string $dataDir, array $actor): array {
    if (!empty($actor['isSuperAdmin'])) {
        return ['allowed' => true, 'unlimited' => true, 'creditsRemaining' => -1];
    }
    $pdo = rpOpenDb($dataDir);
    if (!$pdo) return ['allowed' => true, 'creditsRemaining' => 1];

    if ($actor['role'] === 'USER' && !empty($actor['userId'])) {
        if (intval($actor['creditsRemaining'] ?? 0) <= 0) {
            throw new RuntimeException('Monthly audit credits exhausted for your ' . ($actor['planConfig']['name'] ?? 'current') . ' plan. Upgrade your plan to run additional scans.');
        }
        $pdo->prepare('UPDATE rp_users SET credits_used = credits_used + 1, updated_at = ? WHERE id = ?')
            ->execute([date('c'), $actor['userId']]);
        return ['allowed' => true, 'creditsRemaining' => max(0, intval($actor['creditsRemaining']) - 1)];
    }

    // Guest Free Preview cap (2 teaser scans/month)
    $guestKey = (string)($actor['guestKey'] ?? rpResolveGuestKey());
    $used = rpGetGuestScansUsed($dataDir, $guestKey);
    $cap = 2;
    if ($used >= $cap) {
        throw new RuntimeException('Free Preview limit (2 teaser scans) reached. Create a free account or upgrade to Starter/Pro for full audits, copy-paste fixes, and PDF exports.');
    }
    $month = gmdate('Y-m');
    $pdo->prepare('INSERT OR REPLACE INTO rp_guest_usage(guest_key, scans_used, month_key, updated_at) VALUES(?,?,?,?)')
        ->execute([$guestKey, $used + 1, $month, date('c')]);
    return ['allowed' => true, 'creditsRemaining' => max(0, $cap - ($used + 1))];
}

function rpApplyPlanRedactions(array $report, array $actor): array {
    $features = $actor['planConfig']['features'] ?? [];
    $unlocked = !empty($actor['isSuperAdmin']) || !empty($features['copyPasteFixes']);
    $report['entitlements'] = [
        'plan' => $actor['plan'] ?? 'free',
        'planName' => $actor['planConfig']['name'] ?? 'Free Preview',
        'role' => $actor['role'] ?? 'GUEST',
        'unlocked' => $unlocked,
        'pdfExport' => !empty($actor['isSuperAdmin']) || !empty($features['pdfExport']),
        'jsonLdDownload' => !empty($actor['isSuperAdmin']) || !empty($features['jsonLdDownload']),
        'serpXray' => !empty($actor['isSuperAdmin']) || !empty($features['serpXray']),
        'scheduledScans' => !empty($actor['isSuperAdmin']) || !empty($features['scheduledScans']),
        'whiteLabel' => !empty($actor['isSuperAdmin']) || !empty($features['whiteLabel']),
        'creditsRemaining' => $actor['creditsRemaining'] ?? 0,
    ];
    if ($unlocked) {
        return $report;
    }

    // Redact detailed copy-paste snippets & ready drafts for Free Preview while preserving 1 teaser sample + full scorecards
    if (!empty($report['copilot']['priorityChecklist']) && is_array($report['copilot']['priorityChecklist'])) {
        foreach (['highImpact', 'mediumImpact', 'growthTasks'] as $bucket) {
            if (!empty($report['copilot']['priorityChecklist'][$bucket]) && is_array($report['copilot']['priorityChecklist'][$bucket])) {
                foreach ($report['copilot']['priorityChecklist'][$bucket] as $idx => &$item) {
                    if (!is_array($item)) continue;
                    if ($bucket === 'highImpact' && $idx === 0) {
                        $item['isFreeSample'] = true;
                        continue; // Keep 1 teaser item unredacted so visitors experience pinpoint value
                    }
                    $item['paywallLocked'] = true;
                    if (!empty($item['contentFix']) && is_array($item['contentFix'])) {
                        $item['contentFix']['readyDraft'] = '[Upgrade to Starter or Pro to unlock full copy-paste H2/H3 & 40-word BLUF draft]';
                    }
                    if (!empty($item['linkingFix']) && is_array($item['linkingFix'])) {
                        $item['linkingFix']['placementSentence'] = '[Upgrade to unlock exact internal link anchor & placement sentence]';
                    }
                    if (!empty($item['technicalFix']) && is_array($item['technicalFix'])) {
                        $item['technicalFix']['codeSnippet'] = '<!-- Upgrade to Starter or Pro to unlock copy-paste JSON-LD, meta & 301 code -->';
                    }
                }
                unset($item);
            }
        }
    }
    if (!empty($report['copilot']['freshTopics']) && is_array($report['copilot']['freshTopics'])) {
        foreach ($report['copilot']['freshTopics'] as $tIdx => &$topic) {
            if (!is_array($topic)) $topic = ['title' => (string)$topic, 'intent' => 'Informational', 'targetKeywords' => []];
            if ($tIdx > 0) {
                $topic['paywallLocked'] = true;
                $topic['outlineH2H3'] = ['[Upgrade to unlock full outline & featured image prompt]'];
                $topic['featuredImagePrompt'] = '[Locked on Free Preview]';
            }
        }
        unset($topic);
    }
    if (!empty($report['copilot']['localSeo']['jsonLdSnippet'])) {
        $report['copilot']['localSeo']['jsonLdSnippet'] = '<!-- Upgrade to Starter or Pro to unlock copy-paste LocalBusiness JSON-LD -->';
    }
    return $report;
}

function rpListWorkspaces(string $dataDir, array $actor): array {
    $pdo = rpOpenDb($dataDir);
    if (!$pdo) return [];
    if (!empty($actor['isSuperAdmin'])) {
        $stmt = $pdo->query('SELECT * FROM rp_workspaces ORDER BY updated_at DESC');
    } elseif (!empty($actor['userId'])) {
        $stmt = $pdo->prepare('SELECT * FROM rp_workspaces WHERE owner_id = ? ORDER BY updated_at DESC');
        $stmt->execute([$actor['userId']]);
    } else {
        return [];
    }
    $rows = $stmt->fetchAll(PDO::FETCH_ASSOC) ?: [];
    foreach ($rows as &$r) {
        $r['competitors'] = json_decode((string)($r['competitors_json'] ?? '[]'), true) ?: [];
    }
    unset($r);
    return $rows;
}

function rpSaveWorkspace(string $dataDir, array $actor, array $input): array {
    if (!$actor['authenticated']) throw new InvalidArgumentException('Authentication required to save workspaces.');
    $pdo = rpOpenDb($dataDir);
    if (!$pdo) throw new RuntimeException('Database unavailable.');

    $wsId = trim((string)($input['id'] ?? ''));
    $clientName = trim(strip_tags((string)($input['clientName'] ?? '')));
    $websiteUrl = trim((string)($input['websiteUrl'] ?? ''));
    if ($clientName === '' || $websiteUrl === '') throw new InvalidArgumentException('Client name and Website URL are required.');
    rpResolveSafeUrl($websiteUrl);

    $competitors = is_array($input['competitors'] ?? null) ? array_slice(array_values(array_filter(array_map('trim', $input['competitors']))), 0, 3) : [];
    foreach ($competitors as $cu) rpResolveSafeUrl($cu);

    $country = strtoupper(substr(trim((string)($input['targetCountry'] ?? 'PK')), 0, 8));
    $city = trim(strip_tags((string)($input['targetCity'] ?? '')));
    $keyword = trim(strip_tags((string)($input['targetKeyword'] ?? '')));
    $category = trim(strip_tags((string)($input['businessCategory'] ?? '')));
    $tone = trim(strip_tags((string)($input['brandTone'] ?? 'authoritative')));
    $notes = substr(trim((string)($input['gscGa4Notes'] ?? '')), 0, 2000);
    $sched = in_array($input['scheduleFreq'] ?? 'none', ['none', 'weekly', 'biweekly'], true) ? $input['scheduleFreq'] : 'none';
    if (!$actor['isSuperAdmin'] && empty($actor['planConfig']['features']['scheduledScans'])) {
        $sched = 'none';
    }

    $now = date('c');
    $nextRun = $sched === 'weekly' ? gmdate('c', strtotime('+7 days')) : ($sched === 'biweekly' ? gmdate('c', strtotime('+14 days')) : '');

    if ($wsId !== '') {
        $chk = $pdo->prepare('SELECT owner_id FROM rp_workspaces WHERE id = ?');
        $chk->execute([$wsId]);
        $existing = $chk->fetch(PDO::FETCH_ASSOC);
        if (!$existing) throw new InvalidArgumentException('Workspace not found.');
        if (!$actor['isSuperAdmin'] && $existing['owner_id'] !== $actor['userId']) {
            throw new InvalidArgumentException('Access denied to modify this workspace.');
        }
        $pdo->prepare('UPDATE rp_workspaces SET client_name=?, website_url=?, competitors_json=?, target_country=?, target_city=?, target_keyword=?, business_category=?, brand_tone=?, gsc_ga4_notes=?, schedule_freq=?, next_run_at=?, updated_at=? WHERE id=?')
            ->execute([$clientName, $websiteUrl, json_encode($competitors), $country, $city, $keyword, $category, $tone, $notes, $sched, $nextRun, $now, $wsId]);
    } else {
        if (!$actor['isSuperAdmin']) {
            $maxWs = intval($actor['planConfig']['maxWorkspaces'] ?? 0);
            $cntStmt = $pdo->prepare('SELECT COUNT(*) FROM rp_workspaces WHERE owner_id = ?');
            $cntStmt->execute([$actor['userId']]);
            if (intval($cntStmt->fetchColumn()) >= $maxWs) {
                throw new RuntimeException("Your {$actor['planConfig']['name']} plan allows up to {$maxWs} client workspace(s). Upgrade to add more.");
            }
        }
        $wsId = 'ws_' . bin2hex(random_bytes(6));
        $pdo->prepare('INSERT INTO rp_workspaces(id, owner_id, owner_role, client_name, website_url, competitors_json, target_country, target_city, target_keyword, business_category, brand_tone, gsc_ga4_notes, schedule_freq, next_run_at, created_at, updated_at) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)')
            ->execute([$wsId, $actor['userId'], $actor['role'], $clientName, $websiteUrl, json_encode($competitors), $country, $city, $keyword, $category, $tone, $notes, $sched, $nextRun, $now, $now]);
    }

    if ($sched !== 'none') {
        $jobId = 'sch_' . substr(hash('sha256', $wsId), 0, 12);
        $pdo->prepare('INSERT OR REPLACE INTO rp_scheduled_jobs(id, workspace_id, frequency, status, next_run_at, created_at) VALUES(?,?,?,?,?,?)')
            ->execute([$jobId, $wsId, $sched, 'scheduled', $nextRun, $now]);
    } else {
        $pdo->prepare('DELETE FROM rp_scheduled_jobs WHERE workspace_id = ?')->execute([$wsId]);
    }

    return ['id' => $wsId, 'clientName' => $clientName, 'websiteUrl' => $websiteUrl, 'competitors' => $competitors, 'scheduleFreq' => $sched, 'nextRunAt' => $nextRun];
}

function rpDeleteWorkspace(string $dataDir, array $actor, string $wsId): bool {
    if (!$actor['authenticated']) return false;
    $pdo = rpOpenDb($dataDir);
    if (!$pdo) return false;
    if ($actor['isSuperAdmin']) {
        $pdo->prepare('DELETE FROM rp_workspaces WHERE id = ?')->execute([$wsId]);
        $pdo->prepare('DELETE FROM rp_scheduled_jobs WHERE workspace_id = ?')->execute([$wsId]);
        return true;
    }
    $stmt = $pdo->prepare('DELETE FROM rp_workspaces WHERE id = ? AND owner_id = ?');
    $stmt->execute([$wsId, $actor['userId']]);
    return $stmt->rowCount() > 0;
}

function rpCreateCheckoutOrManualRequest(string $dataDir, array $actor, string $planId, string $method, string $reference = '', string $notes = ''): array {
    if (!$actor['authenticated'] || $actor['role'] !== 'USER') {
        throw new InvalidArgumentException('Please sign in or create an account first before selecting a plan.');
    }
    $plans = rpGetPlansCatalog();
    if (!isset($plans[$planId]) || $planId === 'free') {
        throw new InvalidArgumentException('Choose starter, pro, or agency plan.');
    }
    $plan = $plans[$planId];
    $pdo = rpOpenDb($dataDir);
    if (!$pdo) throw new RuntimeException('Database unavailable.');

    // Stripe Checkout Session if configured & requested
    $stripeSecret = trim((string)(getenv('STRIPE_SECRET_KEY') ?: ''));
    if ($method === 'stripe' && $stripeSecret !== '' && function_exists('curl_init')) {
        $priceId = trim((string)(getenv('STRIPE_PRICE_' . strtoupper($planId)) ?: ''));
        $postFields = [
            'mode' => 'subscription',
            'success_url' => 'https://digitalsnova.com/tools/rankpulse-ai/?upgrade=success&plan=' . $planId,
            'cancel_url' => 'https://digitalsnova.com/tools/rankpulse-ai/?upgrade=cancelled',
            'client_reference_id' => $actor['userId'],
            'customer_email' => $actor['email'],
            'metadata[user_id]' => $actor['userId'],
            'metadata[plan]' => $planId,
        ];
        if ($priceId !== '') {
            $postFields['line_items[0][price]'] = $priceId;
            $postFields['line_items[0][quantity]'] = 1;
        } else {
            $postFields['line_items[0][price_data][currency]'] = 'usd';
            $postFields['line_items[0][price_data][unit_amount]'] = intval($plan['priceUsd'] * 100);
            $postFields['line_items[0][price_data][recurring][interval]'] = 'month';
            $postFields['line_items[0][price_data][product_data][name]'] = 'RankPulse AI — ' . $plan['name'];
            $postFields['line_items[0][quantity]'] = 1;
        }
        $ch = curl_init('https://api.stripe.com/v1/checkout/sessions');
        curl_setopt_array($ch, [
            CURLOPT_RETURNTRANSFER => true,
            CURLOPT_POST => true,
            CURLOPT_TIMEOUT => 20,
            CURLOPT_USERPWD => $stripeSecret . ':',
            CURLOPT_POSTFIELDS => http_build_query($postFields),
        ]);
        $raw = curl_exec($ch);
        $code = intval(curl_getinfo($ch, CURLINFO_HTTP_CODE));
        curl_close($ch);
        $j = json_decode((string)$raw, true);
        if ($code >= 200 && $code < 300 && !empty($j['url'])) {
            return ['mode' => 'stripe_redirect', 'checkoutUrl' => $j['url'], 'sessionId' => $j['id'] ?? ''];
        }
    }

    // LemonSqueezy hosted checkout link fallback if configured
    if ($method === 'lemonsqueezy') {
        $lsUrl = trim((string)(getenv('LEMONSQUEEZY_CHECKOUT_' . strtoupper($planId)) ?: ''));
        if ($lsUrl !== '') {
            $sep = str_contains($lsUrl, '?') ? '&' : '?';
            return [
                'mode' => 'lemonsqueezy_redirect',
                'checkoutUrl' => $lsUrl . $sep . 'checkout[email]=' . rawurlencode($actor['email']) . '&checkout[custom][user_id]=' . rawurlencode($actor['userId']),
            ];
        }
    }

    // Manual Bank Transfer / QR / Agency Invoice Approval Request
    if ($reference === '') {
        throw new InvalidArgumentException('Enter your Bank/QR transfer reference ID or invoice note for manual approval.');
    }
    $reqId = 'pay_' . bin2hex(random_bytes(6));
    $now = date('c');
    $pdo->prepare('INSERT INTO rp_payment_requests(id, user_id, plan, method, amount_usd, reference, notes, status, created_at) VALUES(?,?,?,?,?,?,?,?,?)')
        ->execute([$reqId, $actor['userId'], $planId, 'bank_transfer', $plan['priceUsd'], substr($reference, 0, 120), substr($notes, 0, 400), 'pending', $now]);
    $pdo->prepare('UPDATE rp_users SET subscription_status = ?, updated_at = ? WHERE id = ? AND plan = "free"')
        ->execute(['pending_manual', $now, $actor['userId']]);

    if (function_exists('dnNotifyOwnerSafely')) {
        dnNotifyOwnerSafely($dataDir, 'RANKPULSE_PAYMENT_CLAIM', "RankPulse Upgrade Claim ({$plan['name']})",
            '<div style="font-family:Arial,sans-serif;padding:20px;background:#0f172a;color:#f8fafc;border-radius:12px;"><h2 style="color:#fbbf24;margin-top:0;">RankPulse Manual Payment Claim</h2><p><strong>Request ID:</strong> ' . htmlspecialchars($reqId) . '<br><strong>Plan:</strong> ' . htmlspecialchars($plan['name']) . ' ($' . intval($plan['priceUsd']) . ')</p><p><a href="https://digitalsnova.com/admin/rankpulse/" style="color:#a5b4fc;">Review in RankPulse Admin &rarr;</a></p></div>',
            ['requestId' => $reqId, 'plan' => $planId]
        );
    }

    return [
        'mode' => 'manual_pending',
        'requestId' => $reqId,
        'status' => 'pending',
        'message' => 'Manual upgrade request submitted! Super Admin will verify your reference and activate your ' . $plan['name'] . ' credits shortly.',
    ];
}

function rpHandlePaymentWebhook(string $dataDir, string $rawPayload): array {
    $pdo = rpOpenDb($dataDir);
    if (!$pdo) throw new RuntimeException('Database unavailable.');
    $plans = rpGetPlansCatalog();

    $stripeSig = (string)($_SERVER['HTTP_STRIPE_SIGNATURE'] ?? '');
    $lsSig = (string)($_SERVER['HTTP_X_SIGNATURE'] ?? '');
    $stripeSecret = trim((string)(getenv('STRIPE_WEBHOOK_SECRET') ?: ''));
    $lsSecret = trim((string)(getenv('LEMONSQUEEZY_WEBHOOK_SECRET') ?: ''));

    $provider = '';
    $userId = '';
    $planId = '';
    $extSubId = '';
    $status = 'active';

    if ($stripeSig !== '') {
        if ($stripeSecret === '') throw new InvalidArgumentException('STRIPE_WEBHOOK_SECRET not configured.');
        $parts = [];
        foreach (explode(',', $stripeSig) as $kv) {
            [$k, $v] = array_pad(explode('=', trim($kv), 2), 2, '');
            if ($k) $parts[$k] = $v;
        }
        $ts = $parts['t'] ?? '';
        $v1 = $parts['v1'] ?? '';
        $expected = hash_hmac('sha256', $ts . '.' . $rawPayload, $stripeSecret);
        if (!$ts || !$v1 || !hash_equals($expected, $v1)) {
            throw new InvalidArgumentException('Invalid Stripe webhook signature.');
        }
        $ev = json_decode($rawPayload, true) ?: [];
        $type = (string)($ev['type'] ?? '');
        $obj = $ev['data']['object'] ?? [];
        $provider = 'stripe';
        $userId = (string)($obj['client_reference_id'] ?? ($obj['metadata']['user_id'] ?? ''));
        $planId = (string)($obj['metadata']['plan'] ?? 'pro');
        $extSubId = (string)($obj['subscription'] ?? ($obj['id'] ?? ''));
        if (str_contains($type, 'deleted') || str_contains($type, 'payment_failed')) {
            $status = str_contains($type, 'deleted') ? 'cancelled' : 'past_due';
        }
    } elseif ($lsSig !== '') {
        if ($lsSecret === '') throw new InvalidArgumentException('LEMONSQUEEZY_WEBHOOK_SECRET not configured.');
        $expected = hash_hmac('sha256', $rawPayload, $lsSecret);
        if (!hash_equals($expected, $lsSig)) {
            throw new InvalidArgumentException('Invalid LemonSqueezy webhook signature.');
        }
        $ev = json_decode($rawPayload, true) ?: [];
        $evName = (string)($ev['meta']['event_name'] ?? '');
        $provider = 'lemonsqueezy';
        $userId = (string)($ev['meta']['custom_data']['user_id'] ?? '');
        $planId = (string)($ev['meta']['custom_data']['plan'] ?? 'pro');
        $extSubId = (string)($ev['data']['id'] ?? '');
        if (str_contains($evName, 'cancelled') || str_contains($evName, 'expired')) $status = 'cancelled';
    } else {
        throw new InvalidArgumentException('Missing recognized webhook signature header.');
    }

    if ($userId !== '' && isset($plans[$planId])) {
        $pCfg = $plans[$planId];
        $now = date('c');
        $reset = gmdate('c', strtotime('+30 days'));
        $pdo->prepare('UPDATE rp_users SET plan = ?, credits_monthly = ?, credits_used = 0, credit_reset_at = ?, subscription_status = ?, billing_provider = ?, external_sub_id = ?, updated_at = ? WHERE id = ?')
            ->execute([$planId, $pCfg['monthlyCredits'], $reset, $status, $provider, $extSubId, $now, $userId]);
    }
    return ['ok' => true, 'provider' => $provider, 'userId' => $userId, 'plan' => $planId, 'status' => $status];
}

function rpAdminListUsers(string $dataDir): array {
    $pdo = rpOpenDb($dataDir);
    if (!$pdo) return [];
    return $pdo->query('SELECT id, email, name, role, plan, credits_monthly, credits_used, credit_reset_at, subscription_status, billing_provider, created_at, updated_at FROM rp_users ORDER BY created_at DESC LIMIT 200')->fetchAll(PDO::FETCH_ASSOC) ?: [];
}

function rpAdminUpdateUser(string $dataDir, string $userId, array $input): array {
    $pdo = rpOpenDb($dataDir);
    if (!$pdo) throw new RuntimeException('Database unavailable.');
    $plans = rpGetPlansCatalog();
    $planId = isset($plans[$input['plan'] ?? '']) ? $input['plan'] : null;
    $status = in_array($input['subscriptionStatus'] ?? '', ['active', 'pending_manual', 'past_due', 'cancelled'], true) ? $input['subscriptionStatus'] : null;
    $resetCredits = !empty($input['resetCredits']);
    $customCredits = isset($input['creditsMonthly']) && is_numeric($input['creditsMonthly']) ? intval($input['creditsMonthly']) : null;

    $sets = ['updated_at = ?'];
    $vals = [date('c')];
    if ($planId !== null) {
        $sets[] = 'plan = ?'; $vals[] = $planId;
        if ($customCredits === null) { $sets[] = 'credits_monthly = ?'; $vals[] = $plans[$planId]['monthlyCredits']; }
    }
    if ($customCredits !== null) { $sets[] = 'credits_monthly = ?'; $vals[] = max(0, $customCredits); }
    if ($status !== null) { $sets[] = 'subscription_status = ?'; $vals[] = $status; }
    if ($resetCredits) { $sets[] = 'credits_used = 0'; }
    $vals[] = $userId;
    $pdo->prepare('UPDATE rp_users SET ' . implode(', ', $sets) . ' WHERE id = ?')->execute($vals);

    $stmt = $pdo->prepare('SELECT id, email, name, role, plan, credits_monthly, credits_used, subscription_status FROM rp_users WHERE id = ?');
    $stmt->execute([$userId]);
    return $stmt->fetch(PDO::FETCH_ASSOC) ?: [];
}

function rpAdminListPayments(string $dataDir): array {
    $pdo = rpOpenDb($dataDir);
    if (!$pdo) return [];
    $sql = 'SELECT p.*, u.email AS user_email, u.name AS user_name FROM rp_payment_requests p LEFT JOIN rp_users u ON u.id = p.user_id ORDER BY p.created_at DESC LIMIT 150';
    return $pdo->query($sql)->fetchAll(PDO::FETCH_ASSOC) ?: [];
}

function rpAdminReviewPayment(string $dataDir, array $actor, string $requestId, string $decision): array {
    $pdo = rpOpenDb($dataDir);
    if (!$pdo) throw new RuntimeException('Database unavailable.');
    $stmt = $pdo->prepare('SELECT * FROM rp_payment_requests WHERE id = ?');
    $stmt->execute([$requestId]);
    $req = $stmt->fetch(PDO::FETCH_ASSOC);
    if (!$req) throw new InvalidArgumentException('Payment request not found.');

    $status = $decision === 'approve' ? 'approved' : 'rejected';
    $now = date('c');
    $pdo->prepare('UPDATE rp_payment_requests SET status = ?, reviewed_by = ?, reviewed_at = ? WHERE id = ?')
        ->execute([$status, $actor['email'] ?? 'super_admin', $now, $requestId]);

    if ($status === 'approved') {
        $plans = rpGetPlansCatalog();
        $pId = isset($plans[$req['plan']]) ? $req['plan'] : 'starter';
        $pCfg = $plans[$pId];
        $reset = gmdate('c', strtotime('+30 days'));
        $pdo->prepare('UPDATE rp_users SET plan = ?, credits_monthly = ?, credits_used = 0, credit_reset_at = ?, subscription_status = ?, billing_provider = ?, updated_at = ? WHERE id = ?')
            ->execute([$pId, $pCfg['monthlyCredits'], $reset, 'active', 'bank_transfer_manual', $now, $req['user_id']]);
    }
    return ['requestId' => $requestId, 'status' => $status, 'userId' => $req['user_id'], 'plan' => $req['plan']];
}
