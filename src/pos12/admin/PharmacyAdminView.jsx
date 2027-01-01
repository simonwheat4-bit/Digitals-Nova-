import React, { useState, useMemo } from 'react';
import {
  LayoutDashboard,
  Pill,
  Package,
  Layers,
  AlertTriangle,
  Truck,
  RotateCcw,
  Users,
  BarChart3
} from 'lucide-react';
import Pos12Shell from '../components/Pos12Shell.jsx';
import {
  Pos12KpiCard,
  Pos12PairedBars,
  Pos12Donut,
  Pos12AlertBanner,
  formatCompactRs,
  formatRs,
  buildLast7DaysSeries,
  computePaymentMix
} from '../components/Pos12Charts.jsx';
import {
  SharedInventoryModule,
  SharedStaffModule,
  SharedSalesReportsModule,
  daysUntilDate
} from '../components/AdminSharedModules.jsx';
import PharmacyStaffView from '../staff/PharmacyStaffView.jsx';

export default function PharmacyAdminView(props) {
  const {
    tenant,
    currentUser,
    activeRole,
    canViewClinicAdmin,
    canViewSuperAdmin,
    onSwitchRole,
    inventory = [],
    sales = [],
    users = [],
    closedShifts = [],
    discountRequests = [],
    passwordResetRequests = [],
    onAddStock,
    onUpdateStock,
    onDeleteStock,
    onBulkAddProducts,
    onCreateStaff,
    onToggleStaff,
    onDeleteStaff,
    onRespondDiscountRequest,
    onResolvePasswordReset,
    onAdminRefundSale,
    onDeleteSale,
    onOpenReceiptModal,
    onOpenScannerModal,
    isOnline,
    offlineQueueCount,
    onSyncOffline,
    onOpenProfileModal,
    onOpenInstallModal,
    onLogout,
    theme,
    onToggleTheme
  } = props;

  const [nav, setNav] = useState('overview');
  const [poItemId, setPoItemId] = useState('');
  const [poQty, setPoQty] = useState('30');
  const [poBatch, setPoBatch] = useState('');
  const [poExp, setPoExp] = useState('');
  const [poMsg, setPoMsg] = useState('');

  const todayKey = new Date().toISOString().slice(0, 10);
  const todaySales = (sales || []).filter((s) => !s.refunded && String(s.timestamp || s.createdAt || '').startsWith(todayKey));
  const todayRevenue = todaySales.reduce((sum, s) => sum + Number(s.netTotal ?? s.amountPaidToday ?? 0), 0);

  const expiredItems = (inventory || []).filter((it) => {
    const d = daysUntilDate(it.expiryDate);
    return d !== null && d <= 0;
  });
  const expiringSoon = (inventory || []).filter((it) => {
    const d = daysUntilDate(it.expiryDate);
    return d !== null && d > 0 && d <= 30;
  });

  const series = useMemo(() => buildLast7DaysSeries(sales, [], 18000), [sales]);
  const mix = useMemo(() => computePaymentMix(sales, ['#147a69', '#22a58c', '#8fd6c9']), [sales]);

  const handleReceiveBatch = async (e) => {
    e.preventDefault();
    const target = (inventory || []).find((it) => it.id === poItemId);
    if (!target || !onUpdateStock) return;
    const nextQty = Number(target.quantity ?? target.stockQty ?? target.stock ?? 0) + Number(poQty || 0);
    await onUpdateStock({
      ...target,
      quantity: nextQty,
      stockQty: nextQty,
      batchNumber: poBatch.trim() || target.batchNumber || '',
      expiryDate: poExp || target.expiryDate || ''
    });
    setPoMsg(`Batch restock saved for "${target.name}".`);
    setPoBatch('');
  };

  const navGroups = [
    {
      label: 'Pharmacy Operations',
      items: [
        { id: 'overview', label: 'Overview', icon: LayoutDashboard },
        { id: 'pos', label: 'Pharmacy POS', icon: Pill },
        { id: 'catalog', label: 'Medicine catalog', icon: Package },
        { id: 'batches', label: 'Batch inventory', icon: Layers },
        { id: 'expiry', label: 'Expiry & reorder', icon: AlertTriangle, badge: (expiredItems.length + expiringSoon.length) || undefined }
      ]
    },
    {
      label: 'Compliance & Admin',
      items: [
        { id: 'purchases', label: 'Purchases & suppliers', icon: Truck },
        { id: 'returns', label: 'Returns', icon: RotateCcw },
        { id: 'staff', label: 'Staff', icon: Users },
        { id: 'reports', label: 'Reports', icon: BarChart3 }
      ]
    }
  ];

  const allItems = navGroups.flatMap((g) => g.items);
  const activeItem = allItems.find((i) => i.id === nav);

  return (
    <Pos12Shell
      themeClass="dn12-theme-pharmacy"
      brandTitle={tenant?.name || 'Pharmacy POS'}
      brandSub="Business Admin"
      brandMark="RX"
      navGroups={navGroups}
      activeNav={nav}
      onSelectNav={setNav}
      breadcrumbRoot="Pharmacy POS"
      activeNavLabel={activeItem?.label || 'Overview'}
      roleLabel="Pharmacy Admin"
      currentUser={currentUser}
      tenant={tenant}
      activeRole={activeRole}
      canViewClinicAdmin={canViewClinicAdmin}
      canViewSuperAdmin={canViewSuperAdmin}
      onSwitchRole={onSwitchRole}
      branches={tenant?.branches || []}
      isOnline={isOnline}
      offlineQueueCount={offlineQueueCount}
      onSyncOffline={onSyncOffline}
      discountRequests={discountRequests}
      passwordResetRequests={passwordResetRequests}
      onOpenScannerModal={onOpenScannerModal}
      onOpenProfileModal={onOpenProfileModal}
      onOpenInstallModal={onOpenInstallModal}
      onLogout={onLogout}
      theme={theme}
      onToggleTheme={onToggleTheme}
      quickSearchItems={allItems.map((it) => ({ label: it.label, group: 'Pharmacy Admin', onRun: () => setNav(it.id) }))}
    >
      <div className="dn12-page-head">
        <div>
          <h1 className="dn12-page-title">{activeItem?.label || 'Pharmacy Overview'}</h1>
          <p className="dn12-page-sub">{tenant?.name || 'Pharmacy'} · FEFO batch tracking, expiry safety, dispensing & compliance reports.</p>
        </div>
        {nav === 'overview' && (
          <button type="button" onClick={() => setNav('pos')} className="dn12-btn dn12-btn-primary">
            <Pill className="w-4 h-4" />
            <span>Open Pharmacy POS</span>
          </button>
        )}
      </div>

      {nav === 'overview' && (
        <>
          <div className="dn12-kpi-grid">
            <Pos12KpiCard label="Dispensed today" value={formatCompactRs(todayRevenue)} sub={`${todaySales.length} prescriptions billed`} icon={BarChart3} />
            <Pos12KpiCard label="Medicine SKUs" value={(inventory || []).length} sub="Catalog & active batches" icon={Package} onClick={() => setNav('catalog')} />
            <Pos12KpiCard label="Expiring in 30d" value={expiringSoon.length} sub="Prioritize FEFO clearance" icon={AlertTriangle} onClick={() => setNav('expiry')} />
            <Pos12KpiCard label="Expired (blocked)" value={expiredItems.length} sub="Blocked from sale automatically" icon={Layers} onClick={() => setNav('expiry')} />
          </div>

          {(expiredItems.length > 0 || expiringSoon.length > 0) && (
            <Pos12AlertBanner
              tone="warn"
              title="Pharmacy Batch & Expiry Safety Alert"
              description={`${expiredItems.length} expired batch(es) are automatically blocked at POS; ${expiringSoon.length} batch(es) expire within 30 days.`}
              action={<button type="button" onClick={() => setNav('expiry')} className="dn12-btn dn12-btn-sm">Inspect Batches</button>}
            />
          )}

          <div className="dn12-row-2">
            <Pos12PairedBars title="7-Day Dispensing Revenue" subtitle="Completed pharmacy sales (PKR)" series={series} primaryLabel="Dispensed" secondaryLabel="Daily target" />
            <Pos12Donut title="Payment Mix" subtitle="Collected channel breakdown" centerValue={formatCompactRs(mix.total)} centerLabel="Collected" segments={mix.segments} />
          </div>

          <div className="dn12-card">
            <h3 style={{ margin: '0 0 10px 0', fontSize: 15, fontWeight: 700 }}>Batch Expiry Risk Monitor</h3>
            <div className="dn12-table-wrap">
              <table className="dn12-table">
                <thead><tr><th>Medicine</th><th>Batch #</th><th>Expiry Date</th><th>Qty</th><th>Safety Status</th></tr></thead>
                <tbody>
                  {(inventory || []).length === 0 ? (
                    <tr><td colSpan={5} style={{ textAlign: 'center', padding: 22, color: 'var(--muted)' }}>No medicines added yet.</td></tr>
                  ) : (
                    [...expiredItems, ...expiringSoon, ...(inventory || []).filter((x) => !expiredItems.includes(x) && !expiringSoon.includes(x))].slice(0, 7).map((it) => {
                      const dLeft = daysUntilDate(it.expiryDate);
                      const exp = dLeft !== null && dLeft <= 0;
                      const soon = dLeft !== null && dLeft > 0 && dLeft <= 30;
                      return (
                        <tr key={it.id} className={exp ? 'dn12-row-expired' : ''}>
                          <td style={{ fontWeight: 600 }}>{it.name}</td>
                          <td style={{ fontFamily: 'monospace', fontSize: 12 }}>{it.batchNumber || '—'}</td>
                          <td>{it.expiryDate || '—'}</td>
                          <td>{it.quantity ?? it.stockQty ?? 0}</td>
                          <td>
                            <span className={`dn12-pill ${exp ? 'dn12-pill-bad' : soon ? 'dn12-pill-warn' : 'dn12-pill-good'}`}>
                              {exp ? 'Expired — Blocked' : soon ? `Expiring (${dLeft}d)` : 'Valid'}
                            </span>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}

      {nav === 'pos' && <PharmacyStaffView {...props} embedded />}

      {(nav === 'catalog' || nav === 'batches' || nav === 'expiry') && (
        <SharedInventoryModule
          sector="PHARMACY"
          inventory={inventory}
          onAddStock={onAddStock}
          onUpdateStock={onUpdateStock}
          onDeleteStock={onDeleteStock}
          onBulkAddProducts={onBulkAddProducts}
          mode={nav === 'expiry' ? 'EXPIRY' : 'CATALOG'}
          itemLabel="Medicine"
        />
      )}

      {nav === 'purchases' && (
        <form onSubmit={handleReceiveBatch} className="dn12-card" style={{ maxWidth: 540, display: 'flex', flexDirection: 'column', gap: 11 }}>
          <h3 style={{ margin: 0, fontSize: 15, fontWeight: 700 }}>Receive Medicine Batch (Supplier GRN)</h3>
          {poMsg && <div className="dn12-pill dn12-pill-good" style={{ padding: '7px 11px', borderRadius: 8 }}>{poMsg}</div>}
          <select required value={poItemId} onChange={(e) => setPoItemId(e.target.value)} className="dn12-select">
            <option value="">Select medicine SKU...</option>
            {(inventory || []).map((it) => <option key={it.id} value={it.id}>{it.name} (Stock: {it.quantity ?? it.stockQty ?? 0})</option>)}
          </select>
          <input required type="number" min="1" value={poQty} onChange={(e) => setPoQty(e.target.value)} placeholder="Units received" className="dn12-input" />
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
            <input value={poBatch} onChange={(e) => setPoBatch(e.target.value)} placeholder="New Batch #" className="dn12-input" />
            <input type="date" value={poExp} onChange={(e) => setPoExp(e.target.value)} className="dn12-input" />
          </div>
          <button type="submit" className="dn12-btn dn12-btn-primary">Update Batch Stock</button>
        </form>
      )}

      {nav === 'returns' && (
        <SharedSalesReportsModule
          title="Pharmacy Returns & Refunds"
          sales={sales}
          onOpenReceiptModal={onOpenReceiptModal}
          onAdminRefundSale={onAdminRefundSale}
        />
      )}

      {nav === 'staff' && (
        <SharedStaffModule
          tenant={tenant}
          users={users}
          discountRequests={discountRequests}
          passwordResetRequests={passwordResetRequests}
          onCreateStaff={onCreateStaff}
          onToggleStaff={onToggleStaff}
          onDeleteStaff={onDeleteStaff}
          onRespondDiscountRequest={onRespondDiscountRequest}
          onResolvePasswordReset={onResolvePasswordReset}
        />
      )}

      {nav === 'reports' && (
        <SharedSalesReportsModule
          title="Pharmacy Sales & Shift Audit Reports"
          sales={sales}
          closedShifts={closedShifts}
          onOpenReceiptModal={onOpenReceiptModal}
          onAdminRefundSale={onAdminRefundSale}
          onDeleteSale={onDeleteSale}
        />
      )}
    </Pos12Shell>
  );
}
