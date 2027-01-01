import React, { useState, useMemo, useEffect, useRef } from 'react';
import {
  Utensils,
  LayoutGrid,
  ClipboardList,
  ChefHat,
  Receipt,
  PauseCircle,
  Plus,
  Minus,
  Trash2,
  Printer,
  CheckCircle2,
  Search
} from 'lucide-react';
import Pos12Shell from '../components/Pos12Shell.jsx';
import { formatRs, Pos12Modal } from '../components/Pos12Charts.jsx';

const DEFAULT_TABLES = Array.from({ length: 10 }, (_, i) => ({
  id: `T${String(i + 1).padStart(2, '0')}`,
  seats: i % 3 === 0 ? 6 : 4,
  status: 'AVAILABLE'
}));

export default function RestaurantStaffView({
  tenant,
  currentUser,
  activeRole,
  canViewClinicAdmin,
  canViewSuperAdmin,
  onSwitchRole,
  inventory = [],
  sales = [],
  parkedSales = [],
  onCheckoutSale,
  onParkCart,
  onUnparkCart,
  onOpenReceiptModal,
  onRequestRemoteDiscount,
  onVerifyPinDiscount,
  isOnline,
  offlineQueueCount,
  onSyncOffline,
  onOpenScannerModal,
  onOpenProfileModal,
  onOpenInstallModal,
  onLogout,
  theme,
  onToggleTheme,
  embedded = false,
  initialNav = 'terminal'
}) {
  const [nav, setNav] = useState(initialNav);
  const [orderType, setOrderType] = useState('DINE_IN');
  const [selectedTable, setSelectedTable] = useState('T01');
  const [catFilter, setCatFilter] = useState('ALL');
  const [search, setSearch] = useState('');
  const [cart, setCart] = useState([]);
  const [paymentMethod, setPaymentMethod] = useState('CASH');
  const [discountAmt, setDiscountAmt] = useState(0);
  const [discPinOpen, setDiscPinOpen] = useState(false);
  const [pinInput, setPinInput] = useState('');
  const [requestedPct, setRequestedPct] = useState('10');
  const [busy, setBusy] = useState(false);
  const [toast, setToast] = useState('');
  const [kots, setKots] = useState(() => {
    try { return JSON.parse(localStorage.getItem(`dn_kots_${tenant?.subdomain || 'store'}`) || '[]'); } catch { return []; }
  });

  const searchRef = useRef(null);
  const tables = Array.isArray(tenant?.tables) && tenant.tables.length > 0 ? tenant.tables : DEFAULT_TABLES;

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'F6') {
        e.preventDefault();
        handleHoldBill();
      } else if (e.key === 'F2') {
        e.preventDefault();
        searchRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const categories = useMemo(() => {
    const set = new Set(['ALL']);
    (inventory || []).forEach((it) => { if (it?.category) set.add(String(it.category)); });
    return Array.from(set);
  }, [inventory]);

  const menuItems = useMemo(() => {
    const q = search.trim().toLowerCase();
    return (inventory || []).filter((it) => {
      if (catFilter !== 'ALL' && String(it.category || '') !== catFilter) return false;
      if (q && !`${it.name || ''} ${it.category || ''}`.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [inventory, catFilter, search]);

  const addToCart = (item) => {
    const price = Number(item.sellingPrice ?? item.sellPrice ?? item.price ?? 0);
    setCart((prev) => {
      const idx = prev.findIndex((c) => c.id === item.id);
      if (idx > -1) {
        return prev.map((c, i) => (i === idx ? { ...c, qty: c.qty + 1 } : c));
      }
      return [...prev, { id: item.id, name: item.name, price, unitPrice: price, qty: 1 }];
    });
  };

  const subtotal = cart.reduce((s, c) => s + Number(c.price || 0) * Number(c.qty || 1), 0);
  const netTotal = Math.max(0, subtotal - Number(discountAmt || 0));

  const persistKots = (next) => {
    setKots(next);
    try { localStorage.setItem(`dn_kots_${tenant?.subdomain || 'store'}`, JSON.stringify(next.slice(0, 80))); } catch {}
  };

  const handleSendKot = () => {
    if (cart.length === 0) return;
    const kot = {
      id: `KOT-${Date.now().toString().slice(-4)}`,
      table: orderType === 'DINE_IN' ? selectedTable : orderType,
      items: cart.map((c) => ({ name: c.name, qty: c.qty })),
      cashier: currentUser?.name || 'Staff',
      status: 'PREPARING',
      createdAt: new Date().toISOString()
    };
    persistKots([kot, ...kots]);
    setToast(`Kitchen ticket ${kot.id} sent (${kot.table}).`);
  };

  const handleHoldBill = async () => {
    if (cart.length === 0) return;
    if (onParkCart) {
      await onParkCart({ items: cart, table: selectedTable, orderType, note: `${orderType} ${selectedTable}` });
    }
    setCart([]);
    setDiscountAmt(0);
    setToast('Order held cleanly (F6).');
  };

  const handleSettle = async () => {
    if (cart.length === 0 || !onCheckoutSale) return;
    setBusy(true);
    setToast('');
    try {
      const res = await onCheckoutSale({
        items: cart,
        discountAmount: Number(discountAmt || 0),
        paymentMethod,
        amountPaidToday: netTotal,
        customerName: orderType === 'DINE_IN' ? `Table ${selectedTable}` : orderType,
        orderType,
        tableNumber: selectedTable
      });
      setCart([]);
      setDiscountAmt(0);
      setToast('Order settled and receipt ready.');
      if (res?.sale && onOpenReceiptModal) onOpenReceiptModal(res.sale);
    } catch (e) {
      setToast(e?.message || 'Unable to settle order.');
    } finally {
      setBusy(false);
    }
  };

  const handleApplyPinDiscount = async (e) => {
    e.preventDefault();
    const pct = Math.min(80, Math.max(0, Number(requestedPct || 0)));
    if (onVerifyPinDiscount) {
      try {
        await onVerifyPinDiscount({ pin: pinInput, discountPercent: pct });
        setDiscountAmt(Math.round((subtotal * pct) / 100));
        setDiscPinOpen(false);
        setPinInput('');
        setToast(`Applied ${pct}% manager discount.`);
      } catch (err) {
        setToast(err?.message || 'Invalid manager PIN.');
      }
    }
  };

  const navGroups = [
    {
      items: [
        { id: 'terminal', label: 'Order terminal', icon: Utensils },
        { id: 'tables', label: 'Tables', icon: LayoutGrid },
        { id: 'active', label: 'Active orders', icon: ClipboardList, badge: kots.filter((k) => k.status !== 'SERVED').length || undefined },
        { id: 'kot', label: 'Kitchen tickets', icon: ChefHat },
        { id: 'receipts', label: 'Receipts', icon: Receipt },
        { id: 'held', label: 'Held bills', icon: PauseCircle, badge: parkedSales.length || undefined }
      ]
    }
  ];

  const renderTerminal = () => (
    <div className="dn12-pos-grid">
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        {/* Order Mode + Tables */}
        <div className="dn12-card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', gap: 6 }}>
              {[['DINE_IN', 'Dine-in'], ['TAKEAWAY', 'Takeaway'], ['DELIVERY', 'Delivery']].map(([k, lbl]) => (
                <button key={k} type="button" onClick={() => setOrderType(k)} className={`dn12-btn dn12-btn-sm ${orderType === k ? 'dn12-btn-primary' : ''}`}>
                  {lbl}
                </button>
              ))}
            </div>
            <span className="dn12-pill dn12-pill-accent">{orderType === 'DINE_IN' ? `Selected: ${selectedTable}` : orderType}</span>
          </div>

          {orderType === 'DINE_IN' && (
            <div className="dn12-floor-grid">
              {tables.map((t) => {
                const activeKot = kots.find((k) => k.table === t.id && k.status !== 'SERVED');
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setSelectedTable(t.id)}
                    className={`dn12-table-tile ${selectedTable === t.id ? 'dn12-table-active' : ''}`}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <strong style={{ fontSize: 13 }}>{t.id}</strong>
                      <span className={`dn12-dot ${activeKot ? 'dn12-dot-warn' : 'dn12-dot-good'}`} />
                    </div>
                    <div style={{ fontSize: 11, color: 'var(--muted)', marginTop: 3 }}>
                      {activeKot ? 'Occupied' : `${t.seats || 4} seats`}
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Menu Picker */}
        <div className="dn12-card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center' }}>
            <div style={{ position: 'relative', flex: '1 1 220px' }}>
              <Search className="w-4 h-4" style={{ position: 'absolute', left: 10, top: 10, color: 'var(--muted)' }} />
              <input ref={searchRef} value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search menu items (F2)..." className="dn12-input" style={{ paddingLeft: 32 }} />
            </div>
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
              {categories.slice(0, 6).map((c) => (
                <button key={c} type="button" onClick={() => setCatFilter(c)} className={`dn12-btn dn12-btn-sm ${catFilter === c ? 'dn12-btn-primary' : ''}`}>
                  {c === 'ALL' ? 'All Menu' : c}
                </button>
              ))}
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(165px, 1fr))', gap: 10 }}>
            {menuItems.length === 0 ? (
              <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: 26, color: 'var(--muted)', fontSize: 13 }}>
                No menu items added yet. Admin can add dishes in Menu & modifiers.
              </div>
            ) : (
              menuItems.map((it) => (
                <button
                  key={it.id}
                  type="button"
                  onClick={() => addToCart(it)}
                  className="dn12-table-tile"
                  style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', minHeight: 84 }}
                >
                  <div>
                    <div style={{ fontWeight: 600, fontSize: 13, color: 'var(--ink)' }}>{it.name}</div>
                    <div style={{ fontSize: 11, color: 'var(--muted)' }}>{it.category || 'Menu'}</div>
                  </div>
                  <div style={{ fontWeight: 700, fontSize: 13.5, color: 'var(--accent)', marginTop: 8 }}>
                    {formatRs(it.sellingPrice ?? it.sellPrice ?? it.price ?? 0)}
                  </div>
                </button>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Current Order Cart */}
      <div className="dn12-cart">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h3 style={{ margin: 0, fontSize: 16, fontWeight: 700 }}>Current Order</h3>
            <div style={{ fontSize: 12, color: 'var(--muted)' }}>{orderType === 'DINE_IN' ? `Table ${selectedTable}` : orderType}</div>
          </div>
          <span className="dn12-pill dn12-pill-accent">{cart.reduce((s, c) => s + c.qty, 0)} items</span>
        </div>

        <div style={{ maxHeight: 270, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 8 }}>
          {cart.length === 0 ? (
            <div style={{ padding: 24, textAlign: 'center', fontSize: 12.5, color: 'var(--muted)', border: '1px dashed var(--border)', borderRadius: 10 }}>
              Tap dishes on the left to build this table order.
            </div>
          ) : (
            cart.map((c) => (
              <div key={c.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8, paddingBottom: 8, borderBottom: '1px solid var(--border-soft)' }}>
                <div style={{ minWidth: 0, flex: 1 }}>
                  <div style={{ fontWeight: 600, fontSize: 13 }}>{c.name}</div>
                  <div style={{ fontSize: 11.5, color: 'var(--muted)' }}>{formatRs(c.price)} each</div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                  <button type="button" onClick={() => setCart((p) => p.map((x) => x.id === c.id ? { ...x, qty: x.qty - 1 } : x).filter((x) => x.qty > 0))} className="dn12-icon-btn" style={{ width: 26, height: 26 }}><Minus className="w-3 h-3" /></button>
                  <strong style={{ minWidth: 20, textAlign: 'center', fontSize: 12.5 }}>{c.qty}</strong>
                  <button type="button" onClick={() => setCart((p) => p.map((x) => x.id === c.id ? { ...x, qty: x.qty + 1 } : x))} className="dn12-icon-btn" style={{ width: 26, height: 26 }}><Plus className="w-3 h-3" /></button>
                  <button type="button" onClick={() => setCart((p) => p.filter((x) => x.id !== c.id))} className="dn12-icon-btn" style={{ width: 26, height: 26, color: 'var(--bad)' }}><Trash2 className="w-3 h-3" /></button>
                </div>
              </div>
            ))
          )}
        </div>

        <div style={{ borderTop: '1px solid var(--border)', paddingTop: 10, display: 'flex', flexDirection: 'column', gap: 6, fontSize: 13 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>Subtotal</span><strong>{formatRs(subtotal)}</strong></div>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>Discount</span><strong>-{formatRs(discountAmt)}</strong></div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 16, paddingTop: 4 }}><strong>Total Payable</strong><strong style={{ color: 'var(--accent)' }}>{formatRs(netTotal)}</strong></div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 7 }}>
          <button type="button" onClick={handleHoldBill} disabled={cart.length === 0} className="dn12-btn dn12-btn-sm">Hold bill · F6</button>
          <button type="button" onClick={handleSendKot} disabled={cart.length === 0} className="dn12-btn dn12-btn-sm">Send KOT</button>
          <button type="button" onClick={() => setDiscPinOpen(true)} disabled={cart.length === 0} className="dn12-btn dn12-btn-sm">Discount</button>
          <button type="button" onClick={() => { setCart([]); setDiscountAmt(0); }} disabled={cart.length === 0} className="dn12-btn dn12-btn-sm">Clear bill</button>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 6 }}>
          {['CASH', 'CARD', 'BANK'].map((m) => (
            <button key={m} type="button" onClick={() => setPaymentMethod(m)} className={`dn12-btn dn12-btn-sm ${paymentMethod === m ? 'dn12-btn-primary' : ''}`}>{m}</button>
          ))}
        </div>

        <button type="button" onClick={handleSettle} disabled={busy || cart.length === 0} className="dn12-btn dn12-btn-primary" style={{ height: 42, fontSize: 14 }}>
          <CheckCircle2 className="w-4 h-4" />
          <span>{busy ? 'Settling...' : `Settle bill · ${formatRs(netTotal)}`}</span>
        </button>
      </div>
    </div>
  );

  const body = (
    <>
      {toast && (
        <div className="dn12-alert dn12-alert-info" style={{ padding: '10px 14px', fontSize: 12.5 }}>
          <span>{toast}</span>
          <button type="button" onClick={() => setToast('')} className="dn12-btn dn12-btn-sm">Close</button>
        </div>
      )}

      {nav === 'terminal' && renderTerminal()}

      {nav === 'tables' && (
        <div className="dn12-card">
          <h3 style={{ margin: '0 0 12px 0', fontSize: 16, fontWeight: 700 }}>Dining Floor Tables</h3>
          <div className="dn12-floor-grid">
            {tables.map((t) => {
              const activeKot = kots.find((k) => k.table === t.id && k.status !== 'SERVED');
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => { setSelectedTable(t.id); setOrderType('DINE_IN'); setNav('terminal'); }}
                  className="dn12-table-tile"
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                    <strong>{t.id}</strong>
                    <span className={`dn12-pill ${activeKot ? 'dn12-pill-warn' : 'dn12-pill-good'}`}>
                      {activeKot ? 'Occupied' : 'Available'}
                    </span>
                  </div>
                  <div style={{ fontSize: 12, color: 'var(--muted)' }}>{t.seats || 4} seats · Tap to open order</div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {(nav === 'active' || nav === 'kot') && (
        <div className="dn12-card">
          <h3 style={{ margin: '0 0 12px 0', fontSize: 16, fontWeight: 700 }}>Kitchen Order Tickets (KOT)</h3>
          {kots.length === 0 ? (
            <div style={{ padding: 24, textAlign: 'center', color: 'var(--muted)' }}>No kitchen tickets sent in this session yet.</div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: 12 }}>
              {kots.map((k) => (
                <div key={k.id} className="dn12-card" style={{ padding: 14, background: 'var(--surface-alt)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                    <strong>{k.id} · {k.table}</strong>
                    <span className={`dn12-pill ${k.status === 'SERVED' ? 'dn12-pill-good' : 'dn12-pill-warn'}`}>{k.status}</span>
                  </div>
                  <ul style={{ margin: '0 0 10px 0', paddingLeft: 16, fontSize: 12.5 }}>
                    {(k.items || []).map((it, idx) => <li key={idx}>{it.qty}x {it.name}</li>)}
                  </ul>
                  {k.status !== 'SERVED' && (
                    <button
                      type="button"
                      onClick={() => persistKots(kots.map((x) => (x.id === k.id ? { ...x, status: 'SERVED' } : x)))}
                      className="dn12-btn dn12-btn-sm dn12-btn-primary"
                      style={{ width: '100%' }}
                    >
                      Mark Ready / Served
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {nav === 'receipts' && (
        <div className="dn12-card">
          <h3 style={{ margin: '0 0 12px 0', fontSize: 16, fontWeight: 700 }}>Recent Receipts</h3>
          <div className="dn12-table-wrap">
            <table className="dn12-table">
              <thead><tr><th>Invoice</th><th>Order / Table</th><th>Method</th><th>Total</th><th style={{ textAlign: 'right' }}>Print</th></tr></thead>
              <tbody>
                {(sales || []).slice(0, 30).map((s) => (
                  <tr key={s.id}>
                    <td style={{ fontWeight: 600 }}>{s.invoiceNumber || s.id}</td>
                    <td>{s.customerName || s.patientName || 'Guest'}</td>
                    <td>{s.paymentMethod || 'CASH'}</td>
                    <td style={{ fontWeight: 600 }}>{formatRs(s.netTotal || 0)}</td>
                    <td style={{ textAlign: 'right' }}>
                      {onOpenReceiptModal && <button type="button" onClick={() => onOpenReceiptModal(s)} className="dn12-btn dn12-btn-sm"><Printer className="w-3.5 h-3.5" /></button>}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {nav === 'held' && (
        <div className="dn12-card">
          <h3 style={{ margin: '0 0 12px 0', fontSize: 16, fontWeight: 700 }}>Held Bills ({parkedSales.length})</h3>
          {parkedSales.length === 0 ? (
            <div style={{ padding: 24, textAlign: 'center', color: 'var(--muted)' }}>No held orders. Press F6 in the terminal to hold an active bill.</div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {parkedSales.map((p) => (
                <div key={p.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: 12, borderRadius: 10, border: '1px solid var(--border)' }}>
                  <div>
                    <strong>{p.note || p.table || 'Held Order'}</strong>
                    <div style={{ fontSize: 12, color: 'var(--muted)' }}>{(p.items || []).length} items</div>
                  </div>
                  <button
                    type="button"
                    onClick={async () => {
                      if (onUnparkCart) await onUnparkCart(p.id);
                      setCart(p.items || []);
                      setNav('terminal');
                    }}
                    className="dn12-btn dn12-btn-sm dn12-btn-primary"
                  >
                    Resume Order
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      <Pos12Modal open={discPinOpen} title="Manager PIN Discount Authorization" onClose={() => setDiscPinOpen(false)}>
        <form onSubmit={handleApplyPinDiscount} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div>
            <label style={{ display: 'block', fontSize: 12, fontWeight: 600, marginBottom: 4 }}>Discount %</label>
            <input type="number" min="1" max="80" value={requestedPct} onChange={(e) => setRequestedPct(e.target.value)} className="dn12-input" />
          </div>
          <div>
            <label style={{ display: 'block', fontSize: 12, fontWeight: 600, marginBottom: 4 }}>Admin PIN</label>
            <input type="password" value={pinInput} onChange={(e) => setPinInput(e.target.value)} placeholder="Enter Admin PIN" className="dn12-input" />
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
            {onRequestRemoteDiscount && (
              <button
                type="button"
                onClick={async () => {
                  await onRequestRemoteDiscount({ discountPercent: Number(requestedPct || 10), cashierName: currentUser?.name || 'Staff' });
                  setDiscPinOpen(false);
                  setToast('Remote discount request sent to Manager.');
                }}
                className="dn12-btn"
              >
                Request Approval
              </button>
            )}
            <button type="submit" className="dn12-btn dn12-btn-primary">Verify PIN & Apply</button>
          </div>
        </form>
      </Pos12Modal>
    </>
  );

  if (embedded) return body;

  const activeItem = navGroups[0].items.find((i) => i.id === nav);

  return (
    <Pos12Shell
      themeClass="dn12-theme-restaurant"
      isStaffShell
      brandTitle={tenant?.name || 'Restaurant POS'}
      brandSub="Order Terminal"
      brandMark="R"
      navGroups={navGroups}
      activeNav={nav}
      onSelectNav={setNav}
      breadcrumbRoot="Restaurant POS"
      activeNavLabel={activeItem?.label || 'Order terminal'}
      roleLabel="Cashier / Server"
      currentUser={currentUser}
      tenant={tenant}
      activeRole={activeRole}
      canViewClinicAdmin={canViewClinicAdmin}
      canViewSuperAdmin={canViewSuperAdmin}
      onSwitchRole={onSwitchRole}
      isOnline={isOnline}
      offlineQueueCount={offlineQueueCount}
      onSyncOffline={onSyncOffline}
      onOpenScannerModal={onOpenScannerModal}
      onOpenProfileModal={onOpenProfileModal}
      onOpenInstallModal={onOpenInstallModal}
      onLogout={onLogout}
      theme={theme}
      onToggleTheme={onToggleTheme}
      quickSearchItems={navGroups[0].items.map((it) => ({ label: it.label, group: 'Staff', onRun: () => setNav(it.id) }))}
    >
      <div className="dn12-page-head">
        <div>
          <h1 className="dn12-page-title">{activeItem?.label || 'Order terminal'}</h1>
          <p className="dn12-page-sub">Fast table & takeaway ordering with kitchen tickets and F6 hold bill.</p>
        </div>
      </div>
      {body}
    </Pos12Shell>
  );
}
