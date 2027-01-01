import React, { useState, useMemo } from 'react';
import {
  LayoutDashboard,
  Utensils,
  LayoutGrid,
  ClipboardList,
  ChefHat,
  BookOpen,
  Boxes,
  Wallet,
  Users,
  BarChart3,
  Plus,
  Trash2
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
  SharedSalesReportsModule
} from '../components/AdminSharedModules.jsx';
import RestaurantStaffView from '../staff/RestaurantStaffView.jsx';

export default function RestaurantAdminView(props) {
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
  const [tableName, setTableName] = useState('');
  const [tableSeats, setTableSeats] = useState('4');
  const [expenseTitle, setExpenseTitle] = useState('');
  const [expenseAmt, setExpenseAmt] = useState('');

  const todayKey = new Date().toISOString().slice(0, 10);
  const todaySales = (sales || []).filter((s) => !s.refunded && String(s.timestamp || s.createdAt || '').startsWith(todayKey));
  const todayRevenue = todaySales.reduce((sum, s) => sum + Number(s.netTotal ?? s.amountPaidToday ?? 0), 0);
  const avgOrder = todaySales.length > 0 ? Math.round(todayRevenue / todaySales.length) : 0;
  const lowStockItems = (inventory || []).filter((it) => Number(it.quantity ?? it.stockQty ?? 0) <= Number(it.minStock ?? 5));
  const tables = Array.isArray(tenant?.tables) && tenant.tables.length > 0
    ? tenant.tables
    : Array.from({ length: 10 }, (_, i) => ({ id: `T${String(i + 1).padStart(2, '0')}`, seats: i % 3 === 0 ? 6 : 4 }));

  const expenses = useMemo(() => {
    return Array.isArray(tenant?.expenses) ? tenant.expenses : [];
  }, [tenant]);

  const series = useMemo(() => buildLast7DaysSeries(sales, [], 25000), [sales]);
  const mix = useMemo(() => computePaymentMix(sales, ['#b95031', '#e87d55', '#f3b29a']), [sales]);

  const addTable = async (e) => {
    e.preventDefault();
    if (!tableName.trim() || !onUpdateSettings) return;
    const next = [...tables, { id: tableName.trim().toUpperCase(), seats: Number(tableSeats || 4) }];
    await onUpdateSettings({ tables: next });
    setTableName('');
  };

  const removeTable = async (tid) => {
    if (!onUpdateSettings) return;
    await onUpdateSettings({ tables: tables.filter((t) => t.id !== tid) });
  };

  const addExpense = async (e) => {
    e.preventDefault();
    if (!expenseTitle.trim() || !expenseAmt || !onUpdateSettings) return;
    const next = [{ id: `exp_${Date.now()}`, title: expenseTitle.trim(), amount: Number(expenseAmt), date: new Date().toISOString().slice(0, 10) }, ...expenses];
    await onUpdateSettings({ expenses: next.slice(0, 100) });
    setExpenseTitle('');
    setExpenseAmt('');
  };

  const navGroups = [
    {
      label: 'Operations',
      items: [
        { id: 'overview', label: 'Overview', icon: LayoutDashboard },
        { id: 'pos', label: 'Live POS', icon: Utensils },
        { id: 'tables', label: 'Tables & floor', icon: LayoutGrid },
        { id: 'orders', label: 'Orders', icon: ClipboardList },
        { id: 'kds', label: 'Kitchen display', icon: ChefHat }
      ]
    },
    {
      label: 'Menu & Finance',
      items: [
        { id: 'menu', label: 'Menu & modifiers', icon: BookOpen },
        { id: 'ingredients', label: 'Ingredients & stock', icon: Boxes, badge: lowStockItems.length || undefined },
        { id: 'expenses', label: 'Expenses', icon: Wallet },
        { id: 'staff', label: 'Staff & shifts', icon: Users },
        { id: 'reports', label: 'Reports', icon: BarChart3 }
      ]
    }
  ];

  const allItems = navGroups.flatMap((g) => g.items);
  const activeItem = allItems.find((i) => i.id === nav);

  return (
    <Pos12Shell
      themeClass="dn12-theme-restaurant"
      brandTitle={tenant?.name || 'Restaurant POS'}
      brandSub="Business Admin"
      brandMark="RP"
      navGroups={navGroups}
      activeNav={nav}
      onSelectNav={setNav}
      breadcrumbRoot="Restaurant POS"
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
      quickSearchItems={allItems.map((it) => ({ label: it.label, group: 'Restaurant Admin', onRun: () => setNav(it.id) }))}
    >
      <div className="dn12-page-head">
        <div>
          <h1 className="dn12-page-title">{activeItem?.label || 'Restaurant Overview'}</h1>
          <p className="dn12-page-sub">{tenant?.name || 'Restaurant'} · Dining floor, live kitchen orders, menu & profit visibility.</p>
        </div>
        {nav === 'overview' && (
          <button type="button" onClick={() => setNav('pos')} className="dn12-btn dn12-btn-primary">
            <Utensils className="w-4 h-4" />
            <span>Open Live POS</span>
          </button>
        )}
      </div>

      {nav === 'overview' && (
        <>
          <div className="dn12-kpi-grid">
            <Pos12KpiCard label="Today revenue" value={formatCompactRs(todayRevenue)} sub={`${todaySales.length} settled orders today`} icon={BarChart3} />
            <Pos12KpiCard label="Active floor tables" value={tables.length} sub="Configured dining seats" icon={LayoutGrid} onClick={() => setNav('tables')} />
            <Pos12KpiCard label="Menu items" value={(inventory || []).length} sub={`${lowStockItems.length} low-stock alert(s)`} icon={BookOpen} onClick={() => setNav('menu')} />
            <Pos12KpiCard label="Average order" value={formatRs(avgOrder)} sub={`${(sales || []).length} total invoices`} icon={ClipboardList} onClick={() => setNav('orders')} />
          </div>

          {lowStockItems.length > 0 && (
            <Pos12AlertBanner
              tone="warn"
              title={`${lowStockItems.length} kitchen ingredient(s) below minimum stock`}
              description={lowStockItems.slice(0, 3).map((x) => `${x.name} (${x.quantity ?? x.stockQty ?? 0})`).join(', ')}
              action={<button type="button" onClick={() => setNav('ingredients')} className="dn12-btn dn12-btn-sm">Review stock</button>}
            />
          )}

          <div className="dn12-row-2">
            <Pos12PairedBars title="7-Day Sales vs Target" subtitle="Settled restaurant receipts (PKR)" series={series} primaryLabel="Actual sales" secondaryLabel="Daily target" />
            <Pos12Donut title="Payment Mix" subtitle="Collected channel breakdown" centerValue={formatCompactRs(mix.total)} centerLabel="Collected" segments={mix.segments} />
          </div>

          <div className="dn12-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
              <h3 style={{ margin: 0, fontSize: 15, fontWeight: 700 }}>Recent Restaurant Orders</h3>
              <button type="button" onClick={() => setNav('orders')} className="dn12-btn dn12-btn-sm">View all orders</button>
            </div>
            <div className="dn12-table-wrap">
              <table className="dn12-table">
                <thead><tr><th>Invoice</th><th>Table / Guest</th><th>Method</th><th>Total</th><th>Status</th></tr></thead>
                <tbody>
                  {(sales || []).length === 0 ? (
                    <tr><td colSpan={5} style={{ textAlign: 'center', padding: 22, color: 'var(--muted)' }}>No orders settled yet. Open Live POS to take your first order.</td></tr>
                  ) : (
                    (sales || []).slice(0, 6).map((s) => (
                      <tr key={s.id}>
                        <td style={{ fontWeight: 600 }}>{s.invoiceNumber || s.id}</td>
                        <td>{s.customerName || s.tableNumber || 'Dine-in'}</td>
                        <td>{s.paymentMethod || 'CASH'}</td>
                        <td style={{ fontWeight: 600 }}>{formatRs(s.netTotal || 0)}</td>
                        <td><span className={`dn12-pill ${s.refunded ? 'dn12-pill-bad' : 'dn12-pill-good'}`}>{s.refunded ? 'Refunded' : 'Paid'}</span></td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}

      {nav === 'pos' && <RestaurantStaffView {...props} embedded initialNav="terminal" />}
      {nav === 'kds' && <RestaurantStaffView {...props} embedded initialNav="kot" />}

      {nav === 'tables' && (
        <div className="dn12-row-equal">
          <div className="dn12-card">
            <h3 style={{ margin: '0 0 12px 0', fontSize: 15, fontWeight: 700 }}>Floor Plan Tables ({tables.length})</h3>
            <div className="dn12-floor-grid">
              {tables.map((t) => (
                <div key={t.id} className="dn12-table-tile" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <strong>{t.id}</strong>
                    <div style={{ fontSize: 11.5, color: 'var(--muted)' }}>{t.seats || 4} seats</div>
                  </div>
                  <button type="button" onClick={() => removeTable(t.id)} className="dn12-icon-btn" style={{ width: 28, height: 28, color: 'var(--bad)' }}><Trash2 className="w-3.5 h-3.5" /></button>
                </div>
              ))}
            </div>
          </div>
          <form onSubmit={addTable} className="dn12-card" style={{ display: 'flex', flexDirection: 'column', gap: 11, height: 'fit-content' }}>
            <h3 style={{ margin: 0, fontSize: 15, fontWeight: 700 }}>Add Dining Table</h3>
            <input required value={tableName} onChange={(e) => setTableName(e.target.value)} placeholder="Table code (e.g. T11 or VIP-1)" className="dn12-input" />
            <input type="number" min="1" max="30" value={tableSeats} onChange={(e) => setTableSeats(e.target.value)} placeholder="Seats" className="dn12-input" />
            <button type="submit" className="dn12-btn dn12-btn-primary"><Plus className="w-4 h-4" /> Save Table</button>
          </form>
        </div>
      )}

      {(nav === 'menu' || nav === 'ingredients') && (
        <SharedInventoryModule
          sector="RESTAURANT"
          inventory={inventory}
          onAddStock={onAddStock}
          onUpdateStock={onUpdateStock}
          onDeleteStock={onDeleteStock}
          onBulkAddProducts={onBulkAddProducts}
          itemLabel={nav === 'menu' ? 'Menu Item' : 'Ingredient'}
        />
      )}

      {(nav === 'orders' || nav === 'reports') && (
        <SharedSalesReportsModule
          title={nav === 'orders' ? 'Order History & Invoices' : 'Restaurant Financial Summary'}
          sales={sales}
          closedShifts={closedShifts}
          onOpenReceiptModal={onOpenReceiptModal}
          onAdminRefundSale={onAdminRefundSale}
          onDeleteSale={onDeleteSale}
        />
      )}

      {nav === 'expenses' && (
        <div className="dn12-row-equal">
          <form onSubmit={addExpense} className="dn12-card" style={{ display: 'flex', flexDirection: 'column', gap: 11, height: 'fit-content' }}>
            <h3 style={{ margin: 0, fontSize: 15, fontWeight: 700 }}>Record Kitchen / Operating Expense</h3>
            <input required value={expenseTitle} onChange={(e) => setExpenseTitle(e.target.value)} placeholder="e.g. Fresh produce purchase" className="dn12-input" />
            <input required type="number" min="1" value={expenseAmt} onChange={(e) => setExpenseAmt(e.target.value)} placeholder="Amount (PKR)" className="dn12-input" />
            <button type="submit" className="dn12-btn dn12-btn-primary"><Plus className="w-4 h-4" /> Save Expense</button>
          </form>
          <div className="dn12-card">
            <h3 style={{ margin: '0 0 10px 0', fontSize: 15, fontWeight: 700 }}>Recorded Expenses ({expenses.length})</h3>
            {expenses.length === 0 ? (
              <div style={{ padding: 20, color: 'var(--muted)', fontSize: 13 }}>No operating expenses recorded yet.</div>
            ) : (
              expenses.map((ex) => (
                <div key={ex.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid var(--border-soft)', fontSize: 13 }}>
                  <span>{ex.title} <span style={{ color: 'var(--muted)', fontSize: 11.5 }}>({ex.date})</span></span>
                  <strong>{formatRs(ex.amount)}</strong>
                </div>
              ))
            )}
          </div>
        </div>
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
    </Pos12Shell>
  );
}
