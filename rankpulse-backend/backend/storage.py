import json
import os
import sqlite3
import threading
import uuid
from datetime import datetime, timezone
from pathlib import Path

_DB_LOCK = threading.Lock()


def _resolve_db_path() -> Path:
    env_p = os.getenv('RANKPULSE_DB_PATH', '').strip()
    if env_p:
        p = Path(env_p)
    else:
        p = Path(__file__).resolve().parents[1] / 'data' / 'rankpulse_audits.sqlite'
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
                summary_json TEXT NOT NULL,
                report_json TEXT NOT NULL,
                created_at TEXT NOT NULL
            )'''
        )
        c.execute('CREATE INDEX IF NOT EXISTS idx_rp_created ON rankpulse_audits(created_at DESC)')
    return c


def save_audit_report(target_url: str, keyword: str, report: dict) -> str:
    audit_id = f"rp_{uuid.uuid4().hex[:12]}"
    pages = report.get('pages') or []
    first = pages[0] if pages else {}
    summary = {
        'id': audit_id,
        'url': target_url,
        'keyword': keyword,
        'pagesCount': len(pages),
        'overall': first.get('overall'),
        'platform': first.get('platform', 'Unknown'),
        'scores': first.get('scores', {}),
        'createdAt': datetime.now(timezone.utc).isoformat(),
    }
    with _DB_LOCK:
        c = _conn()
        try:
            with c:
                c.execute(
                    'INSERT INTO rankpulse_audits(id, target_url, keyword, pages_audited, overall_score, summary_json, report_json, created_at) VALUES(?,?,?,?,?,?,?,?)',
                    (
                        audit_id,
                        target_url,
                        keyword,
                        len(pages),
                        first.get('overall'),
                        json.dumps(summary, ensure_ascii=False),
                        json.dumps(report, ensure_ascii=False),
                        summary['createdAt'],
                    ),
                )
        finally:
            c.close()
    return audit_id


def list_audit_history(limit: int = 20) -> list[dict]:
    with _DB_LOCK:
        c = _conn()
        try:
            rows = c.execute(
                'SELECT summary_json FROM rankpulse_audits ORDER BY created_at DESC LIMIT ?',
                (max(1, min(100, int(limit))),),
            ).fetchall()
            return [json.loads(r['summary_json']) for r in rows]
        finally:
            c.close()


def get_audit_by_id(audit_id: str) -> dict | None:
    with _DB_LOCK:
        c = _conn()
        try:
            row = c.execute(
                'SELECT id, summary_json, report_json FROM rankpulse_audits WHERE id = ?',
                (audit_id,),
            ).fetchone()
            if not row:
                return None
            return {
                'id': row['id'],
                'summary': json.loads(row['summary_json']),
                'report': json.loads(row['report_json']),
            }
        finally:
            c.close()
