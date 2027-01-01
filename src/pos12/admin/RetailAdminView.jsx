import React, { useState, useMemo } from 'react';
import {
  LayoutDashboard,
  ShoppingCart,
  Package,
  Boxes,
  Truck,
  Users,
  RotateCcw,
  Clock,
  Building2,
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
  SharedBranchesAndSettingsModule
} from '../components/AdminSharedModules.jsx';
import RetailStaffView from '../staff/RetailStaffView.jsx';

export default function RetailAdminView(props) {
  const {
    tenant,
    currentUser,
    activeRole,
    canViewClinicAdmin,
    canViewSuperAdmin,
    onSwitchRole,
    inventory = [],
    sales = [],
    patients = [],
    users = [],
    closedShifts = [],
    discountRequests = [],
    passwordResetRequests = [],
    onAddStock,
    onUpdateStock,
    onDeleteStock,
    onBulkAddProducts,
    onCreatePatient,
    onCreateStaff,
    onToggleStaff,
    onDeleteStaff,
    onRespondDiscountRequest,
    onResolvePasswordReset,
    onAdminRefundSale,
    onDeleteSale,
    onUpdateSettings,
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
  const [custName, setCustName] = useState('');
  const [custPhone, setCustPhone] = useState('');
  const [poItemId, setPoItemId] = useState('');
  const [poQty, setPoQty] = useState('20');
  const [poSupplier, setPoSupplier] = useState('');
  const [poMsg, setPoMsg] = useState('');

  const todayKey = new Date().toISOString().slice(0, 10);
  const todaySales = (sales || []).filter((s) => !s.refunded && String(s.timestamp || s.createdAt || '').startsWith(todayKey));
  const todayRevenue = todaySales.reduce((sum, s) => sum + Number(s.netTotal ?? s.amountPaidToday ?? 0), 0);
  const avgBasket = todaySales.length > 0 ? Math.round(todayRevenue / todaySales.length) : 0;
  const lowStock = (inventory || []).filter((it) => Number(it.quantity ?? it.stockQty ?? it.stock ?? 0) <= Number(it.minStock ?? 5));

  const series = useMemo(() => buildLast7DaysSeries(sales, [], 20000), [sales]);
  const mix = useMemo(() => computePaymentMix(sales, ['#435ac2', '#5b76df', '#93c5fd']), [sales]);

  const handleLogRestock = async (e) => {
    e.preventDefault();
    const target = (inventory || []).find((it) => it.id === poItemId);
    if (!target || !onUpdateStock) return;
    const nextQty = Number(target.quantity ?? target.stockQty ?? target.stock ?? 0) + Number(poQty || 0);
    await onUpdateStock({ ...target, quantity: nextQty, stockQty: nextQty, lastSupplier: poSupplier.trim() });
    setPoMsg(`Restocked +${poQty} units for "${target.name}".`);
    setPoSupplier('');
  };

  const navGroups = [
    {
      label: 'Store Operations',
      items: [
        { id: 'overview', label: 'Overview', icon: LayoutDashboard },
        { id: 'pos', label: 'Sales terminal', icon: ShoppingCart },
        { id: 'products', label: 'Products', icon: Package },
        { id: 'inventory', label: 'Inventory', icon: Boxes, badge: lowStock.length || undefined },
        { id: 'purchases', label: 'Purchases & suppliers', icon: Truck }
      ]
    },
    {
      label: 'Customers & Control',
      items: [
        { id: 'customers', label: 'Customers', icon: Users },
        { id: 'returns', label: 'Returns & exchanges', icon: RotateCcw },
        { id: 'shifts', label: 'Cash & shifts', icon: Clock },
        { id: 'branches', label: 'Branches & settings', icon: Building2 },
        { id: 'reports', label: 'Reports', icon: BarChart3 }
      ]
    }
  ];

  const allItems = navGroups.flatMap((g) => g.items);
  const activeItem = allItems.find((i) => i.id === nav);

  return (
    <Pos12Shell
      themeClass="dn12-theme-retail"
      brandTitle={tenant?.name || 'Retail POS'}
      brandSub="Business Admin"
      brandMark="RT"
      navGroups={navGroups}
      activeNav={nav}
      onSelectNav={setNav}
      breadcrumbRoot="Retail POS"
      activeNavLabel={activeItem?.label || 'Overview'}
      roleLabel="Business Admin"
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
      quickSearchItems={allItems.map((it) => ({ label: it.label, group: 'Retail Admin', onRun: () => setNav(it.id) }))}
    >
      <div className="dn12-page-head">
        <div>
          <h1 className="dn12-page-title">{activeItem?.label || 'Retail Overview'}</h1>
          <p className="dn12-page-sub">{tenant?.name || 'Retail Store'} · SKUs, barcode checkout, suppliers, branches & shift controls.</p>
        </div>
        {nav === 'overview' && (
          <button type="button" onClick={() => setNav('pos')} className="dn12-btn dn12-btn-primary">
            <ShoppingCart className="w-4 h-4" />
            <span>Open Sales Terminal</span>
          </button>
        )}
      </div>

      {nav === 'overview' && (
        <>
          <div className="dn12-kpi-grid">
            <Pos12KpiCard label="Today sales" value={formatCompactRs(todayRevenue)} sub={`${todaySales.length} receipts today`} icon={BarChart3} />
            <Pos12KpiCard label="Active SKUs" value={(inventory || []).length} sub={`${lowStock.length} low stock alert(s)`} icon={Package} onClick={() => setNav('products')} />
            <Pos12KpiCard label="Avg basket value" value={formatRs(avgBasket)} sub={`${(sales || []).length} total invoices`} icon={ShoppingCart} onClick={() => setNav('reports')} />
            <Pos12KpiCard label="Saved customers" value={(patients || []).length} sub="Customer directory" icon={Users} onClick={() => setNav('customers')} />
          </div>

          {lowStock.length > 0 && (
            <Pos12AlertBanner
              tone="warn"
              title={`${lowStock.length} SKU(s) are below reorder threshold`}
              description={lowStock.slice(0, 4).map((x) => `${x.name} (${x.quantity ?? x.stockQty ?? 0})`).join(', ')}
              action={<button type="button" onClick={() => setNav('purchases')} className="dn12-btn dn12-btn-sm">Restock SKUs</button>}
            />
          )}

          <div className="dn12-row-2">
            <Pos12PairedBars title="7-Day Sales Revenue" subtitle="Completed retail checkout totals (PKR)" series={series} primaryLabel="Actual sales" secondaryLabel="Daily target" />
            <Pos12Donut title="Payment Mix" subtitle="Cash vs Card vs Bank" centerValue={formatCompactRs(mix.total)} centerLabel="Collected" segments={mix.segments} />
          </div>

          <div className="dn12-card">
            <h3 style={{ margin: '0 0 10px 0', fontSize: 15, fontWeight: 700 }}>Recent Checkout Invoices</h3>
            <div className="dn12-table-wrap">
              <table className="dn12-table">
                <thead><tr><th>Invoice</th><th>Customer</th><th>Cashier</th><th>Method</th><th>Total</th></tr></thead>
                <tbody>
                  {(sales || []).length === 0 ? (
                    <tr><td colSpan={5} style={{ textAlign: 'center', padding: 22, color: 'var(--muted)' }}>No sales recorded yet.</td></tr>
                  ) : (
                    (sales || []).slice(0, 6).map((s) => (
                      <tr key={s.id}>
                        <td style={{ fontWeight: 600 }}>{s.invoiceNumber || s.id}</td>
                        <td>{s.customerName || s.patientName || 'Walk-in'}</td>
                        <td>{s.cashierName || 'Staff'}</td>
                        <td>{s.paymentMethod || 'CASH'}</td>
                        <td style={{ fontWeight: 600 }}>{formatRs(s.netTotal || 0)}</td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}

      {nav === 'pos' && <RetailStaffView {...props} embedded />}

      {(nav === 'products' || nav === 'inventory') && (
        <SharedInventoryModule
          sector="RETAIL_MART"
          inventory={inventory}
          onAddStock={onAddStock}
          onUpdateStock={onUpdateStock}
          onDeleteStock={onDeleteStock}
          onBulkAddProducts={onBulkAddProducts}
          itemLabel="Product"
        />
      )}

      {nav === 'purchases' && (
        <div className="dn12-row-equal">
          <form onSubmit={handleLogRestock} className="dn12-card" style={{ display: 'flex', flexDirection: 'column', gap: 11, height: 'fit-content' }}>
            <h3 style={{ margin: 0, fontSize: 15, fontWeight: 700 }}>Receive Supplier Purchase Stock</h3>
            {poMsg && <div className="dn12-pill dn12-pill-good" style={{ padding: '7px 11px', borderRadius: 8 }}>{poMsg}</div>}
            <select required value={poItemId} onChange={(e) => setPoItemId(e.target.value)} className="dn12-select">
              <option value="">Select product to restock...</option>
              {(inventory || []).map((it) => <option key={it.id} value={it.id}>{it.name} (Current: {it.quantity ?? it.stockQty ?? 0})</option>)}
            </select>
            <input required type="number" min="1" value={poQty} onChange={(e) => setPoQty(e.target.value)} placeholder="Received quantity" className="dn12-input" />
            <input value={poSupplier} onChange={(e) => setPoSupplier(e.target.value)} placeholder="Supplier / Distributor name" className="dn12-input" />
            <button type="submit" className="dn12-btn dn12-btn-primary">Update Stock Level</button>
          </form>
          <div className="dn12-card">
            <h3 style={{ margin: '0 0 10px 0', fontSize: 15, fontWeight: 700 }}>Low-Stock Reorder Candidates ({lowStock.length})</h3>
            {lowStock.length === 0 ? (
              <div style={{ padding: 20, color: 'var(--muted)', fontSize: 13 }}>All SKUs have healthy stock quantities.</div>
            ) : (
              lowStock.map((it) => (
                <div key={it.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid var(--border-soft)', fontSize: 13 }}>
                  <span><strong>{it.name}</strong> ({it.barcode || 'No barcode'})</span>
                  <span className="dn12-pill dn12-pill-warn">{it.quantity ?? it.stockQty ?? 0} left</span>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {nav === 'customers' && (
        <div className="dn12-row-equal">
          <div className="dn12-card">
            <h3 style={{ margin: '0 0 10px 0', fontSize: 15, fontWeight: 700 }}>Customer Directory ({patients.length})</h3>
            <div className="dn12-table-wrap">
              <table className="dn12-table">
                <thead><tr><th>Code</th><th>Name</th><th>Phone</th></tr></thead>
                <tbody>
                  {patients.length === 0 ? (
                    <tr><td colSpan={3} style={{ textAlign: 'center', padding: 20, color: 'var(--muted)' }}>No customers saved yet.</td></tr>
                  ) : (
                    patients.map((p) => (
                      <tr key={p.id}>
                        <td style={{ fontFamily: 'monospace', fontSize: 12 }}>#{p.code || '—'}</td>
                        <td style={{ fontWeight: 600 }}>{p.name}</td>
                        <td>{p.phone || '—'}</td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              if (!custName.trim() || !onCreatePatient) return;
              await onCreatePatient({ name: custName.trim(), phone: custPhone.trim() });
              setCustName('');
              setCustPhone('');
            }}
            className="dn12-card"
            style={{ display: 'flex', flexDirection: 'column', gap: 11, height: 'fit-content' }}
          >
            <h3 style={{ margin: 0, fontSize: 15, fontWeight: 700 }}>Add Store Customer</h3>
            <input required value={custName} onChange={(e) => setCustName(e.target.value)} placeholder="Customer name" className="dn12-input" />
            <input value={custPhone} onChange={(e) => setCustPhone(e.target.value)} placeholder="Phone number" className="dn12-input" />
            <button type="submit" className="dn12-btn dn12-btn-primary">Save Customer</button>
          </form>
        </div>
      )}

      {nav === 'returns' && (
        <SharedSalesReportsModule
          title="Returns, Exchanges & Refund Ledger"
          sales={sales}
          onOpenReceiptModal={onOpenReceiptModal}
          onAdminRefundSale={onAdminRefundSale}
        />
      )}

      {nav === 'shifts' && (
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

      {nav === 'branches' && <SharedBranchesAndSettingsModule tenant={tenant} onUpdateSettings={onUpdateSettings} />}

      {nav === 'reports' && (
        <SharedSalesReportsModule
          title="Retail Financial & Shift Closing Reports"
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
