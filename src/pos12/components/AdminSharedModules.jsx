import React, { useState, useMemo } from 'react';
import {
  Plus,
  Search,
  Trash2,
  Edit2,
  Download,
  Printer,
  RotateCcw,
  Check,
  X,
  KeyRound,
  Building2,
  Upload,
  ShieldCheck,
  AlertTriangle
} from 'lucide-react';
import { formatRs, Pos12Modal } from './Pos12Charts.jsx';

export function exportRowsCsv(filename, headers, rows) {
  const esc = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;
  const lines = [headers.map(esc).join(','), ...rows.map((r) => r.map(esc).join(','))];
  const blob = new Blob([lines.join('\n')], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function daysUntilDate(dateStr) {
  if (!dateStr) return null;
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return null;
  return Math.ceil((d.getTime() - Date.now()) / 86400000);
}

export function SharedInventoryModule({
  sector = 'RETAIL_MART',
  inventory = [],
  onAddStock,
  onUpdateStock,
  onDeleteStock,
  onBulkAddProducts,
  mode = 'CATALOG', // 'CATALOG' | 'EXPIRY' | 'INGREDIENTS'
  itemLabel = 'Product'
}) {
  const [search, setSearch] = useState('');
  const [catFilter, setCatFilter] = useState('ALL');
  const [modalOpen, setModalOpen] = useState(false);
  const [bulkOpen, setBulkOpen] = useState(false);
  const [bulkText, setBulkText] = useState('');
  const [editingItem, setEditingItem] = useState(null);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState('');

  const [form, setForm] = useState({
    name: '',
    barcode: '',
    category: sector === 'PHARMACY' ? 'Tablets' : sector === 'RESTAURANT' ? 'Mains' : 'General',
    sellPrice: '',
    costPrice: '',
    stockQty: '',
    minStock: '5',
    batchNumber: '',
    expiryDate: '',
    manufacturer: '',
    unit: sector === 'RESTAURANT' ? 'serving' : 'unit'
  });

  const categories = useMemo(() => {
    const s = new Set(['ALL']);
    (inventory || []).forEach((it) => {
      if (it?.category) s.add(String(it.category));
    });
    return Array.from(s);
  }, [inventory]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return (inventory || []).filter((it) => {
      if (mode === 'EXPIRY') {
        const dLeft = daysUntilDate(it?.expiryDate);
        const low = Number(it?.quantity ?? it?.stockQty ?? it?.stock ?? 0) <= Number(it?.minStock ?? 5);
        if ((dLeft === null || dLeft > 45) && !low) return false;
      }
      if (catFilter !== 'ALL' && String(it?.category || '') !== catFilter) return false;
      if (q) {
        const hay = `${it.name || ''} ${it.barcode || ''} ${it.sku || ''} ${it.category || ''} ${it.batchNumber || ''}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [inventory, search, catFilter, mode]);

  const openAdd = () => {
    setEditingItem(null);
    setForm({
      name: '',
      barcode: String(Math.floor(100000 + Math.random() * 899999)),
      category: sector === 'PHARMACY' ? 'Tablets' : sector === 'RESTAURANT' ? 'Mains' : 'General',
      sellPrice: '',
      costPrice: '',
      stockQty: '20',
      minStock: '5',
      batchNumber: sector === 'PHARMACY' ? 'B-' + new Date().getFullYear() : '',
      expiryDate: '',
      manufacturer: '',
      unit: sector === 'RESTAURANT' ? 'serving' : 'unit'
    });
    setModalOpen(true);
  };

  const openEdit = (it) => {
    setEditingItem(it);
    setForm({
      name: it.name || '',
      barcode: it.barcode || it.sku || '',
      category: it.category || 'General',
      sellPrice: String(it.sellingPrice ?? it.sellPrice ?? it.price ?? ''),
      costPrice: String(it.purchasePrice ?? it.costPrice ?? it.buyPrice ?? ''),
      stockQty: String(it.quantity ?? it.stockQty ?? it.stock ?? 0),
      minStock: String(it.minStock ?? 5),
      batchNumber: it.batchNumber || '',
      expiryDate: it.expiryDate || '',
      manufacturer: it.manufacturer || it.supplier || '',
      unit: it.unit || 'unit'
    });
    setModalOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!form.name.trim()) return;
    setBusy(true);
    setMsg('');
    try {
      const payload = {
        ...(editingItem || {}),
        id: editingItem?.id || `stk_${Date.now()}`,
        name: form.name.trim(),
        barcode: form.barcode.trim(),
        sku: form.barcode.trim(),
        category: form.category.trim() || 'General',
        sellingPrice: Number(form.sellPrice || 0),
        sellPrice: Number(form.sellPrice || 0),
        price: Number(form.sellPrice || 0),
        purchasePrice: Number(form.costPrice || 0),
        costPrice: Number(form.costPrice || 0),
        quantity: Number(form.stockQty || 0),
        stockQty: Number(form.stockQty || 0),
        minStock: Number(form.minStock || 5),
        batchNumber: form.batchNumber.trim(),
        expiryDate: form.expiryDate,
        manufacturer: form.manufacturer.trim(),
        supplier: form.manufacturer.trim(),
        unit: form.unit.trim() || 'unit'
      };
      if (editingItem && onUpdateStock) {
        await onUpdateStock(payload);
        setMsg(`${itemLabel} "${payload.name}" updated.`);
      } else if (onAddStock) {
        await onAddStock(payload);
        setMsg(`${itemLabel} "${payload.name}" added.`);
      }
      setModalOpen(false);
    } catch (err) {
      setMsg(err?.message || 'Unable to save item.');
    } finally {
      setBusy(false);
    }
  };

  const handleBulk = async (e) => {
    e.preventDefault();
    if (!bulkText.trim() || !onBulkAddProducts) return;
    setBusy(true);
    try {
      const rows = bulkText
        .split(/\r?\n/)
        .map((l) => l.trim())
        .filter(Boolean)
        .map((line, i) => {
          const [name, category, sellPrice, stockQty, barcode] = line.split(',').map((s) => (s || '').trim());
          return {
            id: `stk_bulk_${Date.now()}_${i}`,
            name: name || `Item ${i + 1}`,
            category: category || 'General',
            sellingPrice: Number(sellPrice || 0),
            sellPrice: Number(sellPrice || 0),
            price: Number(sellPrice || 0),
            quantity: Number(stockQty || 10),
            stockQty: Number(stockQty || 10),
            barcode: barcode || String(Math.floor(100000 + Math.random() * 899999))
          };
        });
      await onBulkAddProducts(rows);
      setMsg(`Imported ${rows.length} items.`);
      setBulkText('');
      setBulkOpen(false);
    } catch (err) {
      setMsg(err?.message || 'Bulk import failed.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-4">
      {msg && (
        <div className="dn12-alert dn12-alert-info" style={{ padding: '10px 14px', fontSize: 12.5 }}>
          <span>{msg}</span>
          <button type="button" onClick={() => setMsg('')} className="dn12-btn dn12-btn-sm">Dismiss</button>
        </div>
      )}

      <div className="dn12-card" style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', gap: 10, flex: '1 1 320px', flexWrap: 'wrap' }}>
          <div style={{ position: 'relative', flex: '1 1 220px' }}>
            <Search className="w-4 h-4" style={{ position: 'absolute', left: 11, top: 10, color: 'var(--muted)' }} />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={`Search ${itemLabel.toLowerCase()}s, barcode, SKU...`}
              className="dn12-input"
              style={{ paddingLeft: 34 }}
            />
          </div>
          <select value={catFilter} onChange={(e) => setCatFilter(e.target.value)} className="dn12-select" style={{ width: 'auto', minWidth: 140 }}>
            {categories.map((c) => <option key={c} value={c}>{c === 'ALL' ? 'All Categories' : c}</option>)}
          </select>
        </div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {onBulkAddProducts && (
            <button type="button" onClick={() => setBulkOpen(true)} className="dn12-btn">
              <Upload className="w-3.5 h-3.5" />
              <span>Bulk CSV</span>
            </button>
          )}
          <button
            type="button"
            onClick={() => exportRowsCsv(
              `${sector.toLowerCase()}-inventory.csv`,
              ['Name', 'Barcode', 'Category', 'Price', 'Stock', 'MinStock', 'Batch', 'Expiry'],
              filtered.map((it) => [it.name, it.barcode || '', it.category || '', it.sellingPrice ?? it.sellPrice ?? it.price ?? 0, it.quantity ?? it.stockQty ?? 0, it.minStock ?? 5, it.batchNumber || '', it.expiryDate || ''])
            )}
            className="dn12-btn"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export</span>
          </button>
          <button type="button" onClick={openAdd} className="dn12-btn dn12-btn-primary">
            <Plus className="w-4 h-4" />
            <span>Add {itemLabel}</span>
          </button>
        </div>
      </div>

      <div className="dn12-card">
        <div className="dn12-table-wrap">
          <table className="dn12-table">
            <thead>
              <tr>
                <th>{itemLabel}</th>
                <th>Category</th>
                <th>SKU / Barcode</th>
                {sector === 'PHARMACY' && <th>Batch / Expiry</th>}
                <th>Sell Price</th>
                <th>Stock</th>
                <th>Status</th>
                <th style={{ textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={sector === 'PHARMACY' ? 8 : 7} style={{ textAlign: 'center', padding: 28, color: 'var(--muted)' }}>
                    No {itemLabel.toLowerCase()} records match this filter.
                  </td>
                </tr>
              ) : (
                filtered.map((it) => {
                  const qty = Number(it.quantity ?? it.stockQty ?? it.stock ?? 0);
                  const minQty = Number(it.minStock ?? 5);
                  const dLeft = daysUntilDate(it.expiryDate);
                  const isExp = dLeft !== null && dLeft <= 0;
                  const isSoon = dLeft !== null && dLeft > 0 && dLeft <= 30;
                  return (
                    <tr key={it.id} className={isExp ? 'dn12-row-expired' : ''}>
                      <td>
                        <div style={{ fontWeight: 600 }}>{it.name}</div>
                        {(it.manufacturer || it.supplier) && <div style={{ fontSize: 11.5, color: 'var(--muted)' }}>{it.manufacturer || it.supplier}</div>}
                      </td>
                      <td><span className="dn12-pill dn12-pill-neutral">{it.category || 'General'}</span></td>
                      <td style={{ fontFamily: 'monospace', fontSize: 12 }}>{it.barcode || it.sku || '—'}</td>
                      {sector === 'PHARMACY' && (
                        <td>
                          <div style={{ fontSize: 12, fontWeight: 600 }}>{it.batchNumber || '—'}</div>
                          <div style={{ fontSize: 11.5, color: isExp ? 'var(--bad)' : isSoon ? 'var(--warn)' : 'var(--muted)' }}>
                            {it.expiryDate || 'No expiry'}
                          </div>
                        </td>
                      )}
                      <td style={{ fontWeight: 600, fontVariantNumeric: 'tabular-nums' }}>{formatRs(it.sellingPrice ?? it.sellPrice ?? it.price ?? 0)}</td>
                      <td style={{ fontWeight: 600, fontVariantNumeric: 'tabular-nums' }}>{qty} {it.unit || ''}</td>
                      <td>
                        {isExp ? (
                          <span className="dn12-pill dn12-pill-bad">Expired</span>
                        ) : isSoon ? (
                          <span className="dn12-pill dn12-pill-warn">Expiring ({dLeft}d)</span>
                        ) : qty <= 0 ? (
                          <span className="dn12-pill dn12-pill-bad">Out of stock</span>
                        ) : qty <= minQty ? (
                          <span className="dn12-pill dn12-pill-warn">Low stock</span>
                        ) : (
                          <span className="dn12-pill dn12-pill-good">In stock</span>
                        )}
                      </td>
                      <td style={{ textAlign: 'right', whiteSpace: 'nowrap' }}>
                        <button type="button" onClick={() => openEdit(it)} className="dn12-btn dn12-btn-sm" style={{ marginRight: 6 }} title="Edit">
                          <Edit2 className="w-3.5 h-3.5" />
                        </button>
                        {onDeleteStock && (
                          <button
                            type="button"
                            onClick={() => onDeleteStock(it.id)}
                            className="dn12-btn dn12-btn-sm"
                            style={{ color: 'var(--bad)' }}
                            title="Delete"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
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

      <Pos12Modal open={modalOpen} title={editingItem ? `Edit ${itemLabel}` : `Add ${itemLabel}`} onClose={() => setModalOpen(false)}>
        <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div>
            <label style={{ display: 'block', fontSize: 12, fontWeight: 600, marginBottom: 4 }}>{itemLabel} Name *</label>
            <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="dn12-input" />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
            <div>
              <label style={{ display: 'block', fontSize: 12, fontWeight: 600, marginBottom: 4 }}>Category</label>
              <input value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="dn12-input" />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: 12, fontWeight: 600, marginBottom: 4 }}>Barcode / SKU</label>
              <input value={form.barcode} onChange={(e) => setForm({ ...form, barcode: e.target.value })} className="dn12-input" />
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
            <div>
              <label style={{ display: 'block', fontSize: 12, fontWeight: 600, marginBottom: 4 }}>Sell Price (PKR) *</label>
              <input required type="number" min="0" value={form.sellPrice} onChange={(e) => setForm({ ...form, sellPrice: e.target.value })} className="dn12-input" />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: 12, fontWeight: 600, marginBottom: 4 }}>Purchase Cost (PKR)</label>
              <input type="number" min="0" value={form.costPrice} onChange={(e) => setForm({ ...form, costPrice: e.target.value })} className="dn12-input" />
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10 }}>
            <div>
              <label style={{ display: 'block', fontSize: 12, fontWeight: 600, marginBottom: 4 }}>Stock Qty</label>
              <input type="number" min="0" value={form.stockQty} onChange={(e) => setForm({ ...form, stockQty: e.target.value })} className="dn12-input" />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: 12, fontWeight: 600, marginBottom: 4 }}>Min Alert</label>
              <input type="number" min="0" value={form.minStock} onChange={(e) => setForm({ ...form, minStock: e.target.value })} className="dn12-input" />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: 12, fontWeight: 600, marginBottom: 4 }}>Unit</label>
              <input value={form.unit} onChange={(e) => setForm({ ...form, unit: e.target.value })} className="dn12-input" />
            </div>
          </div>
          {sector === 'PHARMACY' && (
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10 }}>
              <div>
                <label style={{ display: 'block', fontSize: 12, fontWeight: 600, marginBottom: 4 }}>Batch #</label>
                <input value={form.batchNumber} onChange={(e) => setForm({ ...form, batchNumber: e.target.value })} className="dn12-input" />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: 12, fontWeight: 600, marginBottom: 4 }}>Expiry Date</label>
                <input type="date" value={form.expiryDate} onChange={(e) => setForm({ ...form, expiryDate: e.target.value })} className="dn12-input" />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: 12, fontWeight: 600, marginBottom: 4 }}>Manufacturer</label>
                <input value={form.manufacturer} onChange={(e) => setForm({ ...form, manufacturer: e.target.value })} className="dn12-input" />
              </div>
            </div>
          )}
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8, marginTop: 6 }}>
            <button type="button" onClick={() => setModalOpen(false)} className="dn12-btn">Cancel</button>
            <button type="submit" disabled={busy} className="dn12-btn dn12-btn-primary">{busy ? 'Saving...' : `Save ${itemLabel}`}</button>
          </div>
        </form>
      </Pos12Modal>

      <Pos12Modal open={bulkOpen} title="Bulk CSV Import (Name, Category, Price, Qty, Barcode)" onClose={() => setBulkOpen(false)}>
        <form onSubmit={handleBulk} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <textarea
            rows={7}
            value={bulkText}
            onChange={(e) => setBulkText(e.target.value)}
            placeholder={'Panadol Extra, Tablets, 45, 120, 8961001\nAmoxil 500mg, Capsules, 280, 40, 8961002'}
            className="dn12-input"
            style={{ height: 'auto', padding: 12, fontFamily: 'monospace', fontSize: 12 }}
          />
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8 }}>
            <button type="button" onClick={() => setBulkOpen(false)} className="dn12-btn">Cancel</button>
            <button type="submit" disabled={busy} className="dn12-btn dn12-btn-primary">{busy ? 'Importing...' : 'Import Items'}</button>
          </div>
        </form>
      </Pos12Modal>
    </div>
  );
}

export function SharedStaffModule({
  tenant,
  users = [],
  discountRequests = [],
  passwordResetRequests = [],
  onCreateStaff,
  onToggleStaff,
  onDeleteStaff,
  onRespondDiscountRequest,
  onResolvePasswordReset
}) {
  const [name, setName] = useState('');
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('123');
  const [branchId, setBranchId] = useState('ALL');
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState('');
  const [err, setErr] = useState('');

  const sub = String(tenant?.subdomain || 'store').toLowerCase();
  const branches = Array.isArray(tenant?.branches) ? tenant.branches : [];
  const staffList = (users || []).filter((u) => String(u?.role || '').toUpperCase() === 'STAFF');
  const pendingDiscounts = (discountRequests || []).filter((d) => d?.status === 'PENDING');
  const pendingResets = (passwordResetRequests || []).filter((r) => r?.status === 'PENDING');

  const handleCreate = async (e) => {
    e.preventDefault();
    setErr('');
    setMsg('');
    if (!name.trim() || !username.trim()) return;
    setBusy(true);
    try {
      const cleanU = username.toLowerCase().trim().endsWith(`.${sub}`)
        ? username.toLowerCase().trim()
        : `${username.toLowerCase().trim().split('.')[0]}.${sub}`;
      const selBranch = branches.find((b) => b.id === branchId);
      await onCreateStaff({
        name: name.trim(),
        username: cleanU,
        email: email.trim(),
        password: password || '123',
        branchId,
        branchName: selBranch?.name || 'All Branches'
      });
      setMsg(`Staff member @${cleanU} created.${email.trim() ? ' Welcome email queued.' : ''}`);
      setName('');
      setUsername('');
      setEmail('');
      setPassword('123');
    } catch (e2) {
      setErr(e2?.message || 'Unable to create staff account.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-4">
      {(pendingDiscounts.length > 0 || pendingResets.length > 0) && (
        <div className="dn12-row-equal">
          {pendingDiscounts.length > 0 && (
            <div className="dn12-card space-y-3">
              <h3 style={{ margin: 0, fontSize: 14.5, fontWeight: 700 }}>Pending Discount Approvals ({pendingDiscounts.length})</h3>
              {pendingDiscounts.map((d) => (
                <div key={d.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: 10, borderRadius: 10, border: '1px solid var(--border)', background: 'var(--surface-alt)' }}>
                  <div style={{ fontSize: 12.5 }}>
                    <strong>{d.cashierName || 'Staff'}</strong> requested {d.discountPercent ? `${d.discountPercent}%` : formatRs(d.amount)}
                  </div>
                  <div style={{ display: 'flex', gap: 6 }}>
                    <button type="button" onClick={() => onRespondDiscountRequest(d.id, 'APPROVED')} className="dn12-btn dn12-btn-sm dn12-btn-primary"><Check className="w-3.5 h-3.5" /></button>
                    <button type="button" onClick={() => onRespondDiscountRequest(d.id, 'REJECTED')} className="dn12-btn dn12-btn-sm"><X className="w-3.5 h-3.5" /></button>
                  </div>
                </div>
              ))}
            </div>
          )}
          {pendingResets.length > 0 && (
            <div className="dn12-card space-y-3">
              <h3 style={{ margin: 0, fontSize: 14.5, fontWeight: 700 }}>Staff Password Reset Requests ({pendingResets.length})</h3>
              {pendingResets.map((r) => (
                <div key={r.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: 10, borderRadius: 10, border: '1px solid var(--border)', background: 'var(--surface-alt)' }}>
                  <div style={{ fontSize: 12.5 }}><strong>@{r.username}</strong> requested reset</div>
                  <button type="button" onClick={() => onResolvePasswordReset(r.id, { action: 'APPROVE', newPassword: '123' })} className="dn12-btn dn12-btn-sm dn12-btn-primary">
                    Reset to 123
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      <div className="dn12-row-2">
        <div className="dn12-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
            <h3 style={{ margin: 0, fontSize: 15, fontWeight: 700 }}>Team & Frontline Staff ({staffList.length})</h3>
            <span className="dn12-pill dn12-pill-accent">Admin PIN: {tenant?.adminPin || '1234'}</span>
          </div>
          <div className="dn12-table-wrap">
            <table className="dn12-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Login Username</th>
                  <th>Branch</th>
                  <th>Status</th>
                  <th style={{ textAlign: 'right' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {staffList.length === 0 ? (
                  <tr><td colSpan={5} style={{ textAlign: 'center', padding: 24, color: 'var(--muted)' }}>No staff users created yet.</td></tr>
                ) : (
                  staffList.map((s) => (
                    <tr key={s.id}>
                      <td>
                        <div style={{ fontWeight: 600 }}>{s.name}</div>
                        {s.email && <div style={{ fontSize: 11.5, color: 'var(--muted)' }}>{s.email}</div>}
                      </td>
                      <td style={{ fontFamily: 'monospace', fontSize: 12.5 }}>{s.username}</td>
                      <td>{s.branchName || 'All Branches'}</td>
                      <td>
                        <span className={`dn12-pill ${s.active !== false ? 'dn12-pill-good' : 'dn12-pill-bad'}`}>
                          {s.active !== false ? 'Active' : 'Disabled'}
                        </span>
                      </td>
                      <td style={{ textAlign: 'right', whiteSpace: 'nowrap' }}>
                        <button type="button" onClick={() => onToggleStaff(s.id, s.active === false)} className="dn12-btn dn12-btn-sm" style={{ marginRight: 6 }}>
                          {s.active !== false ? 'Pause' : 'Enable'}
                        </button>
                        <button type="button" onClick={() => onDeleteStaff(s.id)} className="dn12-btn dn12-btn-sm" style={{ color: 'var(--bad)' }}>
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        <form onSubmit={handleCreate} className="dn12-card" style={{ display: 'flex', flexDirection: 'column', gap: 11 }}>
          <h3 style={{ margin: 0, fontSize: 15, fontWeight: 700 }}>Add Staff Member</h3>
          <p style={{ margin: 0, fontSize: 12, color: 'var(--muted)' }}>
            Staff accounts receive simplified POS/Reception access only and automatically enforce your `.{sub}` login scope.
          </p>
          {err && <div className="dn12-pill dn12-pill-bad" style={{ padding: '7px 11px', borderRadius: 8 }}>{err}</div>}
          {msg && <div className="dn12-pill dn12-pill-good" style={{ padding: '7px 11px', borderRadius: 8 }}>{msg}</div>}
          <div>
            <label style={{ display: 'block', fontSize: 12, fontWeight: 600, marginBottom: 4 }}>Full Name *</label>
            <input required value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Ayesha Khan" className="dn12-input" />
          </div>
          <div>
            <label style={{ display: 'block', fontSize: 12, fontWeight: 600, marginBottom: 4 }}>Username (auto-suffixed .{sub}) *</label>
            <input required value={username} onChange={(e) => setUsername(e.target.value)} placeholder={`cashier1.${sub}`} className="dn12-input" />
          </div>
          <div>
            <label style={{ display: 'block', fontSize: 12, fontWeight: 600, marginBottom: 4 }}>Staff Email (optional invite email)</label>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="staff@company.com" className="dn12-input" />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
            <div>
              <label style={{ display: 'block', fontSize: 12, fontWeight: 600, marginBottom: 4 }}>Initial Password</label>
              <input required value={password} onChange={(e) => setPassword(e.target.value)} className="dn12-input" />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: 12, fontWeight: 600, marginBottom: 4 }}>Branch</label>
              <select value={branchId} onChange={(e) => setBranchId(e.target.value)} className="dn12-select">
                <option value="ALL">All Branches</option>
                {branches.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}
              </select>
            </div>
          </div>
          <button type="submit" disabled={busy} className="dn12-btn dn12-btn-primary" style={{ marginTop: 4 }}>
            <Plus className="w-4 h-4" />
            <span>{busy ? 'Creating...' : 'Create Staff Account'}</span>
          </button>
        </form>
      </div>
    </div>
  );
}

export function SharedSalesReportsModule({
  title = 'Sales & Financial Reports',
  sales = [],
  closedShifts = [],
  onOpenReceiptModal,
  onAdminRefundSale,
  onDeleteSale,
  returnsOnly = false
}) {
  const [search, setSearch] = useState('');
  const [methodFilter, setMethodFilter] = useState('ALL');

  const rows = useMemo(() => {
    const q = search.trim().toLowerCase();
    return (sales || []).filter((s) => {
      if (returnsOnly && !s?.refunded && !s?.isRefund) return false;
      if (methodFilter !== 'ALL' && !String(s?.paymentMethod || 'CASH').toUpperCase().includes(methodFilter)) return false;
      if (q) {
        const hay = `${s.invoiceNumber || ''} ${s.patientName || ''} ${s.customerName || ''} ${s.cashierName || ''}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [sales, search, methodFilter, returnsOnly]);

  const totalCollected = rows.reduce((sum, s) => sum + (s?.refunded ? 0 : Number(s?.amountPaidToday ?? s?.netTotal ?? 0)), 0);
  const refundedCount = (sales || []).filter((s) => s?.refunded).length;

  return (
    <div className="space-y-4">
      <div className="dn12-card" style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', gap: 10, flex: '1 1 320px', flexWrap: 'wrap' }}>
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search invoice #, customer, cashier..." className="dn12-input" style={{ maxWidth: 280 }} />
          <select value={methodFilter} onChange={(e) => setMethodFilter(e.target.value)} className="dn12-select" style={{ width: 'auto', minWidth: 130 }}>
            <option value="ALL">All Methods</option>
            <option value="CASH">Cash</option>
            <option value="CARD">Card</option>
            <option value="BANK">Bank Transfer</option>
          </select>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span className="dn12-pill dn12-pill-accent">{rows.length} invoices · {formatRs(totalCollected)}</span>
          <span className="dn12-pill dn12-pill-neutral">{refundedCount} refunds</span>
          <button
            type="button"
            onClick={() => exportRowsCsv(
              'sales-report.csv',
              ['Invoice', 'Date', 'Customer', 'Cashier', 'Method', 'Total', 'Paid', 'Status'],
              rows.map((s) => [s.invoiceNumber || s.id, s.timestamp || s.createdAt || '', s.patientName || s.customerName || 'Walk-in', s.cashierName || 'Staff', s.paymentMethod || 'CASH', s.netTotal || 0, s.amountPaidToday ?? s.netTotal ?? 0, s.refunded ? 'REFUNDED' : 'PAID'])
            )}
            className="dn12-btn"
          >
            <Download className="w-3.5 h-3.5" />
            <span>CSV</span>
          </button>
        </div>
      </div>

      <div className="dn12-card">
        <h3 style={{ margin: '0 0 12px 0', fontSize: 15, fontWeight: 700 }}>{title}</h3>
        <div className="dn12-table-wrap">
          <table className="dn12-table">
            <thead>
              <tr>
                <th>Invoice</th>
                <th>Customer / Guest</th>
                <th>Cashier</th>
                <th>Method</th>
                <th>Total</th>
                <th>Status</th>
                <th style={{ textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {rows.length === 0 ? (
                <tr><td colSpan={7} style={{ textAlign: 'center', padding: 26, color: 'var(--muted)' }}>No transactions found.</td></tr>
              ) : (
                rows.slice(0, 80).map((s) => (
                  <tr key={s.id}>
                    <td>
                      <div style={{ fontWeight: 600 }}>{s.invoiceNumber || s.id}</div>
                      <div style={{ fontSize: 11.5, color: 'var(--muted)' }}>{String(s.timestamp || s.createdAt || '').slice(0, 16).replace('T', ' ')}</div>
                    </td>
                    <td>{s.patientName || s.customerName || 'Walk-in Guest'}</td>
                    <td>{s.cashierName || 'Staff'}</td>
                    <td><span className="dn12-pill dn12-pill-neutral">{s.paymentMethod || 'CASH'}</span></td>
                    <td style={{ fontWeight: 600, fontVariantNumeric: 'tabular-nums' }}>{formatRs(s.netTotal ?? s.amountPaidToday ?? 0)}</td>
                    <td>
                      <span className={`dn12-pill ${s.refunded ? 'dn12-pill-bad' : 'dn12-pill-good'}`}>
                        {s.refunded ? 'Refunded' : 'Completed'}
                      </span>
                    </td>
                    <td style={{ textAlign: 'right', whiteSpace: 'nowrap' }}>
                      {onOpenReceiptModal && (
                        <button type="button" onClick={() => onOpenReceiptModal(s)} className="dn12-btn dn12-btn-sm" style={{ marginRight: 6 }} title="Print Receipt">
                          <Printer className="w-3.5 h-3.5" />
                        </button>
                      )}
                      {onAdminRefundSale && !s.refunded && (
                        <button type="button" onClick={() => onAdminRefundSale(s.id)} className="dn12-btn dn12-btn-sm" style={{ marginRight: 6, color: 'var(--warn)' }} title="Refund Invoice">
                          <RotateCcw className="w-3.5 h-3.5" />
                        </button>
                      )}
                      {onDeleteSale && (
                        <button type="button" onClick={() => onDeleteSale(s.id)} className="dn12-btn dn12-btn-sm" style={{ color: 'var(--bad)' }} title="Delete Record">
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {closedShifts && closedShifts.length > 0 && (
        <div className="dn12-card">
          <h3 style={{ margin: '0 0 12px 0', fontSize: 15, fontWeight: 700 }}>Shift Reconciliation Log ({closedShifts.length})</h3>
          <div className="dn12-table-wrap">
            <table className="dn12-table">
              <thead>
                <tr>
                  <th>Closed By</th>
                  <th>Closed At</th>
                  <th>Expected Cash</th>
                  <th>Counted Cash</th>
                  <th>Difference</th>
                </tr>
              </thead>
              <tbody>
                {closedShifts.slice(0, 20).map((sh) => (
                  <tr key={sh.id}>
                    <td style={{ fontWeight: 600 }}>{sh.closedByName || sh.openedByName || 'Cashier'}</td>
                    <td style={{ fontSize: 12, color: 'var(--muted)' }}>{String(sh.closedAt || '').slice(0, 16).replace('T', ' ')}</td>
                    <td>{formatRs(sh.expectedCashInDrawer ?? sh.expectedCash ?? 0)}</td>
                    <td>{formatRs(sh.actualCashCounted ?? 0)}</td>
                    <td>
                      <span className={`dn12-pill ${Number(sh.difference || 0) === 0 ? 'dn12-pill-good' : 'dn12-pill-warn'}`}>
                        {formatRs(sh.difference || 0)}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

export function SharedBranchesAndSettingsModule({ tenant, onUpdateSettings }) {
  const [name, setName] = useState(tenant?.name || '');
  const [phone, setPhone] = useState(tenant?.phone || '');
  const [address, setAddress] = useState(tenant?.address || '');
  const [receiptFooter, setReceiptFooter] = useState(tenant?.receiptFooter || 'Thank you for your visit!');
  const [adminPin, setAdminPin] = useState(tenant?.adminPin || '1234');
  const [branchName, setBranchName] = useState('');
  const [branchPhone, setBranchPhone] = useState('');
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState('');

  const branches = Array.isArray(tenant?.branches) ? tenant.branches : [];

  const saveGeneral = async (e) => {
    e.preventDefault();
    setBusy(true);
    setMsg('');
    try {
      await onUpdateSettings({ name: name.trim(), phone: phone.trim(), address: address.trim(), receiptFooter: receiptFooter.trim(), adminPin: adminPin.trim() || '1234' });
      setMsg('Workspace settings saved.');
    } finally {
      setBusy(false);
    }
  };

  const addBranch = async (e) => {
    e.preventDefault();
    if (!branchName.trim()) return;
    const next = [...branches, { id: `branch_${Date.now()}`, name: branchName.trim(), phone: branchPhone.trim(), isDefault: branches.length === 0 }];
    await onUpdateSettings({ branches: next });
    setBranchName('');
    setBranchPhone('');
    setMsg('Branch added.');
  };

  const removeBranch = async (bid) => {
    const next = branches.filter((b) => b.id !== bid);
    await onUpdateSettings({ branches: next });
    setMsg('Branch removed.');
  };

  return (
    <div className="dn12-row-equal">
      <form onSubmit={saveGeneral} className="dn12-card" style={{ display: 'flex', flexDirection: 'column', gap: 11 }}>
        <h3 style={{ margin: 0, fontSize: 15, fontWeight: 700 }}>Workspace & Receipt Settings</h3>
        {msg && <div className="dn12-pill dn12-pill-good" style={{ padding: '7px 11px', borderRadius: 8 }}>{msg}</div>}
        <div>
          <label style={{ display: 'block', fontSize: 12, fontWeight: 600, marginBottom: 4 }}>Business Name</label>
          <input value={name} onChange={(e) => setName(e.target.value)} className="dn12-input" />
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          <div>
            <label style={{ display: 'block', fontSize: 12, fontWeight: 600, marginBottom: 4 }}>Phone</label>
            <input value={phone} onChange={(e) => setPhone(e.target.value)} className="dn12-input" />
          </div>
          <div>
            <label style={{ display: 'block', fontSize: 12, fontWeight: 600, marginBottom: 4 }}>Admin Override PIN</label>
            <input value={adminPin} onChange={(e) => setAdminPin(e.target.value)} className="dn12-input" />
          </div>
        </div>
        <div>
          <label style={{ display: 'block', fontSize: 12, fontWeight: 600, marginBottom: 4 }}>Address</label>
          <input value={address} onChange={(e) => setAddress(e.target.value)} className="dn12-input" />
        </div>
        <div>
          <label style={{ display: 'block', fontSize: 12, fontWeight: 600, marginBottom: 4 }}>Receipt Footer Note</label>
          <input value={receiptFooter} onChange={(e) => setReceiptFooter(e.target.value)} className="dn12-input" />
        </div>
        <button type="submit" disabled={busy} className="dn12-btn dn12-btn-primary">{busy ? 'Saving...' : 'Save Settings'}</button>
      </form>

      <div className="dn12-card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <h3 style={{ margin: 0, fontSize: 15, fontWeight: 700 }}>Branches & Outlets ({branches.length || 1})</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {(branches.length > 0 ? branches : [{ id: 'branch_main', name: 'Main Branch', isDefault: true }]).map((b) => (
            <div key={b.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: 10, borderRadius: 10, border: '1px solid var(--border)', background: 'var(--surface-alt)' }}>
              <div>
                <div style={{ fontWeight: 600, fontSize: 13 }}>{b.name}</div>
                <div style={{ fontSize: 11.5, color: 'var(--muted)' }}>{b.phone || 'Primary outlet'}</div>
              </div>
              {branches.length > 0 && (
                <button type="button" onClick={() => removeBranch(b.id)} className="dn12-btn dn12-btn-sm" style={{ color: 'var(--bad)' }}>
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          ))}
        </div>
        <form onSubmit={addBranch} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr auto', gap: 8, marginTop: 4 }}>
          <input value={branchName} onChange={(e) => setBranchName(e.target.value)} placeholder="New branch name" className="dn12-input" />
          <input value={branchPhone} onChange={(e) => setBranchPhone(e.target.value)} placeholder="Phone (optional)" className="dn12-input" />
          <button type="submit" className="dn12-btn dn12-btn-primary"><Plus className="w-4 h-4" /> Add</button>
        </form>
      </div>
    </div>
  );
}
