import React, { useState, useEffect } from 'react';
import { ShieldCheck, Download, RefreshCw, Trash2, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { PageHeader, StatusBadge, KpiCard, ConfirmDialog } from '../components/DesignSystem.jsx';

export default function SystemBackupsView({ onRefreshAll }) {
  const [inventory, setInventory] = useState([]);
  const [backups, setBackups] = useState([]);
  const [selectedIds, setSelectedIds] = useState([]);
  const [loading, setLoading] = useState(false);
  const [busy, setBusy] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [feedback, setFeedback] = useState('');

  const loadInventory = async () => {
    setLoading(true);
    try {
      const tok = localStorage.getItem('dn_nova_auth_token') || '';
      const r = await fetch('/api/sync.php?action=backup_inventory', {
        headers: tok ? { Authorization: `Bearer ${tok}` } : {},
        credentials: 'include'
      });
      const d = await r.json();
      if (d?.success) {
        setInventory(Array.isArray(d.inventory) ? d.inventory : []);
        setBackups(Array.isArray(d.backups) ? d.backups : []);
      }
    } catch {}
    setLoading(false);
  };

  useEffect(() => {
    loadInventory();
  }, []);

  const handleCreateBackup = async () => {
    setBusy(true);
    setFeedback('');
    try {
      const tok = localStorage.getItem('dn_nova_auth_token') || '';
      const r = await fetch('/api/sync.php?action=create_backup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', ...(tok ? { Authorization: `Bearer ${tok}` } : {}) },
        credentials: 'include',
        body: JSON.stringify({})
      });
      const d = await r.json();
      if (d?.success) {
        setFeedback('Verified platform snapshot saved securely in protected server storage.');
        await loadInventory();
      }
    } finally {
      setBusy(false);
    }
  };

  const handleCleanup = async () => {
    if (selectedIds.length === 0) return;
    setBusy(true);
    setFeedback('');
    try {
      const tok = localStorage.getItem('dn_nova_auth_token') || '';
      const r = await fetch('/api/sync.php?action=cleanup_test_accounts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', ...(tok ? { Authorization: `Bearer ${tok}` } : {}) },
        credentials: 'include',
        body: JSON.stringify({ ids: selectedIds })
      });
      const d = await r.json();
      if (d?.success) {
        setFeedback(`Pre-cleanup snapshot (${d.backupFile}) saved. Removed ${d.removedCount} selected test account(s).`);
        setSelectedIds([]);
        setConfirmOpen(false);
        await loadInventory();
        if (onRefreshAll) onRefreshAll();
      }
    } finally {
      setBusy(false);
    }
  };

  const qaCandidates = inventory.filter((x) => x.classification === 'QA_TEST_CANDIDATE');
  const toggleId = (id) => setSelectedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));

  return (
    <div className="space-y-5">
      <PageHeader
        category="Platform Management"
        title="Backups & Account Inventory Cleanup"
        subtitle="Create verified server snapshots and safely remove confirmed QA / legacy test workspaces without touching real customer records."
        badge={<StatusBadge tone="indigo">{inventory.length} Total Tenants</StatusBadge>}
        actions={
          <>
            <button type="button" onClick={loadInventory} className="px-3 py-2 rounded-lg text-xs font-semibold dn-ent-btn-secondary cursor-pointer inline-flex items-center gap-1.5">
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
              <span>Scan Inventory</span>
            </button>
            <button type="button" disabled={busy} onClick={handleCreateBackup} className="px-3.5 py-2 rounded-lg text-xs font-semibold dn-ent-btn-primary cursor-pointer inline-flex items-center gap-1.5">
              <Download className="w-3.5 h-3.5" />
              <span>Create Snapshot Now</span>
            </button>
          </>
        }
      />

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <KpiCard label="Total POS/HMS Tenants" value={inventory.length} icon={ShieldCheck} tone="indigo" />
        <KpiCard label="Flagged QA/Test Candidates" value={qaCandidates.length} subtext="Never removed automatically" icon={AlertTriangle} tone="amber" />
        <KpiCard label="Server Backups Stored" value={backups.length} icon={CheckCircle2} tone="emerald" />
      </div>

      {feedback && (
        <div className="dn-ent-card px-4 py-3 text-xs font-semibold text-indigo-700 dark:text-indigo-300">
          {feedback}
        </div>
      )}

      <div className="dn-ent-card p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-sm font-bold text-slate-900 dark:text-white">Workspace Account Inventory</h2>
            <p className="text-xs text-slate-500">Select confirmed obsolete QA/test rows only. A full pre-cleanup backup snapshot is created automatically before deletion.</p>
          </div>
          <div className="flex items-center gap-2">
            {qaCandidates.length > 0 && (
              <button
                type="button"
                onClick={() => setSelectedIds(qaCandidates.map((q) => q.id))}
                className="px-3 py-1.5 rounded-lg text-xs font-semibold dn-ent-btn-secondary cursor-pointer"
              >
                Select All QA Candidates ({qaCandidates.length})
              </button>
            )}
            <button
              type="button"
              disabled={selectedIds.length === 0 || busy}
              onClick={() => setConfirmOpen(true)}
              className="px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-rose-600 text-white hover:bg-rose-700 disabled:opacity-50 cursor-pointer inline-flex items-center gap-1.5"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Clean Selected ({selectedIds.length})</span>
            </button>
          </div>
        </div>

        <div className="dn-ent-table-wrap">
          <table className="dn-ent-table">
            <thead>
              <tr>
                <th style={{ width: 38 }}>Pick</th>
                <th>Business / Subdomain</th>
                <th>Email</th>
                <th>Vertical</th>
                <th>Classification</th>
              </tr>
            </thead>
            <tbody>
              {inventory.map((row) => {
                const isQa = row.classification === 'QA_TEST_CANDIDATE';
                return (
                  <tr key={row.id || row.subdomain}>
                    <td>
                      <input type="checkbox" checked={selectedIds.includes(row.id)} onChange={() => toggleId(row.id)} />
                    </td>
                    <td>
                      <div className="font-semibold text-slate-900 dark:text-white">{row.name}</div>
                      <div className="text-[11px] font-mono text-slate-500">{row.subdomain}</div>
                    </td>
                    <td className="text-xs">{row.email || '—'}</td>
                    <td><StatusBadge tone="neutral">{row.vertical}</StatusBadge></td>
                    <td>
                      <StatusBadge tone={isQa ? 'amber' : 'emerald'}>
                        {isQa ? 'QA Test Candidate' : 'Customer / Standard'}
                      </StatusBadge>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      <ConfirmDialog
        open={confirmOpen}
        title="Confirm Obsolete QA Cleanup"
        description={`A full backup snapshot will be written first, then ${selectedIds.length} selected account(s) and their workspaces will be permanently deleted.`}
        confirmLabel={busy ? 'Cleaning...' : 'Backup & Delete Selected'}
        onConfirm={handleCleanup}
        onCancel={() => setConfirmOpen(false)}
      />
    </div>
  );
}
