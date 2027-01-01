import React, { useState, useEffect } from 'react';
import {
  Lock,
  User,
  Mail,
  Phone,
  Building2,
  Eye,
  EyeOff,
  CheckCircle2,
  AlertCircle,
  Download,
  KeyRound,
  ArrowLeft,
  Sparkles,
  Crown
} from 'lucide-react';

const SUITES = [
  { id: 'Retail Mart / General Store', label: 'Retail POS', sub: 'Barcode, inventory & shifts', fee: 'Rs. 4,999/mo' },
  { id: 'Pharmacy & Medical Store', label: 'Pharmacy POS', sub: 'FEFO batches & expiry shield', fee: 'Rs. 5,999/mo' },
  { id: 'Restaurants, Cafes & Food Outlets', label: 'Restaurant POS', sub: 'Tables, floor & KOT', fee: 'Rs. 6,999/mo' },
  { id: 'Clinic / Hospital', label: 'Clinic & HMS', sub: 'Patients, OPD & billing', fee: 'Rs. 7,999/mo' }
];

export default function PortalAuthModal({
  onLogin,
  onRegisterClinic,
  onRequestPasswordReset,
  onOpenInstall,
  isAdminRoute = false
}) {
  const [view, setView] = useState(() => {
    try {
      const m = new URLSearchParams(window.location.search).get('mode');
      return m === 'register' ? 'REGISTER' : 'LOGIN';
    } catch { return 'LOGIN'; }
  });

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const [reg, setReg] = useState(() => {
    let defaultSector = 'Retail Mart / General Store';
    try {
      const s = (new URLSearchParams(window.location.search).get('sector') || localStorage.getItem('digitalsnova_active_sector') || '').toUpperCase();
      if (s.includes('REST')) defaultSector = 'Restaurants, Cafes & Food Outlets';
      else if (s.includes('PHARM')) defaultSector = 'Pharmacy & Medical Store';
      else if (s.includes('CLIN')) defaultSector = 'Clinic / Hospital';
    } catch {}
    return {
      clinicName: '',
      adminName: '',
      adminUsername: '',
      adminPassword: '',
      phone: '',
      email: '',
      address: '',
      planType: 'TRIAL_3_DAYS',
      activationKey: '',
      businessType: defaultSector
    };
  });
  const [regSuccess, setRegSuccess] = useState(null);
  const [resending, setResending] = useState(false);
  const [verifyBanner, setVerifyBanner] = useState(null);

  // OTP Forgot Password state
  const [otpStep, setOtpStep] = useState('REQUEST');
  const [otpIdent, setOtpIdent] = useState('');
  const [otpCode, setOtpCode] = useState('');
  const [otpNewPass, setOtpNewPass] = useState('');
  const [otpInfo, setOtpInfo] = useState('');

  useEffect(() => {
    try {
      const p = new URLSearchParams(window.location.search);
      const tok = p.get('verify_email');
      if (!tok) return;
      fetch(`/api/sync.php?action=verify_email&token=${encodeURIComponent(tok)}`)
        .then((r) => r.json())
        .then((d) => {
          if (d?.success) {
            setVerifyBanner({ ok: true, msg: `Email verified (${d.email}). You can sign in to your workspace below.` });
            const url = new URL(window.location.href);
            url.searchParams.delete('verify_email');
            window.history.replaceState({}, '', url.toString());
          } else {
            setVerifyBanner({ ok: false, msg: d?.error || 'Verification link expired or invalid.' });
          }
        })
        .catch(() => {});
    } catch {}
  }, []);

  const handleSignIn = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await onLogin(username, password);
    } catch (err) {
      setError(err?.message || 'Unable to sign in. Check username and password.');
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const cleanSlug = (reg.clinicName || 'store').toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 22) || 'store';
      const payload = {
        ...reg,
        subdomain: cleanSlug,
        adminUsername: reg.adminUsername.trim() || `admin.${cleanSlug}`
      };
      const res = await onRegisterClinic(payload);
      setRegSuccess({
        store: reg.clinicName,
        username: res?.user?.username || payload.adminUsername,
        email: reg.email,
        subdomain: res?.tenant?.subdomain || cleanSlug,
        message: res?.message || 'Workspace provisioned!'
      });
    } catch (err) {
      setError(err?.message || 'Registration failed.');
    } finally {
      setLoading(false);
    }
  };

  const handleResendVerification = async () => {
    if (!regSuccess?.email && !regSuccess?.subdomain) return;
    setResending(true);
    try {
      await fetch('/api/sync.php?action=resend_verification', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: regSuccess.email, subdomain: regSuccess.subdomain })
      });
      setVerifyBanner({ ok: true, msg: `Verification email re-sent to ${regSuccess.email}.` });
    } catch {}
    setResending(false);
  };

  const handleOtpRequest = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const r = await fetch('/api/sync.php?action=send_recovery_otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ identifier: otpIdent.trim() })
      });
      const d = await r.json();
      if (!r.ok || d?.success === false) {
        if (d?.noEmail) {
          setOtpInfo(d.error || 'Admin password reset request created.');
        } else {
          setError(d?.error || 'Could not find matching account for recovery.');
        }
      } else {
        setOtpInfo(d?.message || '6-digit verification code sent.');
        setOtpStep('VERIFY');
      }
    } catch {
      setError('Could not request recovery code.');
    } finally {
      setLoading(false);
    }
  };

  const handleOtpVerify = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const r = await fetch('/api/sync.php?action=verify_recovery_otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ identifier: otpIdent.trim(), otp: otpCode.trim(), newPassword: otpNewPass })
      });
      const d = await r.json();
      if (!r.ok || !d?.success) throw new Error(d?.error || 'Invalid or expired code.');
      setView('LOGIN');
      setOtpStep('REQUEST');
      setVerifyBanner({ ok: true, msg: 'Password updated cleanly. Sign in with your new password.' });
    } catch (err) {
      setError(err?.message || 'Verification failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="dn12-root dn12-theme-retail" style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', padding: '24px 16px', background: '#f5f7fb' }}>
      <div style={{ width: '100%', maxWidth: view === 'REGISTER' ? 680 : 450, display: 'flex', flexDirection: 'column', gap: 14 }}>
        {/* Clean Brand Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 4px' }}>
          <a href="https://digitalsnova.com/" style={{ display: 'inline-flex', alignItems: 'center', gap: 10, textDecoration: 'none', color: '#111b2e' }}>
            <span style={{ width: 38, height: 38, borderRadius: 11, background: '#101d34', color: '#fff', display: 'grid', placeItems: 'center', fontWeight: 800, fontSize: 14 }}>DN</span>
            <div>
              <div style={{ fontWeight: 700, fontSize: 15.5, lineHeight: 1.15 }}>DigitalsNova Cloud</div>
              <div style={{ fontSize: 11.5, color: '#64748b' }}>{isAdminRoute ? 'Platform Owner & Super Admin' : 'Multi-Tenant POS & HMS Portal'}</div>
            </div>
          </a>
          {onOpenInstall && (
            <button type="button" onClick={onOpenInstall} className="dn12-btn dn12-btn-sm">
              <Download className="w-3.5 h-3.5" />
              <span>Install App</span>
            </button>
          )}
        </div>

        {verifyBanner && (
          <div className="dn12-alert dn12-alert-info" style={{ padding: '11px 14px', borderColor: verifyBanner.ok ? '#86efac' : '#fecaca', background: verifyBanner.ok ? '#f0fdf4' : '#fef2f2', color: verifyBanner.ok ? '#166534' : '#991b1b' }}>
            <span style={{ fontSize: 13, fontWeight: 600 }}>{verifyBanner.msg}</span>
          </div>
        )}

        <div className="dn12-card" style={{ padding: 26 }}>
          {/* Tabs */}
          {view !== 'FORGOT' && (
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6, padding: 4, borderRadius: 10, background: '#f1f5f9', marginBottom: 20 }}>
              <button
                type="button"
                onClick={() => { setView('LOGIN'); setError(''); }}
                className="dn12-btn dn12-btn-sm"
                style={{ border: 'none', background: view === 'LOGIN' ? '#ffffff' : 'transparent', color: view === 'LOGIN' ? '#111b2e' : '#64748b', boxShadow: view === 'LOGIN' ? '0 1px 3px rgba(15,23,42,0.08)' : 'none' }}
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => { setView('REGISTER'); setError(''); setRegSuccess(null); }}
                className="dn12-btn dn12-btn-sm"
                style={{ border: 'none', background: view === 'REGISTER' ? '#ffffff' : 'transparent', color: view === 'REGISTER' ? '#111b2e' : '#64748b', boxShadow: view === 'REGISTER' ? '0 1px 3px rgba(15,23,42,0.08)' : 'none' }}
              >
                Create Business Account
              </button>
            </div>
          )}

          {error && (
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '10px 12px', borderRadius: 9, background: '#fef2f2', border: '1px solid #fecaca', color: '#991b1b', fontSize: 12.5, fontWeight: 600, marginBottom: 14 }}>
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {view === 'LOGIN' && (
            <form onSubmit={handleSignIn} style={{ display: 'flex', flexDirection: 'column', gap: 13 }}>
              <div>
                <h1 style={{ margin: 0, fontSize: 20, fontWeight: 700, color: '#111b2e' }}>
                  {isAdminRoute ? 'Super Admin Sign In' : 'Sign in to your workspace'}
                </h1>
                <p style={{ margin: '4px 0 0 0', fontSize: 12.5, color: '#64748b' }}>
                  Enter your store username, staff username (e.g. cash.mystore), phone, or email.
                </p>
              </div>
              <div>
                <label style={{ display: 'block', fontSize: 12, fontWeight: 600, marginBottom: 5 }}>Username, Email, or Phone</label>
                <div style={{ position: 'relative' }}>
                  <User className="w-4 h-4" style={{ position: 'absolute', left: 11, top: 10, color: '#64748b' }} />
                  <input required value={username} onChange={(e) => setUsername(e.target.value)} placeholder="e.g. admin.mystore" className="dn12-input" style={{ paddingLeft: 34 }} />
                </div>
              </div>
              <div>
                <label style={{ display: 'block', fontSize: 12, fontWeight: 600, marginBottom: 5 }}>Password</label>
                <div style={{ position: 'relative' }}>
                  <Lock className="w-4 h-4" style={{ position: 'absolute', left: 11, top: 10, color: '#64748b' }} />
                  <input required type={showPass ? 'text' : 'password'} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Enter password" className="dn12-input" style={{ paddingLeft: 34, paddingRight: 36 }} />
                  <button type="button" onClick={() => setShowPass((v) => !v)} style={{ position: 'absolute', right: 8, top: 7, background: 'none', border: 'none', cursor: 'pointer', color: '#64748b' }}>
                    {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>
              <button type="submit" disabled={loading} className="dn12-btn dn12-btn-primary" style={{ height: 42, fontSize: 14, marginTop: 4 }}>
                {loading ? 'Signing in...' : 'Sign In'}
              </button>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 12, paddingTop: 4 }}>
                <button type="button" onClick={() => { setView('FORGOT'); setError(''); }} style={{ background: 'none', border: 'none', padding: 0, color: '#435ac2', fontWeight: 600, cursor: 'pointer' }}>
                  Forgot password?
                </button>
                <a href="https://digitalsnova.com/contact/" style={{ color: '#64748b', textDecoration: 'none' }}>Support: 0349-2116670</a>
              </div>
            </form>
          )}

          {view === 'REGISTER' && !regSuccess && (
            <form onSubmit={handleRegister} style={{ display: 'flex', flexDirection: 'column', gap: 13 }}>
              <div>
                <h1 style={{ margin: 0, fontSize: 20, fontWeight: 700, color: '#111b2e' }}>Start your 3-Day Free Cloud POS Trial</h1>
                <p style={{ margin: '4px 0 0 0', fontSize: 12.5, color: '#64748b' }}>Select your software suite and receive instant access + email verification.</p>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(145px, 1fr))', gap: 8 }}>
                {SUITES.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setReg({ ...reg, businessType: s.id })}
                    className={`dn12-table-tile ${reg.businessType === s.id ? 'dn12-table-active' : ''}`}
                    style={{ padding: 10 }}
                  >
                    <div style={{ fontWeight: 700, fontSize: 12.5, color: '#111b2e' }}>{s.label}</div>
                    <div style={{ fontSize: 11, color: '#64748b', marginTop: 2 }}>{s.sub}</div>
                    <div style={{ fontSize: 11, fontWeight: 700, color: '#435ac2', marginTop: 5 }}>{s.fee}</div>
                  </button>
                ))}
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                <div>
                  <label style={{ display: 'block', fontSize: 12, fontWeight: 600, marginBottom: 4 }}>Business Name *</label>
                  <input required value={reg.clinicName} onChange={(e) => setReg({ ...reg, clinicName: e.target.value })} placeholder="e.g. Crescent Mart" className="dn12-input" />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: 12, fontWeight: 600, marginBottom: 4 }}>Owner Full Name *</label>
                  <input required value={reg.adminName} onChange={(e) => setReg({ ...reg, adminName: e.target.value })} placeholder="Your name" className="dn12-input" />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                <div>
                  <label style={{ display: 'block', fontSize: 12, fontWeight: 600, marginBottom: 4 }}>Email Address *</label>
                  <input required type="email" value={reg.email} onChange={(e) => setReg({ ...reg, email: e.target.value })} placeholder="owner@business.com" className="dn12-input" />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: 12, fontWeight: 600, marginBottom: 4 }}>Phone / WhatsApp *</label>
                  <input required value={reg.phone} onChange={(e) => setReg({ ...reg, phone: e.target.value })} placeholder="0300-0000000" className="dn12-input" />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                <div>
                  <label style={{ display: 'block', fontSize: 12, fontWeight: 600, marginBottom: 4 }}>Preferred Username (optional)</label>
                  <input value={reg.adminUsername} onChange={(e) => setReg({ ...reg, adminUsername: e.target.value })} placeholder="Auto-generated if blank" className="dn12-input" />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: 12, fontWeight: 600, marginBottom: 4 }}>Password *</label>
                  <input required type="password" value={reg.adminPassword} onChange={(e) => setReg({ ...reg, adminPassword: e.target.value })} placeholder="Min 6 characters" className="dn12-input" />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                <div>
                  <label style={{ display: 'block', fontSize: 12, fontWeight: 600, marginBottom: 4 }}>Plan</label>
                  <select value={reg.planType} onChange={(e) => setReg({ ...reg, planType: e.target.value })} className="dn12-select">
                    <option value="TRIAL_3_DAYS">3-Day Free Trial</option>
                    <option value="MONTHLY">Monthly Standard</option>
                    <option value="YEARLY">Annual License</option>
                    <option value="3_YEARS">3-Year Enterprise</option>
                  </select>
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: 12, fontWeight: 600, marginBottom: 4 }}>Activation Key (if any)</label>
                  <input value={reg.activationKey} onChange={(e) => setReg({ ...reg, activationKey: e.target.value })} placeholder="Optional license key" className="dn12-input" />
                </div>
              </div>

              <button type="submit" disabled={loading} className="dn12-btn dn12-btn-primary" style={{ height: 42, fontSize: 14 }}>
                {loading ? 'Provisioning Workspace...' : 'Create My Business Portal'}
              </button>
            </form>
          )}

          {view === 'REGISTER' && regSuccess && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 13 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, color: '#15803d', fontWeight: 700, fontSize: 17 }}>
                <CheckCircle2 className="w-6 h-6" />
                <span>Workspace Provisioned!</span>
              </div>
              <p style={{ margin: 0, fontSize: 13, color: '#334155', lineHeight: 1.55 }}>
                Your portal for <strong>{regSuccess.store}</strong> is ready. A welcome and email-verification message was sent to <strong>{regSuccess.email}</strong>.
              </p>
              <div style={{ padding: 12, borderRadius: 10, background: '#f8fafc', border: '1px solid #e2e8f0', fontSize: 13 }}>
                <div><strong>Login Username:</strong> <code>{regSuccess.username}</code></div>
                <div style={{ marginTop: 4 }}><strong>Store ID:</strong> <code>{regSuccess.subdomain}</code></div>
              </div>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                <button type="button" onClick={() => { setUsername(regSuccess.username); setView('LOGIN'); }} className="dn12-btn dn12-btn-primary" style={{ flex: 1 }}>
                  Continue to Sign In
                </button>
                <button type="button" onClick={handleResendVerification} disabled={resending} className="dn12-btn">
                  {resending ? 'Sending...' : 'Resend Email'}
                </button>
              </div>
            </div>
          )}

          {view === 'FORGOT' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 13 }}>
              <button type="button" onClick={() => setView('LOGIN')} style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: 'none', border: 'none', padding: 0, color: '#435ac2', fontWeight: 600, fontSize: 12.5, cursor: 'pointer', width: 'fit-content' }}>
                <ArrowLeft className="w-3.5 h-3.5" /> Back to Sign In
              </button>
              <h2 style={{ margin: 0, fontSize: 18, fontWeight: 700 }}>Recover Password</h2>
              {otpInfo && <div className="dn12-pill dn12-pill-accent" style={{ padding: '8px 12px', borderRadius: 8 }}>{otpInfo}</div>}
              {otpStep === 'REQUEST' ? (
                <form onSubmit={handleOtpRequest} style={{ display: 'flex', flexDirection: 'column', gap: 11 }}>
                  <input required value={otpIdent} onChange={(e) => setOtpIdent(e.target.value)} placeholder="Registered username, store ID, or email" className="dn12-input" />
                  <button type="submit" disabled={loading} className="dn12-btn dn12-btn-primary">{loading ? 'Sending...' : 'Send 6-Digit Recovery Code'}</button>
                </form>
              ) : (
                <form onSubmit={handleOtpVerify} style={{ display: 'flex', flexDirection: 'column', gap: 11 }}>
                  <input required value={otpCode} onChange={(e) => setOtpCode(e.target.value)} placeholder="6-digit verification code" className="dn12-input" />
                  <input required type="password" value={otpNewPass} onChange={(e) => setOtpNewPass(e.target.value)} placeholder="New password" className="dn12-input" />
                  <button type="submit" disabled={loading} className="dn12-btn dn12-btn-primary">{loading ? 'Updating...' : 'Reset Password'}</button>
                </form>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
