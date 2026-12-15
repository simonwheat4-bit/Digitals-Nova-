import React, { useState, useMemo } from 'react';
import {
  Plus,
  ExternalLink,
  KeyRound,
  Eye,
  Trash2,
  Copy,
  Check,
  ShieldCheck,
  Tag,
  Crown,
  Users,
  Lock,
  Unlock,
  Sparkles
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

const SECTOR_TITLES = {
  ALL: { title: 'All POS & HMS Businesses', sub: 'Manage all registered multi-tenant POS and HMS stores, plans and status.' },
  RESTAURANT: { title: 'Restaurant POS Businesses', sub: 'Restaurants, cafes, dine-in tables and KOT POS workspaces.' },
  CLINIC_HMS: { title: 'Clinic & Hospital HMS Businesses', sub: 'Medical clinics, OPD workflows, patients and treatment ledgers.' },
  PHARMACY: { title: 'Pharmacy POS Businesses', sub: 'Retail pharmacies, batch medicines and expiry tracking workspaces.' },
  RETAIL_MART: { title: 'Retail Mart POS Businesses', sub: 'Superstores, grocery and general retail barcode POS workspaces.' }
};

export function PosBusinessesView({
  sectorFilter = 'ALL',
  safeTenants = [],
  onSelectTenant,
  onCreateTenant,
  onUpdateTenant,
  onDeleteTenant,
  onOpenKeyGenerator,
  onOpenPreview
}) {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [page, setPage] = useState(1);
  const [createOpen, setCreateOpen] = useState(false);
  const [inspectedId, setInspectedId] = useState(null);
  const [editForm, setEditForm] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState('');

  const [newBiz, setNewBiz] = useState({
    name: '',
    subdomain: '',
    address: '',
    phone: '',
    vertical: sectorFilter !== 'ALL' ? sectorFilter : 'RETAIL_MART',
    planType: 'MONTHLY',
    cycleDays: 30,
    monthlyFee: sectorFilter === 'RESTAURANT' ? 6999 : sectorFilter === 'CLINIC_HMS' ? 7999 : sectorFilter === 'PHARMACY' ? 5999 : 4999,
    adminName: '',
    adminUsername: '',
    adminPassword: '123',
    adminPin: '1234',
    packagePreset: sectorFilter === 'CLINIC_HMS' ? 'FULL_CLINIC' : 'STORE_ONLY',
    enabledModules: {
      pos: true,
      inventory: true,
      patientsLedger: sectorFilter === 'CLINIC_HMS'
    }
  });

  const scopedTenants = useMemo(() => {
    const q = search.trim().toLowerCase();
    return safeTenants.filter((t) => {
      if (sectorFilter !== 'ALL' && t.vertical !== sectorFilter) return false;
      const state = String(t?.subscription?.state || 'ACTIVE').toUpperCase();
      const isTrial = String(t?.planType || '').toUpperCase().includes('TRIAL');
      if (statusFilter === 'ACTIVE' && (state !== 'ACTIVE' || isTrial)) return false;
      if (statusFilter === 'TRIAL' && !isTrial) return false;
      if (statusFilter === 'GRACE_PERIOD' && state !== 'GRACE_PERIOD') return false;
      if (statusFilter === 'LOCKED' && state !== 'LOCKED') return false;
      if (q) {
        const hay = `${t.name || ''} ${t.subdomain || ''} ${t.phone || ''} ${t.businessType || ''}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [safeTenants, sectorFilter, statusFilter, search]);

  const inspectedTenant = useMemo(
    () => safeTenants.find((t) => t.id === inspectedId) || null,
    [safeTenants, inspectedId]
  );

  const openInspector = (t) => {
    setInspectedId(t.id);
    setEditForm({
      name: t.name || '',
      logoUrl: t.logoUrl || '',
      address: t.address || '',
      phone: t.phone || '',
      planType: t.planType || 'MONTHLY',
      cycleDays: Number(t.cycleDays || 30),
      monthlyFee: Number(t.monthlyFee || 4999),
      adminPin: t.adminPin || '1234',
      adminName: t.adminUser?.name || `${t.name} Admin`,
      adminUsername: t.adminUser?.username || `admin.${t.subdomain}`,
      adminPassword: t.adminUser?.password || '123',
      enabledModules: t.enabledModules || { pos: true, inventory: true, patientsLedger: t.vertical === 'CLINIC_HMS' }
    });
  };

  const handleSaveCreate = async (e) => {
    e.preventDefault();
    if (!onCreateTenant) return;
    setSaving(true);
    setFeedback('');
    try {
      await onCreateTenant(newBiz);
      setCreateOpen(false);
      setFeedback(`Registered "${newBiz.name}" successfully.`);
      setNewBiz((prev) => ({ ...prev, name: '', subdomain: '', phone: '', address: '', adminName: '', adminUsername: '' }));
    } catch (err) {
      setFeedback(`Error: ${err.message}`);
    } finally {
      setSaving(false);
    }
  };

  const handleSaveEdit = async (e) => {
    e.preventDefault();
    if (!inspectedTenant || !editForm || !onUpdateTenant) return;
    setSaving(true);
    setFeedback('');
    try {
      await onUpdateTenant(inspectedTenant.id, {
        name: editForm.name,
        logoUrl: editForm.logoUrl,
        address: editForm.address,
        phone: editForm.phone,
        planType: editForm.planType,
        cycleDays: Number(editForm.cycleDays || 30),
        monthlyFee: Number(editForm.monthlyFee || 0),
        adminPin: editForm.adminPin,
        enabledModules: editForm.enabledModules,
        adminUser: {
          ...(inspectedTenant.adminUser || {}),
          name: editForm.adminName,
          username: editForm.adminUsername,
          password: editForm.adminPassword
        }
      });
      setInspectedId(null);
      setEditForm(null);
      setFeedback(`Updated "${editForm.name}" cleanly.`);
    } catch (err) {
      setFeedback(`Error: ${err.message}`);
    } finally {
      setSaving(false);
    }
  };

  const hdr = SECTOR_TITLES[sectorFilter] || SECTOR_TITLES.ALL;
  const activeCount = scopedTenants.filter((t) => (t?.subscription?.state || 'ACTIVE') === 'ACTIVE').length;
  const pkrMrr = scopedTenants.reduce((s, t) => s + Number(t.monthlyFee || 0), 0);

  return (
    <div className="space-y-5">
      <PageHeader
        category="Business Management · POS & HMS"
        title={hdr.title}
        subtitle={hdr.sub}
        badge={<StatusBadge tone="indigo">{scopedTenants.length} Businesses</StatusBadge>}
        actions={
          <>
            {onOpenPreview && (
              <button
                type="button"
                onClick={onOpenPreview}
                className="px-3.5 py-2 rounded-lg text-xs font-semibold dn-ent-btn-secondary cursor-pointer"
              >
                Software Preview
              </button>
            )}
            <button
              type="button"
              onClick={() => setCreateOpen(true)}
              className="px-3.5 py-2 rounded-lg text-xs font-semibold dn-ent-btn-primary cursor-pointer inline-flex items-center gap-1.5"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Register Business</span>
            </button>
          </>
        }
      />

      {feedback && (
        <div className="dn-ent-card px-4 py-2.5 text-xs font-medium text-indigo-700 dark:text-indigo-300 border-indigo-200 dark:border-indigo-800 flex items-center justify-between">
          <span>{feedback}</span>
          <button type="button" onClick={() => setFeedback('')} className="text-slate-400 hover:text-slate-700">×</button>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <KpiCard label="Businesses in View" value={scopedTenants.length} icon={Users} tone="indigo" />
        <KpiCard label="Active Subscriptions" value={activeCount} icon={ShieldCheck} tone="emerald" />
        <KpiCard
          label="Monthly Recurring (PKR)"
          value={`Rs. ${pkrMrr.toLocaleString()}`}
          subtext="POS/HMS tier fees in PKR"
          icon={Tag}
          tone="slate"
        />
      </div>

      <FilterBar
        search={search}
        onSearchChange={(v) => { setSearch(v); setPage(1); }}
        searchPlaceholder="Search business name, subdomain, phone..."
        filters={
          <div className="flex flex-wrap items-center gap-1.5">
            {['ALL', 'ACTIVE', 'TRIAL', 'GRACE_PERIOD', 'LOCKED'].map((st) => (
              <button
                key={st}
                type="button"
                onClick={() => { setStatusFilter(st); setPage(1); }}
                className={`px-2.5 py-1.5 rounded-lg text-xs font-medium cursor-pointer ${
                  statusFilter === st
                    ? 'bg-[#5145E5] text-white'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                {st.replace('_', ' ')}
              </button>
            ))}
          </div>
        }
      />

      <DataTable
        rows={scopedTenants}
        page={page}
        pageSize={10}
        onPageChange={setPage}
        rowKey={(r) => r.id || r.subdomain}
        emptyTitle="No matching POS or HMS businesses"
        emptyDescription="Click Register Business to provision a new store or adjust filters."
        columns={[
          {
            key: 'name',
            header: 'Business / Subdomain',
            render: (t) => (
              <div>
                <div className="font-semibold text-slate-900 dark:text-slate-50">{t.name}</div>
                <div className="text-[11px] font-mono text-slate-600 dark:text-slate-300">
                  {t.subdomain}.digitalsnova.com
                </div>
              </div>
            )
          },
          {
            key: 'vertical',
            header: 'Industry',
            render: (t) => <StatusBadge tone="neutral">{t.vertical || 'RETAIL_MART'}</StatusBadge>
          },
          {
            key: 'planType',
            header: 'Plan',
            render: (t) => (
              <div className="text-xs">
                <div className="font-medium text-slate-900 dark:text-slate-100">{t.planType || 'MONTHLY'}</div>
                <div className="text-[11px] text-slate-600 dark:text-slate-300">Day {t.billingCycleDay || 1}/{t.cycleDays || 30}</div>
              </div>
            )
          },
          {
            key: 'monthlyFee',
            header: 'Monthly Fee',
            render: (t) => (
              <span className="font-semibold text-slate-900 dark:text-white dn-ent-tabular">
                Rs. {Number(t.monthlyFee || 0).toLocaleString()}
              </span>
            )
          },
          {
            key: 'status',
            header: 'Status',
            render: (t) => {
              const s = String(t?.subscription?.state || 'ACTIVE').toUpperCase();
              const tone = s === 'ACTIVE' ? 'emerald' : s === 'GRACE_PERIOD' ? 'amber' : 'rose';
              return <StatusBadge tone={tone}>{s}</StatusBadge>;
            }
          },
          {
            key: 'actions',
            header: 'Actions',
            render: (t) => (
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => openInspector(t)}
                  className="px-2.5 py-1 rounded-md text-[11px] font-medium dn-ent-btn-secondary cursor-pointer inline-flex items-center gap-1"
                  title="Inspect & Edit"
                >
                  <Eye className="w-3 h-3" />
                  <span>Inspect</span>
                </button>
                {onOpenKeyGenerator && (
                  <button
                    type="button"
                    onClick={() => onOpenKeyGenerator(t)}
                    className="p-1.5 rounded-md dn-ent-btn-secondary cursor-pointer"
                    title="Generate License Key"
                  >
                    <KeyRound className="w-3.5 h-3.5 text-indigo-600" />
                  </button>
                )}
                {onSelectTenant && (
                  <button
                    type="button"
                    onClick={() => onSelectTenant(t.subdomain)}
                    className="p-1.5 rounded-md dn-ent-btn-secondary cursor-pointer"
                    title="Open Business Portal"
                  >
                    <ExternalLink className="w-3.5 h-3.5 text-emerald-600" />
                  </button>
                )}
                {onDeleteTenant && (
                  <button
                    type="button"
                    onClick={() => setDeleteTarget(t)}
                    className="p-1.5 rounded-md dn-ent-btn-secondary cursor-pointer"
                    title="Delete Tenant"
                  >
                    <Trash2 className="w-3.5 h-3.5 text-rose-500" />
                  </button>
                )}
              </div>
            )
          }
        ]}
      />

      {/* Register Business Drawer */}
      <DetailDrawer
        open={createOpen}
        onClose={() => setCreateOpen(false)}
        title="Register New POS / HMS Business"
        subtitle="Provisions an isolated multi-tenant store workspace and admin login."
        footer={
          <>
            <button type="button" onClick={() => setCreateOpen(false)} className="px-4 py-2 rounded-lg text-xs font-semibold dn-ent-btn-secondary cursor-pointer">
              Cancel
            </button>
            <button type="submit" form="dn-create-biz-form" disabled={saving} className="px-4 py-2 rounded-lg text-xs font-semibold dn-ent-btn-primary cursor-pointer disabled:opacity-50">
              {saving ? 'Provisioning...' : 'Provision Business'}
            </button>
          </>
        }
      >
        <form id="dn-create-biz-form" onSubmit={handleSaveCreate} className="space-y-3 text-xs">
          <div>
            <label className="block font-semibold mb-1">Business Name</label>
            <input required value={newBiz.name} onChange={(e) => setNewBiz({ ...newBiz, name: e.target.value })} placeholder="e.g. City Care Pharmacy" className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-semibold mb-1">Subdomain Slug</label>
              <input required value={newBiz.subdomain} onChange={(e) => setNewBiz({ ...newBiz, subdomain: e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, '') })} placeholder="citycare" className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono" />
            </div>
            <div>
              <label className="block font-semibold mb-1">Industry Vertical</label>
              <select
                value={newBiz.vertical}
                onChange={(e) => {
                  const v = e.target.value;
                  const fee = v === 'RESTAURANT' ? 6999 : v === 'CLINIC_HMS' ? 7999 : v === 'PHARMACY' ? 5999 : 4999;
                  setNewBiz({
                    ...newBiz,
                    vertical: v,
                    monthlyFee: fee,
                    enabledModules: { pos: true, inventory: true, patientsLedger: v === 'CLINIC_HMS' }
                  });
                }}
                className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900"
              >
                <option value="RETAIL_MART">Retail Mart POS</option>
                <option value="RESTAURANT">Restaurant POS</option>
                <option value="PHARMACY">Pharmacy POS</option>
                <option value="CLINIC_HMS">Clinic &amp; Hospital HMS</option>
              </select>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-semibold mb-1">Admin Username</label>
              <input required value={newBiz.adminUsername} onChange={(e) => setNewBiz({ ...newBiz, adminUsername: e.target.value })} placeholder="admin.citycare" className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono" />
            </div>
            <div>
              <label className="block font-semibold mb-1">Admin Password</label>
              <input required value={newBiz.adminPassword} onChange={(e) => setNewBiz({ ...newBiz, adminPassword: e.target.value })} className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono" />
            </div>
          </div>
          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="block font-semibold mb-1">Plan Type</label>
              <select value={newBiz.planType} onChange={(e) => setNewBiz({ ...newBiz, planType: e.target.value, cycleDays: e.target.value === 'TRIAL_3_DAYS' ? 3 : e.target.value === 'YEARLY' ? 365 : 30 })} className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900">
                <option value="TRIAL_3_DAYS">3-Day Trial</option>
                <option value="MONTHLY">Monthly</option>
                <option value="YEARLY">Yearly</option>
                <option value="3_YEARS">3-Year</option>
              </select>
            </div>
            <div>
              <label className="block font-semibold mb-1">Cycle Days</label>
              <input type="number" min="1" value={newBiz.cycleDays} onChange={(e) => setNewBiz({ ...newBiz, cycleDays: Number(e.target.value) })} className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono" />
            </div>
            <div>
              <label className="block font-semibold mb-1">Fee (PKR)</label>
              <input type="number" min="0" value={newBiz.monthlyFee} onChange={(e) => setNewBiz({ ...newBiz, monthlyFee: Number(e.target.value) })} className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-semibold mb-1">Phone</label>
              <input value={newBiz.phone} onChange={(e) => setNewBiz({ ...newBiz, phone: e.target.value })} placeholder="0300-0000000" className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900" />
            </div>
            <div>
              <label className="block font-semibold mb-1">Owner PIN</label>
              <input value={newBiz.adminPin} onChange={(e) => setNewBiz({ ...newBiz, adminPin: e.target.value })} maxLength={6} className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono" />
            </div>
          </div>
        </form>
      </DetailDrawer>

      {/* Tenant Inspector Drawer */}
      <DetailDrawer
        open={Boolean(inspectedTenant && editForm)}
        onClose={() => { setInspectedId(null); setEditForm(null); }}
        title={inspectedTenant?.name || 'Business Inspector'}
        subtitle={inspectedTenant ? `${inspectedTenant.subdomain}.digitalsnova.com · ${inspectedTenant.vertical}` : ''}
        footer={
          <>
            {inspectedTenant && onSelectTenant && (
              <button
                type="button"
                onClick={() => {
                  const sub = inspectedTenant.subdomain;
                  setInspectedId(null);
                  setEditForm(null);
                  onSelectTenant(sub);
                }}
                className="px-3.5 py-2 rounded-lg text-xs font-semibold dn-ent-btn-secondary cursor-pointer mr-auto"
              >
                Open Portal →
              </button>
            )}
            <button type="button" onClick={() => { setInspectedId(null); setEditForm(null); }} className="px-3.5 py-2 rounded-lg text-xs font-semibold dn-ent-btn-secondary cursor-pointer">
              Close
            </button>
            <button type="submit" form="dn-edit-biz-form" disabled={saving} className="px-4 py-2 rounded-lg text-xs font-semibold dn-ent-btn-primary cursor-pointer disabled:opacity-50">
              {saving ? 'Saving...' : 'Save Changes'}
            </button>
          </>
        }
      >
        {editForm && (
          <form id="dn-edit-biz-form" onSubmit={handleSaveEdit} className="space-y-4 text-xs">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block font-semibold mb-1">Business Name</label>
                <input required value={editForm.name} onChange={(e) => setEditForm({ ...editForm, name: e.target.value })} className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900" />
              </div>
              <div>
                <label className="block font-semibold mb-1">Phone</label>
                <input value={editForm.phone} onChange={(e) => setEditForm({ ...editForm, phone: e.target.value })} className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900" />
              </div>
            </div>
            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="block font-semibold mb-1">Plan Type</label>
                <select value={editForm.planType} onChange={(e) => setEditForm({ ...editForm, planType: e.target.value })} className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900">
                  <option value="TRIAL_3_DAYS">3-Day Trial</option>
                  <option value="MONTHLY">Monthly</option>
                  <option value="YEARLY">Yearly</option>
                  <option value="3_YEARS">3-Year</option>
                </select>
              </div>
              <div>
                <label className="block font-semibold mb-1">Cycle Days</label>
                <input type="number" min="1" value={editForm.cycleDays} onChange={(e) => setEditForm({ ...editForm, cycleDays: e.target.value })} className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono" />
              </div>
              <div>
                <label className="block font-semibold mb-1">Fee (PKR)</label>
                <input type="number" min="0" value={editForm.monthlyFee} onChange={(e) => setEditForm({ ...editForm, monthlyFee: e.target.value })} className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono" />
              </div>
            </div>
            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="block font-semibold mb-1">Admin Username</label>
                <input value={editForm.adminUsername} onChange={(e) => setEditForm({ ...editForm, adminUsername: e.target.value })} className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono" />
              </div>
              <div>
                <label className="block font-semibold mb-1">Admin Password</label>
                <input value={editForm.adminPassword} onChange={(e) => setEditForm({ ...editForm, adminPassword: e.target.value })} className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono" />
              </div>
              <div>
                <label className="block font-semibold mb-1">Approval PIN</label>
                <input value={editForm.adminPin} onChange={(e) => setEditForm({ ...editForm, adminPin: e.target.value })} className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono" />
              </div>
            </div>
            <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-800 space-y-2">
              <div className="font-semibold">Enabled Modules</div>
              <div className="flex flex-wrap gap-3">
                {[
                  { k: 'pos', label: 'POS Counter' },
                  { k: 'inventory', label: 'Inventory Management' },
                  { k: 'patientsLedger', label: 'Patients & Ledger (HMS)' }
                ].map((m) => (
                  <label key={m.k} className="inline-flex items-center gap-1.5 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={editForm.enabledModules?.[m.k] !== false}
                      onChange={(e) =>
                        setEditForm({
                          ...editForm,
                          enabledModules: { ...(editForm.enabledModules || {}), [m.k]: e.target.checked }
                        })
                      }
                    />
                    <span>{m.label}</span>
                  </label>
                ))}
              </div>
            </div>
          </form>
        )}
      </DetailDrawer>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={async () => {
          if (deleteTarget && onDeleteTenant) {
            await onDeleteTenant(deleteTarget.id || deleteTarget.subdomain);
            setDeleteTarget(null);
          }
        }}
        title="Delete Registered Business"
        message={`Permanently delete "${deleteTarget?.name || ''}" (${deleteTarget?.subdomain || ''}) and clear its tenant cache? This cannot be undone.`}
        confirmLabel="Delete Business"
      />
    </div>
  );
}

export function PosPricingView({ globalPricing, setGlobalPricing, onSaveGlobalPricing, notice }) {
  const sectors = [
    { prefix: 'retail', label: 'Retail Mart POS', desc: 'Grocery, general stores and superstores' },
    { prefix: 'pharmacy', label: 'Pharmacy POS', desc: 'Chemists, pharmacies and batch expiry stores' },
    { prefix: 'restaurant', label: 'Restaurant POS', desc: 'Restaurants, cafes and KOT kitchens' },
    { prefix: 'clinic', label: 'Clinic & Hospital HMS', desc: 'OPD, appointments, ledgers and pharmacy' }
  ];

  return (
    <div className="space-y-5">
      <PageHeader
        category="Business Management · POS & HMS"
        title="Software Pricing (PKR Tiers)"
        subtitle="Configure 4-sector Monthly, 1-Year and 3-Year POS & HMS subscription fees in Pakistani Rupees."
        badge={<StatusBadge tone="neutral">Currency: PKR (Rs.)</StatusBadge>}
      />

      {notice && (
        <div className="dn-ent-card px-4 py-2.5 text-xs font-medium text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800">
          {notice}
        </div>
      )}

      <form onSubmit={onSaveGlobalPricing} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {sectors.map((sec) => (
            <div key={sec.prefix} className="dn-ent-card p-5 space-y-3">
              <div>
                <h2 className="text-sm font-bold text-slate-900 dark:text-white">{sec.label}</h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">{sec.desc}</p>
              </div>
              <div className="grid grid-cols-3 gap-3 text-xs">
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-200 mb-1">Monthly (Rs.)</label>
                  <input
                    type="number"
                    value={globalPricing?.[`${sec.prefix}Monthly`] ?? 0}
                    onChange={(e) => setGlobalPricing({ ...globalPricing, [`${sec.prefix}Monthly`]: Number(e.target.value) })}
                    className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-semibold dn-ent-tabular"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-200 mb-1">1-Year (Rs.)</label>
                  <input
                    type="number"
                    value={globalPricing?.[`${sec.prefix}Yearly`] ?? 0}
                    onChange={(e) => setGlobalPricing({ ...globalPricing, [`${sec.prefix}Yearly`]: Number(e.target.value) })}
                    className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-semibold dn-ent-tabular"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-200 mb-1">3-Year (Rs.)</label>
                  <input
                    type="number"
                    value={globalPricing?.[`${sec.prefix}ThreeYear`] ?? 0}
                    onChange={(e) => setGlobalPricing({ ...globalPricing, [`${sec.prefix}ThreeYear`]: Number(e.target.value) })}
                    className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-semibold dn-ent-tabular"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="dn-ent-card p-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 text-xs">
            <label className="font-semibold text-slate-700 dark:text-slate-300">Default Free Trial Days:</label>
            <input
              type="number"
              min="1"
              max="30"
              value={globalPricing?.trialDays ?? 3}
              onChange={(e) => setGlobalPricing({ ...globalPricing, trialDays: Number(e.target.value) })}
              className="w-20 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono font-bold"
            />
          </div>
          <button type="submit" className="px-5 py-2.5 rounded-lg text-xs font-semibold dn-ent-btn-primary cursor-pointer">
            Save &amp; Sync POS/HMS Pricing
          </button>
        </div>
      </form>
    </div>
  );
}

export function PosLicensesView({
  safeTenants = [],
  safeLicenseKeys = [],
  onGenerateLicenseKey,
  onToggleLicenseKeyStatus,
  onDeleteLicenseKey
}) {
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [genOpen, setGenOpen] = useState(false);
  const [targetTenantId, setTargetTenantId] = useState('UNASSIGNED');
  const [planType, setPlanType] = useState('MONTHLY');
  const [days, setDays] = useState(30);
  const [fee, setFee] = useState(6999);
  const [copiedId, setCopiedId] = useState(null);
  const [feedback, setFeedback] = useState('');

  const filteredKeys = useMemo(() => {
    const q = search.trim().toLowerCase();
    return safeLicenseKeys.filter((k) => {
      if (!q) return true;
      return `${k.keyCode || ''} ${k.tenantName || ''} ${k.planType || ''} ${k.status || ''}`.toLowerCase().includes(q);
    });
  }, [safeLicenseKeys, search]);

  const handleGenerate = async (e) => {
    e.preventDefault();
    if (!onGenerateLicenseKey) return;
    try {
      const target = safeTenants.find((t) => t.id === targetTenantId);
      const res = await onGenerateLicenseKey({
        tenantId: target ? target.id : 'UNASSIGNED',
        planType,
        cycleDays: Number(days || 30),
        fee: Number(fee || 0),
        notes: `Generated from License Management (${target ? target.name : 'Universal'})`
      });
      if (res?.key?.keyCode) {
        navigator.clipboard?.writeText(res.key.keyCode);
        setFeedback(`Generated and copied license key: ${res.key.keyCode}`);
      }
      setGenOpen(false);
    } catch (err) {
      setFeedback(`Error: ${err.message}`);
    }
  };

  return (
    <div className="space-y-5">
      <PageHeader
        category="Business Management · POS & HMS"
        title="License Management"
        subtitle="Super Admin Master License status and client activation key engine."
        actions={
          <button
            type="button"
            onClick={() => setGenOpen(true)}
            className="px-3.5 py-2 rounded-lg text-xs font-semibold dn-ent-btn-primary cursor-pointer inline-flex items-center gap-1.5"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Generate License Key</span>
          </button>
        }
      />

      {/* Master HQ License Card (moved out of header banner into its proper page!) */}
      <div className="dn-ent-card p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="w-9 h-9 rounded-lg bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
            <Crown className="w-4 h-4" />
          </span>
          <div>
            <div className="text-xs font-bold text-slate-900 dark:text-white">Super Admin HQ — Lifetime Master License</div>
            <div className="text-[11px] text-slate-500 dark:text-slate-400">
              Unrestricted administrative authority across all DigitalsNova workspaces.
            </div>
          </div>
        </div>
        <StatusBadge tone="emerald">Permanent Active</StatusBadge>
      </div>

      {feedback && (
        <div className="dn-ent-card px-4 py-2.5 text-xs font-medium text-indigo-700 dark:text-indigo-300">
          {feedback}
        </div>
      )}

      <FilterBar
        search={search}
        onSearchChange={(v) => { setSearch(v); setPage(1); }}
        searchPlaceholder="Search license code, store, or status..."
      />

      <DataTable
        rows={filteredKeys}
        page={page}
        pageSize={10}
        onPageChange={setPage}
        rowKey={(k) => k.id || k.keyCode}
        emptyTitle="No license keys generated yet"
        emptyDescription="Use Generate License Key to issue monthly, annual or trial activation codes."
        columns={[
          {
            key: 'keyCode',
            header: 'Activation Key',
            render: (k) => (
              <div className="flex items-center gap-2">
                <span className="font-mono font-bold text-slate-900 dark:text-white">{k.keyCode}</span>
                <button
                  type="button"
                  onClick={() => {
                    navigator.clipboard?.writeText(k.keyCode || '');
                    setCopiedId(k.id);
                    setTimeout(() => setCopiedId(null), 1500);
                  }}
                  className="p-1 text-slate-400 hover:text-indigo-600 cursor-pointer"
                  title="Copy Key"
                >
                  {copiedId === k.id ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>
            )
          },
          {
            key: 'tenantName',
            header: 'Target Store',
            render: (k) => <span className="text-xs text-slate-700 dark:text-slate-300">{k.tenantName || k.tenantId || 'Universal'}</span>
          },
          {
            key: 'plan',
            header: 'Plan & Fee',
            render: (k) => (
              <span className="text-xs dn-ent-tabular">
                {k.planType || 'MONTHLY'} ({k.cycleDays || 30}d · Rs. {Number(k.fee || 0).toLocaleString()})
              </span>
            )
          },
          {
            key: 'status',
            header: 'Status',
            render: (k) => (
              <StatusBadge tone={k.status === 'ACTIVE' ? 'emerald' : k.status === 'USED' ? 'indigo' : 'rose'}>
                {k.status || 'ACTIVE'}
              </StatusBadge>
            )
          },
          {
            key: 'actions',
            header: 'Actions',
            render: (k) => (
              <div className="flex items-center gap-1.5">
                {onToggleLicenseKeyStatus && (
                  <button
                    type="button"
                    onClick={() => onToggleLicenseKeyStatus(k.id)}
                    className="p-1.5 rounded-md dn-ent-btn-secondary cursor-pointer"
                    title="Toggle Key Active/Revoked"
                  >
                    {k.status === 'ACTIVE' ? <Lock className="w-3.5 h-3.5 text-amber-500" /> : <Unlock className="w-3.5 h-3.5 text-emerald-500" />}
                  </button>
                )}
                {onDeleteLicenseKey && (
                  <button
                    type="button"
                    onClick={() => onDeleteLicenseKey(k.id)}
                    className="p-1.5 rounded-md dn-ent-btn-secondary cursor-pointer"
                    title="Delete License Key"
                  >
                    <Trash2 className="w-3.5 h-3.5 text-rose-500" />
                  </button>
                )}
              </div>
            )
          }
        ]}
      />

      <DetailDrawer
        open={genOpen}
        onClose={() => setGenOpen(false)}
        title="Generate POS / HMS License Key"
        subtitle="Creates an encrypted activation token redeemable inside a tenant portal."
        footer={
          <>
            <button type="button" onClick={() => setGenOpen(false)} className="px-4 py-2 rounded-lg text-xs font-semibold dn-ent-btn-secondary cursor-pointer">
              Cancel
            </button>
            <button type="submit" form="dn-gen-license-form" className="px-4 py-2 rounded-lg text-xs font-semibold dn-ent-btn-primary cursor-pointer">
              Generate &amp; Copy Key
            </button>
          </>
        }
      >
        <form id="dn-gen-license-form" onSubmit={handleGenerate} className="space-y-4 text-xs">
          <div>
            <label className="block font-semibold mb-1">Target Business</label>
            <select value={targetTenantId} onChange={(e) => setTargetTenantId(e.target.value)} className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900">
              <option value="UNASSIGNED">Universal / Unassigned Key</option>
              {safeTenants.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.name} ({t.subdomain}.digitalsnova.com)
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block font-semibold mb-1">Package Tier</label>
            <select
              value={planType}
              onChange={(e) => {
                const p = e.target.value;
                setPlanType(p);
                if (p === 'TRIAL_3_DAYS') { setDays(3); setFee(0); }
                else if (p === 'MONTHLY') { setDays(30); setFee(6999); }
                else if (p === 'YEARLY') { setDays(365); setFee(69990); }
                else if (p === '3_YEARS') { setDays(1095); setFee(199000); }
              }}
              className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900"
            >
              <option value="TRIAL_3_DAYS">3-Day Trial (Rs. 0)</option>
              <option value="MONTHLY">Monthly Plan (Rs. 6,999)</option>
              <option value="YEARLY">1-Year Package (Rs. 69,990)</option>
              <option value="3_YEARS">3-Year Enterprise (Rs. 199,000)</option>
            </select>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-semibold mb-1">Duration (Days)</label>
              <input type="number" min="1" value={days} onChange={(e) => setDays(e.target.value)} className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono" />
            </div>
            <div>
              <label className="block font-semibold mb-1">Package Fee (PKR)</label>
              <input type="number" min="0" value={fee} onChange={(e) => setFee(e.target.value)} className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono" />
            </div>
          </div>
        </form>
      </DetailDrawer>
    </div>
  );
}
