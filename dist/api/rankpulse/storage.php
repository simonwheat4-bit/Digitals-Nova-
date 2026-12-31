<?php
// RankPulse AI — Enterprise Normalized SQLite Storage, Tenant Isolation, Tasks, Share Links & Admin

function rpEnsureColumn(PDO $pdo, string $table, string $col, string $definition): void {
    $cols = $pdo->query('PRAGMA table_info("' . $table . '")')->fetchAll(PDO::FETCH_ASSOC);
    foreach ($cols as $c) {
        if (($c['name'] ?? '') === $col) return;
    }
    $pdo->exec('ALTER TABLE "' . $table . '" ADD COLUMN ' . $col . ' ' . $definition);
}

function rpOpenDb(string $dataDir): ?PDO {
    static $pdos = [];
    if (!class_exists('PDO') || !in_array('sqlite', PDO::getAvailableDrivers(), true)) {
        return null;
    }
    $dbPath = rtrim($dataDir, "/\\") . '/rankpulse_audits.sqlite';
    if (isset($pdos[$dbPath])) return $pdos[$dbPath];
    $pdo = new PDO('sqlite:' . $dbPath);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    $pdo->exec('PRAGMA busy_timeout = 5000');
    $pdo->exec('PRAGMA journal_mode = WAL');
    $pdo->exec('CREATE TABLE IF NOT EXISTS rankpulse_audits (
        id TEXT PRIMARY KEY,
        target_url TEXT NOT NULL,
        keyword TEXT DEFAULT "",
        pages_audited INTEGER DEFAULT 1,
        overall_score INTEGER,
        owner_hash TEXT DEFAULT "",
        summary_json TEXT NOT NULL,
        report_json TEXT NOT NULL,
        created_at TEXT NOT NULL
    )');
    $pdo->exec('CREATE INDEX IF NOT EXISTS idx_rp_created ON rankpulse_audits(created_at DESC)');
    rpEnsureColumn($pdo, 'rankpulse_audits', 'owner_hash', 'TEXT DEFAULT ""');
    rpEnsureColumn($pdo, 'rankpulse_audits', 'user_id', 'TEXT DEFAULT ""');
    rpEnsureColumn($pdo, 'rankpulse_audits', 'workspace_id', 'TEXT DEFAULT ""');
    rpEnsureColumn($pdo, 'rankpulse_audits', 'seo_score', 'INTEGER');
    rpEnsureColumn($pdo, 'rankpulse_audits', 'aeo_score', 'INTEGER');
    rpEnsureColumn($pdo, 'rankpulse_audits', 'geo_score', 'INTEGER');
    rpEnsureColumn($pdo, 'rankpulse_audits', 'before_score', 'INTEGER');

    $pdo->exec('CREATE TABLE IF NOT EXISTS rp_projects (
        id TEXT PRIMARY KEY,
        owner_hash TEXT NOT NULL,
        domain TEXT NOT NULL,
        name TEXT NOT NULL,
        platform TEXT DEFAULT "",
        created_at TEXT NOT NULL
    )');
    $pdo->exec('CREATE TABLE IF NOT EXISTS rp_tasks (
        id TEXT PRIMARY KEY,
        audit_id TEXT NOT NULL,
        owner_hash TEXT NOT NULL,
        rule_id TEXT NOT NULL,
        page_url TEXT NOT NULL,
        title TEXT NOT NULL,
        priority TEXT DEFAULT "medium",
        status TEXT DEFAULT "open",
        updated_at TEXT NOT NULL
    )');
    $pdo->exec('CREATE INDEX IF NOT EXISTS idx_rp_tasks_audit ON rp_tasks(audit_id)');
    $pdo->exec('CREATE TABLE IF NOT EXISTS rp_share_links (
        token TEXT PRIMARY KEY,
        audit_id TEXT NOT NULL,
        owner_hash TEXT NOT NULL,
        expires_at TEXT NOT NULL,
        views INTEGER DEFAULT 0,
        created_at TEXT NOT NULL
    )');
    $pdo->exec('CREATE TABLE IF NOT EXISTS rp_integration_settings (
        setting_key TEXT PRIMARY KEY,
        setting_value TEXT NOT NULL,
        updated_at TEXT NOT NULL
    )');
    $pdo->exec('CREATE TABLE IF NOT EXISTS rankpulse_rate_limits (
        ip_hash TEXT NOT NULL,
        hit_ts INTEGER NOT NULL
    )');
    $pdo->exec('CREATE INDEX IF NOT EXISTS idx_rp_rl ON rankpulse_rate_limits(ip_hash, hit_ts)');
    $pdo->exec('CREATE TABLE IF NOT EXISTS rp_audit_jobs (
        job_id TEXT PRIMARY KEY,
        owner_hash TEXT NOT NULL,
        target_url TEXT NOT NULL,
        keyword TEXT DEFAULT "",
        pages_limit INTEGER DEFAULT 3,
        competitors_json TEXT DEFAULT "[]",
        status TEXT NOT NULL DEFAULT "queued",
        progress_pct INTEGER DEFAULT 0,
        current_stage TEXT DEFAULT "discovery",
        cancel_requested INTEGER DEFAULT 0,
        stages_json TEXT NOT NULL,
        context_json TEXT DEFAULT "{}",
        audit_id TEXT DEFAULT "",
        result_json TEXT DEFAULT "",
        error TEXT DEFAULT "",
        created_at TEXT NOT NULL,
        updated_at TEXT NOT NULL
    )');
    $pdo->exec('CREATE INDEX IF NOT EXISTS idx_rp_jobs_owner ON rp_audit_jobs(owner_hash, created_at DESC)');
    rpEnsureColumn($pdo, 'rp_tasks', 'verified_fixed', 'INTEGER DEFAULT 0');
    rpEnsureColumn($pdo, 'rp_tasks', 'verified_at', 'TEXT DEFAULT ""');

    // SaaS Users, Credits & Subscriptions
    $pdo->exec('CREATE TABLE IF NOT EXISTS rp_users (
        id TEXT PRIMARY KEY,
        email TEXT NOT NULL UNIQUE,
        name TEXT NOT NULL,
        password_hash TEXT NOT NULL,
        role TEXT NOT NULL DEFAULT "USER",
        plan TEXT NOT NULL DEFAULT "free",
        credits_monthly INTEGER NOT NULL DEFAULT 2,
        credits_used INTEGER NOT NULL DEFAULT 0,
        credit_reset_at TEXT NOT NULL,
        subscription_status TEXT NOT NULL DEFAULT "active",
        billing_provider TEXT DEFAULT "",
        external_sub_id TEXT DEFAULT "",
        created_at TEXT NOT NULL,
        updated_at TEXT NOT NULL
    )');
    $pdo->exec('CREATE INDEX IF NOT EXISTS idx_rp_users_email ON rp_users(email)');

    // Guest Preview Usage Limits (by session/IP hash + month)
    $pdo->exec('CREATE TABLE IF NOT EXISTS rp_guest_usage (
        guest_key TEXT PRIMARY KEY,
        scans_used INTEGER NOT NULL DEFAULT 0,
        month_key TEXT NOT NULL,
        updated_at TEXT NOT NULL
    )');

    // Multi-Client Agency & User Workspaces
    $pdo->exec('CREATE TABLE IF NOT EXISTS rp_workspaces (
        id TEXT PRIMARY KEY,
        owner_id TEXT NOT NULL,
        owner_role TEXT NOT NULL DEFAULT "USER",
        client_name TEXT NOT NULL,
        website_url TEXT NOT NULL,
        competitors_json TEXT DEFAULT "[]",
        target_country TEXT DEFAULT "PK",
        target_city TEXT DEFAULT "",
        target_keyword TEXT DEFAULT "",
        business_category TEXT DEFAULT "",
        brand_tone TEXT DEFAULT "authoritative",
        gsc_ga4_notes TEXT DEFAULT "",
        schedule_freq TEXT DEFAULT "none",
        next_run_at TEXT DEFAULT "",
        last_audit_id TEXT DEFAULT "",
        last_score INTEGER,
        created_at TEXT NOT NULL,
        updated_at TEXT NOT NULL
    )');
    $pdo->exec('CREATE INDEX IF NOT EXISTS idx_rp_ws_owner ON rp_workspaces(owner_id, updated_at DESC)');

    // Sitemap Snapshots & Covered Topics (Anti-Cannibalization DB)
    $pdo->exec('CREATE TABLE IF NOT EXISTS rp_sitemap_snapshots (
        id TEXT PRIMARY KEY,
        workspace_id TEXT DEFAULT "",
        domain TEXT NOT NULL,
        url TEXT NOT NULL,
        title TEXT DEFAULT "",
        h1 TEXT DEFAULT "",
        topics_json TEXT DEFAULT "[]",
        word_count INTEGER DEFAULT 0,
        scanned_at TEXT NOT NULL
    )');
    $pdo->exec('CREATE INDEX IF NOT EXISTS idx_rp_snap_domain ON rp_sitemap_snapshots(domain, workspace_id)');

    // Scheduled Recurring Audit Jobs
    $pdo->exec('CREATE TABLE IF NOT EXISTS rp_scheduled_jobs (
        id TEXT PRIMARY KEY,
        workspace_id TEXT NOT NULL,
        frequency TEXT NOT NULL DEFAULT "weekly",
        status TEXT NOT NULL DEFAULT "scheduled",
        last_run_at TEXT DEFAULT "",
        next_run_at TEXT NOT NULL,
        last_audit_id TEXT DEFAULT "",
        last_error TEXT DEFAULT "",
        created_at TEXT NOT NULL
    )');
    $pdo->exec('CREATE INDEX IF NOT EXISTS idx_rp_sched_ws ON rp_scheduled_jobs(workspace_id)');

    // Manual Bank/QR & Gateway Payment Requests
    $pdo->exec('CREATE TABLE IF NOT EXISTS rp_payment_requests (
        id TEXT PRIMARY KEY,
        user_id TEXT NOT NULL,
        plan TEXT NOT NULL,
        method TEXT NOT NULL DEFAULT "bank_transfer",
        amount_usd REAL NOT NULL DEFAULT 0,
        reference TEXT DEFAULT "",
        notes TEXT DEFAULT "",
        status TEXT NOT NULL DEFAULT "pending",
        reviewed_by TEXT DEFAULT "",
        created_at TEXT NOT NULL,
        reviewed_at TEXT DEFAULT ""
    )');
    $pdo->exec('CREATE INDEX IF NOT EXISTS idx_rp_pay_user ON rp_payment_requests(user_id, created_at DESC)');

    $pdos[$dbPath] = $pdo;
    return $pdo;
}

function rpResolveOwnerHash(): string {
    $sid = trim((string)($_SERVER['HTTP_X_RANKPULSE_SESSION'] ?? ($_GET['sessionId'] ?? '')));
    if ($sid !== '' && strlen($sid) >= 8) {
        return hash('sha256', $sid . '|rp_session');
    }
    $ip = (string)($_SERVER['REMOTE_ADDR'] ?? 'cli');
    $ua = (string)($_SERVER['HTTP_USER_AGENT'] ?? 'unknown');
    return hash('sha256', $ip . '|' . substr($ua, 0, 80) . '|rp_guest');
}

function rpCheckRateLimit(string $dataDir, int $maxPerMinute = 25): bool {
    if (getenv('RANKPULSE_DISABLE_RATELIMIT') === '1') return true;
    $pdo = rpOpenDb($dataDir);
    if (!$pdo) return true;
    $ipHash = hash('sha256', (string)($_SERVER['REMOTE_ADDR'] ?? 'cli') . '|rankpulse');
    $now = time();
    $cutoff = $now - 60;
    $pdo->prepare('DELETE FROM rankpulse_rate_limits WHERE hit_ts < ?')->execute([$cutoff]);
    $stmt = $pdo->prepare('SELECT COUNT(*) FROM rankpulse_rate_limits WHERE ip_hash = ? AND hit_ts >= ?');
    $stmt->execute([$ipHash, $cutoff]);
    if (intval($stmt->fetchColumn()) >= $maxPerMinute) return false;
    $pdo->prepare('INSERT INTO rankpulse_rate_limits(ip_hash, hit_ts) VALUES(?, ?)')->execute([$ipHash, $now]);
    return true;
}

function rpSaveAuditReport(string $dataDir, string $url, string $keyword, array $report, string $ownerHash = '', array $meta = []): string {
    $auditId = 'rp_' . bin2hex(random_bytes(6));
    $pages = $report['pages'] ?? [];
    $first = $pages[0] ?? [];
    $createdAt = date('c');
    $copilotScores = $report['copilot']['scores'] ?? [];
    $overall = $copilotScores['overall'] ?? ($first['overall'] ?? null);
    $seoScore = $copilotScores['seo'] ?? null;
    $aeoScore = $copilotScores['aeo'] ?? null;
    $geoScore = $copilotScores['geo'] ?? null;
    $beforeScore = $meta['beforeScore'] ?? null;
    $userId = (string)($meta['userId'] ?? '');
    $workspaceId = (string)($meta['workspaceId'] ?? '');
    $summary = [
        'id' => $auditId,
        'url' => $url,
        'keyword' => $keyword,
        'pagesCount' => count($pages),
        'overall' => $overall,
        'seoScore' => $seoScore,
        'aeoScore' => $aeoScore,
        'geoScore' => $geoScore,
        'beforeScore' => $beforeScore,
        'workspaceId' => $workspaceId,
        'platform' => $first['platform'] ?? 'Unknown',
        'businessType' => $first['classification']['businessType'] ?? 'corporate',
        'counts' => $first['counts'] ?? [],
        'scores' => $first['scores'] ?? [],
        'createdAt' => $createdAt,
    ];
    $pdo = rpOpenDb($dataDir);
    if ($pdo) {
        $stmt = $pdo->prepare('INSERT INTO rankpulse_audits(id, target_url, keyword, pages_audited, overall_score, owner_hash, user_id, workspace_id, seo_score, aeo_score, geo_score, before_score, summary_json, report_json, created_at) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)');
        $stmt->execute([
            $auditId, $url, $keyword, count($pages), $overall,
            $ownerHash, $userId, $workspaceId, $seoScore, $aeoScore, $geoScore, $beforeScore,
            json_encode($summary, JSON_UNESCAPED_UNICODE), json_encode($report, JSON_UNESCAPED_UNICODE), $createdAt
        ]);
        if ($workspaceId !== '') {
            $pdo->prepare('UPDATE rp_workspaces SET last_audit_id = ?, last_score = ?, updated_at = ? WHERE id = ?')
                ->execute([$auditId, $overall, $createdAt, $workspaceId]);
        }
        // Auto-register project domain cleanly for this workspace owner
        $dom = strtolower((string)(parse_url($url, PHP_URL_HOST) ?? ''));
        if ($dom !== '' && $ownerHash !== '') {
            $projId = 'prj_' . substr(hash('sha256', $ownerHash . '|' . $dom), 0, 12);
            $pdo->prepare('INSERT OR IGNORE INTO rp_projects(id, owner_hash, domain, name, platform, created_at) VALUES(?,?,?,?,?,?)')
                ->execute([$projId, $ownerHash, $dom, $dom, $first['platform'] ?? 'Unknown', $createdAt]);
        }
    }
    return $auditId;
}

function rpListAuditHistory(string $dataDir, string $ownerHash, bool $isAdmin = false, int $limit = 15): array {
    $pdo = rpOpenDb($dataDir);
    if (!$pdo) return [];
    if ($isAdmin) {
        $stmt = $pdo->prepare('SELECT summary_json FROM rankpulse_audits ORDER BY created_at DESC LIMIT ?');
        $stmt->bindValue(1, max(1, min(50, $limit)), PDO::PARAM_INT);
        $stmt->execute();
    } else {
        $stmt = $pdo->prepare('SELECT summary_json FROM rankpulse_audits WHERE owner_hash = ? ORDER BY created_at DESC LIMIT ?');
        $stmt->bindValue(1, $ownerHash);
        $stmt->bindValue(2, max(1, min(50, $limit)), PDO::PARAM_INT);
        $stmt->execute();
    }
    $out = [];
    foreach ($stmt->fetchAll(PDO::FETCH_ASSOC) as $row) {
        $d = json_decode((string)$row['summary_json'], true);
        if (is_array($d)) $out[] = $d;
    }
    return $out;
}

function rpGetAuditById(string $dataDir, string $auditId, string $ownerHash, bool $isAdmin = false): ?array {
    $pdo = rpOpenDb($dataDir);
    if (!$pdo) return null;
    if ($isAdmin) {
        $stmt = $pdo->prepare('SELECT id, owner_hash, summary_json, report_json FROM rankpulse_audits WHERE id = ?');
        $stmt->execute([$auditId]);
    } else {
        $stmt = $pdo->prepare('SELECT id, owner_hash, summary_json, report_json FROM rankpulse_audits WHERE id = ? AND owner_hash = ?');
        $stmt->execute([$auditId, $ownerHash]);
    }
    $row = $stmt->fetch(PDO::FETCH_ASSOC);
    if (!$row) return null;
    return [
        'id' => $row['id'],
        'summary' => json_decode((string)$row['summary_json'], true),
        'report' => json_decode((string)$row['report_json'], true),
        'tasks' => rpListTasks($dataDir, $auditId, $ownerHash, $isAdmin),
    ];
}

function rpUpsertTask(string $dataDir, string $auditId, string $ownerHash, string $ruleId, string $pageUrl, string $title, string $priority, string $status): array {
    $pdo = rpOpenDb($dataDir);
    if (!$pdo) throw new RuntimeException('Database unavailable');
    $stClean = in_array($status, ['open', 'fixed', 'ignored', 'false_positive', 'dismissed'], true) ? $status : 'open';
    $taskId = 'tsk_' . substr(hash('sha256', $auditId . '|' . $ruleId . '|' . $pageUrl), 0, 14);
    $now = date('c');
    $pdo->prepare('INSERT OR REPLACE INTO rp_tasks(id, audit_id, owner_hash, rule_id, page_url, title, priority, status, updated_at) VALUES(?,?,?,?,?,?,?,?,?)')
        ->execute([$taskId, $auditId, $ownerHash, $ruleId, $pageUrl, $title, $priority, $stClean, $now]);
    return ['id' => $taskId, 'auditId' => $auditId, 'ruleId' => $ruleId, 'pageUrl' => $pageUrl, 'title' => $title, 'priority' => $priority, 'status' => $stClean, 'updatedAt' => $now];
}

function rpListDismissedByOwner(string $dataDir, string $ownerHash): array {
    $pdo = rpOpenDb($dataDir);
    if (!$pdo || $ownerHash === '') return [];
    $stmt = $pdo->prepare('SELECT rule_id, page_url, status, updated_at FROM rp_tasks WHERE owner_hash = ? AND status IN ("ignored", "false_positive", "dismissed") ORDER BY updated_at DESC LIMIT 250');
    $stmt->execute([$ownerHash]);
    return $stmt->fetchAll(PDO::FETCH_ASSOC) ?: [];
}

function rpListTasks(string $dataDir, string $auditId, string $ownerHash, bool $isAdmin = false): array {
    $pdo = rpOpenDb($dataDir);
    if (!$pdo) return [];
    if ($isAdmin) {
        $stmt = $pdo->prepare('SELECT * FROM rp_tasks WHERE audit_id = ? ORDER BY updated_at DESC');
        $stmt->execute([$auditId]);
    } else {
        $stmt = $pdo->prepare('SELECT * FROM rp_tasks WHERE audit_id = ? AND owner_hash = ? ORDER BY updated_at DESC');
        $stmt->execute([$auditId, $ownerHash]);
    }
    return $stmt->fetchAll(PDO::FETCH_ASSOC) ?: [];
}

function rpCreateShareLink(string $dataDir, string $auditId, string $ownerHash, int $days = 7): array {
    $pdo = rpOpenDb($dataDir);
    if (!$pdo) throw new RuntimeException('Database unavailable');
    $audit = rpGetAuditById($dataDir, $auditId, $ownerHash, false);
    if (!$audit) throw new InvalidArgumentException('Audit not found or unauthorized for this workspace session.');
    $token = bin2hex(random_bytes(16));
    $daysClamped = max(1, min(30, $days));
    $expires = gmdate('c', time() + $daysClamped * 86400);
    $pdo->prepare('INSERT INTO rp_share_links(token, audit_id, owner_hash, expires_at, views, created_at) VALUES(?,?,?,?,0,?)')
        ->execute([$token, $auditId, $ownerHash, $expires, date('c')]);
    return ['token' => $token, 'expiresAt' => $expires, 'shareUrl' => "https://digitalsnova.com/tools/rankpulse-ai/?share={$token}"];
}

function rpResolveShareLink(string $dataDir, string $token): ?array {
    $pdo = rpOpenDb($dataDir);
    if (!$pdo || !preg_match('/^[a-f0-9]{16,64}$/', $token)) return null;
    $stmt = $pdo->prepare('SELECT * FROM rp_share_links WHERE token = ?');
    $stmt->execute([$token]);
    $link = $stmt->fetch(PDO::FETCH_ASSOC);
    if (!$link) return null;
    if (strtotime((string)$link['expires_at']) < time()) return null;
    $pdo->prepare('UPDATE rp_share_links SET views = views + 1 WHERE token = ?')->execute([$token]);
    $rowStmt = $pdo->prepare('SELECT id, summary_json, report_json FROM rankpulse_audits WHERE id = ?');
    $rowStmt->execute([$link['audit_id']]);
    $row = $rowStmt->fetch(PDO::FETCH_ASSOC);
    if (!$row) return null;
    return [
        'id' => $row['id'],
        'shared' => true,
        'expiresAt' => $link['expires_at'],
        'noindexEnforced' => true,
        'summary' => json_decode((string)$row['summary_json'], true),
        'report' => json_decode((string)$row['report_json'], true),
    ];
}

function rpGetAdminStats(string $dataDir): array {
    $pdo = rpOpenDb($dataDir);
    $dbPath = rtrim($dataDir, "/\\") . '/rankpulse_audits.sqlite';
    $auditsCount = $pdo ? intval($pdo->query('SELECT COUNT(*) FROM rankpulse_audits')->fetchColumn()) : 0;
    $projectsCount = $pdo ? intval($pdo->query('SELECT COUNT(*) FROM rp_projects')->fetchColumn()) : 0;
    $tasksOpen = $pdo ? intval($pdo->query("SELECT COUNT(*) FROM rp_tasks WHERE status='open'")->fetchColumn()) : 0;
    $tasksFixed = $pdo ? intval($pdo->query("SELECT COUNT(*) FROM rp_tasks WHERE status='fixed'")->fetchColumn()) : 0;
    $sharesCount = $pdo ? intval($pdo->query('SELECT COUNT(*) FROM rp_share_links')->fetchColumn()) : 0;
    $usersCount = $pdo ? intval($pdo->query('SELECT COUNT(*) FROM rp_users')->fetchColumn()) : 0;
    $paidUsersCount = $pdo ? intval($pdo->query("SELECT COUNT(*) FROM rp_users WHERE plan != 'free' AND subscription_status = 'active'")->fetchColumn()) : 0;
    $workspacesCount = $pdo ? intval($pdo->query('SELECT COUNT(*) FROM rp_workspaces')->fetchColumn()) : 0;
    $snapshotsCount = $pdo ? intval($pdo->query('SELECT COUNT(*) FROM rp_sitemap_snapshots')->fetchColumn()) : 0;
    $pendingPayments = $pdo ? intval($pdo->query("SELECT COUNT(*) FROM rp_payment_requests WHERE status='pending'")->fetchColumn()) : 0;
    $schedCount = $pdo ? intval($pdo->query('SELECT COUNT(*) FROM rp_scheduled_jobs')->fetchColumn()) : 0;
    return [
        'auditsTotal' => $auditsCount,
        'projectsTotal' => $projectsCount,
        'tasksOpen' => $tasksOpen,
        'tasksFixed' => $tasksFixed,
        'activeShareLinks' => $sharesCount,
        'usersTotal' => $usersCount,
        'paidUsers' => $paidUsersCount,
        'workspacesTotal' => $workspacesCount,
        'snapshotsTotal' => $snapshotsCount,
        'pendingPayments' => $pendingPayments,
        'scheduledJobsTotal' => $schedCount,
        'sqliteSizeBytes' => is_file($dbPath) ? filesize($dbPath) : 0,
    ];
}

function rpCountActiveJobs(string $dataDir, string $ownerHash): int {
    $pdo = rpOpenDb($dataDir);
    if (!$pdo) return 0;
    $cutoff = gmdate('c', time() - 720);
    $pdo->prepare("UPDATE rp_audit_jobs SET status = 'failed', error = 'Execution timeout exceeded', updated_at = ? WHERE status IN ('queued','running') AND updated_at < ?")
        ->execute([date('c'), $cutoff]);
    $stmt = $pdo->prepare("SELECT COUNT(*) FROM rp_audit_jobs WHERE owner_hash = ? AND status IN ('queued','running')");
    $stmt->execute([$ownerHash]);
    return intval($stmt->fetchColumn());
}

function rpCreateAuditJob(string $dataDir, string $ownerHash, string $url, string $keyword, int $pagesLimit, array $competitors, array $stages): array {
    $pdo = rpOpenDb($dataDir);
    if (!$pdo) throw new RuntimeException('SQLite database unavailable for audit job orchestration.');
    $jobId = 'job_' . bin2hex(random_bytes(7));
    $now = date('c');
    $pdo->prepare('INSERT INTO rp_audit_jobs(job_id, owner_hash, target_url, keyword, pages_limit, competitors_json, status, progress_pct, current_stage, cancel_requested, stages_json, context_json, created_at, updated_at) VALUES(?,?,?,?,?,?,?,?,?,0,?,?,?,?)')
        ->execute([$jobId, $ownerHash, $url, $keyword, $pagesLimit, json_encode($competitors), 'queued', 5, 'discovery', json_encode($stages), '{}', $now, $now]);
    return [
        'jobId' => $jobId, 'status' => 'queued', 'progressPct' => 5, 'currentStage' => 'discovery',
        'cancelRequested' => false, 'stages' => $stages, 'createdAt' => $now, 'updatedAt' => $now,
    ];
}

function rpUpdateAuditJob(string $dataDir, string $jobId, array $fields): void {
    $pdo = rpOpenDb($dataDir);
    if (!$pdo || empty($fields)) return;
    $fields['updated_at'] = date('c');
    $sets = []; $vals = [];
    foreach ($fields as $k => $v) { $sets[] = "{$k} = ?"; $vals[] = $v; }
    $vals[] = $jobId;
    $pdo->prepare('UPDATE rp_audit_jobs SET ' . implode(', ', $sets) . ' WHERE job_id = ?')->execute($vals);
}

function rpGetAuditJob(string $dataDir, string $jobId, string $ownerHash, bool $isAdmin = false): ?array {
    $pdo = rpOpenDb($dataDir);
    if (!$pdo) return null;
    if ($isAdmin) {
        $stmt = $pdo->prepare('SELECT * FROM rp_audit_jobs WHERE job_id = ?');
        $stmt->execute([$jobId]);
    } else {
        $stmt = $pdo->prepare('SELECT * FROM rp_audit_jobs WHERE job_id = ? AND owner_hash = ?');
        $stmt->execute([$jobId, $ownerHash]);
    }
    $row = $stmt->fetch(PDO::FETCH_ASSOC);
    return $row ?: null;
}

function rpCancelAuditJob(string $dataDir, string $jobId, string $ownerHash, bool $isAdmin = false): bool {
    $pdo = rpOpenDb($dataDir);
    if (!$pdo) return false;
    $job = rpGetAuditJob($dataDir, $jobId, $ownerHash, $isAdmin);
    if (!$job) return false;
    $pdo->prepare("UPDATE rp_audit_jobs SET cancel_requested = 1, status = CASE WHEN status IN ('queued','running') THEN 'cancelled' ELSE status END, updated_at = ? WHERE job_id = ?")
        ->execute([date('c'), $jobId]);
    return true;
}
