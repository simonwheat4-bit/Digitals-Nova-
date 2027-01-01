import React, { useState, useMemo } from 'react';
import {
  Stethoscope,
  Calendar,
  UserPlus,
  ClipboardList,
  Receipt,
  HelpCircle,
  Lock,
  CheckCircle2,
  Printer,
  Plus
} from 'lucide-react';
import Pos12Shell from '../components/Pos12Shell.jsx';
import { Pos12KpiCard, formatRs } from '../components/Pos12Charts.jsx';

export default function ClinicStaffView({
  tenant,
  currentUser,
  activeRole,
  canViewClinicAdmin,
  canViewSuperAdmin,
  onSwitchRole,
  patients = [],
  treatments = [],
  treatmentCatalog = [],
  sales = [],
  onCreatePatient,
  onCreateTreatment,
  onPayTreatmentSession,
  onCheckoutSale,
  onOpenReceiptModal,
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
  const [nav, setNav] = useState('reception');
  const [search, setSearch] = useState('');
  const [selectedPatientId, setSelectedPatientId] = useState(null);
  const [patForm, setPatForm] = useState({ name: '', phone: '', gender: 'Female', age: '28', address: '' });
  const [visitFee, setVisitFee] = useState('1500');
  const [visitService, setVisitService] = useState('OPD Consultation');
  const [busy, setBusy] = useState(false);
  const [toast, setToast] = useState('');

  const [checkedInIds, setCheckedInIds] = useState(() => {
    try { return JSON.parse(localStorage.getItem(`dn_checkedin_${tenant?.subdomain || 'clinic'}`) || '[]'); } catch { return []; }
  });

  const filteredPatients = useMemo(() => {
    const q = search.trim().toLowerCase();
    return (patients || []).filter((p) => !q || `${p.name || ''} ${p.phone || ''} ${p.code || ''}`.toLowerCase().includes(q));
  }, [patients, search]);

  const activePatient = useMemo(() => {
    if (selectedPatientId) {
      const m = (patients || []).find((p) => p.id === selectedPatientId);
      if (m) return m;
    }
    return filteredPatients[0] || patients[0] || null;
  }, [patients, filteredPatients, selectedPatientId]);

  const markCheckedIn = (pat) => {
    if (!pat) return;
    if (!checkedInIds.includes(pat.id)) {
      const next = [...checkedInIds, pat.id];
      setCheckedInIds(next);
      try { localStorage.setItem(`dn_checkedin_${tenant?.subdomain || 'clinic'}`, JSON.stringify(next.slice(-100))); } catch {}
    }
    setToast(`Checked in ${pat.name} (Token #${String(pat.code || '101')}).`);
  };

  const handleRegisterPatient = async (e) => {
    e.preventDefault();
    if (!patForm.name.trim() || !onCreatePatient) return;
    setBusy(true);
    setToast('');
    try {
      const res = await onCreatePatient({
        name: patForm.name.trim(),
        phone: patForm.phone.trim(),
        gender: patForm.gender,
        age: Number(patForm.age || 28),
        address: patForm.address.trim()
      });
      if (res?.patient?.id) setSelectedPatientId(res.patient.id);
      setPatForm({ name: '', phone: '', gender: 'Female', age: '28', address: '' });
      setToast(`Patient "${patForm.name.trim()}" registered.`);
      setNav('reception');
    } catch (err) {
      setToast(err?.message || 'Unable to register patient.');
    } finally {
      setBusy(false);
    }
  };

  const handleCollectOpdFee = async (e) => {
    e.preventDefault();
    if (!activePatient) return;
    const fee = Number(visitFee || 0);
    setBusy(true);
    setToast('');
    try {
      let res = null;
      if (onCheckoutSale) {
        res = await onCheckoutSale({
          patientId: activePatient.id,
          patientName: activePatient.name,
          patientPhone: activePatient.phone,
          patientCode: activePatient.code,
          items: [{ id: 'opd_consult', name: visitService, price: fee, unitPrice: fee, qty: 1 }],
          paymentMethod: 'CASH',
          amountPaidToday: fee
        });
      }
      markCheckedIn(activePatient);
      setToast(`Collected ${formatRs(fee)} for ${activePatient.name}.`);
      if (res?.sale && onOpenReceiptModal) onOpenReceiptModal(res.sale);
    } catch (err) {
      setToast(err?.message || 'Billing failed.');
    } finally {
      setBusy(false);
    }
  };

  const checkedInCount = (patients || []).filter((p) => checkedInIds.includes(p.id)).length;
  const waitingCount = Math.max(0, (patients || []).length - checkedInCount);

  const navGroups = [
    {
      items: [
        { id: 'reception', label: 'Reception desk', icon: Stethoscope },
        { id: 'appointments', label: 'Appointments', icon: Calendar },
        { id: 'register', label: 'Register patient', icon: UserPlus },
        { id: 'queue', label: 'OPD queue', icon: ClipboardList },
        { id: 'billing', label: 'Billing', icon: Receipt },
        { id: 'help', label: 'Help', icon: HelpCircle }
      ]
    }
  ];

  const renderReception = () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div className="dn12-kpi-grid-3">
        <Pos12KpiCard label="Registered Patients" value={(patients || []).length} sub="Active patient directory" icon={UserPlus} />
        <Pos12KpiCard label="Checked In Today" value={checkedInCount} sub="Ready for OPD consultation" icon={CheckCircle2} />
        <Pos12KpiCard label="Waiting / Pending" value={waitingCount} sub="Awaiting reception check-in" icon={ClipboardList} />
      </div>

      <div className="dn12-row-2">
        <div className="dn12-card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
            <h3 style={{ margin: 0, fontSize: 15, fontWeight: 700 }}>Reception Queue & Appointments</h3>
            <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search patient name, MRN, phone..." className="dn12-input" style={{ maxWidth: 230 }} />
          </div>
          <div className="dn12-table-wrap">
            <table className="dn12-table">
              <thead>
                <tr>
                  <th>MRN</th>
                  <th>Patient</th>
                  <th>Phone</th>
                  <th>Status</th>
                  <th style={{ textAlign: 'right' }}>Action</th>
                </tr>
              </thead>
              <tbody>
                {filteredPatients.length === 0 ? (
                  <tr><td colSpan={5} style={{ textAlign: 'center', padding: 24, color: 'var(--muted)' }}>No patients registered yet.</td></tr>
                ) : (
                  filteredPatients.slice(0, 30).map((p) => {
                    const isIn = checkedInIds.includes(p.id);
                    return (
                      <tr key={p.id} style={activePatient?.id === p.id ? { background: 'var(--accent-soft)' } : undefined}>
                        <td style={{ fontFamily: 'monospace', fontSize: 12 }}>#{p.code || '—'}</td>
                        <td style={{ fontWeight: 600 }}>{p.name}</td>
                        <td style={{ fontSize: 12.5 }}>{p.phone || '—'}</td>
                        <td><span className={`dn12-pill ${isIn ? 'dn12-pill-good' : 'dn12-pill-warn'}`}>{isIn ? 'Checked In' : 'Scheduled'}</span></td>
                        <td style={{ textAlign: 'right' }}>
                          <button type="button" onClick={() => setSelectedPatientId(p.id)} className="dn12-btn dn12-btn-sm">
                            Select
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

        {/* Right Patient Check-in Card with RBAC clinical notice */}
        <div className="dn12-card" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h3 style={{ margin: 0, fontSize: 15, fontWeight: 700 }}>Patient Check-In Card</h3>
            {activePatient && <span className="dn12-pill dn12-pill-accent">MRN #{activePatient.code || '—'}</span>}
          </div>

          {!activePatient ? (
            <div style={{ padding: 20, textAlign: 'center', color: 'var(--muted)', fontSize: 13 }}>
              Register or select a patient from the queue to check in.
            </div>
          ) : (
            <>
              <div className="dn12-kv-grid">
                <div style={{ padding: 10, borderRadius: 10, background: 'var(--surface-alt)', border: '1px solid var(--border-soft)' }}>
                  <div style={{ fontSize: 11, color: 'var(--muted)' }}>Patient Name</div>
                  <div style={{ fontWeight: 700, fontSize: 13.5 }}>{activePatient.name}</div>
                </div>
                <div style={{ padding: 10, borderRadius: 10, background: 'var(--surface-alt)', border: '1px solid var(--border-soft)' }}>
                  <div style={{ fontSize: 11, color: 'var(--muted)' }}>Phone</div>
                  <div style={{ fontWeight: 600, fontSize: 13 }}>{activePatient.phone || 'Not provided'}</div>
                </div>
                <div style={{ padding: 10, borderRadius: 10, background: 'var(--surface-alt)', border: '1px solid var(--border-soft)' }}>
                  <div style={{ fontSize: 11, color: 'var(--muted)' }}>Age / Gender</div>
                  <div style={{ fontWeight: 600, fontSize: 13 }}>{activePatient.age || '—'} · {activePatient.gender || '—'}</div>
                </div>
                <div style={{ padding: 10, borderRadius: 10, background: 'var(--surface-alt)', border: '1px solid var(--border-soft)' }}>
                  <div style={{ fontSize: 11, color: 'var(--muted)' }}>Queue State</div>
                  <div style={{ fontWeight: 600, fontSize: 13 }}>{checkedInIds.includes(activePatient.id) ? 'Checked In' : 'Awaiting Arrival'}</div>
                </div>
              </div>

              <div className="dn12-alert dn12-alert-info" style={{ padding: '10px 12px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12 }}>
                  <Lock className="w-4 h-4 shrink-0" />
                  <span><strong>Clinical records are accessible only to authorized clinical roles.</strong> Reception handles scheduling, check-in, and OPD fee collection only.</span>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                <button type="button" onClick={() => setNav('billing')} className="dn12-btn">Open billing</button>
                <button type="button" onClick={() => markCheckedIn(activePatient)} className="dn12-btn dn12-btn-primary">Confirm check-in</button>
              </div>
            </>
          )}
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

      {(nav === 'reception' || nav === 'appointments' || nav === 'queue') && renderReception()}

      {nav === 'register' && (
        <form onSubmit={handleRegisterPatient} className="dn12-card" style={{ maxWidth: 560, display: 'flex', flexDirection: 'column', gap: 12 }}>
          <h3 style={{ margin: 0, fontSize: 16, fontWeight: 700 }}>Register New Patient</h3>
          <div>
            <label style={{ display: 'block', fontSize: 12, fontWeight: 600, marginBottom: 4 }}>Patient Full Name *</label>
            <input required value={patForm.name} onChange={(e) => setPatForm({ ...patForm, name: e.target.value })} placeholder="e.g. Sara Ahmed" className="dn12-input" />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
            <div>
              <label style={{ display: 'block', fontSize: 12, fontWeight: 600, marginBottom: 4 }}>Phone *</label>
              <input required value={patForm.phone} onChange={(e) => setPatForm({ ...patForm, phone: e.target.value })} placeholder="0300-0000000" className="dn12-input" />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: 12, fontWeight: 600, marginBottom: 4 }}>Age</label>
              <input type="number" value={patForm.age} onChange={(e) => setPatForm({ ...patForm, age: e.target.value })} className="dn12-input" />
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
            <div>
              <label style={{ display: 'block', fontSize: 12, fontWeight: 600, marginBottom: 4 }}>Gender</label>
              <select value={patForm.gender} onChange={(e) => setPatForm({ ...patForm, gender: e.target.value })} className="dn12-select">
                <option value="Female">Female</option>
                <option value="Male">Male</option>
                <option value="Other">Other</option>
              </select>
            </div>
            <div>
              <label style={{ display: 'block', fontSize: 12, fontWeight: 600, marginBottom: 4 }}>City / Address</label>
              <input value={patForm.address} onChange={(e) => setPatForm({ ...patForm, address: e.target.value })} className="dn12-input" />
            </div>
          </div>
          <button type="submit" disabled={busy} className="dn12-btn dn12-btn-primary">
            <Plus className="w-4 h-4" />
            <span>{busy ? 'Registering...' : 'Register Patient & Issue MRN'}</span>
          </button>
        </form>
      )}

      {nav === 'billing' && (
        <div className="dn12-row-equal">
          <form onSubmit={handleCollectOpdFee} className="dn12-card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <h3 style={{ margin: 0, fontSize: 15, fontWeight: 700 }}>Collect OPD / Consultation Fee</h3>
            <div style={{ fontSize: 13 }}>
              Selected Patient: <strong>{activePatient ? `${activePatient.name} (#${activePatient.code || '—'})` : 'Select a patient first'}</strong>
            </div>
            <input value={visitService} onChange={(e) => setVisitService(e.target.value)} placeholder="Service (e.g. OPD Consultation)" className="dn12-input" />
            {treatmentCatalog.length > 0 && (
              <select onChange={(e) => {
                const it = treatmentCatalog.find((c) => c.id === e.target.value);
                if (it) { setVisitService(it.name); setVisitFee(String(it.defaultFee || it.price || 1500)); }
              }} className="dn12-select">
                <option value="">-- Choose from Clinic Service Catalog --</option>
                {treatmentCatalog.map((c) => <option key={c.id} value={c.id}>{c.name} ({formatRs(c.defaultFee || c.price || 0)})</option>)}
              </select>
            )}
            <input type="number" min="0" value={visitFee} onChange={(e) => setVisitFee(e.target.value)} placeholder="Amount (PKR)" className="dn12-input" />
            <button type="submit" disabled={busy || !activePatient} className="dn12-btn dn12-btn-primary">
              {busy ? 'Processing...' : `Collect ${formatRs(visitFee)} & Print Token`}
            </button>
          </form>
          <div className="dn12-card">
            <h3 style={{ margin: '0 0 10px 0', fontSize: 15, fontWeight: 700 }}>Recent OPD Receipts</h3>
            {(sales || []).slice(0, 12).map((s) => (
              <div key={s.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 0', borderBottom: '1px solid var(--border-soft)', fontSize: 12.5 }}>
                <span><strong>{s.invoiceNumber || s.id}</strong> · {s.patientName || s.customerName || 'Patient'}</span>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <strong>{formatRs(s.netTotal || 0)}</strong>
                  {onOpenReceiptModal && <button type="button" onClick={() => onOpenReceiptModal(s)} className="dn12-btn dn12-btn-sm"><Printer className="w-3.5 h-3.5" /></button>}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {nav === 'help' && (
        <div className="dn12-card" style={{ maxWidth: 680 }}>
          <h3 style={{ margin: '0 0 8px 0', fontSize: 16, fontWeight: 700 }}>Reception Front-Desk Guide</h3>
          <p style={{ fontSize: 13, color: 'var(--ink-2)', lineHeight: 1.6 }}>
            Use <strong>Reception desk</strong> to verify arrivals, issue tokens, and collect OPD fees. For clinical treatment plans, diagnosis notes, or doctor schedules, contact your Clinic Admin (restricted by role-based access control).
          </p>
        </div>
      )}
    </>
  );

  if (embedded) return body;

  const activeItem = navGroups[0].items.find((i) => i.id === nav);

  return (
    <Pos12Shell
      themeClass="dn12-theme-clinic"
      isStaffShell
      brandTitle={tenant?.name || 'Clinic HMS'}
      brandSub="Reception Desk"
      brandMark="CL"
      navGroups={navGroups}
      activeNav={nav}
      onSelectNav={setNav}
      breadcrumbRoot="Clinic Management"
      activeNavLabel={activeItem?.label || 'Reception desk'}
      roleLabel="Staff / Receptionist"
      currentUser={currentUser}
      tenant={tenant}
      activeRole={activeRole}
      canViewClinicAdmin={canViewClinicAdmin}
      canViewSuperAdmin={canViewSuperAdmin}
      onSwitchRole={onSwitchRole}
      isOnline={isOnline}
      offlineQueueCount={offlineQueueCount}
      onSyncOffline={onSyncOffline}
      onOpenProfileModal={onOpenProfileModal}
      onOpenInstallModal={onOpenInstallModal}
      onLogout={onLogout}
      theme={theme}
      onToggleTheme={onToggleTheme}
      quickSearchItems={navGroups[0].items.map((it) => ({ label: it.label, group: 'Reception', onRun: () => setNav(it.id) }))}
    >
      <div className="dn12-page-head">
        <div>
          <h1 className="dn12-page-title">{activeItem?.label || 'Reception desk'}</h1>
          <p className="dn12-page-sub">Patient check-in, MRN registration, OPD token queue, and billing collection.</p>
        </div>
      </div>
      {body}
    </Pos12Shell>
  );
}
