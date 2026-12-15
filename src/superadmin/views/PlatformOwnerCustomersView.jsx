import React, { useState, useEffect, useMemo } from 'react';
import {
  Users,
  UserPlus,
  KeyRound,
  Lock,
  Unlock,
  Mail,
  Shield,
  Copy,
  Download,
  RefreshCw,
  LogOut,
  Eye,
  CheckCircle2,
  ExternalLink
} from 'lucide-react';
import {
  PageHeader,
  KpiCard,
  FilterBar,
  DataTable,
  DetailDrawer,
  ConfirmDialog,
  StatusBadge
} from '../components/DesignSystem.jsx';
import { saasApi, copyText } from '../saasApi.js';

const ACCOUNT_FILTERS = [
  { id: 'ALL', label: 'All Types' },
  { id: 'paid', label: 'Paid' },
  { id: 'complimentary', label: 'Complimentary' },
  { id: 'trial', label: 'Trial' },
  { id: 'partner', label: 'Partner' },
  { id: 'demo', label: 'Demo' }
];

const ACCESS_TYPES = [
  { id: 'complimentary_monthly', label: 'Complimentary Monthly Access ($0)' },
  { id: 'complimentary_annual', label: 'Complimentary Yearly Access ($0)' },
  { id: 'complimentary_lifetime', label: 'Complimentary Lifetime Access ($0)' },
  { id: 'free_trial', label: 'Free Trial (14 Days)' },
  { id: 'paid_manual', label: 'Paid Manual Subscription' },
  { id: 'custom_priced', label: 'Custom-Priced Subscription' },
  { id: 'partner', label: 'Partner Subscription' },
  { id: 'demo', label: 'Demo Access' },
  { id: 'internal', label: 'Internal Company Access' },
  { id: 'enterprise', label: 'Enterprise Subscription' }
];

export function CustomerManagementView({ saasOverview, onRefreshSaas, onNavigate }) {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('ALL');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [page, setPage] = useState(1);
  const [inspectedOrgId, setInspectedOrgId] = useState(null);
  const [detail, setDetail] = useState(null);
  const [busy, setBusy] = useState(false);
  const [feedback, setFeedback] = useState('');
  const [oneTimeCreds, setOneTimeCreds] = useState(null);
  const [inviteInfo, setInviteInfo] = useState(null);
  const [supportLaunch, setSupportLaunch] = useState(null);
  const [confirmAction, setConfirmAction] = useState(null);

  const loadCustomers = async () => {
    setLoading(true);
    const r = await saasApi('sa_customers_list');
    if (r?.ok && Array.isArray(r.customers)) setCustomers(r.customers);
    setLoading(false);
  };

  useEffect(() => {
    loadCustomers();
  }, []);

  const openInspector = async (orgId) => {
    setInspectedOrgId(orgId);
    setDetail(null);
    setOneTimeCreds(null);
    setInviteInfo(null);
    setSupportLaunch(null);
    const r = await saasApi('sa_customer_detail', { params: { organizationId: orgId } });
    if (r?.ok) setDetail(r);
  };

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return customers.filter((c) => {
      const acc = String(c.accountType || c.account_type || 'trial').toLowerCase();
      if (typeFilter !== 'ALL' && acc !== typeFilter) return false;
      if (statusFilter !== 'ALL' && String(c.status || 'active').toLowerCase() !== statusFilter) return false;
      if (q) {
        const hay = `${c.id} ${c.name} ${c.ownerName} ${c.username} ${c.ownerEmail} ${c.primary_domain} ${c.detected_industry} ${c.phone} ${c.country}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [customers, typeFilter, statusFilter, search]);

  const executeConfirmedAction = async () => {
    if (!confirmAction) return;
    setBusy(true);
    setFeedback('');
    try {
      const { kind, org } = confirmAction;
      if (kind === 'reset_password') {
        const r = await saasApi('sa_customer_reset_password', { method: 'POST', body: { organizationId: org.id } });
        if (!r.ok) throw new Error(r.error || 'Failed');
        setOneTimeCreds(r);
        setFeedback(`One-time temporary password generated and active sessions revoked for ${r.email}.`);
      } else if (kind === 'revoke_sessions') {
        const r = await saasApi('sa_customer_revoke_sessions', { method: 'POST', body: { organizationId: org.id } });
        if (!r.ok) throw new Error(r.error || 'Failed');
        setFeedback(`Revoked active sessions (${r.revokedUsers || 1} user).`);
      } else if (kind === 'toggle_lock') {
        const nextLock = !org.userLocked;
        const r = await saasApi('sa_customer_update', { method: 'POST', body: { organizationId: org.id, locked: nextLock, status: nextLock ? 'suspended' : 'active' } });
        if (!r.ok) throw new Error(r.error || 'Failed');
        setFeedback(nextLock ? 'Customer account locked.' : 'Customer account unlocked.');
      } else if (kind === 'send_invite') {
        const r = await saasApi('sa_customer_send_invite', { method: 'POST', body: { organizationId: org.id, validDays: 7 } });
        if (!r.ok) throw new Error(r.error || 'Failed');
        setInviteInfo(r);
        setFeedback(`Expiring account invitation generated for ${r.email}.`);
      }
      await loadCustomers();
      if (inspectedOrgId) await openInspector(inspectedOrgId);
      if (onRefreshSaas) onRefreshSaas();
    } catch (err) {
      setFeedback(`Error: ${err.message}`);
    } finally {
      setBusy(false);
      setConfirmAction(null);
    }
  };

  const handleEnterSupportMode = async (orgId) => {
    setBusy(true);
    try {
      const r = await saasApi('sa_support_enter', {
        method: 'POST',
        body: { organizationId: orgId, reason: 'Platform Owner workspace inspection', readOnly: true, durationMinutes: 30 }
      });
      if (!r.ok) throw new Error(r.error || 'Could not launch support session');
      setSupportLaunch(r);
      setFeedback(`Support mode session started for ${r.organizationName} (Read-Only, expires in 30 mins).`);
    } catch (err) {
      setFeedback(`Error: ${err.message}`);
    } finally {
      setBusy(false);
    }
  };

  const cm = saasOverview?.commercialMetrics || {};
  const compCount = customers.filter((c) => c.isComplimentary || c.account_type === 'complimentary').length;
  const manualCount = customers.filter((c) => c.registration_source === 'manual_super_admin').length;

  return (
    <div className="space-y-5">
      <PageHeader
        category="Business Management · Platform Owner"
        title="Customer Management"
        subtitle="Complete directory of registered, manually created, complimentary, partner, demo and paid NOVA AI customers."
        badge={<StatusBadge tone="indigo">{customers.length} Organizations</StatusBadge>}
        actions={
          <>
            <a
              href="/api/nova-saas.php?action=sa_export_csv&type=customers"
              className="px-3.5 py-2 rounded-lg text-xs font-semibold dn-ent-btn-secondary inline-flex items-center gap-1.5"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export CSV</span>
            </a>
            <button
              type="button"
              onClick={() => onNavigate('saas-create-customer')}
              className="px-3.5 py-2 rounded-lg text-xs font-semibold dn-ent-btn-primary cursor-pointer inline-flex items-center gap-1.5"
            >
              <UserPlus className="w-3.5 h-3.5" />
              <span>Create Customer</span>
            </button>
          </>
        }
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <KpiCard label="Total Customers" value={customers.length} subtext={`${manualCount} manual · ${customers.length - manualCount} self-reg`} icon={Users} tone="indigo" />
        <KpiCard label="Active Paid Customers" value={Number(cm.activePaidCustomers || 0)} subtext="Excludes free & sandbox" icon={CheckCircle2} tone="emerald" />
        <KpiCard label="Complimentary / Lifetime" value={compCount} subtext="$0 paid revenue contribution" icon={KeyRound} tone="amber" />
        <KpiCard label="Free Trials" value={Number(cm.freeTrialCustomers || 0)} subtext="14-day sandbox workspaces" icon={RefreshCw} tone="slate" />
      </div>

      {feedback && (
        <div className="dn-ent-card px-4 py-2.5 text-xs font-medium text-indigo-700 dark:text-indigo-200 border-indigo-200 dark:border-indigo-800 flex items-center justify-between">
          <span>{feedback}</span>
          <button type="button" onClick={() => setFeedback('')} className="text-slate-500 hover:text-slate-900 dark:text-slate-300">×</button>
        </div>
      )}

      <FilterBar
        search={search}
        onSearchChange={(v) => { setSearch(v); setPage(1); }}
        searchPlaceholder="Search ID, name, business, username, email, domain, country..."
        filters={
          <div className="flex flex-wrap items-center gap-1.5">
            {ACCOUNT_FILTERS.map((af) => (
              <button
                key={af.id}
                type="button"
                onClick={() => { setTypeFilter(af.id); setPage(1); }}
                className={`px-2.5 py-1.5 rounded-lg text-xs font-medium cursor-pointer ${
                  typeFilter === af.id
                    ? 'bg-[#5145E5] text-white'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                {af.label}
              </button>
            ))}
            <select
              value={statusFilter}
              onChange={(e) => { setStatusFilter(e.target.value); setPage(1); }}
              className="px-2.5 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-medium text-slate-700 dark:text-slate-200"
            >
              <option value="ALL">All Statuses</option>
              <option value="active">Active</option>
              <option value="suspended">Suspended</option>
            </select>
          </div>
        }
      />

      <DataTable
        rows={filtered}
        page={page}
        pageSize={10}
        onPageChange={setPage}
        rowKey={(c) => c.id}
        emptyTitle={loading ? 'Loading registered customers...' : 'No customers match current filter'}
        emptyDescription="Self-registered businesses and manually provisioned accounts appear here."
        columns={[
          {
            key: 'identity',
            header: 'Customer / Business',
            render: (c) => (
              <div className="min-w-[190px]">
                <div className="font-semibold text-slate-900 dark:text-slate-50">{c.name}</div>
                <div className="text-[11px] text-slate-700 dark:text-slate-200">{c.ownerName || '—'} · @{c.username || 'user'}</div>
                <div className="text-[10px] font-mono text-slate-600 dark:text-slate-400">{c.id} · {c.ownerEmail}</div>
              </div>
            )
          },
          {
            key: 'domain',
            header: 'Website & Industry',
            render: (c) => (
              <div className="text-xs min-w-[140px]">
                <div className="font-medium text-slate-900 dark:text-slate-100">{c.primary_domain || 'Pending URL'}</div>
                <div className="text-[11px] text-slate-600 dark:text-slate-300">{c.detected_industry || 'Not scanned'}</div>
                <div className="text-[10px] text-slate-600 dark:text-slate-400">{[c.phone, c.country].filter(Boolean).join(' · ') || 'No phone/country'}</div>
              </div>
            )
          },
          {
            key: 'source',
            header: 'Source & Access',
            render: (c) => (
              <div className="space-y-1">
                <StatusBadge tone={c.isComplimentary ? 'amber' : (c.account_type === 'paid' ? 'emerald' : 'indigo')}>
                  {(c.accessType || c.account_type || 'trial').replace(/_/g, ' ')}
                </StatusBadge>
                <div className="text-[10px] text-slate-600 dark:text-slate-300">
                  {c.registration_source === 'manual_super_admin' ? 'Manual Admin' : 'Self-Registered'} · {c.emailVerified ? 'Email Verified' : 'Unverified'}
                </div>
              </div>
            )
          },
          {
            key: 'subscription',
            header: 'Plan & Expiry',
            render: (c) => (
              <div className="text-xs">
                <div className="font-semibold text-slate-900 dark:text-slate-50 uppercase">{c.plan_id || 'trial'}</div>
                <div className="text-[11px] text-slate-600 dark:text-slate-300">
                  {c.isLifetime ? 'Lifetime Validity' : (String(c.periodEnd || '').slice(0, 10) || '—')}
                </div>
              </div>
            )
          },
          {
            key: 'usage',
            header: 'Bots / Usage',
            render: (c) => (
              <div className="text-xs dn-ent-tabular">
                <div className="font-medium text-slate-900 dark:text-slate-100">{c.assistantsCount || 0} bots · {c.installationsCount || 0} installs</div>
                <div className="text-[11px] text-slate-600 dark:text-slate-300">{c.monthlyMessages || 0} / {c.msgLimit || 50} msgs</div>
                <div className="text-[10px] text-slate-600 dark:text-slate-400">Paid: ${Number(c.verifiedPaidUsd || 0).toFixed(2)}</div>
              </div>
            )
          },
          {
            key: 'status',
            header: 'Status / Login',
            render: (c) => (
              <div className="space-y-1">
                <StatusBadge tone={c.status === 'suspended' || c.userLocked ? 'rose' : 'emerald'}>
                  {c.userLocked ? 'LOCKED' : String(c.status || 'active').toUpperCase()}
                </StatusBadge>
                <div className="text-[10px] text-slate-600 dark:text-slate-400">
                  {c.lastLoginAt ? `Login ${String(c.lastLoginAt).slice(0, 10)}` : `Reg ${String(c.created_at || '').slice(0, 10)}`}
                </div>
              </div>
            )
          },
          {
            key: 'actions',
            header: 'Actions',
            render: (c) => (
              <button
                type="button"
                onClick={() => openInspector(c.id)}
                className="px-2.5 py-1.5 rounded-md dn-ent-btn-secondary text-xs font-semibold cursor-pointer inline-flex items-center gap-1"
              >
                <Eye className="w-3.5 h-3.5" />
                <span>Manage</span>
              </button>
            )
          }
        ]}
      />

      <DetailDrawer
        open={Boolean(inspectedOrgId)}
        onClose={() => setInspectedOrgId(null)}
        title={detail?.organization?.name || 'Customer Account'}
        subtitle={detail?.users?.[0] ? `${detail.users[0].name} (@${detail.users[0].username || 'user'}) · ${detail.users[0].email}` : 'Loading details...'}
        footer={
          detail && (
            <button
              type="button"
              disabled={busy}
              onClick={() => handleEnterSupportMode(detail.organization.id)}
              className="px-3.5 py-2 rounded-lg text-xs font-semibold dn-ent-btn-primary cursor-pointer inline-flex items-center gap-1.5"
            >
              <Shield className="w-3.5 h-3.5" />
              <span>Enter Read-Only Support Studio</span>
            </button>
          )
        }
      >
        {detail && (
          <div className="space-y-4 text-xs">
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => setConfirmAction({ kind: 'reset_password', org: detail.organization, title: 'Reset Customer Password', msg: 'Generate a cryptographically random temporary password (displayed once) and require password change on next login? Existing sessions will be revoked immediately.' })}
                className="p-2.5 rounded-lg dn-ent-btn-secondary font-semibold cursor-pointer flex items-center gap-2"
              >
                <KeyRound className="w-3.5 h-3.5 text-indigo-600" />
                <span>Reset Password</span>
              </button>
              <button
                type="button"
                onClick={() => setConfirmAction({ kind: 'send_invite', org: detail.organization, title: 'Generate Account Invitation', msg: 'Create a single-use expiring activation link (valid 7 days) so this customer can set their own password securely?' })}
                className="p-2.5 rounded-lg dn-ent-btn-secondary font-semibold cursor-pointer flex items-center gap-2"
              >
                <Mail className="w-3.5 h-3.5 text-indigo-600" />
                <span>Send Invite Link</span>
              </button>
              <button
                type="button"
                onClick={() => setConfirmAction({ kind: 'revoke_sessions', org: detail.organization, title: 'Revoke Active Sessions', msg: 'Invalidate all active JWT sessions for all users in this customer workspace?' })}
                className="p-2.5 rounded-lg dn-ent-btn-secondary font-semibold cursor-pointer flex items-center gap-2"
              >
                <LogOut className="w-3.5 h-3.5 text-amber-600" />
                <span>Revoke Sessions</span>
              </button>
              <button
                type="button"
                onClick={() => setConfirmAction({
                  kind: 'toggle_lock',
                  org: { ...detail.organization, userLocked: detail.users?.[0]?.locked },
                  title: detail.users?.[0]?.locked ? 'Unlock Account' : 'Lock Customer Account',
                  msg: detail.users?.[0]?.locked ? 'Restore customer login and workspace access?' : 'Immediately block customer login and suspend this workspace?'
                })}
                className="p-2.5 rounded-lg dn-ent-btn-secondary font-semibold cursor-pointer flex items-center gap-2"
              >
                {detail.users?.[0]?.locked ? <Unlock className="w-3.5 h-3.5 text-emerald-600" /> : <Lock className="w-3.5 h-3.5 text-rose-600" />}
                <span>{detail.users?.[0]?.locked ? 'Unlock Account' : 'Lock / Suspend'}</span>
              </button>
            </div>

            {oneTimeCreds && (
              <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-300 dark:border-amber-700 space-y-1.5">
                <div className="font-bold text-amber-900 dark:text-amber-200">One-Time Temporary Credentials (Shown Once — Not Stored in Plaintext)</div>
                <div className="font-mono text-slate-900 dark:text-white">Username/Email: {oneTimeCreds.email}</div>
                <div className="font-mono text-slate-900 dark:text-white">Temp Password: <strong>{oneTimeCreds.oneTimeTempPassword}</strong></div>
                <button type="button" onClick={() => copyText(`Studio: ${location.origin}/nova-ai/studio/\nLogin: ${oneTimeCreds.email}\nTemp Password: ${oneTimeCreds.oneTimeTempPassword}`)} className="px-2.5 py-1 rounded bg-amber-600 text-white font-semibold cursor-pointer inline-flex items-center gap-1">
                  <Copy className="w-3 h-3" /><span>Copy Once</span>
                </button>
              </div>
            )}

            {inviteInfo && (
              <div className="p-3 rounded-xl bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-800 space-y-1.5">
                <div className="font-bold text-indigo-900 dark:text-indigo-200">Single-Use Activation Invitation (Expires {String(inviteInfo.expiresAt).slice(0, 10)})</div>
                <div className="font-mono break-all text-slate-900 dark:text-slate-100">{location.origin}{inviteInfo.inviteUrl}</div>
                <button type="button" onClick={() => copyText(`${location.origin}${inviteInfo.inviteUrl}`)} className="px-2.5 py-1 rounded dn-ent-btn-primary text-xs font-semibold cursor-pointer inline-flex items-center gap-1">
                  <Copy className="w-3 h-3" /><span>Copy Invitation URL</span>
                </button>
              </div>
            )}

            {supportLaunch && (
              <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 space-y-1.5">
                <div className="font-bold text-emerald-900 dark:text-emerald-200">Audited Support Workspace Ready (Read-Only Default)</div>
                <a href={supportLaunch.studioUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 font-semibold text-indigo-700 dark:text-indigo-300 underline">
                  <span>Open Customer NOVA Studio in New Tab</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            )}

            <div className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 space-y-1.5">
              <div className="font-bold text-slate-900 dark:text-slate-50">Subscription &amp; Entitlements</div>
              <div className="text-slate-700 dark:text-slate-300">Plan: <strong className="uppercase">{detail.subscription?.plan_id}</strong> · Mode: <strong>{detail.subscription?.access_type || detail.subscription?.mode}</strong></div>
              <div className="text-slate-700 dark:text-slate-300">Messages Used: <strong>{detail.usageMonth?.messages || 0} / {detail.subscription?.msg_limit || 50}</strong> · Spend Cap: <strong>${detail.subscription?.spend_cap_usd ?? 25}</strong></div>
              <div className="text-slate-700 dark:text-slate-300">Assistants ({detail.assistants?.length || 0} / {detail.subscription?.bot_limit || 1}): {(detail.assistants || []).map((a) => a.name).join(', ') || 'None yet'}</div>
            </div>

            <div className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 space-y-1.5">
              <div className="font-bold text-slate-900 dark:text-slate-50">Customer Account Delivery Summary</div>
              <button
                type="button"
                onClick={() => {
                  const s = detail.subscription || {};
                  const u = detail.users?.[0] || {};
                  const a = detail.assistants?.[0];
                  const txt = [
                    `Business: ${detail.organization.name}`,
                    `Username: ${u.username || ''}`,
                    `Email: ${u.email || ''}`,
                    `Studio Login URL: ${location.origin}/nova-ai/studio/`,
                    `Plan: ${s.plan_id} (${s.access_type || s.mode})`,
                    `Validity: ${s.is_lifetime ? 'Lifetime' : String(s.current_period_end || '').slice(0, 10)}`,
                    `Limits: ${s.bot_limit} assistants, ${s.msg_limit} msgs/mo, $${s.spend_cap_usd ?? 25} AI spend cap`,
                    `Assistant: ${a?.name || 'Not created yet'}`,
                    a?.widget_id ? `Embed Snippet: <script src="https://digitalsnova.com/nova/embed.js" data-widget-id="${a.widget_id}" async></script>` : ''
                  ].filter(Boolean).join('\n');
                  copyText(txt);
                  setFeedback('Onboarding summary copied (credentials excluded cleanly).');
                }}
                className="px-3 py-1.5 rounded-lg dn-ent-btn-secondary font-semibold cursor-pointer inline-flex items-center gap-1.5"
              >
                <Copy className="w-3.5 h-3.5" />
                <span>Copy Onboarding Summary (No Secrets)</span>
              </button>
            </div>
          </div>
        )}
      </DetailDrawer>

      <ConfirmDialog
        open={Boolean(confirmAction)}
        onClose={() => setConfirmAction(null)}
        onConfirm={executeConfirmedAction}
        busy={busy}
        title={confirmAction?.title || 'Confirm Action'}
        message={confirmAction?.msg || ''}
        confirmLabel="Proceed"
        tone="indigo"
      />
    </div>
  );
}

export function CreateCustomerView({ saasOverview, onRefreshSaas, onNavigate }) {
  const plans = Object.values(saasOverview?.saasSettings?.plans || {
    trial: { id: 'trial', name: 'Free Trial' },
    starter: { id: 'starter', name: 'Starter' },
    pro: { id: 'pro', name: 'Professional' },
    business: { id: 'business', name: 'Business' }
  });
  const [form, setForm] = useState({
    customerName: '',
    businessName: '',
    username: '',
    email: '',
    phone: '',
    websiteUrl: '',
    country: 'Pakistan',
    planId: 'business',
    accessType: 'complimentary_monthly',
    durationDays: 365,
    isLifetime: false,
    monthlyMessages: 15000,
    maxAssistants: 5,
    maxCrawlPages: 500,
    tokenLimit: 2000000,
    spendCapUsd: 25,
    dailyLimit: 500,
    accountStatus: 'active',
    credentialMode: 'temp_password',
    createInitialAssistant: true,
    assistantName: ''
  });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [createdResult, setCreatedResult] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError('');
    setCreatedResult(null);
    try {
      const r = await saasApi('sa_customer_create', { method: 'POST', body: form });
      if (!r.ok) throw new Error(r.error || 'Failed to create customer');
      setCreatedResult(r);
      if (onRefreshSaas) onRefreshSaas();
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-5">
      <PageHeader
        category="Business Management · Onboarding"
        title="Create Customer Account"
        subtitle="Provision a client organization, assign complimentary or custom access, generate secure credentials and create their initial assistant."
        actions={
          <button
            type="button"
            onClick={() => onNavigate('saas-customers')}
            className="px-3.5 py-2 rounded-lg text-xs font-semibold dn-ent-btn-secondary cursor-pointer"
          >
            Back to Customer Directory
          </button>
        }
      />

      {error && (
        <div className="dn-ent-card px-4 py-2.5 text-xs font-semibold text-rose-700 dark:text-rose-300 border-rose-200 dark:border-rose-800">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <form onSubmit={handleSubmit} className="lg:col-span-7 dn-ent-card p-5 space-y-4 text-xs">
          <h2 className="dn-ent-heading text-sm font-bold text-slate-900 dark:text-slate-50">1. Customer &amp; Business Details</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block font-semibold mb-1">Customer Full Name *</label>
              <input required value={form.customerName} onChange={(e) => setForm({ ...form, customerName: e.target.value })} placeholder="Ayesha Siddiqui" className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
            </div>
            <div>
              <label className="block font-semibold mb-1">Business Name *</label>
              <input required value={form.businessName} onChange={(e) => setForm({ ...form, businessName: e.target.value })} placeholder="Luxe Atelier" className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
            </div>
            <div>
              <label className="block font-semibold mb-1">Username *</label>
              <input required value={form.username} onChange={(e) => setForm({ ...form, username: e.target.value })} placeholder="luxe_atelier" className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono" />
            </div>
            <div>
              <label className="block font-semibold mb-1">Registered Email *</label>
              <input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="owner@luxeatelier.com" className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
            </div>
            <div>
              <label className="block font-semibold mb-1">Phone Number</label>
              <input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="+92 300 0000000" className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
            </div>
            <div>
              <label className="block font-semibold mb-1">Country</label>
              <input value={form.country} onChange={(e) => setForm({ ...form, country: e.target.value })} placeholder="Pakistan" className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
            </div>
            <div className="sm:col-span-2">
              <label className="block font-semibold mb-1">Website URL</label>
              <input type="url" value={form.websiteUrl} onChange={(e) => setForm({ ...form, websiteUrl: e.target.value })} placeholder="https://example-business.com" className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
            </div>
          </div>

          <h2 className="dn-ent-heading text-sm font-bold text-slate-900 dark:text-slate-50 pt-2">2. Subscription, Quota &amp; Spend Caps</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block font-semibold mb-1">Plan Tier</label>
              <select value={form.planId} onChange={(e) => setForm({ ...form, planId: e.target.value })} className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900">
                {plans.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
              </select>
            </div>
            <div>
              <label className="block font-semibold mb-1">Access Type</label>
              <select value={form.accessType} onChange={(e) => setForm({ ...form, accessType: e.target.value, isLifetime: e.target.value === 'complimentary_lifetime' })} className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900">
                {ACCESS_TYPES.map((a) => <option key={a.id} value={a.id}>{a.label}</option>)}
              </select>
            </div>
            <div>
              <label className="block font-semibold mb-1">Duration (Days)</label>
              <input type="number" disabled={form.isLifetime} value={form.durationDays} onChange={(e) => setForm({ ...form, durationDays: Number(e.target.value) })} className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
            </div>
            <div>
              <label className="block font-semibold mb-1">Monthly Messages Cap</label>
              <input type="number" min="10" value={form.monthlyMessages} onChange={(e) => setForm({ ...form, monthlyMessages: Number(e.target.value) })} className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
            </div>
            <div>
              <label className="block font-semibold mb-1">Assistants Allowed</label>
              <input type="number" min="1" value={form.maxAssistants} onChange={(e) => setForm({ ...form, maxAssistants: Number(e.target.value) })} className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
            </div>
            <div>
              <label className="block font-semibold mb-1">Monthly AI Spend Cap ($)</label>
              <input type="number" step="0.5" min="1" value={form.spendCapUsd} onChange={(e) => setForm({ ...form, spendCapUsd: Number(e.target.value) })} className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
            </div>
          </div>

          <h2 className="dn-ent-heading text-sm font-bold text-slate-900 dark:text-slate-50 pt-2">3. Credentials &amp; Assistant Setup</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block font-semibold mb-1">Credential Delivery Method</label>
              <select value={form.credentialMode} onChange={(e) => setForm({ ...form, credentialMode: e.target.value })} className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900">
                <option value="temp_password">Generate One-Time Temporary Password (Force Change)</option>
                <option value="invite">Send Single-Use Activation Invitation Link</option>
              </select>
            </div>
            <div>
              <label className="block font-semibold mb-1">Account Status</label>
              <select value={form.accountStatus} onChange={(e) => setForm({ ...form, accountStatus: e.target.value })} className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900">
                <option value="active">Active Immediately</option>
                <option value="suspended">Suspended (Pre-Provisioned)</option>
              </select>
            </div>
          </div>

          <label className="flex items-center gap-2 font-semibold cursor-pointer">
            <input type="checkbox" checked={form.createInitialAssistant} onChange={(e) => setForm({ ...form, createInitialAssistant: e.target.checked })} />
            <span>Also provision an initial AI Assistant for Platform Owner Onboarding</span>
          </label>

          <button type="submit" disabled={busy} className="w-full py-2.5 px-4 rounded-lg text-xs font-semibold dn-ent-btn-primary cursor-pointer inline-flex items-center justify-center gap-2">
            <UserPlus className="w-4 h-4" />
            <span>{busy ? 'Creating Account...' : 'Create Customer Account & Grant Access'}</span>
          </button>
        </form>

        <div className="lg:col-span-5 dn-ent-card p-5 space-y-4 text-xs">
          <h2 className="dn-ent-heading text-sm font-bold text-slate-900 dark:text-slate-50">Onboarding Summary &amp; Credentials</h2>
          {!createdResult ? (
            <div className="p-4 rounded-xl border border-dashed border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300 space-y-2">
              <p>Submit the form to create a verified customer workspace in SQLite without requiring checkout.</p>
              <p>Temporary passwords are hashed immediately with Argon2id/Bcrypt, displayed only once, and flagged with mandatory password rotation on first login.</p>
            </div>
          ) : (
            <div className="space-y-3">
              <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 space-y-1">
                <div className="font-bold text-emerald-900 dark:text-emerald-200">Account Created Successfully</div>
                <div className="text-slate-800 dark:text-slate-200">Organization ID: <code>{createdResult.organization?.id}</code></div>
                <div className="text-slate-800 dark:text-slate-200">Username: <code>{createdResult.user?.username}</code> · Email: <code>{createdResult.user?.email}</code></div>
                <div className="text-slate-800 dark:text-slate-200">Studio Login: <code>/nova-ai/studio/</code></div>
              </div>

              {createdResult.oneTimeTempPassword && (
                <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-300 dark:border-amber-700 space-y-1.5">
                  <div className="font-bold text-amber-900 dark:text-amber-200">Temporary Password (Shown Once)</div>
                  <div className="font-mono text-sm font-bold text-slate-900 dark:text-white">{createdResult.oneTimeTempPassword}</div>
                  <button
                    type="button"
                    onClick={() => copyText(`Business: ${createdResult.onboardingSummary.businessName}\nStudio: ${location.origin}/nova-ai/studio/\nUsername: ${createdResult.user.username}\nEmail: ${createdResult.user.email}\nTemporary Password: ${createdResult.oneTimeTempPassword}`)}
                    className="px-3 py-1.5 rounded-lg bg-amber-600 text-white font-semibold cursor-pointer inline-flex items-center gap-1"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy Login Instructions</span>
                  </button>
                </div>
              )}

              {createdResult.inviteUrl && (
                <div className="p-3 rounded-xl bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-800 space-y-1.5">
                  <div className="font-bold text-indigo-900 dark:text-indigo-200">Single-Use Activation Link</div>
                  <div className="font-mono break-all text-slate-900 dark:text-slate-100">{location.origin}{createdResult.inviteUrl}</div>
                  <button type="button" onClick={() => copyText(`${location.origin}${createdResult.inviteUrl}`)} className="px-3 py-1 rounded dn-ent-btn-primary font-semibold cursor-pointer inline-flex items-center gap-1">
                    <Copy className="w-3 h-3" /><span>Copy Invitation Link</span>
                  </button>
                </div>
              )}

              {createdResult.assistant && (
                <button
                  type="button"
                  onClick={() => onNavigate('saas-assistants')}
                  className="w-full py-2 rounded-lg dn-ent-btn-secondary font-semibold cursor-pointer"
                >
                  Open Assisted Onboarding &amp; Start Website Research →
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export function SupportAccessView() {
  const [customers, setCustomers] = useState([]);
  const [sessions, setSessions] = useState([]);
  const [orgId, setOrgId] = useState('');
  const [reason, setReason] = useState('Assist customer with website crawl and robot customization');
  const [readOnly, setReadOnly] = useState(true);
  const [launched, setLaunched] = useState(null);
  const [busy, setBusy] = useState(false);

  const loadAll = async () => {
    const [cRes, sRes] = await Promise.all([saasApi('sa_customers_list'), saasApi('sa_support_sessions')]);
    if (cRes?.ok) {
      setCustomers(cRes.customers || []);
      if (!orgId && (cRes.customers || [])[0]) setOrgId(cRes.customers[0].id);
    }
    if (sRes?.ok) setSessions(sRes.sessions || []);
  };

  useEffect(() => {
    loadAll();
  }, []);

  const handleLaunch = async (e) => {
    e.preventDefault();
    if (!orgId) return;
    setBusy(true);
    const r = await saasApi('sa_support_enter', {
      method: 'POST',
      body: { organizationId: orgId, reason, readOnly, durationMinutes: 30 }
    });
    setBusy(false);
    if (r?.ok) {
      setLaunched(r);
      loadAll();
    }
  };

  return (
    <div className="space-y-5">
      <PageHeader
        category="Platform Management · Audited Support"
        title="Customer Workspace Support Access"
        subtitle="Inspect any customer's NOVA Studio workspace via time-limited, audited support tokens without ever using their password."
        badge={<StatusBadge tone="amber">Read-Only Default · Audited</StatusBadge>}
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <form onSubmit={handleLaunch} className="lg:col-span-5 dn-ent-card p-5 space-y-3 text-xs h-fit">
          <h2 className="dn-ent-heading text-sm font-bold text-slate-900 dark:text-slate-50">Launch Support Session (30 Min TTL)</h2>
          <div>
            <label className="block font-semibold mb-1">Target Customer Organization</label>
            <select value={orgId} onChange={(e) => setOrgId(e.target.value)} className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900">
              {customers.map((c) => <option key={c.id} value={c.id}>{c.name} ({c.ownerEmail})</option>)}
            </select>
          </div>
          <div>
            <label className="block font-semibold mb-1">Audit Reason (Logged)</label>
            <input required value={reason} onChange={(e) => setReason(e.target.value)} className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
          </div>
          <label className="flex items-center gap-2 font-semibold cursor-pointer">
            <input type="checkbox" checked={readOnly} onChange={(e) => setReadOnly(e.target.checked)} />
            <span>Read-Only Inspection Mode (Recommended)</span>
          </label>
          <button type="submit" disabled={busy || !orgId} className="w-full py-2.5 rounded-lg dn-ent-btn-primary font-semibold cursor-pointer">
            {busy ? 'Authorizing...' : 'Start Support Session'}
          </button>

          {launched && (
            <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 space-y-1.5">
              <div className="font-bold text-emerald-900 dark:text-emerald-200">Support Token Ready for {launched.organizationName}</div>
              <a href={launched.studioUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 font-semibold text-indigo-700 dark:text-indigo-300 underline">
                <span>Open NOVA Studio Support View</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          )}
        </form>

        <div className="lg:col-span-7">
          <DataTable
            rows={sessions}
            rowKey={(s) => s.id}
            emptyTitle="No support sessions recorded"
            emptyDescription="Time-limited Super Admin inspection sessions appear here."
            columns={[
              { key: 'org', header: 'Customer', render: (s) => <span className="font-semibold">{s.organizationName}</span> },
              { key: 'reason', header: 'Audit Reason', render: (s) => <span className="text-xs">{s.reason}</span> },
              { key: 'mode', header: 'Mode', render: (s) => <StatusBadge tone={s.read_only ? 'indigo' : 'amber'}>{s.read_only ? 'Read-Only' : 'Write Allowed'}</StatusBadge> },
              { key: 'expires', header: 'Expires / Ended', render: (s) => <span className="font-mono text-xs">{s.ended_at ? `Ended ${s.ended_at.slice(11, 19)}` : String(s.expires_at).slice(0, 16)}</span> }
            ]}
          />
        </div>
      </div>
    </div>
  );
}
