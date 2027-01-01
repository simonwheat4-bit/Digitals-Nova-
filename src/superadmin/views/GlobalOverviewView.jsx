import React from 'react';
import {
  Building2,
  Users,
  CreditCard,
  TrendingUp,
  DollarSign,
  Clock,
  ShieldAlert,
  BellRing,
  Store,
  Sparkles,
  Cpu,
  ArrowRight,
  MonitorPlay,
  Workflow
} from 'lucide-react';
import { PageHeader, KpiCard, StatusBadge, StateNotice } from '../components/DesignSystem.jsx';

export default function GlobalOverviewView({
  safeTenants = [],
  saasOverview = null,
  novaDashboard = null,
  pendingResetCount = 0,
  onNavigate,
  onRefreshAll,
  loadingSaas = false
}) {
  const [productFilter, setProductFilter] = React.useState('ALL');
  const filteredPosTenants = productFilter === 'ALL'
    ? safeTenants
    : safeTenants.filter((t) => String(t?.vertical || '').toUpperCase() === productFilter);

  const activePosTenants = filteredPosTenants.filter((t) => (t?.subscription?.state || 'ACTIVE') === 'ACTIVE');
  const trialPosTenants = filteredPosTenants.filter((t) => String(t?.planType || '').toUpperCase().includes('TRIAL'));
  const paidPosTenants = filteredPosTenants.filter((t) => (t?.subscription?.state || 'ACTIVE') === 'ACTIVE' && !String(t?.planType || '').toUpperCase().includes('TRIAL'));
  const suspendedPosTenants = filteredPosTenants.filter((t) => ['LOCKED', 'GRACE_PERIOD', 'SUSPENDED'].includes(String(t?.subscription?.state || '').toUpperCase()));
  const posMrrPkr = paidPosTenants.reduce((sum, t) => sum + Number(t?.monthlyFee || 0), 0);

  const cm = saasOverview?.commercialMetrics || {};
  const recentPurchases = Array.isArray(saasOverview?.recentPurchases) ? saasOverview.recentPurchases : [];
  const recentNotifs = Array.isArray(saasOverview?.recentNotifications) ? saasOverview.recentNotifications : [];

  const totalRegisteredBusinesses = productFilter === 'ALL' ? (safeTenants.length + Number(cm.totalCustomers || 0)) : filteredPosTenants.length;
  const totalActiveCustomers = productFilter === 'ALL' ? (activePosTenants.length + Number(cm.activePaidCustomers || 0) + Number(cm.freeTrialCustomers || 0)) : activePosTenants.length;
  const totalPaidSubscriptions = productFilter === 'ALL' ? (paidPosTenants.length + Number(cm.activePaidCustomers || 0)) : paidPosTenants.length;
  const totalFreeTrials = productFilter === 'ALL' ? (trialPosTenants.length + Number(cm.freeTrialCustomers || 0)) : trialPosTenants.length;
  const totalSuspended = productFilter === 'ALL' ? (suspendedPosTenants.length + Number(cm.expiredSubscriptions || 0) + Number(cm.cancelledSubscriptions || 0)) : suspendedPosTenants.length;
  const systemAlertsCount = Number(cm.unreadNotifications || 0) + Number(cm.pendingPaymentsCount || 0) + Number(pendingResetCount || 0);

  const chartSeries = Array.isArray(cm.chartSeries) ? cm.chartSeries : [];
  const maxChartVal = Math.max(10, ...chartSeries.map((d) => Number(d.revenueUsd || 0)));

  const sectorCounts = {
    RESTAURANT: safeTenants.filter((t) => t.vertical === 'RESTAURANT').length,
    CLINIC_HMS: safeTenants.filter((t) => t.vertical === 'CLINIC_HMS').length,
    PHARMACY: safeTenants.filter((t) => t.vertical === 'PHARMACY').length,
    RETAIL_MART: safeTenants.filter((t) => !['RESTAURANT', 'CLINIC_HMS', 'PHARMACY'].includes(t.vertical)).length
  };

  const novaHealth = novaDashboard?.settings?.connectionHealth || {};
  const novaStatus = novaHealth.status || 'unknown';
  const novaModel = novaHealth.model || novaDashboard?.settings?.routineModel || 'gemini-3.5-flash-lite';

  return (
    <div className="space-y-6">
      <PageHeader
        category="Overview"
        title="Platform Overview"
        subtitle="Executive health across Cloud POS/HMS tenants, Commercial AI SaaS subscriptions and NOVA AI."
        badge={<StatusBadge tone="emerald">Production Live</StatusBadge>}
        actions={
          <>
            <button
              type="button"
              onClick={() => onNavigate('software-preview')}
              className="px-3.5 py-2 rounded-lg text-xs font-semibold dn-ent-btn-secondary cursor-pointer inline-flex items-center gap-1.5"
            >
              <MonitorPlay className="w-3.5 h-3.5 text-indigo-600" />
              <span>Software Preview</span>
            </button>
            {onRefreshAll && (
              <button
                type="button"
                onClick={onRefreshAll}
                className="px-3.5 py-2 rounded-lg text-xs font-semibold dn-ent-btn-primary cursor-pointer"
              >
                {loadingSaas ? 'Refreshing...' : 'Refresh Metrics'}
              </button>
            )}
          </>
        }
      />

      {/* 8 Executive KPI Cards (Separated currencies clearly) */}
      {/* Unified Product Switcher Bar across all 4 POS/HMS Suites + AI Platforms */}
      <div className="dn-ent-card p-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          {[
            { id: 'ALL', label: 'All Platform', count: safeTenants.length },
            { id: 'RESTAURANT', label: 'Restaurant POS', count: sectorCounts.RESTAURANT },
            { id: 'RETAIL_MART', label: 'Retail POS', count: sectorCounts.RETAIL_MART },
            { id: 'PHARMACY', label: 'Pharmacy POS', count: sectorCounts.PHARMACY },
            { id: 'CLINIC_HMS', label: 'Clinic HMS', count: sectorCounts.CLINIC_HMS }
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setProductFilter(tab.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition inline-flex items-center gap-1.5 ${
                productFilter === tab.id
                  ? 'bg-[#435ac2] text-white shadow-xs'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              <span>{tab.label}</span>
              <span className={`px-1.5 py-0.2 rounded-full text-[10px] ${productFilter === tab.id ? 'bg-white/20 text-white' : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300'}`}>
                {tab.count}
              </span>
            </button>
          ))}
        </div>
        <div className="flex items-center gap-1.5">
          <button type="button" onClick={() => onNavigate('saas-overview')} className="px-2.5 py-1.5 rounded-lg text-xs font-semibold dn-ent-btn-secondary cursor-pointer">
            NOVA AI SaaS
          </button>
          <a href="/admin/rankpulse/" target="_blank" rel="noopener noreferrer" className="px-2.5 py-1.5 rounded-lg text-xs font-semibold dn-ent-btn-secondary cursor-pointer no-underline">
            RankPulse Admin ↗
          </a>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <KpiCard
          label="Total Registered Businesses"
          value={totalRegisteredBusinesses}
          subtext={`${safeTenants.length} POS/HMS stores · ${Number(cm.totalCustomers || 0)} AI SaaS orgs`}
          icon={Building2}
          tone="indigo"
          onClick={() => onNavigate('pos-all')}
        />
        <KpiCard
          label="Active Customers"
          value={totalActiveCustomers}
          subtext={`${activePosTenants.length} active POS · ${Number(cm.activePaidCustomers || 0) + Number(cm.freeTrialCustomers || 0)} active AI SaaS`}
          icon={Users}
          tone="emerald"
          onClick={() => onNavigate('saas-customers')}
        />
        <KpiCard
          label="Paid Subscriptions"
          value={totalPaidSubscriptions}
          subtext={`${paidPosTenants.length} POS paid · ${Number(cm.activePaidCustomers || 0)} AI SaaS paid`}
          icon={CreditCard}
          tone="indigo"
          onClick={() => onNavigate('saas-subscriptions')}
        />
        <KpiCard
          label="Monthly Recurring Revenue"
          value={`$${Number(cm.mrrUsd || 0).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
          subtext={`AI SaaS USD · POS/HMS: Rs. ${posMrrPkr.toLocaleString()}/mo`}
          icon={TrendingUp}
          tone="emerald"
          badge={<StatusBadge tone="indigo">USD + PKR split</StatusBadge>}
          onClick={() => onNavigate('finance-revenue')}
        />
        <KpiCard
          label="Collected Revenue (AI SaaS)"
          value={`$${Number(cm.collectedRevenueUsd || 0).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
          subtext={`Sandbox excluded ($${Number(cm.sandboxVolumeUsd || 0).toFixed(2)} sim)`}
          icon={DollarSign}
          tone="emerald"
          onClick={() => onNavigate('finance-purchases')}
        />
        <KpiCard
          label="Free Trials"
          value={totalFreeTrials}
          subtext={`${trialPosTenants.length} POS 3-day · ${Number(cm.freeTrialCustomers || 0)} AI SaaS trials`}
          icon={Clock}
          tone="amber"
          onClick={() => onNavigate('saas-subscriptions')}
        />
        <KpiCard
          label="Suspended / Expired Accounts"
          value={totalSuspended}
          subtext={`${suspendedPosTenants.length} POS grace/locked · ${Number(cm.expiredSubscriptions || 0)} SaaS expired`}
          icon={ShieldAlert}
          tone="rose"
          onClick={() => onNavigate('saas-subscriptions', { filter: 'expired' })}
        />
        <KpiCard
          label="Important System Alerts"
          value={systemAlertsCount}
          subtext={`${pendingResetCount} resets · ${Number(cm.pendingPaymentsCount || 0)} pending claims · ${Number(cm.unreadNotifications || 0)} alerts`}
          icon={BellRing}
          tone={systemAlertsCount > 0 ? 'rose' : 'slate'}
          onClick={() => onNavigate('platform-support-notifications')}
        />
      </div>

      {/* Middle Row: Compact Revenue Trend + Product Ecosystem Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Compact Revenue Trend */}
        <div className="lg:col-span-5 dn-ent-card p-5 flex flex-col justify-between">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h2 className="dn-ent-heading text-sm font-bold text-slate-900 dark:text-slate-50">Commercial SaaS Revenue Trend</h2>
              <p className="dn-ent-secondary text-xs text-slate-600 dark:text-slate-300">
                Verified USD daily revenue (sandbox excluded)
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('finance-revenue')}
              className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer"
            >
              Full Report →
            </button>
          </div>

          <div className="mt-4">
            {chartSeries.length === 0 ? (
              <div className="h-36 rounded-lg border border-dashed border-slate-300 dark:border-slate-700 flex items-center justify-center text-xs text-slate-600 dark:text-slate-300">
                No verified paid AI SaaS revenue recorded yet in active date window.
              </div>
            ) : (
              <div className="space-y-2">
                <div className="h-36 flex items-end gap-3 pt-3 border-b border-slate-200 dark:border-slate-800 pb-2">
                  {chartSeries.slice(-12).map((pt) => {
                    const hPct = Math.max(8, Math.round((Number(pt.revenueUsd || 0) / maxChartVal) * 100));
                    return (
                      <div key={pt.date} className="flex-1 max-w-[44px] flex flex-col items-center gap-1 group" title={`${pt.date}: $${Number(pt.revenueUsd || 0).toFixed(2)}`}>
                        <div className="w-full bg-slate-100 dark:bg-slate-800 rounded-t-md h-28 flex items-end overflow-hidden">
                          <div
                            className="w-full bg-[#5145E5] rounded-t-md transition-all"
                            style={{ height: `${hPct}%` }}
                          />
                        </div>
                        <span className="text-[10px] font-mono text-slate-600 dark:text-slate-400 truncate max-w-full">
                          {String(pt.date || '').slice(5)}
                        </span>
                      </div>
                    );
                  })}
                </div>
                <div className="flex items-center justify-between text-[11px] text-slate-600 dark:text-slate-300">
                  <span>MRR: <strong className="text-slate-800 dark:text-white dn-ent-tabular">${Number(cm.mrrUsd || 0).toFixed(2)}</strong></span>
                  <span>Gross Contribution: <strong className="text-emerald-600 dark:text-emerald-400 dn-ent-tabular">${Number(cm.grossContributionUsd || 0).toFixed(2)}</strong></span>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Product Ecosystem Overview (Strictly Separated 3 Workspaces) */}
        <div className="lg:col-span-7 dn-ent-card p-5 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="dn-ent-heading text-sm font-bold text-slate-900 dark:text-slate-50">Product Ecosystem Workspaces</h2>
              <p className="dn-ent-secondary text-xs text-slate-600 dark:text-slate-300">
                Cleanly separated management consoles with zero currency or configuration overlap.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {/* Workspace A: POS & HMS */}
            <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/50 flex flex-col justify-between gap-3">
              <div>
                <div className="flex items-center justify-between">
                  <span className="w-8 h-8 rounded-lg bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
                    <Store className="w-4 h-4" />
                  </span>
                  <StatusBadge tone="neutral">{safeTenants.length} Stores</StatusBadge>
                </div>
                <h3 className="dn-ent-heading text-xs font-bold text-slate-900 dark:text-slate-50 mt-3">POS &amp; HMS Software</h3>
                <p className="text-[11px] text-slate-600 dark:text-slate-300 mt-1">
                  Rest: {sectorCounts.RESTAURANT} · Clinic: {sectorCounts.CLINIC_HMS} · Pharm: {sectorCounts.PHARMACY} · Retail: {sectorCounts.RETAIL_MART}
                </p>
                <div className="mt-2 text-xs font-semibold text-slate-900 dark:text-slate-100 dn-ent-tabular">
                  Rs. {posMrrPkr.toLocaleString()} <span className="text-[10px] font-normal text-slate-600 dark:text-slate-400">/mo recurring</span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('pos-all')}
                className="w-full py-1.5 px-3 rounded-lg text-xs font-semibold dn-ent-btn-secondary cursor-pointer flex items-center justify-between"
              >
                <span>Open POS/HMS</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Workspace B: Commercial AI SaaS */}
            <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/50 flex flex-col justify-between gap-3">
              <div>
                <div className="flex items-center justify-between">
                  <span className="w-8 h-8 rounded-lg bg-violet-50 dark:bg-violet-950/60 text-violet-600 dark:text-violet-400 flex items-center justify-center">
                    <Sparkles className="w-4 h-4" />
                  </span>
                  <StatusBadge tone="indigo">{Number(cm.verifiedInstallations || 0)} Installs</StatusBadge>
                </div>
                <h3 className="text-xs font-bold text-slate-900 dark:text-white mt-3">NOVA AI for Business</h3>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
                  {Number(cm.totalCustomers || 0)} orgs · {Number(cm.totalAssistants || 0)} assistants · Controlled Beta
                </p>
                <div className="mt-2 text-xs font-semibold text-slate-800 dark:text-slate-200 dn-ent-tabular">
                  ${Number(cm.mrrUsd || 0).toFixed(2)} <span className="text-[10px] font-normal text-slate-500">USD MRR</span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('saas-overview')}
                className="w-full py-1.5 px-3 rounded-lg text-xs font-semibold dn-ent-btn-secondary cursor-pointer flex items-center justify-between"
              >
                <span>Open AI SaaS</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Workspace C: NOVA AI Intelligence */}
            <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/50 flex flex-col justify-between gap-3">
              <div>
                <div className="flex items-center justify-between">
                  <span className="w-8 h-8 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                    <Cpu className="w-4 h-4" />
                  </span>
                  <StatusBadge tone={novaStatus === 'connected' ? 'emerald' : 'amber'}>
                    {novaStatus === 'connected' ? 'Connected' : 'Ready'}
                  </StatusBadge>
                </div>
                <h3 className="text-xs font-bold text-slate-900 dark:text-white mt-3">NOVA AI Intelligence</h3>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 truncate">
                  Model: {novaModel} {novaHealth.latencyMs ? `(${novaHealth.latencyMs}ms)` : ''}
                </p>
                <div className="mt-2 text-xs font-semibold text-indigo-600 dark:text-indigo-400 flex items-center gap-1">
                  <Workflow className="w-3.5 h-3.5" />
                  <span>Action Registry & Copilot</span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('nova-overview')}
                className="w-full py-1.5 px-3 rounded-lg text-xs font-semibold dn-ent-btn-secondary cursor-pointer flex items-center justify-between"
              >
                <span>Open Intelligence</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Row: Recent Purchases & Compact Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="dn-ent-card p-5 space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold text-slate-900 dark:text-white">Recent Purchases (AI SaaS)</h2>
            <button
              type="button"
              onClick={() => onNavigate('finance-purchases')}
              className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer"
            >
              View All →
            </button>
          </div>
          {recentPurchases.length === 0 ? (
            <StateNotice
              kind="empty"
              title="No verified purchases yet"
              description="Verified paid transactions from Manual Payment approvals or live webhooks will appear here."
            />
          ) : (
            <div className="divide-y divide-slate-100 dark:divide-slate-800">
              {recentPurchases.slice(0, 5).map((p) => (
                <div key={p.id} className="py-2.5 flex items-center justify-between gap-2 text-xs">
                  <div className="min-w-0">
                    <div className="font-semibold text-slate-800 dark:text-slate-100 truncate">
                      {p.organizationName || p.org_name || p.organization_id}
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                      {p.plan_id} · {p.payment_method || p.provider} · {String(p.created_at || '').slice(0, 10)}
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="font-bold text-slate-900 dark:text-white dn-ent-tabular">
                      ${(p.amount_usd !== undefined ? Number(p.amount_usd) : Number(p.amount_cents || 0) / 100).toFixed(2)}
                    </div>
                    <StatusBadge tone={p.status === 'paid' || p.status === 'manual_verified' ? 'emerald' : 'amber'}>
                      {p.status}
                    </StatusBadge>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="dn-ent-card p-5 space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold text-slate-900 dark:text-white">Recent Platform Activity</h2>
            <button
              type="button"
              onClick={() => onNavigate('platform-support-notifications')}
              className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer"
            >
              Notification Center →
            </button>
          </div>
          {recentNotifs.length === 0 ? (
            <StateNotice
              kind="empty"
              title="No recent commercial activity"
              description="Customer registrations, trials, purchases and system alerts appear here as events occur."
            />
          ) : (
            <div className="divide-y divide-slate-100 dark:divide-slate-800">
              {recentNotifs.slice(0, 5).map((n) => (
                <div key={n.id} className="py-2.5 flex items-start justify-between gap-2 text-xs">
                  <div className="min-w-0">
                    <div className="font-semibold text-slate-800 dark:text-slate-100 truncate">{n.title}</div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate mt-0.5">{n.message}</div>
                  </div>
                  <StatusBadge tone={n.is_read ? 'neutral' : 'indigo'}>
                    {n.is_read ? 'Read' : 'New'}
                  </StatusBadge>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
