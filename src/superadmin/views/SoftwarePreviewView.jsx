import React, { useState, useMemo } from 'react';
import {
  Utensils,
  Stethoscope,
  Pill,
  ShoppingBag,
  MonitorPlay,
  Shield,
  ShoppingCart,
  Building2,
  CheckCircle2,
  Lock
} from 'lucide-react';
import { PageHeader, StatusBadge } from '../components/DesignSystem.jsx';

const INDUSTRIES = [
  {
    key: 'RESTAURANT',
    label: 'Restaurant POS & KOT',
    short: 'Restaurant',
    description: '12 Dining tables, Takeaway/Delivery, Waiter assignment, Kitchen Order Tickets and menu recipes.',
    icon: Utensils,
    modules: { pos: true, inventory: true, patientsLedger: false },
    monthlyPkr: 6999
  },
  {
    key: 'CLINIC_HMS',
    label: 'Clinic & Hospital HMS',
    short: 'Clinic HMS',
    description: 'Patient visits, treatment packages, multi-session dues ledger, OPD workflow and pharmacy stock.',
    icon: Stethoscope,
    modules: { pos: true, inventory: true, patientsLedger: true },
    monthlyPkr: 7999
  },
  {
    key: 'PHARMACY',
    label: 'Pharmacy POS',
    short: 'Pharmacy',
    description: 'Medicine formulations, expiry alerts, batch stock control and rapid barcode checkout.',
    icon: Pill,
    modules: { pos: true, inventory: true, patientsLedger: false },
    monthlyPkr: 5999
  },
  {
    key: 'RETAIL_MART',
    label: 'Retail Mart POS',
    short: 'Retail Mart',
    description: 'Superstore barcode scanning, park/hold bills, cashback discounts, shifts and Z-reports.',
    icon: ShoppingBag,
    modules: { pos: true, inventory: true, patientsLedger: false },
    monthlyPkr: 4999
  }
];

export default function SoftwarePreviewView({
  safeTenants = [],
  currentTenant,
  onSelectTenant,
  onSwitchWorkspaceRole,
  canViewSuperAdmin = false
}) {
  const initialSector = INDUSTRIES.some((i) => i.key === currentTenant?.vertical)
    ? currentTenant.vertical
    : 'RESTAURANT';

  const [selectedIndustry, setSelectedIndustry] = useState(initialSector);
  const [selectedSubdomain, setSelectedSubdomain] = useState(
    () => currentTenant?.subdomain || safeTenants[0]?.subdomain || ''
  );
  const [previewRole, setPreviewRole] = useState('CLINIC_ADMIN');
  const [feedback, setFeedback] = useState('');

  const matchingTenants = useMemo(() => {
    const bySector = safeTenants.filter((t) => t.vertical === selectedIndustry);
    return bySector.length > 0 ? bySector : safeTenants;
  }, [safeTenants, selectedIndustry]);

  const effectiveTenant = useMemo(() => {
    return (
      safeTenants.find((t) => t.subdomain === selectedSubdomain) ||
      matchingTenants[0] ||
      currentTenant ||
      null
    );
  }, [safeTenants, matchingTenants, selectedSubdomain, currentTenant]);

  const activeIndMeta = INDUSTRIES.find((i) => i.key === selectedIndustry) || INDUSTRIES[0];

  const handleLaunchPreview = () => {
    if (!canViewSuperAdmin) {
      setFeedback('Unauthorized: Super Admin role required.');
      return;
    }
    try {
      localStorage.setItem('digitalsnova_active_sector', selectedIndustry);
      const u = new URL(window.location.href);
      u.searchParams.set('sector', selectedIndustry);
      if (effectiveTenant?.subdomain) {
        u.searchParams.set('store', effectiveTenant.subdomain);
      }
      window.history.replaceState(null, '', u.toString());
    } catch {}

    if (effectiveTenant?.subdomain && onSelectTenant) {
      onSelectTenant(effectiveTenant.subdomain);
    }
    if (onSwitchWorkspaceRole) {
      onSwitchWorkspaceRole(previewRole);
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        category="Business Management · POS & HMS"
        title="Software Preview Workspace"
        subtitle="Test authorized client portals across industries, tenants and interface roles without cluttering global headers."
        badge={<StatusBadge tone="indigo">Authorized Super Admin Preview</StatusBadge>}
      />

      {!canViewSuperAdmin ? (
        <div className="dn-ent-card p-6 flex items-center gap-3 text-rose-600">
          <Lock className="w-5 h-5" />
          <span className="text-sm font-semibold">Super Admin session is required to launch cross-tenant previews.</span>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Step 1: Industry Vertical Selection */}
          <div className="lg:col-span-7 dn-ent-card p-5 space-y-4">
            <div>
              <h2 className="text-sm font-bold text-slate-900 dark:text-white">1. Select Software Industry</h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Choose one of the 4 supported DigitalsNova POS &amp; HMS verticals.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {INDUSTRIES.map((ind) => {
                const Ic = ind.icon;
                const active = selectedIndustry === ind.key;
                const count = safeTenants.filter((t) => t.vertical === ind.key).length;
                return (
                  <button
                    key={ind.key}
                    type="button"
                    data-preview-industry={ind.key}
                    onClick={() => {
                      setSelectedIndustry(ind.key);
                      const firstMatch = safeTenants.find((t) => t.vertical === ind.key);
                      if (firstMatch?.subdomain) setSelectedSubdomain(firstMatch.subdomain);
                    }}
                    className={`p-4 rounded-xl border text-left transition cursor-pointer flex flex-col justify-between gap-2 ${
                      active
                        ? 'border-[#5145E5] bg-indigo-50/70 dark:bg-indigo-950/40 ring-1 ring-[#5145E5]'
                        : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 bg-white dark:bg-slate-900'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span
                        className={`w-9 h-9 rounded-lg flex items-center justify-center ${
                          active
                            ? 'bg-[#5145E5] text-white'
                            : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                        }`}
                      >
                        <Ic className="w-4 h-4" />
                      </span>
                      <StatusBadge tone={active ? 'indigo' : 'neutral'}>{count} stores</StatusBadge>
                    </div>
                    <div>
                      <div className="text-xs font-bold text-slate-900 dark:text-white">{ind.label}</div>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                        {ind.description}
                      </p>
                    </div>
                    <div className="text-[11px] font-semibold text-indigo-600 dark:text-indigo-400 dn-ent-tabular">
                      Standard Tier: Rs. {ind.monthlyPkr.toLocaleString()}/mo
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 2 & 3: Authorized Tenant, Interface Role & Launch */}
          <div className="lg:col-span-5 dn-ent-card p-5 space-y-5 flex flex-col justify-between">
            <div className="space-y-4">
              <div>
                <h2 className="text-sm font-bold text-slate-900 dark:text-white">2. Select Business &amp; Role</h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Authentication stays preserved as Super Admin while previewing client UI.
                </p>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                  Authorized Tenant Store
                </label>
                <div className="relative">
                  <Building2 className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <select
                    value={effectiveTenant?.subdomain || ''}
                    onChange={(e) => setSelectedSubdomain(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-medium text-slate-900 dark:text-white"
                  >
                    {safeTenants.length === 0 ? (
                      <option value="">No registered businesses yet</option>
                    ) : (
                      safeTenants.map((t) => (
                        <option key={t.id || t.subdomain} value={t.subdomain}>
                          {t.name} ({t.subdomain}.digitalsnova.com · {t.vertical})
                        </option>
                      ))
                    )}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                  Target Interface Role
                </label>
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setPreviewRole('CLINIC_ADMIN')}
                    className={`p-3 rounded-xl border text-left cursor-pointer flex items-center gap-2 transition ${
                      previewRole === 'CLINIC_ADMIN'
                        ? 'border-[#5145E5] bg-indigo-50/70 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-300 font-semibold'
                        : 'border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    <Shield className="w-4 h-4 shrink-0" />
                    <div>
                      <div className="text-xs font-semibold">Store Admin</div>
                      <div className={`text-[11px] ${previewRole === 'CLINIC_ADMIN' ? 'text-indigo-700 dark:text-indigo-200' : 'text-slate-600 dark:text-slate-300'}`}>Reports &amp; Stock</div>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPreviewRole('STAFF')}
                    className={`p-3 rounded-xl border text-left cursor-pointer flex items-center gap-2 transition ${
                      previewRole === 'STAFF'
                        ? 'border-[#5145E5] bg-indigo-50/70 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-300 font-semibold'
                        : 'border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    <ShoppingCart className="w-4 h-4 shrink-0" />
                    <div>
                      <div className="text-xs font-semibold">POS Counter</div>
                      <div className={`text-[11px] ${previewRole === 'STAFF' ? 'text-indigo-700 dark:text-indigo-200' : 'text-slate-600 dark:text-slate-300'}`}>Cashier Terminal</div>
                    </div>
                  </button>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800 space-y-1.5 text-xs">
                <div className="font-semibold text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                  <span>Preview Launch Summary</span>
                </div>
                <div className="text-[11px] text-slate-700 dark:text-slate-300">
                  Industry: <strong>{activeIndMeta.label}</strong>
                </div>
                <div className="text-[11px] text-slate-700 dark:text-slate-300">
                  Tenant: <strong>{effectiveTenant?.name || 'Active Workspace'}</strong>
                </div>
                <div className="text-[11px] text-slate-700 dark:text-slate-300">
                  Modules: POS {activeIndMeta.modules.pos ? 'On' : 'Off'} · Inventory {activeIndMeta.modules.inventory ? 'On' : 'Off'} · Patient Ledger {activeIndMeta.modules.patientsLedger ? 'On' : 'Off'}
                </div>
              </div>

              {feedback && (
                <div className="p-2.5 rounded-lg bg-rose-50 text-rose-700 border border-rose-200 text-xs font-medium">
                  {feedback}
                </div>
              )}
            </div>

            <button
              type="button"
              data-action="launch-software-preview"
              disabled={!effectiveTenant}
              onClick={handleLaunchPreview}
              className="w-full py-2.5 px-4 rounded-lg text-xs font-semibold dn-ent-btn-primary cursor-pointer flex items-center justify-center gap-2 disabled:opacity-50"
            >
              <MonitorPlay className="w-4 h-4" />
              <span>Launch Selected Software</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
