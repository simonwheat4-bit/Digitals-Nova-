import React, { useState, useMemo } from 'react';
import {
  LayoutDashboard,
  Calendar,
  Users,
  ClipboardList,
  Stethoscope,
  FileText,
  Receipt,
  Wallet,
  UserCog,
  BarChart3,
  Plus,
  Trash2,
  CheckCircle2
} from 'lucide-react';
import Pos12Shell from '../components/Pos12Shell.jsx';
import {
  Pos12KpiCard,
  Pos12PairedBars,
  Pos12Donut,
  formatCompactRs,
  formatRs,
  buildLast7DaysSeries,
  computePaymentMix
} from '../components/Pos12Charts.jsx';
import {
  SharedStaffModule,
  SharedSalesReportsModule
} from '../components/AdminSharedModules.jsx';

export default function ClinicAdminView(props) {
  const {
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
    users = [],
    closedShifts = [],
    discountRequests = [],
    passwordResetRequests = [],
    onCreatePatient,
    onDeletePatient,
    onCreateTreatment,
    onPayTreatmentSession,
    onAddCatalogTreatment,
    onDeleteCatalogTreatment,
    onCreateStaff,
    onToggleStaff,
    onDeleteStaff,
    onRespondDiscountRequest,
    onResolvePasswordReset,
    onAdminRefundSale,
    onDeleteSale,
    onUpdateSettings,
    onOpenReceiptModal,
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
  const [patSearch, setPatSearch] = useState('');
  const [patForm, setPatForm] = useState({ name: '', phone: '', gender: 'Female', age: '28', address: '', medicalHistory: '' });
  const [docName, setDocName] = useState('');
  const [docSpec, setDocSpec] = useState('');
  const [docSlot, setDocSlot] = useState('10:00 AM - 4:00 PM');
  const [procName, setProcName] = useState('');
  const [procFee, setProcFee] = useState('');
  const [visitPatientId, setVisitPatientId] = useState('');
  const [visitTitle, setVisitTitle] = useState('OPD Consultation');
  const [visitTotal, setVisitTotal] = useState('2000');
  const [visitPaid, setVisitPaid] = useState('2000');
  const [expenseTitle, setExpenseTitle] = useState('');
  const [expenseAmt, setExpenseAmt] = useState('');
  const [msg, setMsg] = useState('');

  const todayKey = new Date().toISOString().slice(0, 10);
  const todaySales = (sales || []).filter((s) => !s.refunded && String(s.timestamp || s.createdAt || '').startsWith(todayKey));
  const todayRevenue = todaySales.reduce((sum, s) => sum + Number(s.netTotal ?? s.amountPaidToday ?? 0), 0);
  const pendingDues = (treatments || []).reduce((sum, t) => sum + Math.max(0, Number(t.remainingBalance || 0)), 0);

  const doctors = Array.isArray(tenant?.doctors) ? tenant.doctors : [];
  const expenses = Array.isArray(tenant?.expenses) ? tenant.expenses : [];

  const series = useMemo(() => buildLast7DaysSeries(sales, treatments, 30000), [sales, treatments]);
  const mix = useMemo(() => computePaymentMix(sales, ['#27669e', '#408dca', '#93c5fd']), [sales]);

  const filteredPatients = useMemo(() => {
    const q = patSearch.trim().toLowerCase();
    return (patients || []).filter((p) => !q || `${p.name || ''} ${p.phone || ''} ${p.code || ''}`.toLowerCase().includes(q));
  }, [patients, patSearch]);

  const handleAddDoctor = async (e) => {
    e.preventDefault();
    if (!docName.trim() || !onUpdateSettings) return;
    const next = [...doctors, { id: `doc_${Date.now()}`, name: docName.trim(), specialty: docSpec.trim() || 'General Physician', schedule: docSlot.trim() }];
    await onUpdateSettings({ doctors: next });
    setDocName('');
    setDocSpec('');
    setMsg('Doctor schedule added.');
  };

  const handleAddProcedure = async (e) => {
    e.preventDefault();
    if (!procName.trim() || !onAddCatalogTreatment) return;
    await onAddCatalogTreatment({ name: procName.trim(), defaultFee: Number(procFee || 0), price: Number(procFee || 0) });
    setProcName('');
    setProcFee('');
    setMsg('Clinic service added to catalog.');
  };

  const handleCreateClinicalPlan = async (e) => {
    e.preventDefault();
    const p = (patients || []).find((x) => x.id === visitPatientId) || patients[0];
    if (!p || !onCreateTreatment) return;
    await onCreateTreatment({
      patientId: p.id,
      patientName: p.name,
      patientPhone: p.phone,
      patientCode: p.code,
      treatmentName: visitTitle.trim() || 'OPD Consultation',
      totalCost: Number(visitTotal || 0),
      initialPaid: Number(visitPaid || 0)
    });
    setMsg(`Clinical plan recorded for ${p.name}.`);
  };

  const navGroups = [
    {
      label: 'Clinical Operations',
      items: [
        { id: 'overview', label: 'Overview', icon: LayoutDashboard },
        { id: 'appointments', label: 'Appointments', icon: Calendar },
        { id: 'patients', label: 'Patient registry', icon: Users },
        { id: 'opd', label: 'OPD & queue', icon: ClipboardList },
        { id: 'doctors', label: 'Doctors & schedules', icon: Stethoscope },
        { id: 'clinical', label: 'Clinical records', icon: FileText }
      ]
    },
    {
      label: 'Billing & Governance',
      items: [
        { id: 'billing', label: 'Billing', icon: Receipt },
        { id: 'expenses', label: 'Expenses', icon: Wallet },
        { id: 'staff', label: 'Staff & roles', icon: UserCog },
        { id: 'reports', label: 'Reports', icon: BarChart3 }
      ]
    }
  ];

  const allItems = navGroups.flatMap((g) => g.items);
  const activeItem = allItems.find((i) => i.id === nav);

  return (
    <Pos12Shell
      themeClass="dn12-theme-clinic"
      brandTitle={tenant?.name || 'Clinic HMS'}
      brandSub="Business Admin"
      brandMark="CL"
      navGroups={navGroups}
      activeNav={nav}
      onSelectNav={setNav}
      breadcrumbRoot="Clinic Management"
      activeNavLabel={activeItem?.label || 'Overview'}
      roleLabel="Clinic Admin"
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
      onOpenProfileModal={onOpenProfileModal}
      onOpenInstallModal={onOpenInstallModal}
      onLogout={onLogout}
      theme={theme}
      onToggleTheme={onToggleTheme}
      quickSearchItems={allItems.map((it) => ({ label: it.label, group: 'Clinic Admin', onRun: () => setNav(it.id) }))}
    >
      <div className="dn12-page-head">
        <div>
          <h1 className="dn12-page-title">{activeItem?.label || 'Clinic Overview'}</h1>
          <p className="dn12-page-sub">{tenant?.name || 'Clinic'} · Patient registry, OPD queue, doctor schedules, clinical plans & billing.</p>
        </div>
        {nav === 'overview' && (
          <button type="button" onClick={() => setNav('patients')} className="dn12-btn dn12-btn-primary">
            <Plus className="w-4 h-4" />
            <span>Register Patient</span>
          </button>
        )}
      </div>

      {msg && (
        <div className="dn12-alert dn12-alert-info" style={{ padding: '10px 14px', fontSize: 12.5 }}>
          <span>{msg}</span>
          <button type="button" onClick={() => setMsg('')} className="dn12-btn dn12-btn-sm">Dismiss</button>
        </div>
      )}

      {nav === 'overview' && (
        <>
          <div className="dn12-kpi-grid">
            <Pos12KpiCard label="Clinic revenue today" value={formatCompactRs(todayRevenue)} sub={`${todaySales.length} receipts today`} icon={BarChart3} />
            <Pos12KpiCard label="Registered patients" value={(patients || []).length} sub="Total active MRNs" icon={Users} onClick={() => setNav('patients')} />
            <Pos12KpiCard label="Clinical plans / OPD" value={(treatments || []).length} sub={`Pending dues ${formatCompactRs(pendingDues)}`} icon={FileText} onClick={() => setNav('clinical')} />
            <Pos12KpiCard label="Doctors & specialists" value={doctors.length} sub="Configured schedules" icon={Stethoscope} onClick={() => setNav('doctors')} />
          </div>

          <div className="dn12-row-2">
            <Pos12PairedBars title="7-Day Consultations & Billing" subtitle="Collected clinic revenue (PKR)" series={series} primaryLabel="Collected" secondaryLabel="Daily target" />
            <Pos12Donut title="Payment Mix" subtitle="Cash vs Card vs Bank" centerValue={formatCompactRs(mix.total)} centerLabel="Collected" segments={mix.segments} />
          </div>

          <div className="dn12-card">
            <h3 style={{ margin: '0 0 10px 0', fontSize: 15, fontWeight: 700 }}>Recent Patients & Active Treatments</h3>
            <div className="dn12-table-wrap">
              <table className="dn12-table">
                <thead><tr><th>MRN</th><th>Patient</th><th>Phone</th><th>Age / Gender</th></tr></thead>
                <tbody>
                  {(patients || []).length === 0 ? (
                    <tr><td colSpan={4} style={{ textAlign: 'center', padding: 22, color: 'var(--muted)' }}>No patients registered yet.</td></tr>
                  ) : (
                    (patients || []).slice(0, 6).map((p) => (
                      <tr key={p.id}>
                        <td style={{ fontFamily: 'monospace', fontSize: 12 }}>#{p.code || '—'}</td>
                        <td style={{ fontWeight: 600 }}>{p.name}</td>
                        <td>{p.phone || '—'}</td>
                        <td>{p.age || '—'} · {p.gender || '—'}</td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}

      {(nav === 'patients' || nav === 'appointments' || nav === 'opd') && (
        <div className="dn12-row-2">
          <div className="dn12-card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
              <h3 style={{ margin: 0, fontSize: 15, fontWeight: 700 }}>Patient Directory ({filteredPatients.length})</h3>
              <input value={patSearch} onChange={(e) => setPatSearch(e.target.value)} placeholder="Search MRN, name, phone..." className="dn12-input" style={{ maxWidth: 230 }} />
            </div>
            <div className="dn12-table-wrap">
              <table className="dn12-table">
                <thead><tr><th>MRN</th><th>Patient</th><th>Phone</th><th>Age</th><th style={{ textAlign: 'right' }}>Remove</th></tr></thead>
                <tbody>
                  {filteredPatients.length === 0 ? (
                    <tr><td colSpan={5} style={{ textAlign: 'center', padding: 22, color: 'var(--muted)' }}>No patients matched.</td></tr>
                  ) : (
                    filteredPatients.map((p) => (
                      <tr key={p.id}>
                        <td style={{ fontFamily: 'monospace', fontSize: 12 }}>#{p.code || '—'}</td>
                        <td>
                          <div style={{ fontWeight: 600 }}>{p.name}</div>
                          {p.medicalHistory && <div style={{ fontSize: 11.5, color: 'var(--muted)' }}>{p.medicalHistory}</div>}
                        </td>
                        <td>{p.phone || '—'}</td>
                        <td>{p.age || '—'} ({p.gender || '—'})</td>
                        <td style={{ textAlign: 'right' }}>
                          {onDeletePatient && (
                            <button type="button" onClick={() => onDeletePatient(p.id)} className="dn12-btn dn12-btn-sm" style={{ color: 'var(--bad)' }}><Trash2 className="w-3.5 h-3.5" /></button>
                          )}
                        </td>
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
              if (!patForm.name.trim() || !onCreatePatient) return;
              await onCreatePatient(patForm);
              setPatForm({ name: '', phone: '', gender: 'Female', age: '28', address: '', medicalHistory: '' });
              setMsg('Patient registered cleanly.');
            }}
            className="dn12-card"
            style={{ display: 'flex', flexDirection: 'column', gap: 11, height: 'fit-content' }}
          >
            <h3 style={{ margin: 0, fontSize: 15, fontWeight: 700 }}>Register New Patient</h3>
            <input required value={patForm.name} onChange={(e) => setPatForm({ ...patForm, name: e.target.value })} placeholder="Full name *" className="dn12-input" />
            <input required value={patForm.phone} onChange={(e) => setPatForm({ ...patForm, phone: e.target.value })} placeholder="Phone *" className="dn12-input" />
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
              <input type="number" value={patForm.age} onChange={(e) => setPatForm({ ...patForm, age: e.target.value })} placeholder="Age" className="dn12-input" />
              <select value={patForm.gender} onChange={(e) => setPatForm({ ...patForm, gender: e.target.value })} className="dn12-select">
                <option value="Female">Female</option>
                <option value="Male">Male</option>
                <option value="Other">Other</option>
              </select>
            </div>
            <input value={patForm.medicalHistory} onChange={(e) => setPatForm({ ...patForm, medicalHistory: e.target.value })} placeholder="Clinical notes / allergies (Admin only)" className="dn12-input" />
            <button type="submit" className="dn12-btn dn12-btn-primary"><Plus className="w-4 h-4" /> Register Patient</button>
          </form>
        </div>
      )}

      {nav === 'doctors' && (
        <div className="dn12-row-equal">
          <div className="dn12-card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <h3 style={{ margin: 0, fontSize: 15, fontWeight: 700 }}>Doctors & Schedules ({doctors.length})</h3>
            {doctors.length === 0 ? (
              <div style={{ padding: 18, color: 'var(--muted)', fontSize: 13 }}>No doctors added yet.</div>
            ) : (
              doctors.map((d) => (
                <div key={d.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: 10, borderRadius: 10, border: '1px solid var(--border)', background: 'var(--surface-alt)' }}>
                  <div>
                    <div style={{ fontWeight: 600 }}>{d.name}</div>
                    <div style={{ fontSize: 12, color: 'var(--muted)' }}>{d.specialty} · {d.schedule}</div>
                  </div>
                  <button type="button" onClick={() => onUpdateSettings({ doctors: doctors.filter((x) => x.id !== d.id) })} className="dn12-btn dn12-btn-sm" style={{ color: 'var(--bad)' }}><Trash2 className="w-3.5 h-3.5" /></button>
                </div>
              ))
            )}
            <form onSubmit={handleAddDoctor} style={{ display: 'flex', flexDirection: 'column', gap: 8, paddingTop: 8, borderTop: '1px solid var(--border)' }}>
              <input required value={docName} onChange={(e) => setDocName(e.target.value)} placeholder="Doctor name (e.g. Dr. Kamran)" className="dn12-input" />
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                <input value={docSpec} onChange={(e) => setDocSpec(e.target.value)} placeholder="Specialty" className="dn12-input" />
                <input value={docSlot} onChange={(e) => setDocSlot(e.target.value)} placeholder="OPD Hours" className="dn12-input" />
              </div>
              <button type="submit" className="dn12-btn dn12-btn-primary">Save Doctor Schedule</button>
            </form>
          </div>

          <div className="dn12-card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <h3 style={{ margin: 0, fontSize: 15, fontWeight: 700 }}>Clinic Procedures & Consultation Catalog ({treatmentCatalog.length})</h3>
            {treatmentCatalog.map((c) => (
              <div key={c.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '7px 0', borderBottom: '1px solid var(--border-soft)', fontSize: 13 }}>
                <span><strong>{c.name}</strong></span>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <strong>{formatRs(c.defaultFee ?? c.price ?? 0)}</strong>
                  {onDeleteCatalogTreatment && <button type="button" onClick={() => onDeleteCatalogTreatment(c.id)} className="dn12-btn dn12-btn-sm" style={{ color: 'var(--bad)' }}><Trash2 className="w-3.5 h-3.5" /></button>}
                </div>
              </div>
            ))}
            <form onSubmit={handleAddProcedure} style={{ display: 'grid', gridTemplateColumns: '1fr 120px auto', gap: 8 }}>
              <input required value={procName} onChange={(e) => setProcName(e.target.value)} placeholder="Procedure / Visit name" className="dn12-input" />
              <input required type="number" min="0" value={procFee} onChange={(e) => setProcFee(e.target.value)} placeholder="Fee" className="dn12-input" />
              <button type="submit" className="dn12-btn dn12-btn-primary">Add</button>
            </form>
          </div>
        </div>
      )}

      {nav === 'clinical' && (
        <div className="dn12-row-2">
          <div className="dn12-card">
            <h3 style={{ margin: '0 0 12px 0', fontSize: 15, fontWeight: 700 }}>Clinical Treatment Plans & Session Ledgers ({treatments.length})</h3>
            <div className="dn12-table-wrap">
              <table className="dn12-table">
                <thead><tr><th>Patient</th><th>Procedure / Plan</th><th>Total</th><th>Remaining Due</th><th style={{ textAlign: 'right' }}>Collect</th></tr></thead>
                <tbody>
                  {treatments.length === 0 ? (
                    <tr><td colSpan={5} style={{ textAlign: 'center', padding: 22, color: 'var(--muted)' }}>No treatment plans recorded yet.</td></tr>
                  ) : (
                    treatments.map((tr) => {
                      const rem = Number(tr.remainingBalance || 0);
                      return (
                        <tr key={tr.id}>
                          <td style={{ fontWeight: 600 }}>{tr.patientName}</td>
                          <td>{tr.treatmentName || tr.title || 'Clinical Plan'}</td>
                          <td>{formatRs(tr.totalCost || 0)}</td>
                          <td><span className={`dn12-pill ${rem > 0 ? 'dn12-pill-warn' : 'dn12-pill-good'}`}>{rem > 0 ? formatRs(rem) : 'Paid'}</span></td>
                          <td style={{ textAlign: 'right' }}>
                            {rem > 0 && onPayTreatmentSession && (
                              <button type="button" onClick={() => onPayTreatmentSession(tr.id, { amountPaid: rem, paymentMethod: 'CASH' })} className="dn12-btn dn12-btn-sm dn12-btn-primary">
                                <CheckCircle2 className="w-3.5 h-3.5" /> Clear Due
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

          <form onSubmit={handleCreateClinicalPlan} className="dn12-card" style={{ display: 'flex', flexDirection: 'column', gap: 11, height: 'fit-content' }}>
            <h3 style={{ margin: 0, fontSize: 15, fontWeight: 700 }}>New Clinical Treatment Plan</h3>
            <select required value={visitPatientId} onChange={(e) => setVisitPatientId(e.target.value)} className="dn12-select">
              <option value="">Select registered patient...</option>
              {(patients || []).map((p) => <option key={p.id} value={p.id}>{p.name} (#{p.code})</option>)}
            </select>
            <input required value={visitTitle} onChange={(e) => setVisitTitle(e.target.value)} placeholder="Treatment / Diagnosis Title" className="dn12-input" />
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
              <input required type="number" min="0" value={visitTotal} onChange={(e) => setVisitTotal(e.target.value)} placeholder="Total Fee" className="dn12-input" />
              <input type="number" min="0" value={visitPaid} onChange={(e) => setVisitPaid(e.target.value)} placeholder="Paid Today" className="dn12-input" />
            </div>
            <button type="submit" className="dn12-btn dn12-btn-primary">Create Treatment Plan</button>
          </form>
        </div>
      )}

      {(nav === 'billing' || nav === 'reports') && (
        <SharedSalesReportsModule
          title={nav === 'billing' ? 'Clinic Invoices & Receipts' : 'Clinic Financial Reports'}
          sales={sales}
          closedShifts={closedShifts}
          onOpenReceiptModal={onOpenReceiptModal}
          onAdminRefundSale={onAdminRefundSale}
          onDeleteSale={onDeleteSale}
        />
      )}

      {nav === 'expenses' && (
        <div className="dn12-row-equal">
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              if (!expenseTitle.trim() || !expenseAmt || !onUpdateSettings) return;
              const next = [{ id: `exp_${Date.now()}`, title: expenseTitle.trim(), amount: Number(expenseAmt), date: new Date().toISOString().slice(0, 10) }, ...expenses];
              await onUpdateSettings({ expenses: next.slice(0, 100) });
              setExpenseTitle('');
              setExpenseAmt('');
            }}
            className="dn12-card"
            style={{ display: 'flex', flexDirection: 'column', gap: 11, height: 'fit-content' }}
          >
            <h3 style={{ margin: 0, fontSize: 15, fontWeight: 700 }}>Record Clinic Expense</h3>
            <input required value={expenseTitle} onChange={(e) => setExpenseTitle(e.target.value)} placeholder="Expense description" className="dn12-input" />
            <input required type="number" min="1" value={expenseAmt} onChange={(e) => setExpenseAmt(e.target.value)} placeholder="Amount (PKR)" className="dn12-input" />
            <button type="submit" className="dn12-btn dn12-btn-primary">Save Expense</button>
          </form>
          <div className="dn12-card">
            <h3 style={{ margin: '0 0 10px 0', fontSize: 15, fontWeight: 700 }}>Clinic Operating Expenses ({expenses.length})</h3>
            {expenses.length === 0 ? (
              <div style={{ padding: 20, color: 'var(--muted)', fontSize: 13 }}>No clinic expenses logged yet.</div>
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
