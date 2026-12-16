import React, { useState, useEffect } from 'react';
import {
  KeyRound,
  Copy,
  Tag,
  Sparkles,
  Bot,
  Globe,
  Code2,
  Download,
  RefreshCw,
  CheckCircle2,
  ShieldAlert,
  Play,
  SlidersHorizontal
} from 'lucide-react';
import {
  PageHeader,
  KpiCard,
  DataTable,
  DetailDrawer,
  StatusBadge
} from '../components/DesignSystem.jsx';
import { saasApi, copyText } from '../saasApi.js';

function RobotLivePreview({ theme = {}, assistantName = 'NOVA Assistant' }) {
  const p = theme.primaryColor || '#5B46F6';
  const s = theme.secondaryColor || '#14B8A6';
  const body = theme.robotBodyColor || '#FFFFFF';
  const visor = theme.visorColor || '#0B1328';
  const eye = theme.eyeGlowColor || '#60A5FA';
  const glow = theme.accentGlowColor || p;
  const dark = theme.surfaceTheme === 'dark';

  return (
    <div className={`rounded-2xl border p-4 space-y-3 ${dark ? 'bg-slate-950 border-slate-800 text-slate-100' : 'bg-slate-50 border-slate-200 text-slate-900'}`}>
      <div className="flex items-center justify-between text-[11px] font-semibold">
        <span>Live Robot &amp; Widget Preview</span>
        <StatusBadge tone="indigo">{theme.avatarMode || 'nova_robot'} · {theme.position || 'right'}</StatusBadge>
      </div>
      <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-sm">
        <div style={{ background: `linear-gradient(135deg, ${p}, ${s})` }} className="px-3.5 py-2.5 text-white flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-white/15 flex items-center justify-center shrink-0">
            <svg viewBox="0 0 120 124" width="28" height="28" fill="none" aria-hidden="true">
              <rect x="57.5" y="6" width="5" height="11" rx="2.5" fill={glow} />
              <circle cx="60" cy="6" r="4.5" fill={eye} />
              <rect x="22" y="18" width="76" height="54" rx="25" fill={body} stroke={glow} strokeWidth="3" />
              <rect x="30" y="26" width="60" height="38" rx="17" fill={visor} />
              <rect x="40" y="38" width="11" height="14" rx="5.5" fill={eye} />
              <rect x="69" y="38" width="11" height="14" rx="5.5" fill={eye} />
            </svg>
          </div>
          <div className="min-w-0">
            <div className="text-xs font-bold truncate" style={{ fontFamily: theme.fontFamily || 'Inter' }}>{assistantName}</div>
            <div className="text-[10px] opacity-90">Online · Branded AI Assistant</div>
          </div>
        </div>
        <div className={`p-3 space-y-2 text-xs ${dark ? 'bg-slate-900 text-slate-200' : 'bg-white text-slate-800'}`} style={{ fontFamily: theme.fontFamily || 'Inter' }}>
          {theme.showLauncherGreeting && (
            <div className={`p-2 rounded-lg border text-[11px] ${dark ? 'bg-slate-800 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
              {theme.launcherGreeting || 'Hi! Questions? Ask our AI assistant.'}
            </div>
          )}
          <div className="flex justify-end">
            <div style={{ filter: `drop-shadow(0 10px 16px ${glow}55)` }} className="inline-flex items-center justify-center bg-transparent">
              <svg viewBox="0 0 120 132" width="66" height="72" fill="none" aria-hidden="true">
                <ellipse cx="60" cy="122" rx="28" ry="6" fill="#0F172A" opacity="0.22" />
                <rect x="57.5" y="10" width="5" height="12" rx="2.5" fill="#94A3B8" />
                <circle cx="60" cy="9" r="5" fill={eye} />
                <path d="M35 79 C35 72, 85 72, 85 79 L89 96 C89 109, 31 109, 31 96 Z" fill={body} stroke="#94A3B8" strokeWidth="1.5" />
                <circle cx="60" cy="91" r="7.5" fill={visor} stroke="#94A3B8" strokeWidth="1.3" />
                <circle cx="60" cy="91" r="4.2" fill={eye} />
                <ellipse cx="26" cy="90" rx="6" ry="10" transform="rotate(14 26 90)" fill={body} stroke="#94A3B8" strokeWidth="1.35" />
                <ellipse cx="94" cy="90" rx="6" ry="10" transform="rotate(-14 94 90)" fill={body} stroke="#94A3B8" strokeWidth="1.35" />
                <rect x="22" y="21" width="76" height="54" rx="26" fill={body} stroke="#94A3B8" strokeWidth="1.65" />
                <rect x="16.5" y="40" width="7.5" height="16" rx="3.75" fill={glow} />
                <rect x="96" y="40" width="7.5" height="16" rx="3.75" fill={glow} />
                <rect x="30" y="29" width="60" height="38" rx="17" fill={visor} stroke="#475569" strokeWidth="1.4" />
                <rect x="39.5" y="39.5" width="11.5" height="14.5" rx="5.75" fill={eye} />
                <rect x="69" y="39.5" width="11.5" height="14.5" rx="5.75" fill={eye} />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function LicenseGeneratorView({ onRefreshSaas }) {
  const [licenses, setLicenses] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [form, setForm] = useState({
    organizationId: '',
    planId: 'business',
    accessType: 'complimentary_lifetime',
    isLifetime: true,
    durationDays: 365,
    maxAssistants: 5,
    monthlyMessages: 15000,
    maxCrawlPages: 2000,
    tokenLimit: 2000000,
    spendCapUsd: 25,
    allowedDomainsText: '',
    assignImmediately: true
  });
  const [generatedCode, setGeneratedCode] = useState('');
  const [busy, setBusy] = useState(false);
  const [feedback, setFeedback] = useState('');

  const loadData = async () => {
    const [lRes, cRes] = await Promise.all([saasApi('sa_licenses_list'), saasApi('sa_customers_list')]);
    if (lRes?.ok) setLicenses(lRes.licenses || []);
    if (cRes?.ok) setCustomers(cRes.customers || []);
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleGenerate = async (e) => {
    e.preventDefault();
    setBusy(true);
    setFeedback('');
    const allowedDomains = form.allowedDomainsText.split(',').map((s) => s.trim()).filter(Boolean);
    const r = await saasApi('sa_license_generate', {
      method: 'POST',
      body: { ...form, allowedDomains }
    });
    setBusy(false);
    if (!r.ok) return setFeedback(`Error: ${r.error}`);
    setGeneratedCode(r.oneTimeActivationCode || '');
    setFeedback('Cryptographic license generated cleanly.');
    loadData();
    if (onRefreshSaas) onRefreshSaas();
  };

  const handleUpdateLicense = async (licenseId, payload) => {
    const r = await saasApi('sa_license_update', { method: 'POST', body: { licenseId, ...payload } });
    if (r?.ok) {
      setFeedback(`License ${licenseId} updated.`);
      loadData();
      if (onRefreshSaas) onRefreshSaas();
    }
  };

  return (
    <div className="space-y-5">
      <PageHeader
        category="Business Management · Licensing"
        title="License &amp; Access Generator"
        subtitle="Generate cryptographically secure complimentary or custom SaaS licenses with explicit quotas and AI spend caps."
        badge={<StatusBadge tone="indigo">{licenses.length} Licenses</StatusBadge>}
      />

      {feedback && (
        <div className="dn-ent-card px-4 py-2.5 text-xs font-medium text-indigo-700 dark:text-indigo-200 flex justify-between">
          <span>{feedback}</span>
          <button type="button" onClick={() => setFeedback('')}>×</button>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <form onSubmit={handleGenerate} className="lg:col-span-4 dn-ent-card p-5 space-y-3 text-xs h-fit">
          <h2 className="dn-ent-heading text-sm font-bold text-slate-900 dark:text-slate-50">Generate Cryptographic License</h2>
          <div>
            <label className="block font-semibold mb-1">Assign Customer Organization (Optional)</label>
            <select value={form.organizationId} onChange={(e) => setForm({ ...form, organizationId: e.target.value })} className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900">
              <option value="">Unassigned (Customer Redeems Later)</option>
              {customers.map((c) => <option key={c.id} value={c.id}>{c.name} ({c.ownerEmail})</option>)}
            </select>
          </div>
          <div className="grid grid-cols-2 gap-2.5">
            <div>
              <label className="block font-semibold mb-1">Plan Tier</label>
              <select value={form.planId} onChange={(e) => setForm({ ...form, planId: e.target.value })} className="w-full px-2.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900">
                <option value="starter">Starter</option>
                <option value="pro">Professional</option>
                <option value="business">Business</option>
              </select>
            </div>
            <div>
              <label className="block font-semibold mb-1">Access Type</label>
              <select value={form.accessType} onChange={(e) => setForm({ ...form, accessType: e.target.value, isLifetime: e.target.value === 'complimentary_lifetime' })} className="w-full px-2.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900">
                <option value="complimentary_lifetime">Complimentary Lifetime</option>
                <option value="complimentary_annual">Complimentary Yearly</option>
                <option value="complimentary_monthly">Complimentary Monthly</option>
                <option value="partner">Partner License</option>
                <option value="enterprise">Enterprise License</option>
              </select>
            </div>
            <div>
              <label className="block font-semibold mb-1">Assistants Limit</label>
              <input type="number" min="1" value={form.maxAssistants} onChange={(e) => setForm({ ...form, maxAssistants: Number(e.target.value) })} className="w-full px-2.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
            </div>
            <div>
              <label className="block font-semibold mb-1">Monthly Messages</label>
              <input type="number" min="50" value={form.monthlyMessages} onChange={(e) => setForm({ ...form, monthlyMessages: Number(e.target.value) })} className="w-full px-2.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
            </div>
            <div>
              <label className="block font-semibold mb-1">Token Cap / mo</label>
              <input type="number" min="10000" value={form.tokenLimit} onChange={(e) => setForm({ ...form, tokenLimit: Number(e.target.value) })} className="w-full px-2.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
            </div>
            <div>
              <label className="block font-semibold mb-1">Monthly Spend Cap ($)</label>
              <input type="number" step="0.5" min="1" value={form.spendCapUsd} onChange={(e) => setForm({ ...form, spendCapUsd: Number(e.target.value) })} className="w-full px-2.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
            </div>
          </div>
          {!form.isLifetime && (
            <div>
              <label className="block font-semibold mb-1">Validity Days</label>
              <input type="number" min="1" value={form.durationDays} onChange={(e) => setForm({ ...form, durationDays: Number(e.target.value) })} className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
            </div>
          )}
          <div>
            <label className="block font-semibold mb-1">Allowed Domains (comma separated, optional)</label>
            <input value={form.allowedDomainsText} onChange={(e) => setForm({ ...form, allowedDomainsText: e.target.value })} placeholder="example.com, shop.example.com" className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
          </div>
          <label className="flex items-center gap-2 font-semibold cursor-pointer">
            <input type="checkbox" checked={form.assignImmediately} onChange={(e) => setForm({ ...form, assignImmediately: e.target.checked })} />
            <span>Activate immediately if organization selected</span>
          </label>
          <button type="submit" disabled={busy} className="w-full py-2.5 rounded-lg dn-ent-btn-primary font-semibold cursor-pointer inline-flex items-center justify-center gap-1.5">
            <KeyRound className="w-3.5 h-3.5" />
            <span>{busy ? 'Generating...' : 'Generate Server-Signed License'}</span>
          </button>

          {generatedCode && (
            <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-300 dark:border-amber-700 space-y-1.5">
              <div className="font-bold text-amber-900 dark:text-amber-200">One-Time Activation Code (Stored Hashed via SHA-256)</div>
              <div className="font-mono text-sm font-bold text-slate-900 dark:text-white select-all">{generatedCode}</div>
              <button type="button" onClick={() => copyText(generatedCode)} className="px-2.5 py-1 rounded bg-amber-600 text-white font-semibold cursor-pointer inline-flex items-center gap-1">
                <Copy className="w-3 h-3" /><span>Copy Activation Code</span>
              </button>
            </div>
          )}
        </form>

        <div className="lg:col-span-8">
          <DataTable
            rows={licenses}
            rowKey={(l) => l.id}
            emptyTitle="No SaaS licenses generated yet"
            emptyDescription="Generate a complimentary or enterprise license code to get started."
            columns={[
              {
                key: 'code',
                header: 'Masked Code',
                render: (l) => (
                  <div>
                    <div className="font-mono font-bold text-slate-900 dark:text-slate-50">{l.masked_code}</div>
                    <div className="text-[10px] text-slate-600 dark:text-slate-400">{l.access_type} · {l.plan_id}</div>
                  </div>
                )
              },
              { key: 'org', header: 'Customer', render: (l) => <span className="font-semibold">{l.organizationName || 'Unassigned'}</span> },
              {
                key: 'quotas',
                header: 'Quotas & Cap',
                render: (l) => (
                  <div className="text-xs dn-ent-tabular">
                    <div>{l.max_assistants} bots · {Number(l.monthly_messages).toLocaleString()} msgs</div>
                    <div className="text-[11px] text-slate-600 dark:text-slate-300">Cap: ${Number(l.spend_cap_usd || 25).toFixed(2)}/mo</div>
                  </div>
                )
              },
              { key: 'exp', header: 'Validity', render: (l) => <span className="font-mono text-xs">{l.is_lifetime ? 'Lifetime' : String(l.expiry_date || '').slice(0, 10)}</span> },
              { key: 'status', header: 'Status', render: (l) => <StatusBadge tone={l.status === 'active' ? 'emerald' : 'rose'}>{String(l.status).toUpperCase()}</StatusBadge> },
              {
                key: 'actions',
                header: 'Controls',
                render: (l) => (
                  <div className="flex flex-wrap gap-1.5">
                    <button type="button" onClick={() => handleUpdateLicense(l.id, { extendDays: 30 })} className="px-2 py-1 rounded dn-ent-btn-secondary text-[11px] font-semibold cursor-pointer">+30d</button>
                    {l.status === 'active' ? (
                      <button type="button" onClick={() => handleUpdateLicense(l.id, { status: 'suspended' })} className="px-2 py-1 rounded bg-rose-50 dark:bg-rose-950/50 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-800 text-[11px] font-semibold cursor-pointer">Suspend</button>
                    ) : (
                      <button type="button" onClick={() => handleUpdateLicense(l.id, { status: 'active' })} className="px-2 py-1 rounded bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 text-[11px] font-semibold cursor-pointer">Reactivate</button>
                    )}
                    <button type="button" onClick={() => handleUpdateLicense(l.id, { status: 'revoked' })} className="px-2 py-1 rounded dn-ent-btn-secondary text-[11px] font-semibold cursor-pointer">Revoke</button>
                  </div>
                )
              }
            ]}
          />
        </div>
      </div>
    </div>
  );
}

export function DiscountCouponsView() {
  const [vouchers, setVouchers] = useState([]);
  const [form, setForm] = useState({
    code: '',
    voucherType: 'complimentary_single',
    planId: 'business',
    durationDays: 30,
    isLifetime: false,
    discountPercent: 100,
    discountAmountUsd: 0,
    maxRedemptions: 1,
    allowedDomain: ''
  });
  const [feedback, setFeedback] = useState('');

  const loadVouchers = async () => {
    const r = await saasApi('sa_vouchers_list');
    if (r?.ok) setVouchers(r.vouchers || []);
  };
  useEffect(() => { loadVouchers(); }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    const r = await saasApi('sa_voucher_create', { method: 'POST', body: form });
    if (!r.ok) return setFeedback(`Error: ${r.error}`);
    setFeedback(`Created activation/discount code: ${r.voucher.code}`);
    setForm({ ...form, code: '' });
    loadVouchers();
  };

  return (
    <div className="space-y-5">
      <PageHeader
        category="Finance &amp; Billing · Promotions &amp; Codes"
        title="Activation Codes &amp; Discount Coupons"
        subtitle="Issue single-use complimentary activation codes, partner codes, trial extensions and percentage or fixed-amount coupons."
        badge={<StatusBadge tone="indigo">{vouchers.length} Codes</StatusBadge>}
      />

      {feedback && (
        <div className="dn-ent-card px-4 py-2.5 text-xs font-medium text-indigo-700 dark:text-indigo-200 flex justify-between">
          <span>{feedback}</span>
          <button type="button" onClick={() => setFeedback('')}>×</button>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <form onSubmit={handleCreate} className="lg:col-span-4 dn-ent-card p-5 space-y-3 text-xs h-fit">
          <h2 className="dn-ent-heading text-sm font-bold text-slate-900 dark:text-slate-50">Create Voucher / Activation Code</h2>
          <div>
            <label className="block font-semibold mb-1">Custom Code (Blank = Random Secure)</label>
            <input value={form.code} onChange={(e) => setForm({ ...form, code: e.target.value.toUpperCase() })} placeholder="NOVA-BIZ-2026" className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono uppercase" />
          </div>
          <div>
            <label className="block font-semibold mb-1">Voucher Type</label>
            <select value={form.voucherType} onChange={(e) => setForm({ ...form, voucherType: e.target.value })} className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900">
              <option value="complimentary_single">Single-Use Complimentary Activation</option>
              <option value="promo_limited">Limited-Use Promotional Code</option>
              <option value="discount_100">100% Discount Voucher</option>
              <option value="discount_percent">Percentage Discount Coupon</option>
              <option value="discount_fixed">Fixed USD Discount Coupon</option>
              <option value="partner_code">Partner Access Code</option>
              <option value="trial_extension">Trial Extension Voucher</option>
              <option value="custom_activation">Custom Subscription Activation</option>
            </select>
          </div>
          <div className="grid grid-cols-2 gap-2.5">
            <div>
              <label className="block font-semibold mb-1">Target Plan</label>
              <select value={form.planId} onChange={(e) => setForm({ ...form, planId: e.target.value })} className="w-full px-2.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900">
                <option value="starter">Starter</option>
                <option value="pro">Professional</option>
                <option value="business">Business</option>
              </select>
            </div>
            <div>
              <label className="block font-semibold mb-1">Max Redemptions</label>
              <input type="number" min="1" value={form.maxRedemptions} onChange={(e) => setForm({ ...form, maxRedemptions: Number(e.target.value) })} className="w-full px-2.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
            </div>
            <div>
              <label className="block font-semibold mb-1">Duration (Days)</label>
              <input type="number" min="1" value={form.durationDays} onChange={(e) => setForm({ ...form, durationDays: Number(e.target.value) })} className="w-full px-2.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
            </div>
            <div>
              <label className="block font-semibold mb-1">Discount (%)</label>
              <input type="number" min="0" max="100" value={form.discountPercent} onChange={(e) => setForm({ ...form, discountPercent: Number(e.target.value) })} className="w-full px-2.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
            </div>
          </div>
          <div>
            <label className="block font-semibold mb-1">Allowed Domain Restriction (Optional)</label>
            <input value={form.allowedDomain} onChange={(e) => setForm({ ...form, allowedDomain: e.target.value })} placeholder="domain.com" className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
          </div>
          <button type="submit" className="w-full py-2.5 rounded-lg dn-ent-btn-primary font-semibold cursor-pointer inline-flex items-center justify-center gap-1.5">
            <Tag className="w-3.5 h-3.5" />
            <span>Generate Code</span>
          </button>
        </form>

        <div className="lg:col-span-8">
          <DataTable
            rows={vouchers}
            rowKey={(v) => v.id}
            emptyTitle="No vouchers or activation codes created"
            emptyDescription="Generated codes can be redeemed immediately inside NOVA Studio Billing."
            columns={[
              {
                key: 'code',
                header: 'Code',
                render: (v) => (
                  <div className="flex items-center gap-2">
                    <span className="font-mono font-bold text-slate-900 dark:text-slate-50">{v.code}</span>
                    <button type="button" onClick={() => copyText(v.code)} className="p-1 rounded dn-ent-btn-secondary cursor-pointer" title="Copy code"><Copy className="w-3 h-3" /></button>
                  </div>
                )
              },
              { key: 'type', header: 'Type & Plan', render: (v) => <span className="text-xs">{v.voucher_type} · <strong>{v.plan_id}</strong></span> },
              { key: 'usage', header: 'Redemptions', render: (v) => <span className="font-mono text-xs dn-ent-tabular">{v.redemption_count} / {v.max_redemptions}</span> },
              { key: 'status', header: 'Status', render: (v) => <StatusBadge tone={v.status === 'active' ? 'emerald' : 'neutral'}>{String(v.status).toUpperCase()}</StatusBadge> },
              {
                key: 'action',
                header: 'Toggle',
                render: (v) => (
                  <button
                    type="button"
                    onClick={async () => { await saasApi('sa_voucher_toggle', { method: 'POST', body: { voucherId: v.id } }); loadVouchers(); }}
                    className="px-2.5 py-1 rounded dn-ent-btn-secondary text-xs font-semibold cursor-pointer"
                  >
                    {v.status === 'active' ? 'Disable' : 'Enable'}
                  </button>
                )
              }
            ]}
          />
        </div>
      </div>
    </div>
  );
}

export function ComplimentaryAccessView({ onRefreshSaas }) {
  const [data, setData] = useState({ accounts: [], summary: {}, paidRevenueContributionUsd: 0 });
  const [customers, setCustomers] = useState([]);
  const [grant, setGrant] = useState({
    organizationId: '',
    planId: 'business',
    accessType: 'complimentary_lifetime',
    isLifetime: true,
    durationDays: 365,
    msgLimit: 15000,
    tokenLimit: 2000000,
    spendCapUsd: 25
  });
  const [feedback, setFeedback] = useState('');

  const loadAll = async () => {
    const [uRes, cRes] = await Promise.all([saasApi('sa_complimentary_usage'), saasApi('sa_customers_list')]);
    if (uRes?.ok) setData(uRes);
    if (cRes?.ok) {
      setCustomers(cRes.customers || []);
      if (!grant.organizationId && (cRes.customers || [])[0]) setGrant((g) => ({ ...g, organizationId: cRes.customers[0].id }));
    }
  };
  useEffect(() => { loadAll(); }, []);

  const handleGrant = async (e) => {
    e.preventDefault();
    const r = await saasApi('sa_complimentary_grant', { method: 'POST', body: grant });
    if (!r.ok) return setFeedback(`Error: ${r.error}`);
    setFeedback('Complimentary entitlement & monthly AI spend cap applied ($0 paid revenue recorded).');
    loadAll();
    if (onRefreshSaas) onRefreshSaas();
  };

  const sum = data.summary || {};
  return (
    <div className="space-y-5">
      <PageHeader
        category="Finance &amp; Billing · Non-Revenue Access"
        title="Complimentary Access &amp; Cost Controls"
        subtitle="Grant free or lifetime plans while strictly excluding them from paid revenue and enforcing monthly AI cost caps."
        badge={<StatusBadge tone="emerald">Paid Revenue Contribution: $0.00</StatusBadge>}
      />

      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <KpiCard label="Complimentary / Free Orgs" value={Number(sum.orgsCount || data.accounts?.length || 0)} icon={Sparkles} tone="indigo" />
        <KpiCard label="Paid Revenue Counted" value="$0.00" subtext="Strictly excluded from MRR/ARR" icon={CheckCircle2} tone="emerald" />
        <KpiCard label="Complimentary Messages" value={Number(sum.messages || 0).toLocaleString()} icon={Bot} tone="amber" />
        <KpiCard label="Actual Free Account AI Cost" value={`$${Number(sum.aiCostUsd || 0).toFixed(5)}`} subtext="Tracked directly from usage_events" icon={ShieldAlert} tone="rose" />
      </div>

      {feedback && (
        <div className="dn-ent-card px-4 py-2.5 text-xs font-medium text-indigo-700 dark:text-indigo-200 flex justify-between">
          <span>{feedback}</span>
          <button type="button" onClick={() => setFeedback('')}>×</button>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <form onSubmit={handleGrant} className="lg:col-span-4 dn-ent-card p-5 space-y-3 text-xs h-fit">
          <h2 className="dn-ent-heading text-sm font-bold text-slate-900 dark:text-slate-50">Grant Complimentary Entitlement</h2>
          <div>
            <label className="block font-semibold mb-1">Customer Organization</label>
            <select value={grant.organizationId} onChange={(e) => setGrant({ ...grant, organizationId: e.target.value })} className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900">
              {customers.map((c) => <option key={c.id} value={c.id}>{c.name} ({c.ownerEmail})</option>)}
            </select>
          </div>
          <div className="grid grid-cols-2 gap-2.5">
            <div>
              <label className="block font-semibold mb-1">Plan</label>
              <select value={grant.planId} onChange={(e) => setGrant({ ...grant, planId: e.target.value })} className="w-full px-2.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900">
                <option value="starter">Starter</option>
                <option value="pro">Professional</option>
                <option value="business">Business</option>
              </select>
            </div>
            <div>
              <label className="block font-semibold mb-1">Access Type</label>
              <select value={grant.accessType} onChange={(e) => setGrant({ ...grant, accessType: e.target.value, isLifetime: e.target.value === 'complimentary_lifetime' })} className="w-full px-2.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900">
                <option value="complimentary_lifetime">Complimentary Lifetime</option>
                <option value="complimentary_annual">Complimentary Annual</option>
                <option value="complimentary_monthly">Complimentary Monthly</option>
                <option value="partner">Partner Access</option>
                <option value="demo">Demo Account</option>
                <option value="internal">Internal Company</option>
              </select>
            </div>
            <div>
              <label className="block font-semibold mb-1">Monthly Messages Cap</label>
              <input type="number" min="10" value={grant.msgLimit} onChange={(e) => setGrant({ ...grant, msgLimit: Number(e.target.value) })} className="w-full px-2.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
            </div>
            <div>
              <label className="block font-semibold mb-1">Monthly AI Spend Cap ($)</label>
              <input type="number" step="0.5" min="1" value={grant.spendCapUsd} onChange={(e) => setGrant({ ...grant, spendCapUsd: Number(e.target.value) })} className="w-full px-2.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
            </div>
          </div>
          <button type="submit" className="w-full py-2.5 rounded-lg dn-ent-btn-primary font-semibold cursor-pointer">
            Apply Bounded Free Entitlement
          </button>
        </form>

        <div className="lg:col-span-8">
          <DataTable
            rows={data.accounts || []}
            rowKey={(a) => a.organizationId}
            emptyTitle="No complimentary accounts active"
            emptyDescription="Grant complimentary or trial access to monitor actual AI costs separately from revenue."
            columns={[
              { key: 'org', header: 'Customer', render: (a) => <span className="font-semibold">{a.organizationName}</span> },
              { key: 'access', header: 'Plan & Type', render: (a) => <span className="text-xs uppercase font-medium">{a.planId} · {String(a.accessType).replace(/_/g, ' ')}</span> },
              { key: 'usage', header: 'Usage vs Quota', render: (a) => <span className="text-xs dn-ent-tabular">{a.messagesUsed} / {a.msgLimit} msgs · ${Number(a.spendCapUsd).toFixed(2)} cap</span> },
              { key: 'cost', header: 'AI Cost (USD)', render: (a) => <span className="font-mono font-semibold text-rose-600 dark:text-rose-400">${Number(a.aiCostUsd || 0).toFixed(5)}</span> },
              { key: 'rev', header: 'Paid Revenue', render: () => <StatusBadge tone="neutral">$0.00 (Free)</StatusBadge> }
            ]}
          />
        </div>
      </div>
    </div>
  );
}

export function AssistantsAndResearchView({ saasOverview, onRefreshSaas }) {
  const [assistants, setAssistants] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [newForm, setNewForm] = useState({ organizationId: '', name: '', websiteUrl: '' });
  const [activeBot, setActiveBot] = useState(null);
  const [researchRes, setResearchRes] = useState(null);
  const [robotTheme, setRobotTheme] = useState({
    primaryColor: '#5B46F6', secondaryColor: '#14B8A6', robotBodyColor: '#FFFFFF',
    visorColor: '#0B1328', eyeGlowColor: '#60A5FA', accentGlowColor: '#5B46F6',
    headerTheme: 'gradient', fontFamily: 'Plus Jakarta Sans', surfaceTheme: 'light',
    position: 'right', sizePreset: 'medium', robotSizePx: 87, bottomOffset: 20, sideOffset: 20,
    avatarMode: 'nova_robot', showLauncherGreeting: false, launcherGreeting: 'Hi! Questions? Ask our AI assistant.',
    animationEnabled: true
  });
  const [busy, setBusy] = useState(false);
  const [feedback, setFeedback] = useState('');

  const loadAll = async () => {
    const [aRes, cRes] = await Promise.all([saasApi('sa_assistants_list'), saasApi('sa_customers_list')]);
    if (aRes?.ok) setAssistants(aRes.assistants || []);
    if (cRes?.ok) {
      setCustomers(cRes.customers || []);
      if (!newForm.organizationId && (cRes.customers || [])[0]) setNewForm((f) => ({ ...f, organizationId: cRes.customers[0].id }));
    }
  };
  useEffect(() => { loadAll(); }, []);

  const handleCreateAssistant = async (e) => {
    e.preventDefault();
    setBusy(true);
    setFeedback('Running plug-and-play setup: research, catalog extraction, branded robot & knowledge validation...');
    const r = await saasApi('sa_assistant_one_click_setup', { method: 'POST', body: { organizationId: newForm.organizationId, name: newForm.name, websiteUrl: newForm.websiteUrl } });
    setBusy(false);
    if (!r.ok) return setFeedback(`Error: ${r.error}`);
    setResearchRes(r);
    setFeedback(`Auto setup ready for "${r.assistant.name}" — ${r.readiness?.pagesCrawled || 0} pages, ${r.readiness?.productsCount || 0} products (${r.readiness?.platform || 'Custom HTML'}).`);
    setActiveBot(r.assistant);
    loadAll();
    if (onRefreshSaas) onRefreshSaas();
  };

  const handleRunResearch = async (bot) => {
    setBusy(true);
    setFeedback('Running SSRF-hardened autonomous website research...');
    const r = await saasApi('sa_research_start', {
      method: 'POST',
      body: { assistantId: bot.id, url: bot.website_url, maxPages: 8, sandboxPreview: true }
    });
    setBusy(false);
    setResearchRes(r);
    setFeedback(r.ok ? `Indexed ${r.pagesIndexed} page(s) (${r.businessProfile?.platform} · ${r.structuredProducts?.length || 0} structured products discovered).` : `Error: ${r.error}`);
    loadAll();
  };

  const handleSaveRobotTheme = async () => {
    if (!activeBot) return;
    setBusy(true);
    const r = await saasApi('sa_assistant_save_config', {
      method: 'POST',
      body: { assistantId: activeBot.id, theme: robotTheme, onboardingStep: 8 }
    });
    setBusy(false);
    setFeedback(r.ok ? `Published animated NOVA robot branding to ${activeBot.name} (live embeds update automatically).` : `Error: ${r.error}`);
  };

  const ss = saasOverview?.saasSettings || {};
  const globalKilled = Boolean(ss.globalKillSwitch);

  return (
    <div className="space-y-5">
      <PageHeader
        category="Business Management · Assisted Onboarding"
        title="AI Assistants, Research &amp; Robot Studio"
        subtitle="Create customer assistants, run autonomous website & product discovery, and customize the animated NOVA robot."
        badge={<StatusBadge tone={globalKilled ? 'rose' : 'emerald'}>{globalKilled ? 'Global Kill Switch ON' : `${assistants.length} Assistants`}</StatusBadge>}
        actions={
          <button
            type="button"
            onClick={async () => {
              await saasApi('sa_kill_switch', { method: 'POST', body: { globalKillSwitch: !globalKilled } });
              if (onRefreshSaas) onRefreshSaas();
            }}
            className={`px-3.5 py-2 rounded-lg text-xs font-semibold cursor-pointer ${globalKilled ? 'bg-emerald-600 text-white' : 'bg-rose-600 text-white'}`}
          >
            {globalKilled ? 'Resume Client Widgets' : 'Emergency Kill Switch'}
          </button>
        }
      />

      {feedback && (
        <div className="dn-ent-card px-4 py-2.5 text-xs font-medium text-indigo-700 dark:text-indigo-200 flex justify-between">
          <span>{feedback}</span>
          <button type="button" onClick={() => setFeedback('')}>×</button>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <form onSubmit={handleCreateAssistant} className="lg:col-span-4 dn-ent-card p-5 space-y-3 text-xs h-fit">
          <h2 className="dn-ent-heading text-sm font-bold text-slate-900 dark:text-slate-50">Platform Owner Assisted Onboarding</h2>
          <div>
            <label className="block font-semibold mb-1">Select Customer</label>
            <select value={newForm.organizationId} onChange={(e) => setNewForm({ ...newForm, organizationId: e.target.value })} className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900">
              {customers.map((c) => <option key={c.id} value={c.id}>{c.name} ({c.ownerEmail})</option>)}
            </select>
          </div>
          <div>
            <label className="block font-semibold mb-1">Assistant Name</label>
            <input required value={newForm.name} onChange={(e) => setNewForm({ ...newForm, name: e.target.value })} placeholder="Acme Concierge AI" className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
          </div>
          <div>
            <label className="block font-semibold mb-1">Customer Website URL</label>
            <input required type="url" value={newForm.websiteUrl} onChange={(e) => setNewForm({ ...newForm, websiteUrl: e.target.value })} placeholder="https://example-client.com" className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
          </div>
          <button type="submit" disabled={busy} className="w-full py-2.5 rounded-lg dn-ent-btn-primary font-semibold cursor-pointer inline-flex items-center justify-center gap-1.5">
            <Bot className="w-3.5 h-3.5" />
            <span>Create Customer Assistant</span>
          </button>
        </form>

        <div className="lg:col-span-8">
          <DataTable
            rows={assistants}
            rowKey={(a) => a.id}
            emptyTitle="No AI assistants created yet"
            emptyDescription="Create an assistant for a customer to launch autonomous research and robot branding."
            columns={[
              {
                key: 'bot',
                header: 'Assistant / Widget ID',
                render: (a) => (
                  <div>
                    <div className="font-semibold text-slate-900 dark:text-slate-50">{a.name}</div>
                    <div className="text-[10px] font-mono text-slate-600 dark:text-slate-400">{a.widget_id}</div>
                  </div>
                )
              },
              { key: 'org', header: 'Customer', render: (a) => <span className="font-medium">{a.organizationName}</span> },
              { key: 'domain', header: 'Domain', render: (a) => <span className="text-xs">{a.primary_domain || '—'}</span> },
              { key: 'status', header: 'Status', render: (a) => <StatusBadge tone={a.status === 'active' ? 'emerald' : 'amber'}>{a.status}</StatusBadge> },
              {
                key: 'actions',
                header: 'Onboarding Actions',
                render: (a) => (
                  <div className="flex flex-wrap gap-1.5">
                    <button type="button" onClick={() => handleRunResearch(a)} className="px-2.5 py-1 rounded dn-ent-btn-secondary text-[11px] font-semibold cursor-pointer inline-flex items-center gap-1">
                      <Play className="w-3 h-3 text-indigo-600" /><span>Research</span>
                    </button>
                    <button type="button" onClick={() => { setActiveBot(a); setResearchRes(null); }} className="px-2.5 py-1 rounded dn-ent-btn-primary text-[11px] font-semibold cursor-pointer inline-flex items-center gap-1">
                      <SlidersHorizontal className="w-3 h-3" /><span>Robot Studio</span>
                    </button>
                  </div>
                )
              }
            ]}
          />
        </div>
      </div>

      <DetailDrawer
        open={Boolean(activeBot)}
        onClose={() => setActiveBot(null)}
        title={`Robot Customizer & Research: ${activeBot?.name || ''}`}
        subtitle={activeBot?.primary_domain || activeBot?.website_url || 'Configure animated robot & inspect indexed products'}
        footer={
          <button type="button" disabled={busy} onClick={handleSaveRobotTheme} className="px-4 py-2 rounded-lg text-xs font-semibold dn-ent-btn-primary cursor-pointer">
            Publish Robot Appearance
          </button>
        }
      >
        {activeBot && (
          <div className="space-y-4 text-xs">
            <RobotLivePreview theme={robotTheme} assistantName={activeBot.name} />

            <div className="grid grid-cols-2 gap-3">
              <div><label className="block font-semibold mb-1">Primary Accent</label><input type="color" value={robotTheme.primaryColor} onChange={(e) => setRobotTheme({ ...robotTheme, primaryColor: e.target.value })} className="w-full h-9 rounded border" /></div>
              <div><label className="block font-semibold mb-1">Secondary Gradient</label><input type="color" value={robotTheme.secondaryColor} onChange={(e) => setRobotTheme({ ...robotTheme, secondaryColor: e.target.value })} className="w-full h-9 rounded border" /></div>
              <div><label className="block font-semibold mb-1">Robot Body Color</label><input type="color" value={robotTheme.robotBodyColor} onChange={(e) => setRobotTheme({ ...robotTheme, robotBodyColor: e.target.value })} className="w-full h-9 rounded border" /></div>
              <div><label className="block font-semibold mb-1">Visor Color</label><input type="color" value={robotTheme.visorColor} onChange={(e) => setRobotTheme({ ...robotTheme, visorColor: e.target.value })} className="w-full h-9 rounded border" /></div>
              <div><label className="block font-semibold mb-1">Eye Glow Color</label><input type="color" value={robotTheme.eyeGlowColor} onChange={(e) => setRobotTheme({ ...robotTheme, eyeGlowColor: e.target.value })} className="w-full h-9 rounded border" /></div>
              <div><label className="block font-semibold mb-1">Surface Theme</label><select value={robotTheme.surfaceTheme} onChange={(e) => setRobotTheme({ ...robotTheme, surfaceTheme: e.target.value })} className="w-full px-2.5 py-2 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900"><option value="light">Light Mode</option><option value="dark">Dark Mode</option></select></div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              <div><label className="block font-semibold mb-1">Position</label><select value={robotTheme.position} onChange={(e) => setRobotTheme({ ...robotTheme, position: e.target.value })} className="w-full px-2.5 py-2 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900"><option value="right">Bottom Right</option><option value="left">Bottom Left</option></select></div>
              <div><label className="block font-semibold mb-1">Robot Size (px)</label><input type="number" min="48" max="140" value={robotTheme.robotSizePx || 87} onChange={(e) => setRobotTheme({ ...robotTheme, robotSizePx: Number(e.target.value) })} className="w-full px-2.5 py-2 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" /></div>
              <div><label className="block font-semibold mb-1">Bottom / Side Gap (px)</label><div className="flex gap-1"><input type="number" min="0" max="180" value={robotTheme.bottomOffset ?? 20} onChange={(e) => setRobotTheme({ ...robotTheme, bottomOffset: Number(e.target.value) })} className="w-1/2 px-2 py-2 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" /><input type="number" min="0" max="180" value={robotTheme.sideOffset ?? 20} onChange={(e) => setRobotTheme({ ...robotTheme, sideOffset: Number(e.target.value) })} className="w-1/2 px-2 py-2 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" /></div></div>
            </div>

            <label className="flex items-center gap-2 font-semibold cursor-pointer">
              <input type="checkbox" checked={Boolean(robotTheme.showLauncherGreeting)} onChange={(e) => setRobotTheme({ ...robotTheme, showLauncherGreeting: e.target.checked })} />
              <span>Show persistent greeting bubble beside robot</span>
            </label>

            {robotTheme.showLauncherGreeting && (
              <div>
                <label className="block font-semibold mb-1">Launcher Greeting Pill</label>
                <input value={robotTheme.launcherGreeting} onChange={(e) => setRobotTheme({ ...robotTheme, launcherGreeting: e.target.value })} className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
              </div>
            )}

            <label className="flex items-center gap-2 font-semibold cursor-pointer">
              <input type="checkbox" checked={robotTheme.animationEnabled !== false} onChange={(e) => setRobotTheme({ ...robotTheme, animationEnabled: e.target.checked })} />
              <span>Enable smooth GPU levitation &amp; blink animation</span>
            </label>

            {researchRes && (
              <div className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 space-y-1.5">
                <div className="font-bold text-slate-900 dark:text-slate-50">Autonomous Research Profile</div>
                <div>Platform: <strong>{researchRes.businessProfile?.platform}</strong> · Industry: <strong>{researchRes.businessProfile?.industry}</strong> · Coverage: <strong>{researchRes.businessProfile?.coverageScore || 0}%</strong></div>
                <div>Structured Products Found: <strong>{researchRes.structuredProducts?.length || 0}</strong></div>
              </div>
            )}
          </div>
        )}
      </DetailDrawer>
    </div>
  );
}

export function InstallationsAndCodeGenView() {
  const [assistants, setAssistants] = useState([]);
  const [installs, setInstalls] = useState([]);
  const [selectedAid, setSelectedAid] = useState('');
  const [selectedPlat, setSelectedPlat] = useState('');
  const [codeData, setCodeData] = useState(null);
  const [copied, setCopied] = useState('');

  const loadData = async () => {
    const [aRes, iRes] = await Promise.all([saasApi('sa_assistants_list'), saasApi('sa_installations_list')]);
    if (aRes?.ok) {
      const list = aRes.assistants || [];
      setAssistants(list);
      if (!selectedAid && list[0]) setSelectedAid(list[0].id);
    }
    if (iRes?.ok) setInstalls(iRes.installations || []);
  };
  useEffect(() => { loadData(); }, []);

  useEffect(() => {
    if (!selectedAid) return;
    saasApi('sa_widget_code', { params: { assistantId: selectedAid } }).then((r) => {
      if (r?.ok) {
        setCodeData(r);
        setSelectedPlat((prev) => prev || r.recommendedPlatform || 'html');
      }
    });
  }, [selectedAid]);

  const downloadSaKit = async (plat, mode = 'package') => {
    if (!selectedAid) return;
    const tok = localStorage.getItem('dn_nova_auth_token') || '';
    const saKey = localStorage.getItem('dn_nova_sa_local_key') || '';
    const hdrs = {};
    if (tok) hdrs['Authorization'] = `Bearer ${tok}`;
    if (saKey) hdrs['X-Nova-Sa-Key'] = saKey;
    const res = await fetch(`/api/nova-saas.php?action=sa_install_kit_download&assistantId=${encodeURIComponent(selectedAid)}&platform=${encodeURIComponent(plat)}&mode=${encodeURIComponent(mode)}`, { headers: hdrs, credentials: 'include' });
    if (!res.ok) return;
    const disp = res.headers.get('Content-Disposition') || '';
    const m = disp.match(/filename="([^"]+)"/i);
    const fname = m ? m[1] : `nova-ai-${plat}-${mode}.zip`;
    const blob = await res.blob();
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = fname;
    a.click();
  };

  const platformsMap = codeData?.installCatalog?.platforms || {};
  const platOrder = ['shopify', 'wordpress', 'woocommerce', 'html', 'react', 'nextjs', 'wix', 'webflow', 'other'];
  const activePlatKey = platformsMap[selectedPlat] ? selectedPlat : (codeData?.recommendedPlatform || 'html');
  const activePlat = platformsMap[activePlatKey] || null;
  const rd = codeData?.readiness || {};

  const buildShareBrief = () => {
    if (!codeData || !activePlat) return '';
    return `NOVA AI Client Installation Instructions\n==========================================\nAssistant: ${codeData.assistantName}\nWebsite: ${codeData.primaryDomain || 'Not set'}\nPlatform: ${activePlat.name}\nPublic Widget ID: ${codeData.widgetId}\n\nCode:\n${activePlat.code}\n\nSteps:\n${(activePlat.steps || []).map((s, i) => `${i + 1}. ${s}`).join('\n')}\n`;
  };

  return (
    <div className="space-y-5">
      <PageHeader
        category="Business Management · Embed Distribution"
        title="Website Installations &amp; Widget Code Generator"
        subtitle="Select a client and website platform to generate preconfigured plugins, React/Next.js components, Shopify snippets, and kits without exposing secrets."
        badge={<StatusBadge tone="emerald">{installs.length} Verified Pings</StatusBadge>}
      />

      <div className="dn-ent-card p-5 space-y-4 text-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="dn-ent-heading text-sm font-bold text-slate-900 dark:text-slate-50 flex items-center gap-1.5">
              <Code2 className="w-4 h-4 text-indigo-600" />
              <span>Platform Owner Installation Center &amp; Code Generator</span>
            </h2>
            <p className="dn-ent-secondary text-slate-600 dark:text-slate-300 mt-0.5">
              Generates prefilled customer installation packages &amp; Preconfigured WordPress ZIPs with zero credentials.
            </p>
          </div>
          <select value={selectedAid} onChange={(e) => { setSelectedAid(e.target.value); setSelectedPlat(''); }} className="px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 font-semibold">
            {assistants.length === 0 && <option value="">No assistant selected</option>}
            {assistants.map((a) => <option key={a.id} value={a.id}>{a.name} ({a.organizationName})</option>)}
          </select>
        </div>

        {codeData && (
          <div className="space-y-4">
            <div className="flex flex-wrap gap-2 items-center">
              <StatusBadge tone={rd.readyForInstall ? 'emerald' : 'amber'}>{rd.readyForInstall ? `Knowledge Ready (${rd.pagesCrawled} pages · ${rd.productsCount} items)` : 'Research Incomplete'}</StatusBadge>
              <StatusBadge tone={codeData.domainVerified ? 'emerald' : 'amber'}>{codeData.domainVerified ? 'Domain Verified' : 'Domain Pending Verification'}</StatusBadge>
              <StatusBadge tone="indigo">Detected: {rd.platform || 'Custom HTML'}</StatusBadge>
              <StatusBadge tone="indigo">Config v{codeData.configVersion}</StatusBadge>
              <StatusBadge tone={rd.installationState === 'live_verified' ? 'emerald' : (rd.installationState === 'render_blocked' ? 'red' : 'neutral')}>Install: {codeData.installationStatus}</StatusBadge>
            </div>

            {rd.installDiagnostics && (
              <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 flex flex-wrap gap-1.5 items-center">
                <span className="font-semibold text-slate-700 dark:text-slate-200 mr-1">Render Diagnostics:</span>
                {[
                  ['Script Loaded', rd.installDiagnostics.scriptLoaded],
                  ['Config Retrieved', rd.installDiagnostics.configRetrieved],
                  ['Mounted', rd.installDiagnostics.containerMounted],
                  ['Robot Rendered', rd.installDiagnostics.robotRendered],
                  ['Launcher Visible', rd.installDiagnostics.launcherVisible],
                  ['Chat Functional', rd.installDiagnostics.chatFunctional],
                  ['AI Verified', rd.installDiagnostics.aiResponseSuccessful],
                ].map(([lbl, ok]) => (
                  <StatusBadge key={lbl} tone={ok ? 'emerald' : 'neutral'}>{ok ? '✓' : '○'} {lbl}</StatusBadge>
                ))}
                {Array.isArray(rd.installDiagnostics.authorizedDomains) && rd.installDiagnostics.authorizedDomains.length > 0 && (
                  <span className="text-slate-600 dark:text-slate-300 ml-1">Authorized: <strong>{rd.installDiagnostics.authorizedDomains.join(', ')}</strong></span>
                )}
                {rd.installDiagnostics.reason && <span className="text-rose-600 font-semibold ml-1">{rd.installDiagnostics.reason}</span>}
              </div>
            )}

            <div>
              <div className="font-bold text-slate-900 dark:text-slate-100 mb-2">1. Select Target Website Platform</div>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2">
                {platOrder.filter((k) => platformsMap[k]).map((k) => {
                  const p = platformsMap[k];
                  const isSel = k === activePlatKey;
                  const isRec = k === codeData.recommendedPlatform;
                  return (
                    <button
                      key={k}
                      type="button"
                      onClick={() => setSelectedPlat(k)}
                      className={`p-2.5 rounded-xl border text-left cursor-pointer transition ${isSel ? 'border-[#5145E5] bg-indigo-50 dark:bg-indigo-950/40' : 'border-slate-200 dark:border-slate-800 hover:border-indigo-400'}`}
                    >
                      <div className="flex items-center justify-between gap-1">
                        <span className="font-bold text-slate-900 dark:text-slate-50">{p.name}</span>
                        {isRec && <span className="px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-800 text-[9px] font-bold">Rec</span>}
                      </div>
                      <div className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">{p.badge}</div>
                    </button>
                  );
                })}
              </div>
            </div>

            {activePlat && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between flex-wrap gap-2">
                    <span className="font-bold text-slate-900 dark:text-slate-100">{activePlat.name} Installation Code</span>
                    <div className="flex flex-wrap gap-1.5">
                      <button type="button" onClick={() => { copyText(activePlat.code); setCopied('code'); }} className="px-2.5 py-1 rounded dn-ent-btn-primary text-[11px] font-semibold cursor-pointer inline-flex items-center gap-1">
                        <Copy className="w-3 h-3" /><span>{copied === 'code' ? 'Copied Code' : 'Copy Code'}</span>
                      </button>
                      <button type="button" onClick={() => downloadSaKit(activePlatKey, 'package')} className="px-2.5 py-1 rounded dn-ent-btn-secondary text-[11px] font-semibold cursor-pointer inline-flex items-center gap-1">
                        <Download className="w-3 h-3" /><span>{activePlat.packageLabel}</span>
                      </button>
                      <button type="button" onClick={() => downloadSaKit(activePlatKey, 'kit')} className="px-2.5 py-1 rounded dn-ent-btn-secondary text-[11px] font-semibold cursor-pointer inline-flex items-center gap-1">
                        <Download className="w-3 h-3" /><span>Complete Kit (.zip)</span>
                      </button>
                    </div>
                  </div>
                  <p className="text-[11px] text-slate-600 dark:text-slate-300">{activePlat.disclosure}</p>
                  <pre className="p-3 rounded-xl bg-slate-950 text-slate-100 font-mono text-[11px] overflow-x-auto select-all max-h-60">{activePlat.code}</pre>
                </div>

                <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <div className="font-bold text-slate-900 dark:text-slate-50">Client Installation Steps &amp; Share Brief</div>
                    <button type="button" onClick={() => { copyText(buildShareBrief()); setCopied('brief'); }} className="px-2.5 py-1 rounded dn-ent-btn-secondary text-[11px] font-semibold cursor-pointer inline-flex items-center gap-1">
                      <Copy className="w-3 h-3" /><span>{copied === 'brief' ? 'Copied Brief' : 'Copy Client Brief'}</span>
                    </button>
                  </div>
                  <ol className="list-decimal pl-4 text-[11.5px] text-slate-700 dark:text-slate-300 space-y-1">
                    {(activePlat.steps || []).map((s, idx) => <li key={idx}>{s}</li>)}
                  </ol>
                  <div className="pt-2 border-t border-slate-200 dark:border-slate-800 text-[11px] text-slate-600 dark:text-slate-400">
                    <div><strong>Public Widget ID:</strong> <code className="font-mono">{codeData.widgetId}</code></div>
                    <div><strong>Last Heartbeat:</strong> {codeData.lastHeartbeat || 'Awaiting live site load'} {codeData.installedDomain ? `(${codeData.installedDomain})` : ''}</div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      <DataTable
        rows={installs}
        rowKey={(i) => i.id}
        emptyTitle="No verified website installations yet"
        emptyDescription="When a customer's website loads embed.js, its verified domain heartbeat appears here."
        columns={[
          { key: 'domain', header: 'Installed Domain', render: (i) => <span className="font-semibold">{i.installed_domain || '—'}</span> },
          { key: 'asst', header: 'Assistant / Widget', render: (i) => <div><div className="font-medium">{i.assistantName}</div><div className="text-[10px] font-mono text-slate-600 dark:text-slate-400">{i.widgetId}</div></div> },
          { key: 'org', header: 'Customer', render: (i) => <span className="text-xs">{i.organizationName}</span> },
          { key: 'plat', header: 'Platform', render: (i) => <StatusBadge tone="neutral">{i.platform || 'html'}</StatusBadge> },
          { key: 'ping', header: 'Last Heartbeat', render: (i) => <span className="font-mono text-xs">{String(i.last_ping_at || '').slice(0, 19)}</span> },
          { key: 'st', header: 'Status', render: (i) => <StatusBadge tone={i.ping_status === 'verified' ? 'emerald' : 'amber'}>{i.ping_status}</StatusBadge> }
        ]}
      />
    </div>
  );
}
