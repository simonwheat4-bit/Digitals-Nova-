import hashlib
import json
import os
import re
import secrets
import sqlite3
import threading
import uuid
from datetime import datetime, timedelta, timezone
from pathlib import Path
from urllib.parse import urlsplit

_DB_LOCK = threading.RLock()


def _resolve_db_path() -> Path:
    env_p = os.getenv('RANKPULSE_DB_PATH', '').strip()
    p = Path(env_p) if env_p else (Path(__file__).resolve().parents[1] / 'data' / 'rankpulse_audits.sqlite')
    p.parent.mkdir(parents=True, exist_ok=True)
    return p


def _conn() -> sqlite3.Connection:
    c = sqlite3.connect(str(_resolve_db_path()), timeout=15.0)
    c.row_factory = sqlite3.Row
    with c:
        c.execute(
            '''CREATE TABLE IF NOT EXISTS rankpulse_audits (
                id TEXT PRIMARY KEY,
                target_url TEXT NOT NULL,
                keyword TEXT DEFAULT '',
                pages_audited INTEGER DEFAULT 1,
                overall_score INTEGER,
                owner_hash TEXT DEFAULT '',
                summary_json TEXT NOT NULL,
                report_json TEXT NOT NULL,
                created_at TEXT NOT NULL
            )'''
        )
        cols = [r['name'] for r in c.execute('PRAGMA table_info("rankpulse_audits")').fetchall()]
        if 'owner_hash' not in cols:
            c.execute('ALTER TABLE rankpulse_audits ADD COLUMN owner_hash TEXT DEFAULT ""')
        c.execute('CREATE INDEX IF NOT EXISTS idx_rp_created ON rankpulse_audits(created_at DESC)')
        c.execute(
            '''CREATE TABLE IF NOT EXISTS rp_projects (
                id TEXT PRIMARY KEY,
                owner_hash TEXT NOT NULL,
                domain TEXT NOT NULL,
                name TEXT NOT NULL,
                platform TEXT DEFAULT '',
                created_at TEXT NOT NULL
            )'''
        )
        c.execute(
            '''CREATE TABLE IF NOT EXISTS rp_tasks (
                id TEXT PRIMARY KEY,
                audit_id TEXT NOT NULL,
                owner_hash TEXT NOT NULL,
                rule_id TEXT NOT NULL,
                page_url TEXT NOT NULL,
                title TEXT NOT NULL,
                priority TEXT DEFAULT 'medium',
                status TEXT DEFAULT 'open',
                updated_at TEXT NOT NULL
            )'''
        )
        c.execute(
            '''CREATE TABLE IF NOT EXISTS rp_share_links (
                token TEXT PRIMARY KEY,
                audit_id TEXT NOT NULL,
                owner_hash TEXT NOT NULL,
                expires_at TEXT NOT NULL,
                views INTEGER DEFAULT 0,
                created_at TEXT NOT NULL
            )'''
        )
        c.execute(
            '''CREATE TABLE IF NOT EXISTS rp_audit_jobs (
                job_id TEXT PRIMARY KEY,
                owner_hash TEXT NOT NULL,
                target_url TEXT NOT NULL,
                keyword TEXT DEFAULT '',
                pages_limit INTEGER DEFAULT 3,
                competitors_json TEXT DEFAULT '[]',
                status TEXT NOT NULL DEFAULT 'queued',
                progress_pct INTEGER DEFAULT 0,
                current_stage TEXT DEFAULT 'discovery',
                cancel_requested INTEGER DEFAULT 0,
                stages_json TEXT NOT NULL,
                context_json TEXT DEFAULT '{}',
                audit_id TEXT DEFAULT '',
                result_json TEXT DEFAULT '',
                error TEXT DEFAULT '',
                created_at TEXT NOT NULL,
                updated_at TEXT NOT NULL
            )'''
        )
        c.execute('CREATE INDEX IF NOT EXISTS idx_rp_jobs_owner ON rp_audit_jobs(owner_hash, created_at DESC)')
    return c


def resolve_owner_hash(session_id: str = '', client_ip: str = 'cli', user_agent: str = '') -> str:
    sid = (session_id or '').strip()
    if len(sid) >= 8:
        return hashlib.sha256(f'{sid}|rp_session'.encode()).hexdigest()
    return hashlib.sha256(f'{client_ip}|{user_agent[:80]}|rp_guest'.encode()).hexdigest()


def save_audit_report(target_url: str, keyword: str, report: dict, owner_hash: str = '') -> str:
    audit_id = f'rp_{uuid.uuid4().hex[:12]}'
    pages = report.get('pages') or []
    first = pages[0] if pages else {}
    created_at = datetime.now(timezone.utc).isoformat()
    summary = {
        'id': audit_id,
        'url': target_url,
        'keyword': keyword,
        'pagesCount': len(pages),
        'overall': first.get('overall'),
        'platform': first.get('platform', 'Unknown'),
        'businessType': (first.get('classification') or {}).get('businessType', 'corporate'),
        'counts': first.get('counts', {}),
        'scores': first.get('scores', {}),
        'createdAt': created_at,
    }
    with _DB_LOCK:
        c = _conn()
        try:
            with c:
                c.execute(
                    'INSERT INTO rankpulse_audits(id, target_url, keyword, pages_audited, overall_score, owner_hash, summary_json, report_json, created_at) VALUES(?,?,?,?,?,?,?,?,?)',
                    (
                        audit_id, target_url, keyword, len(pages), first.get('overall'), owner_hash,
                        json.dumps(summary, ensure_ascii=False), json.dumps(report, ensure_ascii=False), created_at,
                    ),
                )
                dom = (urlsplit(target_url).hostname or '').lower()
                if dom and owner_hash:
                    proj_id = 'prj_' + hashlib.sha256(f'{owner_hash}|{dom}'.encode()).hexdigest()[:12]
                    c.execute(
                        'INSERT OR IGNORE INTO rp_projects(id, owner_hash, domain, name, platform, created_at) VALUES(?,?,?,?,?,?)',
                        (proj_id, owner_hash, dom, dom, first.get('platform', 'Unknown'), created_at),
                    )
        finally:
            c.close()
    return audit_id


def list_audit_history(owner_hash: str, is_admin: bool = False, limit: int = 20) -> list[dict]:
    lim = max(1, min(100, int(limit)))
    with _DB_LOCK:
        c = _conn()
        try:
            if is_admin:
                rows = c.execute('SELECT summary_json FROM rankpulse_audits ORDER BY created_at DESC LIMIT ?', (lim,)).fetchall()
            else:
                rows = c.execute('SELECT summary_json FROM rankpulse_audits WHERE owner_hash = ? ORDER BY created_at DESC LIMIT ?', (owner_hash, lim)).fetchall()
            return [json.loads(r['summary_json']) for r in rows]
        finally:
            c.close()


def get_audit_by_id(audit_id: str, owner_hash: str, is_admin: bool = False) -> dict | None:
    with _DB_LOCK:
        c = _conn()
        try:
            if is_admin:
                row = c.execute('SELECT id, summary_json, report_json FROM rankpulse_audits WHERE id = ?', (audit_id,)).fetchone()
            else:
                row = c.execute('SELECT id, summary_json, report_json FROM rankpulse_audits WHERE id = ? AND owner_hash = ?', (audit_id, owner_hash)).fetchone()
            if not row:
                return None
            return {
                'id': row['id'],
                'summary': json.loads(row['summary_json']),
                'report': json.loads(row['report_json']),
                'tasks': list_tasks(audit_id, owner_hash, is_admin=is_admin),
            }
        finally:
            c.close()


def upsert_task(audit_id: str, owner_hash: str, rule_id: str, page_url: str, title: str, priority: str, status: str) -> dict:
    st = status if status in ('open', 'fixed', 'ignored') else 'open'
    tid = 'tsk_' + hashlib.sha256(f'{audit_id}|{rule_id}|{page_url}'.encode()).hexdigest()[:14]
    now = datetime.now(timezone.utc).isoformat()
    with _DB_LOCK:
        c = _conn()
        try:
            with c:
                c.execute(
                    'INSERT OR REPLACE INTO rp_tasks(id, audit_id, owner_hash, rule_id, page_url, title, priority, status, updated_at) VALUES(?,?,?,?,?,?,?,?,?)',
                    (tid, audit_id, owner_hash, rule_id, page_url, title, priority, st, now),
                )
        finally:
            c.close()
    return {'id': tid, 'auditId': audit_id, 'ruleId': rule_id, 'pageUrl': page_url, 'title': title, 'priority': priority, 'status': st, 'updatedAt': now}


def list_tasks(audit_id: str, owner_hash: str, is_admin: bool = False) -> list[dict]:
    with _DB_LOCK:
        c = _conn()
        try:
            if is_admin:
                rows = c.execute('SELECT * FROM rp_tasks WHERE audit_id = ? ORDER BY updated_at DESC', (audit_id,)).fetchall()
            else:
                rows = c.execute('SELECT * FROM rp_tasks WHERE audit_id = ? AND owner_hash = ? ORDER BY updated_at DESC', (audit_id, owner_hash)).fetchall()
            return [dict(r) for r in rows]
        finally:
            c.close()


def create_share_link(audit_id: str, owner_hash: str, days: int = 7) -> dict:
    if not get_audit_by_id(audit_id, owner_hash, is_admin=False):
        raise ValueError('Audit not found or unauthorized for this workspace session')
    tok = secrets.token_hex(16)
    expires = (datetime.now(timezone.utc) + timedelta(days=max(1, min(30, int(days))))).isoformat()
    now = datetime.now(timezone.utc).isoformat()
    with _DB_LOCK:
        c = _conn()
        try:
            with c:
                c.execute(
                    'INSERT INTO rp_share_links(token, audit_id, owner_hash, expires_at, views, created_at) VALUES(?,?,?,?,0,?)',
                    (tok, audit_id, owner_hash, expires, now),
                )
        finally:
            c.close()
    return {'token': tok, 'expiresAt': expires, 'shareUrl': f'https://digitalsnova.com/tools/seo-auditor/?share={tok}'}


def resolve_share_link(token: str) -> dict | None:
    if not re.match(r'^[a-f0-9]{16,64}$', token or ''):
        return None
    with _DB_LOCK:
        c = _conn()
        try:
            link = c.execute('SELECT * FROM rp_share_links WHERE token = ?', (token,)).fetchone()
            if not link:
                return None
            if datetime.fromisoformat(link['expires_at']) < datetime.now(timezone.utc):
                return None
            with c:
                c.execute('UPDATE rp_share_links SET views = views + 1 WHERE token = ?', (token,))
            row = c.execute('SELECT id, summary_json, report_json FROM rankpulse_audits WHERE id = ?', (link['audit_id'],)).fetchone()
            if not row:
                return None
            return {
                'id': row['id'],
                'shared': True,
                'expiresAt': link['expires_at'],
                'noindexEnforced': True,
                'summary': json.loads(row['summary_json']),
                'report': json.loads(row['report_json']),
            }
        finally:
            c.close()


def count_active_jobs(owner_hash: str) -> int:
    with _DB_LOCK:
        c = _conn()
        try:
            # Auto-expire hung jobs older than 12 minutes
            cutoff = (datetime.now(timezone.utc) - timedelta(minutes=12)).isoformat()
            with c:
                c.execute(
                    "UPDATE rp_audit_jobs SET status = 'failed', error = 'Execution timeout exceeded', updated_at = ? WHERE status IN ('queued', 'running') AND updated_at < ?",
                    (datetime.now(timezone.utc).isoformat(), cutoff),
                )
            row = c.execute(
                "SELECT COUNT(*) AS cnt FROM rp_audit_jobs WHERE owner_hash = ? AND status IN ('queued', 'running')",
                (owner_hash,),
            ).fetchone()
            return int(row['cnt']) if row else 0
        finally:
            c.close()


def create_audit_job(
    owner_hash: str,
    target_url: str,
    keyword: str,
    pages_limit: int,
    competitors: list[str],
    stages: dict,
) -> dict:
    job_id = f'job_{uuid.uuid4().hex[:14]}'
    now = datetime.now(timezone.utc).isoformat()
    with _DB_LOCK:
        c = _conn()
        try:
            with c:
                c.execute(
                    '''INSERT INTO rp_audit_jobs(
                        job_id, owner_hash, target_url, keyword, pages_limit, competitors_json,
                        status, progress_pct, current_stage, cancel_requested, stages_json, context_json, created_at, updated_at
                    ) VALUES(?,?,?,?,?,?,?,?,?,0,?,?,?,?)''',
                    (
                        job_id, owner_hash, target_url, keyword, int(pages_limit),
                        json.dumps(competitors or [], ensure_ascii=False),
                        'queued', 5, 'discovery', json.dumps(stages, ensure_ascii=False), '{}', now, now,
                    ),
                )
        finally:
            c.close()
    return {
        'jobId': job_id,
        'status': 'queued',
        'progressPct': 5,
        'currentStage': 'discovery',
        'cancelRequested': False,
        'stages': stages,
        'createdAt': now,
        'updatedAt': now,
    }


def update_audit_job(job_id: str, **fields) -> None:
    if not fields:
        return
    fields['updated_at'] = datetime.now(timezone.utc).isoformat()
    cols = ', '.join(f'{k} = ?' for k in fields.keys())
    vals = list(fields.values()) + [job_id]
    with _DB_LOCK:
        c = _conn()
        try:
            with c:
                c.execute(f'UPDATE rp_audit_jobs SET {cols} WHERE job_id = ?', vals)
        finally:
            c.close()


def get_audit_job(job_id: str, owner_hash: str, is_admin: bool = False) -> dict | None:
    with _DB_LOCK:
        c = _conn()
        try:
            if is_admin:
                row = c.execute('SELECT * FROM rp_audit_jobs WHERE job_id = ?', (job_id,)).fetchone()
            else:
                row = c.execute('SELECT * FROM rp_audit_jobs WHERE job_id = ? AND owner_hash = ?', (job_id, owner_hash)).fetchone()
            if not row:
                return None
            return dict(row)
        finally:
            c.close()


def request_cancel_audit_job(job_id: str, owner_hash: str, is_admin: bool = False) -> bool:
    now = datetime.now(timezone.utc).isoformat()
    with _DB_LOCK:
        c = _conn()
        try:
            row = c.execute('SELECT owner_hash, status FROM rp_audit_jobs WHERE job_id = ?', (job_id,)).fetchone()
            if not row or (not is_admin and row['owner_hash'] != owner_hash):
                return False
            with c:
                c.execute(
                    "UPDATE rp_audit_jobs SET cancel_requested = 1, status = CASE WHEN status IN ('queued','running') THEN 'cancelled' ELSE status END, updated_at = ? WHERE job_id = ?",
                    (now, job_id),
                )
            return True
        finally:
            c.close()
