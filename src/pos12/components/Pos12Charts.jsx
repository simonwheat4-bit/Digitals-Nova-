import React from 'react';
import { AlertTriangle, X } from 'lucide-react';

export function formatRs(amount) {
  const num = Number(amount || 0);
  if (Number.isNaN(num)) return 'Rs. 0';
  return 'Rs. ' + Math.round(num).toLocaleString();
}

export function formatCompactRs(amount) {
  const num = Number(amount || 0);
  if (Math.abs(num) >= 1000000) return 'Rs ' + (num / 1000000).toFixed(2) + 'M';
  if (Math.abs(num) >= 10000) return 'Rs ' + (num / 1000).toFixed(1) + 'k';
  return 'Rs ' + Math.round(num).toLocaleString();
}

export function Pos12KpiCard({ label, value, sub, icon: Icon, badge, onClick }) {
  return (
    <div
      className="dn12-kpi-card"
      onClick={onClick}
      style={onClick ? { cursor: 'pointer' } : undefined}
    >
      <div className="dn12-kpi-label">
        <span>{label}</span>
        {Icon && (
          <span
            style={{
              width: 28,
              height: 28,
              borderRadius: 8,
              background: 'var(--accent-soft)',
              color: 'var(--accent)',
              display: 'inline-grid',
              placeItems: 'center'
            }}
          >
            <Icon className="w-4 h-4" />
          </span>
        )}
      </div>
      <div className="dn12-kpi-val">{value}</div>
      {(sub || badge) && (
        <div className="dn12-kpi-foot">
          {badge}
          {sub && <span>{sub}</span>}
        </div>
      )}
    </div>
  );
}

export function Pos12PairedBars({ title, subtitle, series = [], primaryLabel = 'Actual', secondaryLabel = 'Baseline' }) {
  const maxVal = Math.max(1, ...series.flatMap((s) => [Number(s.a || 0), Number(s.b || 0)]));
  return (
    <div className="dn12-card">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12, marginBottom: 8 }}>
        <div>
          <h3 style={{ margin: 0, fontSize: 15, fontWeight: 700, color: 'var(--ink)' }}>{title}</h3>
          {subtitle && <p style={{ margin: '3px 0 0 0', fontSize: 12, color: 'var(--muted)' }}>{subtitle}</p>}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, fontSize: 11.5, color: 'var(--muted)' }}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
            <span className="dn12-dot" style={{ background: 'var(--accent-mid)' }} />
            {primaryLabel}
          </span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
            <span className="dn12-dot" style={{ background: '#cbd5e1' }} />
            {secondaryLabel}
          </span>
        </div>
      </div>
      {series.length === 0 ? (
        <div style={{ height: 170, display: 'grid', placeItems: 'center', color: 'var(--muted)', fontSize: 12.5 }}>
          No transaction history recorded yet for this period.
        </div>
      ) : (
        <div className="dn12-bars">
          {series.map((item, idx) => {
            const hA = Math.max(4, Math.round((Number(item.a || 0) / maxVal) * 130));
            const hB = Math.max(4, Math.round((Number(item.b || 0) / maxVal) * 130));
            return (
              <div key={idx} className="dn12-bar-col" title={`${item.label}: ${formatRs(item.a)}`}>
                <div className="dn12-bar-pair">
                  <div className="dn12-bar dn12-bar-a" style={{ height: hA }} />
                  <div className="dn12-bar dn12-bar-b" style={{ height: hB }} />
                </div>
                <span className="dn12-bar-lbl">{item.label}</span>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export function Pos12Donut({ title, subtitle, centerValue, centerLabel, segments = [] }) {
  const total = segments.reduce((sum, s) => sum + Number(s.value || 0), 0);
  let cursor = 0;
  const stops = total > 0
    ? segments.map((s) => {
        const pct = (Number(s.value || 0) / total) * 100;
        const start = cursor;
        cursor += pct;
        return `${s.color} ${start.toFixed(1)}% ${cursor.toFixed(1)}%`;
      }).join(', ')
    : '#e2e8f0 0% 100%';

  return (
    <div className="dn12-card">
      <div style={{ marginBottom: 14 }}>
        <h3 style={{ margin: 0, fontSize: 15, fontWeight: 700, color: 'var(--ink)' }}>{title}</h3>
        {subtitle && <p style={{ margin: '3px 0 0 0', fontSize: 12, color: 'var(--muted)' }}>{subtitle}</p>}
      </div>
      <div className="dn12-donut-wrap">
        <div className="dn12-donut-ring" style={{ background: `conic-gradient(${stops})` }}>
          <div className="dn12-donut-hole">
            <strong style={{ fontSize: 15, color: 'var(--ink)', fontVariantNumeric: 'tabular-nums' }}>{centerValue}</strong>
            <span style={{ fontSize: 10.5, color: 'var(--muted)' }}>{centerLabel}</span>
          </div>
        </div>
        <div style={{ flex: 1, minWidth: 140, display: 'flex', flexDirection: 'column', gap: 9 }}>
          {segments.map((s, idx) => {
            const pct = total > 0 ? Math.round((Number(s.value || 0) / total) * 100) : 0;
            return (
              <div key={idx} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: 12.5 }}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7, color: 'var(--ink-2)' }}>
                  <span className="dn12-dot" style={{ background: s.color }} />
                  {s.label}
                </span>
                <strong style={{ fontVariantNumeric: 'tabular-nums', color: 'var(--ink)' }}>{pct}%</strong>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export function Pos12AlertBanner({ tone = 'warn', title, description, action }) {
  return (
    <div className={`dn12-alert ${tone === 'warn' ? 'dn12-alert-warn' : 'dn12-alert-info'}`}>
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
        <AlertTriangle className="w-4 h-4 shrink-0" style={{ marginTop: 2 }} />
        <div style={{ fontSize: 13 }}>
          <div style={{ fontWeight: 700 }}>{title}</div>
          {description && <div style={{ opacity: 0.9, marginTop: 2, fontSize: 12.5 }}>{description}</div>}
        </div>
      </div>
      {action}
    </div>
  );
}

export function Pos12Modal({ open, title, onClose, children, maxWidth = 540 }) {
  if (!open) return null;
  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(15, 23, 42, 0.6)',
        backdropFilter: 'blur(3px)',
        zIndex: 80,
        display: 'grid',
        placeItems: 'center',
        padding: 16
      }}
      onClick={onClose}
    >
      <div
        className="dn12-card"
        style={{ width: '100%', maxWidth, maxHeight: '90vh', overflowY: 'auto', padding: 22 }}
        onClick={(e) => e.stopPropagation()}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14, paddingBottom: 10, borderBottom: '1px solid var(--border)' }}>
          <h3 style={{ margin: 0, fontSize: 16, fontWeight: 700, color: 'var(--ink)' }}>{title}</h3>
          <button type="button" onClick={onClose} className="dn12-icon-btn" aria-label="Close modal">
            <X className="w-4 h-4" />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

export function buildLast7DaysSeries(sales = [], treatments = [], targetPerDay = 15000) {
  const days = [];
  const now = new Date();
  for (let i = 6; i >= 0; i--) {
    const d = new Date(now);
    d.setDate(now.getDate() - i);
    const key = d.toISOString().slice(0, 10);
    const lbl = d.toLocaleDateString('en-US', { weekday: 'short' });
    let actual = 0;
    (sales || []).forEach((s) => {
      const ts = String(s?.timestamp || s?.createdAt || '').slice(0, 10);
      if (ts === key) actual += Number(s?.netTotal || s?.amountPaidToday || 0);
    });
    if (actual === 0 && (treatments || []).length > 0) {
      (treatments || []).forEach((tr) => {
        (tr?.sessions || []).forEach((ses) => {
          const ts = String(ses?.paidAt || ses?.date || '').slice(0, 10);
          if (ts === key) actual += Number(ses?.amountPaid || 0);
        });
      });
    }
    days.push({ label: lbl, a: actual, b: targetPerDay });
  }
  return days;
}

export function computePaymentMix(sales = [], palette = ['#435ac2', '#5b76df', '#94a3b8']) {
  let cash = 0;
  let card = 0;
  let bank = 0;
  (sales || []).forEach((s) => {
    const amt = Number(s?.amountPaidToday ?? s?.netTotal ?? 0);
    const m = String(s?.paymentMethod || 'CASH').toUpperCase();
    if (m.includes('CARD')) card += amt;
    else if (m.includes('BANK') || m.includes('ONLINE') || m.includes('TRANSFER')) bank += amt;
    else cash += amt;
  });
  return {
    total: cash + card + bank,
    segments: [
      { label: 'Cash', value: cash || (sales.length === 0 ? 1 : 0), color: palette[0] },
      { label: 'Card', value: card, color: palette[1] },
      { label: 'Bank transfer', value: bank, color: palette[2] }
    ]
  };
}
