import React, { useState, useMemo, useEffect, useRef } from 'react';
import {
  ShoppingCart,
  Package,
  PauseCircle,
  Receipt,
  RotateCcw,
  Clock,
  Barcode,
  Plus,
  Minus,
  Trash2,
  Printer,
  CheckCircle2,
  Search
} from 'lucide-react';
import Pos12Shell from '../components/Pos12Shell.jsx';
import { formatRs, Pos12Modal } from '../components/Pos12Charts.jsx';

export default function RetailStaffView({
  tenant,
  currentUser,
  activeRole,
  canViewClinicAdmin,
  canViewSuperAdmin,
  onSwitchRole,
  inventory = [],
  sales = [],
  parkedSales = [],
  activeShift = null,
  closedShifts = [],
  remoteScannedBarcode = null,
  onCheckoutSale,
  onParkCart,
  onUnparkCart,
  onOpenShift,
  onCloseShift,
  onVerifyPinDiscount,
  onAttemptStaffRefund,
  onOpenReceiptModal,
  onOpenScannerModal,
  isOnline,
  offlineQueueCount,
  onSyncOffline,
  onOpenProfileModal,
  onOpenInstallModal,
  onLogout,
  theme,
  onToggleTheme,
  embedded = false
}) {
  const [nav, setNav] = useState('checkout');
  const [query, setQuery] = useState('');
  const [cart, setCart] = useState([]);
  const [paymentMethod, setPaymentMethod] = useState('CASH');
  const [cashTendered, setCashTendered] = useState('');
  const [customerName, setCustomerName] = useState('');
  const [discountAmt, setDiscountAmt] = useState(0);
  const [openingCash, setOpeningCash] = useState('5000');
  const [closingCash, setClosingCash] = useState('');
  const [pinModal, setPinModal] = useState(false);
  const [pinCode, setPinCode] = useState('');
  const [discPct, setDiscPct] = useState('10');
  const [busy, setBusy] = useState(false);
  const [toast, setToast] = useState('');
  const scanRef = useRef(null);

  const addToCart = (item) => {
    const qtyAvail = Number(item.quantity ?? item.stockQty ?? item.stock ?? 0);
    if (qtyAvail <= 0) {
      setToast(`${item.name} is out of stock.`);
      return;
    }
    const price = Number(item.sellingPrice ?? item.sellPrice ?? item.price ?? 0);
    setCart((prev) => {
      const idx = prev.findIndex((c) => c.id === item.id);
      if (idx > -1) return prev.map((c, i) => (i === idx ? { ...c, qty: Math.min(qtyAvail, c.qty + 1) } : c));
      return [...prev, { id: item.id, name: item.name, barcode: item.barcode || '', price, unitPrice: price, qty: 1 }];
    });
  };

  useEffect(() => {
    if (!remoteScannedBarcode?.code) return;
    const code = String(remoteScannedBarcode.code).trim().toLowerCase();
    const match = (inventory || []).find((it) => String(it.barcode || it.sku || '').toLowerCase() === code);
    if (match) {
      addToCart(match);
      setToast(`Scanned: ${match.name}`);
    } else {
      setQuery(remoteScannedBarcode.code);
      setToast(`Barcode ${remoteScannedBarcode.code} not matched in catalog.`);
    }
  }, [remoteScannedBarcode]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'F2') {
        e.preventDefault();
        scanRef.current?.focus();
      } else if (e.key === 'F6') {
        e.preventDefault();
        handleHoldBill();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return (inventory || []).filter((it) => {
      if (!q) return true;
      return `${it.name || ''} ${it.barcode || ''} ${it.sku || ''} ${it.category || ''}`.toLowerCase().includes(q);
    });
  }, [inventory, query]);

  const handleBarcodeEnter = (e) => {
    if (e.key !== 'Enter') return;
    const q = query.trim().toLowerCase();
    if (!q) return;
    const exact = (inventory || []).find((it) => String(it.barcode || it.sku || '').toLowerCase() === q);
    if (exact) {
      e.preventDefault();
      addToCart(exact);
      setQuery('');
    }
  };

  const subtotal = cart.reduce((s, c) => s + Number(c.price || 0) * Number(c.qty || 1), 0);
  const netTotal = Math.max(0, subtotal - Number(discountAmt || 0));
  const changeDue = cashTendered !== '' ? Math.max(0, Number(cashTendered) - netTotal) : 0;

  const handleHoldBill = async () => {
    if (cart.length === 0) return;
    if (onParkCart) await onParkCart({ items: cart, customerName: customerName || 'Walk-in', note: customerName || 'Held checkout' });
    setCart([]);
    setDiscountAmt(0);
    setCashTendered('');
    setToast('Sale parked (F6).');
  };

  const handleCompleteSale = async () => {
    if (cart.length === 0 || !onCheckoutSale) return;
    setBusy(true);
    setToast('');
    try {
      const res = await onCheckoutSale({
        items: cart,
        discountAmount: Number(discountAmt || 0),
        paymentMethod,
        amountPaidToday: netTotal,
        customerName: customerName.trim() || 'Walk-in Customer'
      });
      setCart([]);
      setDiscountAmt(0);
      setCashTendered('');
      setCustomerName('');
      setToast('Sale completed.');
      if (res?.sale && onOpenReceiptModal) onOpenReceiptModal(res.sale);
    } catch (err) {
      setToast(err?.message || 'Unable to complete sale.');
    } finally {
      setBusy(false);
    }
  };

  const navGroups = [
    {
      items: [
        { id: 'checkout', label: 'Checkout', icon: ShoppingCart },
        { id: 'products', label: 'Products', icon: Package },
        { id: 'held', label: 'Held bills', icon: PauseCircle, badge: parkedSales.length || undefined },
        { id: 'receipts', label: 'Receipts', icon: Receipt },
        { id: 'returns', label: 'Returns', icon: RotateCcw },
        { id: 'shift', label: 'My shift', icon: Clock }
      ]
    }
  ];

  const renderCheckout = () => (
    <div className="dn12-pos-grid">
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        <div className="dn12-card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center' }}>
            <div style={{ position: 'relative', flex: '1 1 260px' }}>
              <Barcode className="w-4 h-4" style={{ position: 'absolute', left: 11, top: 10, color: 'var(--accent)' }} />
              <input
                ref={scanRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={handleBarcodeEnter}
                placeholder="Scan barcode or search SKU / product name (F2)..."
                className="dn12-input"
                style={{ paddingLeft: 34 }}
              />
            </div>
            {onOpenScannerModal && (
              <button type="button" onClick={onOpenScannerModal} className="dn12-btn">
                Phone Scanner
              </button>
            )}
          </div>

          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <button type="button" onClick={() => scanRef.current?.focus()} className="dn12-btn dn12-btn-sm">Search · F2</button>
            <button type="button" onClick={handleHoldBill} disabled={cart.length === 0} className="dn12-btn dn12-btn-sm">Hold bill · F6</button>
            <button type="button" onClick={() => setNav('returns')} className="dn12-btn dn12-btn-sm">Return item</button>
            {sales[0] && onOpenReceiptModal && (
              <button type="button" onClick={() => onOpenReceiptModal(sales[0])} className="dn12-btn dn12-btn-sm">Print last receipt</button>
            )}
          </div>
        </div>

        <div className="dn12-card">
          <div className="dn12-table-wrap">
            <table className="dn12-table">
              <thead>
                <tr>
                  <th>SKU / Barcode</th>
                  <th>Product</th>
                  <th>Price</th>
                  <th>Stock</th>
                  <th style={{ textAlign: 'right' }}>Add</th>
                </tr>
              </thead>
              <tbody>
                {filteredProducts.length === 0 ? (
                  <tr><td colSpan={5} style={{ textAlign: 'center', padding: 24, color: 'var(--muted)' }}>No matching retail items.</td></tr>
                ) : (
                  filteredProducts.slice(0, 40).map((it) => {
                    const qty = Number(it.quantity ?? it.stockQty ?? it.stock ?? 0);
                    return (
                      <tr key={it.id}>
                        <td style={{ fontFamily: 'monospace', fontSize: 12 }}>{it.barcode || it.sku || '—'}</td>
                        <td>
                          <div style={{ fontWeight: 600 }}>{it.name}</div>
                          <div style={{ fontSize: 11.5, color: 'var(--muted)' }}>{it.category || 'General'}</div>
                        </td>
                        <td style={{ fontWeight: 600 }}>{formatRs(it.sellingPrice ?? it.sellPrice ?? it.price ?? 0)}</td>
                        <td>
                          <span className={`dn12-pill ${qty <= 0 ? 'dn12-pill-bad' : qty <= 5 ? 'dn12-pill-warn' : 'dn12-pill-good'}`}>
                            {qty} left
                          </span>
                        </td>
                        <td style={{ textAlign: 'right' }}>
                          <button type="button" disabled={qty <= 0} onClick={() => addToCart(it)} className="dn12-btn dn12-btn-sm dn12-btn-primary">
                            + Add
                          </button>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Current Sale Cart */}
      <div className="dn12-cart">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h3 style={{ margin: 0, fontSize: 16, fontWeight: 700 }}>Current Sale</h3>
          <span className="dn12-pill dn12-pill-accent">{cart.reduce((s, c) => s + c.qty, 0)} items</span>
        </div>

        <input value={customerName} onChange={(e) => setCustomerName(e.target.value)} placeholder="Customer name or phone (optional)" className="dn12-input" />

        <div style={{ maxHeight: 240, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 8 }}>
          {cart.length === 0 ? (
            <div style={{ padding: 22, textAlign: 'center', fontSize: 12.5, color: 'var(--muted)', border: '1px dashed var(--border)', borderRadius: 10 }}>
              Scan a barcode or click + Add to start billing.
            </div>
          ) : (
            cart.map((c) => (
              <div key={c.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8, paddingBottom: 8, borderBottom: '1px solid var(--border-soft)' }}>
                <div style={{ minWidth: 0, flex: 1 }}>
                  <div style={{ fontWeight: 600, fontSize: 13 }}>{c.name}</div>
                  <div style={{ fontSize: 11.5, color: 'var(--muted)' }}>{formatRs(c.price)}</div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                  <button type="button" onClick={() => setCart((p) => p.map((x) => x.id === c.id ? { ...x, qty: x.qty - 1 } : x).filter((x) => x.qty > 0))} className="dn12-icon-btn" style={{ width: 26, height: 26 }}><Minus className="w-3 h-3" /></button>
                  <strong style={{ minWidth: 18, textAlign: 'center', fontSize: 12.5 }}>{c.qty}</strong>
                  <button type="button" onClick={() => setCart((p) => p.map((x) => x.id === c.id ? { ...x, qty: x.qty + 1 } : x))} className="dn12-icon-btn" style={{ width: 26, height: 26 }}><Plus className="w-3 h-3" /></button>
                  <button type="button" onClick={() => setCart((p) => p.filter((x) => x.id !== c.id))} className="dn12-icon-btn" style={{ width: 26, height: 26, color: 'var(--bad)' }}><Trash2 className="w-3 h-3" /></button>
                </div>
              </div>
            ))
          )}
        </div>

        <div style={{ borderTop: '1px solid var(--border)', paddingTop: 10, display: 'flex', flexDirection: 'column', gap: 6, fontSize: 13 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>Subtotal</span><strong>{formatRs(subtotal)}</strong></div>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <button type="button" onClick={() => setPinModal(true)} style={{ background: 'none', border: 'none', padding: 0, color: 'var(--accent)', fontWeight: 600, cursor: 'pointer', fontSize: 12.5 }}>+ Apply Discount (PIN)</button>
            <strong>-{formatRs(discountAmt)}</strong>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 16 }}><strong>Net Total</strong><strong style={{ color: 'var(--accent)' }}>{formatRs(netTotal)}</strong></div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 6 }}>
          {['CASH', 'CARD', 'BANK'].map((m) => (
            <button key={m} type="button" onClick={() => setPaymentMethod(m)} className={`dn12-btn dn12-btn-sm ${paymentMethod === m ? 'dn12-btn-primary' : ''}`}>{m}</button>
          ))}
        </div>

        {paymentMethod === 'CASH' && (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: 8, alignItems: 'center' }}>
            <input type="number" value={cashTendered} onChange={(e) => setCashTendered(e.target.value)} placeholder="Cash received" className="dn12-input" />
            <span className="dn12-pill dn12-pill-neutral">Change: {formatRs(changeDue)}</span>
          </div>
        )}

        <button type="button" onClick={handleCompleteSale} disabled={busy || cart.length === 0} className="dn12-btn dn12-btn-primary" style={{ height: 42, fontSize: 14 }}>
          <CheckCircle2 className="w-4 h-4" />
          <span>{busy ? 'Completing...' : `Complete sale · ${formatRs(netTotal)}`}</span>
        </button>
      </div>
    </div>
  );

  const body = (
    <>
      {toast && (
        <div className="dn12-alert dn12-alert-info" style={{ padding: '10px 14px', fontSize: 12.5 }}>
          <span>{toast}</span>
          <button type="button" onClick={() => setToast('')} className="dn12-btn dn12-btn-sm">Dismiss</button>
        </div>
      )}

      {(nav === 'checkout' || nav === 'products') && renderCheckout()}

      {nav === 'held' && (
        <div className="dn12-card">
          <h3 style={{ margin: '0 0 12px 0', fontSize: 16, fontWeight: 700 }}>Held Bills ({parkedSales.length})</h3>
          {parkedSales.length === 0 ? (
            <div style={{ padding: 24, textAlign: 'center', color: 'var(--muted)' }}>No parked sales right now.</div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {parkedSales.map((p) => (
                <div key={p.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: 12, borderRadius: 10, border: '1px solid var(--border)' }}>
                  <div><strong>{p.note || 'Held Bill'}</strong> · {(p.items || []).length} items</div>
                  <button type="button" onClick={async () => { if (onUnparkCart) await onUnparkCart(p.id); setCart(p.items || []); setNav('checkout'); }} className="dn12-btn dn12-btn-sm dn12-btn-primary">Recall</button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {(nav === 'receipts' || nav === 'returns') && (
        <div className="dn12-card">
          <h3 style={{ margin: '0 0 12px 0', fontSize: 16, fontWeight: 700 }}>{nav === 'returns' ? 'Process Return (Manager PIN Guarded)' : 'Recent Sales Receipts'}</h3>
          <div className="dn12-table-wrap">
            <table className="dn12-table">
              <thead><tr><th>Invoice</th><th>Customer</th><th>Total</th><th>Status</th><th style={{ textAlign: 'right' }}>Action</th></tr></thead>
              <tbody>
                {(sales || []).slice(0, 35).map((s) => (
                  <tr key={s.id}>
                    <td style={{ fontWeight: 600 }}>{s.invoiceNumber || s.id}</td>
                    <td>{s.customerName || s.patientName || 'Walk-in'}</td>
                    <td style={{ fontWeight: 600 }}>{formatRs(s.netTotal || 0)}</td>
                    <td><span className={`dn12-pill ${s.refunded ? 'dn12-pill-bad' : 'dn12-pill-good'}`}>{s.refunded ? 'Refunded' : 'Paid'}</span></td>
                    <td style={{ textAlign: 'right' }}>
                      {onOpenReceiptModal && <button type="button" onClick={() => onOpenReceiptModal(s)} className="dn12-btn dn12-btn-sm" style={{ marginRight: 6 }}><Printer className="w-3.5 h-3.5" /></button>}
                      {nav === 'returns' && !s.refunded && onAttemptStaffRefund && (
                        <button type="button" onClick={async () => { try { await onAttemptStaffRefund(s.id); setToast('Return submitted.'); } catch (e) { setToast(e?.message || 'Manager PIN required for refunds.'); } }} className="dn12-btn dn12-btn-sm">
                          Refund
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {nav === 'shift' && (
        <div className="dn12-row-equal">
          <div className="dn12-card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <h3 style={{ margin: 0, fontSize: 16, fontWeight: 700 }}>My Drawer Shift</h3>
            {activeShift ? (
              <>
                <div className="dn12-pill dn12-pill-good" style={{ width: 'fit-content' }}>Shift Active · Opening {formatRs(activeShift.openingCash || 0)}</div>
                <input type="number" value={closingCash} onChange={(e) => setClosingCash(e.target.value)} placeholder="Counted drawer cash (PKR)" className="dn12-input" />
                <button
                  type="button"
                  onClick={async () => {
                    if (!onCloseShift) return;
                    await onCloseShift({ actualCashCounted: Number(closingCash || 0) });
                    setClosingCash('');
                    setToast('Shift closed and reconciled.');
                  }}
                  className="dn12-btn dn12-btn-primary"
                >
                  Close Shift
                </button>
              </>
            ) : (
              <>
                <div className="dn12-pill dn12-pill-neutral" style={{ width: 'fit-content' }}>No active shift</div>
                <input type="number" value={openingCash} onChange={(e) => setOpeningCash(e.target.value)} placeholder="Opening float (PKR)" className="dn12-input" />
                <button
                  type="button"
                  onClick={async () => {
                    if (!onOpenShift) return;
                    await onOpenShift({ openingCash: Number(openingCash || 0) });
                    setToast('Shift opened.');
                  }}
                  className="dn12-btn dn12-btn-primary"
                >
                  Open Shift
                </button>
              </>
            )}
          </div>
          <div className="dn12-card">
            <h3 style={{ margin: '0 0 10px 0', fontSize: 15, fontWeight: 700 }}>Recent Closed Shifts ({closedShifts.length})</h3>
            {closedShifts.slice(0, 6).map((sh) => (
              <div key={sh.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid var(--border-soft)', fontSize: 12.5 }}>
                <span>{String(sh.closedAt || '').slice(0, 10)} · {sh.closedByName || 'Cashier'}</span>
                <strong>Counted {formatRs(sh.actualCashCounted || 0)}</strong>
              </div>
            ))}
          </div>
        </div>
      )}

      <Pos12Modal open={pinModal} title="Apply Discount (Admin PIN)" onClose={() => setPinModal(false)}>
        <form
          onSubmit={async (e) => {
            e.preventDefault();
            try {
              if (onVerifyPinDiscount) await onVerifyPinDiscount({ pin: pinCode, discountPercent: Number(discPct || 0) });
              setDiscountAmt(Math.round((subtotal * Number(discPct || 0)) / 100));
              setPinModal(false);
              setPinCode('');
            } catch (err) {
              setToast(err?.message || 'Incorrect PIN.');
            }
          }}
          style={{ display: 'flex', flexDirection: 'column', gap: 11 }}
        >
          <input type="number" min="1" max="80" value={discPct} onChange={(e) => setDiscPct(e.target.value)} placeholder="Discount %" className="dn12-input" />
          <input type="password" value={pinCode} onChange={(e) => setPinCode(e.target.value)} placeholder="Manager PIN" className="dn12-input" />
          <button type="submit" className="dn12-btn dn12-btn-primary">Verify & Apply</button>
        </form>
      </Pos12Modal>
    </>
  );

  if (embedded) return body;

  const activeItem = navGroups[0].items.find((i) => i.id === nav);

  return (
    <Pos12Shell
      themeClass="dn12-theme-retail"
      isStaffShell
      brandTitle={tenant?.name || 'Retail POS'}
      brandSub="Sales Checkout"
      brandMark="RT"
      navGroups={navGroups}
      activeNav={nav}
      onSelectNav={setNav}
      breadcrumbRoot="Retail POS"
      activeNavLabel={activeItem?.label || 'Checkout'}
      roleLabel="Cashier"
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
      quickSearchItems={navGroups[0].items.map((it) => ({ label: it.label, group: 'Cashier', onRun: () => setNav(it.id) }))}
    >
      <div className="dn12-page-head">
        <div>
          <h1 className="dn12-page-title">{activeItem?.label || 'Checkout'}</h1>
          <p className="dn12-page-sub">Barcode checkout, quick actions (F2/F6), receipts, and drawer shift control.</p>
        </div>
      </div>
      {body}
    </Pos12Shell>
  );
}
