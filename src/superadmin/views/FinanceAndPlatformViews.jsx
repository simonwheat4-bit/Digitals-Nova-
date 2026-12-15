import React, { useState, useEffect } from 'react';
import {
  Sparkles,
  Bot,
  Globe,
  Layers,
  ExternalLink,
  Plus,
  Trash2,
  Receipt,
  CreditCard,
  Webhook,
  Activity,
  Download,
  Upload,
  Crown,
  ShieldAlert,
  CheckCircle2,
  RefreshCw
} from 'lucide-react';
import {
  PageHeader,
  KpiCard,
  DataTable,
  ConfirmDialog,
  StatusBadge
} from '../components/DesignSystem.jsx';

export function NovaBusinessProductView({ saasOverview, onNavigate }) {
  const cm = saasOverview?.commercialMetrics || {};
  return (
    <div className="space-y-5">
      <PageHeader
        category="Business Management · AI SaaS Products"
        title="NOVA AI for Business"
        subtitle="Commercial self-service website chatbot SaaS product — isolated from internal DigitalsNova POS copilot."
        badge={<StatusBadge tone="amber">Controlled Beta</StatusBadge>}
        actions={
          <>
            <a
              href="/nova-ai"
              target="_blank"
              rel="noreferrer"
              className="px-3.5 py-2 rounded-lg text-xs font-semibold dn-ent-btn-secondary inline-flex items-center gap-1.5"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Public Product Page</span>
            </a>
            <a
              href="/nova-ai/studio/"
              target="_blank"
              rel="noreferrer"
              className="px-3.5 py-2 rounded-lg text-xs font-semibold dn-ent-btn-primary inline-flex items-center gap-1.5"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Open SaaS Studio</span>
            </a>
          </>
        }
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <KpiCard label="AI Assistants Created" value={Number(cm.totalAssistants || 0)} icon={Bot} tone="indigo" onClick={() => onNavigate('saas-assistants')} />
        <KpiCard label="Verified Installations" value={Number(cm.verifiedInstallations || 0)} subtext={`${Number(cm.verifiedDomainsCount || 0)} domains`} icon={Globe} tone="emerald" onClick={() => onNavigate('saas-installations')} />
        <KpiCard label="Active Paid Organizations" value={Number(cm.activePaidCustomers || 0)} subtext={`${Number(cm.freeTrialCustomers || 0)} in free trial`} icon={Layers} tone="indigo" onClick={() => onNavigate('saas-subscriptions')} />
        <KpiCard label="Product MRR (USD)" value={`$${Number(cm.mrrUsd || 0).toFixed(2)}`} subtext="Sandbox payments excluded" icon={Receipt} tone="emerald" onClick={() => onNavigate('finance-revenue')} />
      </div>

      <div className="dn-ent-card p-5 grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
        <div className="space-y-1.5">
          <div className="font-bold text-slate-900 dark:text-white">Storage &amp; Crawler Engine</div>
          <p className="text-slate-500 dark:text-slate-400">SQLite isolated tenant namespaces with SSRF, DNS &amp; robot limits.</p>
          <button type="button" onClick={() => onNavigate('saas-overview')} className="text-indigo-600 dark:text-indigo-400 font-semibold hover:underline cursor-pointer">
            Open Commercial Overview →
          </button>
        </div>
        <div className="space-y-1.5">
          <div className="font-bold text-slate-900 dark:text-white">Billing &amp; Checkout Status</div>
          <p className="text-slate-500 dark:text-slate-400">Card auto-billing remains disabled in Controlled Beta; Manual Bank/Wallet verification &amp; Sandbox are active.</p>
          <button type="button" onClick={() => onNavigate('finance-manual-payments')} className="text-indigo-600 dark:text-indigo-400 font-semibold hover:underline cursor-pointer">
            Verify Manual Payments →
          </button>
        </div>
        <div className="space-y-1.5">
          <div className="font-bold text-slate-900 dark:text-white">Embed Distribution</div>
          <p className="text-slate-500 dark:text-slate-400">Universal HTML embed script, WordPress shortcode plugin ZIP, Shopify, Next.js &amp; Webflow guides.</p>
          <button type="button" onClick={() => onNavigate('saas-plans')} className="text-indigo-600 dark:text-indigo-400 font-semibold hover:underline cursor-pointer">
            Configure Product Plans →
          </button>
        </div>
      </div>
    </div>
  );
}

export function OperatingExpensesView({ saasOverview, onRefreshSaas }) {
  const [expenses, setExpenses] = useState([]);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('infrastructure');
  const [amountUsd, setAmountUsd] = useState('');
  const [notes, setNotes] = useState('');
  const [busy, setBusy] = useState(false);
  const [feedback, setFeedback] = useState('');
  const [deleteTarget, setDeleteTarget] = useState(null);

  const loadExpenses = async () => {
    try {
      const tok = localStorage.getItem('dn_nova_auth_token') || '';
      const r = await fetch('/api/nova-saas.php?action=sa_usage_costs', {
        headers: tok ? { Authorization: `Bearer ${tok}` } : {},
        credentials: 'include'
      });
      const d = await r.json();
      if (d?.ok) setExpenses(Array.isArray(d.operatingExpenses) ? d.operatingExpenses : (Array.isArray(d.expenses) ? d.expenses : []));
    } catch {}
  };

  useEffect(() => {
    if (Array.isArray(saasOverview?.expenses) && saasOverview.expenses.length > 0) {
      setExpenses(saasOverview.expenses);
    }
    loadExpenses();
  }, [saasOverview]);

  const cm = saasOverview?.commercialMetrics || {};

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!title.trim() || Number(amountUsd) <= 0) return;
    setBusy(true);
    setFeedback('');
    try {
      const tok = localStorage.getItem('dn_nova_auth_token') || '';
      const r = await fetch('/api/nova-saas.php?action=sa_expense_add', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', ...(tok ? { Authorization: `Bearer ${tok}` } : {}) },
        credentials: 'include',
        body: JSON.stringify({ title: title.trim(), category, amountUsd: Number(amountUsd), notes })
      });
      const d = await r.json();
      if (!r.ok || d.ok === false) throw new Error(d.error || 'Failed to add expense');
      setTitle('');
      setAmountUsd('');
      setNotes('');
      setFeedback('Recorded operating expense cleanly.');
      await loadExpenses();
      if (onRefreshSaas) onRefreshSaas();
    } catch (err) {
      setFeedback(`Error: ${err.message}`);
    } finally {
      setBusy(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setBusy(true);
    try {
      const tok = localStorage.getItem('dn_nova_auth_token') || '';
      await fetch('/api/nova-saas.php?action=sa_expense_delete', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', ...(tok ? { Authorization: `Bearer ${tok}` } : {}) },
        credentials: 'include',
        body: JSON.stringify({ expenseId: deleteTarget.id })
      });
      setDeleteTarget(null);
      await loadExpenses();
      if (onRefreshSaas) onRefreshSaas();
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-5">
      <PageHeader
        category="Finance & Billing"
        title="Operating Expenses & Contribution"
        subtitle="Track actual platform operating expenses (USD) against verified Commercial AI SaaS revenue."
        badge={<StatusBadge tone="neutral">Currency: USD ($)</StatusBadge>}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <KpiCard label="Collected Revenue" value={`$${Number(cm.collectedRevenueUsd || 0).toFixed(2)}`} icon={Receipt} tone="emerald" />
        <KpiCard label="AI Provider Cost" value={`$${Number(cm.aiProviderCostUsd || 0).toFixed(4)}`} icon={Activity} tone="amber" />
        <KpiCard label="Operating Expenses" value={`$${Number(cm.recordedOperatingExpensesUsd || 0).toFixed(2)}`} icon={Receipt} tone="rose" />
        <KpiCard label="Gross Contribution" value={`$${Number(cm.grossContributionUsd || 0).toFixed(2)}`} icon={CheckCircle2} tone="indigo" />
      </div>

      {feedback && (
        <div className="dn-ent-card px-4 py-2.5 text-xs font-medium text-indigo-700 dark:text-indigo-300">
          {feedback}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <form onSubmit={handleAdd} className="lg:col-span-4 dn-ent-card p-5 space-y-3 text-xs h-fit">
          <h2 className="text-sm font-bold text-slate-900 dark:text-white">Record Expense</h2>
          <div>
            <label className="block font-semibold mb-1">Expense Title</label>
            <input required value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. Crawler Worker VPS" className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-semibold mb-1">Category</label>
              <select value={category} onChange={(e) => setCategory(e.target.value)} className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900">
                <option value="infrastructure">Infrastructure</option>
                <option value="ai_credits">AI Credits</option>
                <option value="support">Support</option>
                <option value="marketing">Marketing</option>
              </select>
            </div>
            <div>
              <label className="block font-semibold mb-1">Amount (USD)</label>
              <input required type="number" step="0.01" min="0.01" value={amountUsd} onChange={(e) => setAmountUsd(e.target.value)} placeholder="12.00" className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono" />
            </div>
          </div>
          <div>
            <label className="block font-semibold mb-1">Notes</label>
            <input value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Invoice reference" className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900" />
          </div>
          <button type="submit" disabled={busy} className="w-full py-2.5 rounded-lg text-xs font-semibold dn-ent-btn-primary cursor-pointer inline-flex items-center justify-center gap-1.5">
            <Plus className="w-3.5 h-3.5" />
            <span>{busy ? 'Saving...' : 'Add Expense'}</span>
          </button>
        </form>

        <div className="lg:col-span-8">
          <DataTable
            rows={expenses}
            rowKey={(e) => e.id}
            emptyTitle="No recorded operating expenses"
            emptyDescription="Expenses added here are subtracted cleanly from Commercial USD revenue."
            columns={[
              { key: 'title', header: 'Expense', render: (e) => <span className="font-semibold">{e.title}</span> },
              { key: 'category', header: 'Category', render: (e) => <StatusBadge tone="neutral">{e.category}</StatusBadge> },
              { key: 'amount', header: 'Amount', render: (e) => <span className="font-semibold dn-ent-tabular">${(e.amount_usd !== undefined ? Number(e.amount_usd) : Number(e.amount_cents || 0) / 100).toFixed(2)}</span> },
              { key: 'date', header: 'Recorded', render: (e) => <span className="text-xs text-slate-500 font-mono">{String(e.created_at || e.incurred_at || '').slice(0, 10)}</span> },
              {
                key: 'actions',
                header: '',
                render: (e) => (
                  <button type="button" onClick={() => setDeleteTarget(e)} className="p-1.5 rounded-md dn-ent-btn-secondary cursor-pointer" title="Delete expense">
                    <Trash2 className="w-3.5 h-3.5 text-rose-500" />
                  </button>
                )
              }
            ]}
          />
        </div>
      </div>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        busy={busy}
        title="Delete Operating Expense"
        message={`Remove "${deleteTarget?.title || ''}" from operating expenses?`}
        confirmLabel="Delete"
      />
    </div>
  );
}

export function PaymentGatewayView({
  paymentSettings,
  setPaymentSettings,
  onSavePaymentSettings,
  savingPayment,
  notice
}) {
  const [showSecret, setShowSecret] = useState(false);

  const customMethods = paymentSettings?.localAccounts?.customMethods || [];

  return (
    <div className="space-y-5">
      <PageHeader
        category="Finance & Billing"
        title="Payment Gateway & Transfer Accounts"
        subtitle="Configure POS/HMS card processing and local bank / wallet payment destinations."
        badge={<StatusBadge tone="amber">Commercial Card Checkout: Controlled Beta Disabled</StatusBadge>}
      />

      {notice && (
        <div className="dn-ent-card px-4 py-2.5 text-xs font-medium text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800">
          {notice}
        </div>
      )}

      <form onSubmit={onSavePaymentSettings} className="space-y-5">
        <div className="dn-ent-card p-5 space-y-4 text-xs">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <CreditCard className="w-4 h-4 text-indigo-600" />
                <span>Card Gateway (POS/HMS Licensing)</span>
              </h2>
              <p className="text-slate-500 dark:text-slate-400 mt-0.5">
                Commercial NOVA AI SaaS live card collection stays off until merchant eligibility is confirmed.
              </p>
            </div>
            <select
              value={paymentSettings?.cardGateway?.mode || 'TEST'}
              onChange={(e) => setPaymentSettings({ ...paymentSettings, cardGateway: { ...paymentSettings.cardGateway, mode: e.target.value } })}
              className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-semibold"
            >
              <option value="TEST">TEST / SANDBOX</option>
              <option value="LIVE">LIVE</option>
            </select>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div>
              <label className="block font-semibold mb-1">Publishable Key</label>
              <input value={paymentSettings?.cardGateway?.publishableKey || ''} onChange={(e) => setPaymentSettings({ ...paymentSettings, cardGateway: { ...paymentSettings.cardGateway, publishableKey: e.target.value } })} className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono" />
            </div>
            <div>
              <label className="block font-semibold mb-1">Secret Key</label>
              <div className="flex gap-2">
                <input type={showSecret ? 'text' : 'password'} value={paymentSettings?.cardGateway?.secretKey || ''} onChange={(e) => setPaymentSettings({ ...paymentSettings, cardGateway: { ...paymentSettings.cardGateway, secretKey: e.target.value } })} className="flex-1 px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono" />
                <button type="button" onClick={() => setShowSecret((s) => !s)} className="px-3 rounded-lg dn-ent-btn-secondary cursor-pointer">
                  {showSecret ? 'Hide' : 'Show'}
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="dn-ent-card p-5 space-y-4 text-xs">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-sm font-bold text-slate-900 dark:text-white">Local Transfer &amp; Manual Verification Accounts</h2>
              <p className="text-slate-500 dark:text-slate-400">Displayed to clients submitting manual payment proofs.</p>
            </div>
            <button
              type="button"
              onClick={() =>
                setPaymentSettings((prev) => ({
                  ...prev,
                  localAccounts: {
                    ...prev.localAccounts,
                    customMethods: [...(prev?.localAccounts?.customMethods || []), { id: `pm_${Date.now()}`, name: '', title: '', number: '', iban: '', note: '' }]
                  }
                }))
              }
              className="px-3 py-1.5 rounded-lg dn-ent-btn-secondary font-semibold cursor-pointer inline-flex items-center gap-1"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Method</span>
            </button>
          </div>

          <div className="space-y-3">
            {customMethods.map((m) => (
              <div key={m.id} className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 grid grid-cols-1 sm:grid-cols-5 gap-2 items-end">
                <div>
                  <label className="block text-[11px] font-medium mb-1">Bank / Wallet</label>
                  <input value={m.name || ''} onChange={(e) => setPaymentSettings((p) => ({ ...p, localAccounts: { ...p.localAccounts, customMethods: p.localAccounts.customMethods.map((x) => x.id === m.id ? { ...x, name: e.target.value } : x) } }))} className="w-full px-2.5 py-1.5 rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900" />
                </div>
                <div>
                  <label className="block text-[11px] font-medium mb-1">Account Title</label>
                  <input value={m.title || ''} onChange={(e) => setPaymentSettings((p) => ({ ...p, localAccounts: { ...p.localAccounts, customMethods: p.localAccounts.customMethods.map((x) => x.id === m.id ? { ...x, title: e.target.value } : x) } }))} className="w-full px-2.5 py-1.5 rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900" />
                </div>
                <div>
                  <label className="block text-[11px] font-medium mb-1">Account / Wallet #</label>
                  <input value={m.number || ''} onChange={(e) => setPaymentSettings((p) => ({ ...p, localAccounts: { ...p.localAccounts, customMethods: p.localAccounts.customMethods.map((x) => x.id === m.id ? { ...x, number: e.target.value } : x) } }))} className="w-full px-2.5 py-1.5 rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono" />
                </div>
                <div>
                  <label className="block text-[11px] font-medium mb-1">IBAN / Note</label>
                  <input value={m.iban || m.note || ''} onChange={(e) => setPaymentSettings((p) => ({ ...p, localAccounts: { ...p.localAccounts, customMethods: p.localAccounts.customMethods.map((x) => x.id === m.id ? { ...x, iban: e.target.value } : x) } }))} className="w-full px-2.5 py-1.5 rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono" />
                </div>
                <button
                  type="button"
                  onClick={() => setPaymentSettings((p) => ({ ...p, localAccounts: { ...p.localAccounts, customMethods: p.localAccounts.customMethods.filter((x) => x.id !== m.id) } }))}
                  className="px-2.5 py-1.5 rounded-md dn-ent-btn-secondary text-rose-600 cursor-pointer justify-self-start sm:justify-self-end"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>

          <div className="flex justify-end">
            <button type="submit" disabled={savingPayment} className="px-5 py-2 rounded-lg text-xs font-semibold dn-ent-btn-primary cursor-pointer disabled:opacity-50">
              {savingPayment ? 'Saving...' : 'Save Payment Gateway Settings'}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}

export function WebhooksAndCronView({ safeCronLogs = [], onTriggerMidnightCron }) {
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState('');

  return (
    <div className="space-y-5">
      <PageHeader
        category="Platform Management"
        title="Webhooks &amp; Scheduled Cron Jobs"
        subtitle="Midnight auto-lockout cron engine, subscription grace transitions and runtime job history."
        actions={
          onTriggerMidnightCron && (
            <button
              type="button"
              disabled={busy}
              onClick={async () => {
                setBusy(true);
                setMsg('');
                try {
                  await onTriggerMidnightCron();
                  setMsg('Midnight subscription cycle cron executed cleanly.');
                } catch (err) {
                  setMsg(`Error: ${err.message}`);
                } finally {
                  setBusy(false);
                }
              }}
              className="px-3.5 py-2 rounded-lg text-xs font-semibold dn-ent-btn-primary cursor-pointer inline-flex items-center gap-1.5"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${busy ? 'animate-spin' : ''}`} />
              <span>Run Midnight Cron Now</span>
            </button>
          )
        }
      />

      {msg && <div className="dn-ent-card px-4 py-2.5 text-xs font-medium text-indigo-700 dark:text-indigo-300">{msg}</div>}

      <div className="dn-ent-card p-5 flex items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-3">
          <span className="w-9 h-9 rounded-lg bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 flex items-center justify-center">
            <Webhook className="w-4 h-4" />
          </span>
          <div>
            <div className="font-bold text-slate-900 dark:text-white">HMAC &amp; Sync Webhook Endpoints</div>
            <div className="text-slate-500 dark:text-slate-400">Signed commercial webhooks (`/api/nova-saas.php?action=billing_webhook`) &amp; POS lifecycle hooks active.</div>
          </div>
        </div>
        <StatusBadge tone="emerald">Listening</StatusBadge>
      </div>

      <DataTable
        rows={safeCronLogs}
        rowKey={(l, i) => l.id || i}
        emptyTitle="No cron runs logged in this session"
        emptyDescription="Trigger the midnight cron above to audit billing cycle transitions and grace-period checks."
        columns={[
          { key: 'time', header: 'Timestamp', render: (l) => <span className="font-mono text-xs">{String(l.timestamp || l.createdAt || '').slice(0, 19).replace('T', ' ')}</span> },
          { key: 'type', header: 'Job', render: (l) => <StatusBadge tone="indigo">{l.type || 'CRON'}</StatusBadge> },
          { key: 'msg', header: 'Execution Detail', render: (l) => <span className="text-xs text-slate-700 dark:text-slate-300">{l.message || l.details || JSON.stringify(l)}</span> }
        ]}
      />
    </div>
  );
}

export function SystemSettingsView({
  platformBrand,
  onSavePlatformBrand,
  remoteConfig,
  onSaveRemoteConfig,
  onOpenInstallModal
}) {
  const [brandName, setBrandName] = useState(platformBrand?.name || 'DigitalsNova');
  const [logoUrl, setLogoUrl] = useState(platformBrand?.logoUrl || '/assets/logo.png');
  const [rcDraft, setRcDraft] = useState({
    globalNoticeActive: false,
    globalNotice: '',
    globalNoticeType: 'INFO',
    maintenanceMode: false,
    maintenanceMessage: 'Scheduled system maintenance in progress. Offline POS records remain safe.',
    ...(remoteConfig || {})
  });
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState('');

  useEffect(() => {
    if (remoteConfig && typeof remoteConfig === 'object') {
      setRcDraft((p) => ({ ...p, ...remoteConfig }));
    }
  }, [remoteConfig]);

  const handleSaveBrand = async (e) => {
    e.preventDefault();
    if (!onSavePlatformBrand) return;
    setBusy(true);
    try {
      await onSavePlatformBrand({ ...(platformBrand || {}), name: brandName, logoUrl });
      setNotice('Platform branding saved cleanly.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-5">
      <PageHeader
        category="Platform Management"
        title="System Settings"
        subtitle="Platform brand identity, broadcast banners, maintenance lock, Master HQ license and PWA installation."
        actions={
          onOpenInstallModal && (
            <button
              type="button"
              onClick={onOpenInstallModal}
              className="px-3.5 py-2 rounded-lg text-xs font-semibold dn-ent-btn-primary cursor-pointer inline-flex items-center gap-1.5"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Install Desktop / Mobile App</span>
            </button>
          )
        }
      />

      {notice && <div className="dn-ent-card px-4 py-2.5 text-xs font-medium text-emerald-700 dark:text-emerald-300">{notice}</div>}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Platform Branding */}
        <form onSubmit={handleSaveBrand} className="dn-ent-card p-5 space-y-4 text-xs">
          <h2 className="text-sm font-bold text-slate-900 dark:text-white">Platform Branding &amp; Logo</h2>
          <div>
            <label className="block font-semibold mb-1">Platform Display Name</label>
            <input value={brandName} onChange={(e) => setBrandName(e.target.value)} className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900" />
          </div>
          <div>
            <label className="block font-semibold mb-1">Official Logo URL / Data URI</label>
            <div className="flex gap-2 items-center">
              <input value={logoUrl} onChange={(e) => setLogoUrl(e.target.value)} className="flex-1 px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono" />
              <label className="px-3 py-2 rounded-lg dn-ent-btn-secondary cursor-pointer inline-flex items-center gap-1 font-semibold">
                <Upload className="w-3.5 h-3.5" />
                <span>Upload</span>
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => {
                    const f = e.target.files?.[0];
                    if (!f) return;
                    const reader = new FileReader();
                    reader.onload = (ev) => typeof ev.target?.result === 'string' && setLogoUrl(ev.target.result);
                    reader.readAsDataURL(f);
                  }}
                />
              </label>
            </div>
          </div>
          <button type="submit" disabled={busy} className="px-4 py-2 rounded-lg dn-ent-btn-primary font-semibold cursor-pointer">
            Save Platform Identity
          </button>
        </form>

        {/* Remote Config & Maintenance */}
        <div className="dn-ent-card p-5 space-y-4 text-xs">
          <h2 className="text-sm font-bold text-slate-900 dark:text-white">Remote Portal Broadcast &amp; Maintenance</h2>
          <label className="flex items-center gap-2 cursor-pointer font-semibold">
            <input type="checkbox" checked={Boolean(rcDraft.globalNoticeActive)} onChange={(e) => setRcDraft({ ...rcDraft, globalNoticeActive: e.target.checked })} />
            <span>Broadcast announcement inside client POS &amp; Admin portals</span>
          </label>
          <input value={rcDraft.globalNotice || ''} onChange={(e) => setRcDraft({ ...rcDraft, globalNotice: e.target.value })} placeholder="Client broadcast message..." className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900" />
          <label className="flex items-center gap-2 cursor-pointer font-semibold text-rose-600 dark:text-rose-400">
            <input type="checkbox" checked={Boolean(rcDraft.maintenanceMode)} onChange={(e) => setRcDraft({ ...rcDraft, maintenanceMode: e.target.checked })} />
            <span className="inline-flex items-center gap-1"><ShieldAlert className="w-3.5 h-3.5" /> Enable Scheduled Maintenance Lock (non-SuperAdmin)</span>
          </label>
          {onSaveRemoteConfig && (
            <button
              type="button"
              disabled={busy}
              onClick={async () => {
                setBusy(true);
                try {
                  await onSaveRemoteConfig({ ...rcDraft, pushUpdate: false });
                  setNotice('Remote portal configuration synced cleanly.');
                } finally {
                  setBusy(false);
                }
              }}
              className="px-4 py-2 rounded-lg dn-ent-btn-primary font-semibold cursor-pointer"
            >
              Sync Remote Config
            </button>
          )}
        </div>
      </div>

      {/* Master License Summary & PWA Architecture Card */}
      <div className="dn-ent-card p-5 flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-3">
          <Crown className="w-5 h-5 text-indigo-600" />
          <div>
            <div className="font-bold text-slate-900 dark:text-white">DigitalsNova Master Platform License &amp; Offline Sync</div>
            <div className="text-slate-500 dark:text-slate-400">Controlled Beta Commercial SaaS mode · IndexedDB offline queue active.</div>
          </div>
        </div>
        <StatusBadge tone="emerald">Lifetime Master License Active</StatusBadge>
      </div>
    </div>
  );
}
