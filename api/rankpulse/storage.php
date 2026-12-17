<?php
// RankPulse AI — Isolated SQLite Audit History & Sliding-Window Rate Limiter

function rpOpenDb(string $dataDir): ?PDO {
    static $pdo = null;
    if ($pdo !== null) return $pdo;
    if (!class_exists('PDO') || !in_array('sqlite', PDO::getAvailableDrivers(), true)) {
        return null;
    }
    $dbPath = rtrim($dataDir, "/\\") . '/rankpulse_audits.sqlite';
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
        summary_json TEXT NOT NULL,
        report_json TEXT NOT NULL,
        created_at TEXT NOT NULL
    )');
    $pdo->exec('CREATE INDEX IF NOT EXISTS idx_rp_created ON rankpulse_audits(created_at DESC)');
    $pdo->exec('CREATE TABLE IF NOT EXISTS rankpulse_rate_limits (
        ip_hash TEXT NOT NULL,
        hit_ts INTEGER NOT NULL
    )');
    $pdo->exec('CREATE INDEX IF NOT EXISTS idx_rp_rl ON rankpulse_rate_limits(ip_hash, hit_ts)');
    return $pdo;
}

function rpCheckRateLimit(string $dataDir, int $maxPerMinute = 20): bool {
    if (getenv('RANKPULSE_DISABLE_RATELIMIT') === '1') return true;
    $pdo = rpOpenDb($dataDir);
    if (!$pdo) return true;
    $ip = (string)($_SERVER['REMOTE_ADDR'] ?? 'cli');
    $ipHash = hash('sha256', $ip . '|rankpulse');
    $now = time();
    $cutoff = $now - 60;
    $pdo->prepare('DELETE FROM rankpulse_rate_limits WHERE hit_ts < ?')->execute([$cutoff]);
    $stmt = $pdo->prepare('SELECT COUNT(*) FROM rankpulse_rate_limits WHERE ip_hash = ? AND hit_ts >= ?');
    $stmt->execute([$ipHash, $cutoff]);
    if (intval($stmt->fetchColumn()) >= $maxPerMinute) {
        return false;
    }
    $pdo->prepare('INSERT INTO rankpulse_rate_limits(ip_hash, hit_ts) VALUES(?, ?)')->execute([$ipHash, $now]);
    return true;
}

function rpSaveAuditReport(string $dataDir, string $url, string $keyword, array $report): string {
    $auditId = 'rp_' . bin2hex(random_bytes(6));
    $pages = $report['pages'] ?? [];
    $first = $pages[0] ?? [];
    $createdAt = date('c');
    $summary = [
        'id' => $auditId,
        'url' => $url,
        'keyword' => $keyword,
        'pagesCount' => count($pages),
        'overall' => $first['overall'] ?? null,
        'platform' => $first['platform'] ?? 'Unknown',
        'scores' => $first['scores'] ?? [],
        'createdAt' => $createdAt,
    ];
    $pdo = rpOpenDb($dataDir);
    if ($pdo) {
        $stmt = $pdo->prepare('INSERT INTO rankpulse_audits(id, target_url, keyword, pages_audited, overall_score, summary_json, report_json, created_at) VALUES(?,?,?,?,?,?,?,?)');
        $stmt->execute([
            $auditId,
            $url,
            $keyword,
            count($pages),
            $first['overall'] ?? null,
            json_encode($summary, JSON_UNESCAPED_UNICODE),
            json_encode($report, JSON_UNESCAPED_UNICODE),
            $createdAt,
        ]);
    }
    return $auditId;
}

function rpListAuditHistory(string $dataDir, int $limit = 15): array {
    $pdo = rpOpenDb($dataDir);
    if (!$pdo) return [];
    $stmt = $pdo->prepare('SELECT summary_json FROM rankpulse_audits ORDER BY created_at DESC LIMIT ?');
    $stmt->bindValue(1, max(1, min(50, $limit)), PDO::PARAM_INT);
    $stmt->execute();
    $out = [];
    foreach ($stmt->fetchAll(PDO::FETCH_ASSOC) as $row) {
        $d = json_decode((string)$row['summary_json'], true);
        if (is_array($d)) $out[] = $d;
    }
    return $out;
}

function rpGetAuditById(string $dataDir, string $auditId): ?array {
    $pdo = rpOpenDb($dataDir);
    if (!$pdo) return null;
    $stmt = $pdo->prepare('SELECT id, summary_json, report_json FROM rankpulse_audits WHERE id = ?');
    $stmt->execute([$auditId]);
    $row = $stmt->fetch(PDO::FETCH_ASSOC);
    if (!$row) return null;
    return [
        'id' => $row['id'],
        'summary' => json_decode((string)$row['summary_json'], true),
        'report' => json_decode((string)$row['report_json'], true),
    ];
}
