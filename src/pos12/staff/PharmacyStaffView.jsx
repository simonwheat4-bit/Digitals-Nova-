import React, { useState, useMemo, useEffect, useRef } from 'react';
import {
  Pill,
  Search,
  Layers,
  AlertTriangle,
  Receipt,
  PauseCircle,
  Plus,
  Minus,
  Trash2,
  Printer,
  CheckCircle2,
  XCircle
} from 'lucide-react';
import Pos12Shell from '../components/Pos12Shell.jsx';
import { formatRs, Pos12AlertBanner } from '../components/Pos12Charts.jsx';
import { daysUntilDate } from '../components/AdminSharedModules.jsx';

export default function PharmacyStaffView({
  tenant,
  currentUser,
  activeRole,
  canViewClinicAdmin,
  canViewSuperAdmin,
  onSwitchRole,
  inventory = [],
  sales = [],
  parkedSales = [],
  remoteScannedBarcode = null,
  onCheckoutSale,
  onParkCart,
  onUnparkCart,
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
  const [nav, setNav] = useState('dispensing');
  const [query, setQuery] = useState('');
  const [cart, setCart] = useState([]);
  const [patientName, setPatientName] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('CASH');
  const [busy, setBusy] = useState(false);
  const [toast, setToast] = useState('');
  const searchRef = useRef(null);

  const isExpiredItem = (it) => {
    const d = daysUntilDate(it?.expiryDate);
    return d !== null && d <= 0;
  };

  const addToCart = (item) => {
    if (isExpiredItem(item)) {
      setToast(`BLOCKED: ${item.name} (Batch ${item.batchNumber || 'N/A'}) is expired and cannot be dispensed.`);
      return;
    }
    const qtyAvail = Number(item.quantity ?? item.stockQty ?? item.stock ?? 0);
    if (qtyAvail <= 0) {
      setToast(`${item.name} is out of stock.`);
      return;
    }
    const price = Number(item.sellingPrice ?? item.sellPrice ?? item.price ?? 0);
    setCart((prev) => {
      const idx = prev.findIndex((c) => c.id === item.id);
      if (idx > -1) return prev.map((c, i) => (i === idx ? { ...c, qty: Math.min(qtyAvail, c.qty + 1) } : c));
      return [...prev, { id: item.id, name: item.name, batchNumber: item.batchNumber || '', expiryDate: item.expiryDate || '', price, unitPrice: price, qty: 1 }];
    });
  };

  useEffect(() => {
    if (!remoteScannedBarcode?.code) return;
    const code = String(remoteScannedBarcode.code).trim().toLowerCase();
    const match = (inventory || []).find((it) => String(it.barcode || it.sku || '').toLowerCase() === code);
    if (match) addToCart(match);
  }, [remoteScannedBarcode]);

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

  const sortedMedicines = useMemo(() => {
    const q = query.trim().toLowerCase();
    return [...(inventory || [])]
      .filter((it) => !q || `${it.name || ''} ${it.barcode || ''} ${it.batchNumber || ''} ${it.manufacturer || ''}`.toLowerCase().includes(q))
      .sort((a, b) => {
        const da = daysUntilDate(a.expiryDate) ?? 9999;
        const db = daysUntilDate(b.expiryDate) ?? 9999;
        return da - db;
      });
  }, [inventory, query]);

  const batchAlerts = useMemo(() => {
    return (inventory || []).filter((it) => {
      const d = daysUntilDate(it.expiryDate);
      return (d !== null && d <= 45) || Number(it.quantity ?? it.stockQty ?? 0) <= Number(it.minStock ?? 5);
    });
  }, [inventory]);

  const expiredCount = (inventory || []).filter(isExpiredItem).length;
  const subtotal = cart.reduce((s, c) => s + Number(c.price || 0) * Number(c.qty || 1), 0);

  const handleHoldBill = async () => {
    if (cart.length === 0) return;
    if (onParkCart) await onParkCart({ items: cart, customerName: patientName || 'Patient', note: patientName || 'Held prescription' });
    setCart([]);
    setToast('Dispensing bill held (F6).');
  };

  const handleCompleteDispensing = async () => {
    if (cart.length === 0 || !onCheckoutSale) return;
    // Double safety guard: reject any expired line item
    if (cart.some((c) => daysUntilDate(c.expiryDate) !== null && daysUntilDate(c.expiryDate) <= 0)) {
      setToast('Cannot dispense expired medicine batch.');
      return;
    }
    setBusy(true);
    setToast('');
    try {
      const res = await onCheckoutSale({
        items: cart,
        paymentMethod,
        amountPaidToday: subtotal,
        customerName: patientName.trim() || 'Walk-in Patient'
      });
      setCart([]);
      setPatientName('');
      setToast('Dispensing completed & receipt generated.');
      if (res?.sale && onOpenReceiptModal) onOpenReceiptModal(res.sale);
    } catch (e) {
      setToast(e?.message || 'Unable to complete dispensing.');
    } finally {
      setBusy(false);
    }
  };

  const navGroups = [
    {
      items: [
        { id: 'dispensing', label: 'Dispensing POS', icon: Pill },
        { id: 'lookup', label: 'Medicine lookup', icon: Search },
        { id: 'batches', label: 'Batch stock', icon: Layers },
        { id: 'alerts', label: 'Expiry alerts', icon: AlertTriangle, badge: batchAlerts.length || undefined },
        { id: 'receipts', label: 'Receipts', icon: Receipt },
        { id: 'held', label: 'Held bills', icon: PauseCircle, badge: parkedSales.length || undefined }
      ]
    }
  ];

  const renderDispensing = () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      <Pos12AlertBanner
        tone="warn"
        title="Batch and expiry protection active"
        description={`Expired medicines (${expiredCount} batches) are automatically blocked at checkout; near-expiry stock is sorted first (FEFO).`}
      />

      <div className="dn12-pos-grid">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div className="dn12-card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div style={{ position: 'relative' }}>
              <Search className="w-4 h-4" style={{ position: 'absolute', left: 11, top: 10, color: 'var(--accent)' }} />
              <input
                ref={searchRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search medicine generic/brand, batch # or scan barcode (F2)..."
                className="dn12-input"
                style={{ paddingLeft: 34 }}
              />
            </div>

            <div className="dn12-table-wrap">
              <table className="dn12-table">
                <thead>
                  <tr>
                    <th>Medicine</th>
                    <th>Batch & Expiry</th>
                    <th>Price</th>
                    <th>Qty</th>
                    <th style={{ textAlign: 'right' }}>Dispense</th>
                  </tr>
                </thead>
                <tbody>
                  {sortedMedicines.length === 0 ? (
                    <tr><td colSpan={5} style={{ textAlign: 'center', padding: 24, color: 'var(--muted)' }}>No medicines in catalog yet.</td></tr>
                  ) : (
                    sortedMedicines.slice(0, 40).map((it) => {
                      const dLeft = daysUntilDate(it.expiryDate);
                      const exp = dLeft !== null && dLeft <= 0;
                      const soon = dLeft !== null && dLeft > 0 && dLeft <= 30;
                      const qty = Number(it.quantity ?? it.stockQty ?? it.stock ?? 0);
                      return (
                        <tr key={it.id} className={exp ? 'dn12-row-expired' : ''}>
                          <td>
                            <div style={{ fontWeight: 600 }}>{it.name}</div>
                            <div style={{ fontSize: 11.5, color: 'var(--muted)' }}>{it.manufacturer || it.supplier || it.category || 'Medicine'}</div>
                          </td>
                          <td>
                            <div style={{ fontSize: 12, fontWeight: 600 }}>{it.batchNumber || '—'}</div>
                            <div style={{ fontSize: 11.5, color: exp ? 'var(--bad)' : soon ? 'var(--warn)' : 'var(--muted)' }}>
                              {it.expiryDate ? `${it.expiryDate}${exp ? ' · EXPIRED' : soon ? ` (${dLeft}d)` : ''}` : 'No expiry'}
                            </div>
                          </td>
                          <td style={{ fontWeight: 600 }}>{formatRs(it.sellingPrice ?? it.sellPrice ?? it.price ?? 0)}</td>
                          <td>{qty}</td>
                          <td style={{ textAlign: 'right' }}>
                            {exp ? (
                              <button type="button" disabled className="dn12-btn dn12-btn-sm" style={{ color: 'var(--bad)', borderColor: '#fecaca', background: '#fef2f2' }}>
                                <XCircle className="w-3.5 h-3.5" />
                                <span>Blocked</span>
                              </button>
                            ) : (
                              <button type="button" disabled={qty <= 0} onClick={() => addToCart(it)} className="dn12-btn dn12-btn-sm dn12-btn-primary">
                                + Add
                              </button>
                            )}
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

        {/* Right Side: Batch Alerts + Dispensing Bill */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div className="dn12-card" style={{ padding: 14 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
              <strong style={{ fontSize: 13.5 }}>Batch alerts</strong>
              <span className="dn12-pill dn12-pill-warn">{batchAlerts.length} flagged</span>
            </div>
            {batchAlerts.length === 0 ? (
              <div style={{ fontSize: 12, color: 'var(--muted)' }}>All medicine batches healthy.</div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                {batchAlerts.slice(0, 4).map((b) => {
                  const exp = isExpiredItem(b);
                  return (
                    <div key={b.id} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, padding: '6px 8px', borderRadius: 8, background: 'var(--surface-alt)' }}>
                      <span style={{ fontWeight: 600 }}>{b.name}</span>
                      <span className={`dn12-pill ${exp ? 'dn12-pill-bad' : 'dn12-pill-warn'}`}>{exp ? 'Expired' : b.expiryDate || 'Low stock'}</span>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          <div className="dn12-cart" style={{ position: 'static' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3 style={{ margin: 0, fontSize: 16, fontWeight: 700 }}>Dispensing Bill</h3>
              <span className="dn12-pill dn12-pill-accent">{cart.reduce((s, c) => s + c.qty, 0)} units</span>
            </div>
            <input value={patientName} onChange={(e) => setPatientName(e.target.value)} placeholder="Patient / Walk-in name" className="dn12-input" />
            <div style={{ maxHeight: 220, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 8 }}>
              {cart.length === 0 ? (
                <div style={{ padding: 18, textAlign: 'center', fontSize: 12.5, color: 'var(--muted)', border: '1px dashed var(--border)', borderRadius: 10 }}>
                  Select valid non-expired medicines to dispense.
                </div>
              ) : (
                cart.map((c) => (
                  <div key={c.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8, paddingBottom: 6, borderBottom: '1px solid var(--border-soft)' }}>
                    <div style={{ minWidth: 0, flex: 1 }}>
                      <div style={{ fontWeight: 600, fontSize: 13 }}>{c.name}</div>
                      <div style={{ fontSize: 11, color: 'var(--muted)' }}>{formatRs(c.price)} · {c.batchNumber || 'Std'}</div>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                      <button type="button" onClick={() => setCart((p) => p.map((x) => x.id === c.id ? { ...x, qty: x.qty - 1 } : x).filter((x) => x.qty > 0))} className="dn12-icon-btn" style={{ width: 25, height: 25 }}><Minus className="w-3 h-3" /></button>
                      <strong style={{ minWidth: 18, textAlign: 'center', fontSize: 12 }}>{c.qty}</strong>
                      <button type="button" onClick={() => setCart((p) => p.map((x) => x.id === c.id ? { ...x, qty: x.qty + 1 } : x))} className="dn12-icon-btn" style={{ width: 25, height: 25 }}><Plus className="w-3 h-3" /></button>
                      <button type="button" onClick={() => setCart((p) => p.filter((x) => x.id !== c.id))} className="dn12-icon-btn" style={{ width: 25, height: 25, color: 'var(--bad)' }}><Trash2 className="w-3 h-3" /></button>
                    </div>
                  </div>
                ))
              )}
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 16, paddingTop: 6, borderTop: '1px solid var(--border)' }}>
              <strong>Total</strong>
              <strong style={{ color: 'var(--accent)' }}>{formatRs(subtotal)}</strong>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 6 }}>
              {['CASH', 'CARD', 'BANK'].map((m) => (
                <button key={m} type="button" onClick={() => setPaymentMethod(m)} className={`dn12-btn dn12-btn-sm ${paymentMethod === m ? 'dn12-btn-primary' : ''}`}>{m}</button>
              ))}
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.6fr', gap: 8 }}>
              <button type="button" onClick={handleHoldBill} disabled={cart.length === 0} className="dn12-btn">Hold · F6</button>
              <button type="button" onClick={handleCompleteDispensing} disabled={busy || cart.length === 0} className="dn12-btn dn12-btn-primary">
                <CheckCircle2 className="w-4 h-4" />
                <span>{busy ? 'Dispensing...' : 'Complete Sale'}</span>
              </button>
            </div>
          </div>
        </div>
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

      {(nav === 'dispensing' || nav === 'lookup' || nav === 'batches') && renderDispensing()}

      {nav === 'alerts' && (
        <div className="dn12-card">
          <h3 style={{ margin: '0 0 12px 0', fontSize: 16, fontWeight: 700 }}>Expiry & Reorder Alerts ({batchAlerts.length})</h3>
          <div className="dn12-table-wrap">
            <table className="dn12-table">
              <thead><tr><th>Medicine</th><th>Batch</th><th>Expiry</th><th>Stock</th><th>Risk Status</th></tr></thead>
              <tbody>
                {batchAlerts.length === 0 ? (
                  <tr><td colSpan={5} style={{ textAlign: 'center', padding: 24, color: 'var(--muted)' }}>No expiring or low-stock batches.</td></tr>
                ) : (
                  batchAlerts.map((b) => {
                    const exp = isExpiredItem(b);
                    return (
                      <tr key={b.id} className={exp ? 'dn12-row-expired' : ''}>
                        <td style={{ fontWeight: 600 }}>{b.name}</td>
                        <td>{b.batchNumber || '—'}</td>
                        <td>{b.expiryDate || '—'}</td>
                        <td>{b.stockQty ?? 0}</td>
                        <td><span className={`dn12-pill ${exp ? 'dn12-pill-bad' : 'dn12-pill-warn'}`}>{exp ? 'Expired — Blocked' : 'Reorder / Near Expiry'}</span></td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {nav === 'receipts' && (
        <div className="dn12-card">
          <h3 style={{ margin: '0 0 12px 0', fontSize: 16, fontWeight: 700 }}>Dispensing Receipts</h3>
          <div className="dn12-table-wrap">
            <table className="dn12-table">
              <thead><tr><th>Invoice</th><th>Patient</th><th>Total</th><th style={{ textAlign: 'right' }}>Print</th></tr></thead>
              <tbody>
                {(sales || []).slice(0, 30).map((s) => (
                  <tr key={s.id}>
                    <td style={{ fontWeight: 600 }}>{s.invoiceNumber || s.id}</td>
                    <td>{s.customerName || s.patientName || 'Patient'}</td>
                    <td style={{ fontWeight: 600 }}>{formatRs(s.netTotal || 0)}</td>
                    <td style={{ textAlign: 'right' }}>{onOpenReceiptModal && <button type="button" onClick={() => onOpenReceiptModal(s)} className="dn12-btn dn12-btn-sm"><Printer className="w-3.5 h-3.5" /></button>}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {nav === 'held' && (
        <div className="dn12-card">
          <h3 style={{ margin: '0 0 12px 0', fontSize: 16, fontWeight: 700 }}>Held Prescriptions ({parkedSales.length})</h3>
          {parkedSales.length === 0 ? (
            <div style={{ padding: 24, textAlign: 'center', color: 'var(--muted)' }}>No held prescriptions right now.</div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {parkedSales.map((p) => (
                <div key={p.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: 12, borderRadius: 10, border: '1px solid var(--border)' }}>
                  <div><strong>{p.note || 'Held Bill'}</strong> · {(p.items || []).length} items</div>
                  <button type="button" onClick={async () => { if (onUnparkCart) await onUnparkCart(p.id); setCart(p.items || []); setNav('dispensing'); }} className="dn12-btn dn12-btn-sm dn12-btn-primary">Recall</button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </>
  );

  if (embedded) return body;

  const activeItem = navGroups[0].items.find((i) => i.id === nav);

  return (
    <Pos12Shell
      themeClass="dn12-theme-pharmacy"
      isStaffShell
      brandTitle={tenant?.name || 'Pharmacy POS'}
      brandSub="Dispensing Counter"
      brandMark="RX"
      navGroups={navGroups}
      activeNav={nav}
      onSelectNav={setNav}
      breadcrumbRoot="Pharmacy POS"
      activeNavLabel={activeItem?.label || 'Dispensing POS'}
      roleLabel="Pharmacist / Dispenser"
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
      quickSearchItems={navGroups[0].items.map((it) => ({ label: it.label, group: 'Pharmacy', onRun: () => setNav(it.id) }))}
    >
      <div className="dn12-page-head">
        <div>
          <h1 className="dn12-page-title">{activeItem?.label || 'Dispensing POS'}</h1>
          <p className="dn12-page-sub">FEFO batch verification with strict automatic blocking on expired medicines.</p>
        </div>
      </div>
      {body}
    </Pos12Shell>
  );
}
