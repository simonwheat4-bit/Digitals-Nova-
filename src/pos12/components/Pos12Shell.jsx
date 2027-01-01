import React, { useState, useEffect } from 'react';
import {
  Menu,
  Search,
  Bell,
  Sun,
  Moon,
  LogOut,
  UserCog,
  Smartphone,
  CreditCard,
  ArrowLeftRight,
  ChevronRight,
  Download,
  RefreshCw,
  Crown,
  X
} from 'lucide-react';

export default function Pos12Shell({
  themeClass = 'dn12-theme-retail',
  isStaffShell = false,
  brandTitle = 'DigitalsNova',
  brandSub = 'Cloud POS',
  brandMark = 'DN',
  navGroups = [],
  activeNav,
  onSelectNav,
  breadcrumbRoot = 'Portal',
  activeNavLabel = 'Overview',
  roleLabel = 'Business Admin',
  currentUser,
  tenant,
  activeRole,
  canViewClinicAdmin,
  canViewSuperAdmin,
  onSwitchRole,
  branches = [],
  activeBranchId = 'ALL',
  onChangeBranch,
  isOnline = true,
  offlineQueueCount = 0,
  onSyncOffline,
  pendingAlertsCount = 0,
  discountRequests = [],
  passwordResetRequests = [],
  theme = 'light',
  onToggleTheme,
  onOpenScannerModal,
  onOpenProfileModal,
  onOpenInstallModal,
  onLogout,
  quickSearchItems = [],
  children
}) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQ, setSearchQ] = useState('');
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  useEffect(() => {
    const onKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setSearchOpen(false);
        setNotifOpen(false);
        setProfileOpen(false);
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const filteredSearch = (quickSearchItems || []).filter((item) => {
    if (!searchQ.trim()) return true;
    const q = searchQ.toLowerCase();
    return `${item.label || ''} ${item.sub || ''} ${item.group || ''}`.toLowerCase().includes(q);
  }).slice(0, 12);

  const initials = String(currentUser?.name || currentUser?.username || 'DN')
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0] || '')
    .join('')
    .toUpperCase() || 'DN';

  const pendingDiscounts = (discountRequests || []).filter((d) => d?.status === 'PENDING');
  const pendingResets = (passwordResetRequests || []).filter((r) => r?.status === 'PENDING');
  const alertTotal = pendingAlertsCount || (pendingDiscounts.length + pendingResets.length);

  return (
    <div className={`dn12-root ${themeClass} ${theme === 'dark' ? 'dn12-dark' : ''}`}>
      <div className={`dn12-backdrop ${mobileOpen ? 'dn12-show' : ''}`} onClick={() => setMobileOpen(false)} />

      <div className={`dn12-shell ${isStaffShell ? 'dn12-staff-shell' : ''} ${collapsed ? 'dn12-collapsed' : ''}`}>
        {/* Dark Navy Sidebar */}
        <aside className={`dn12-sidebar ${mobileOpen ? 'dn12-mobile-open' : ''}`}>
          <div className="dn12-brand">
            <div className="dn12-brand-mark">{brandMark}</div>
            {!collapsed && (
              <div style={{ minWidth: 0, flex: 1 }}>
                <div className="dn12-brand-title">{brandTitle}</div>
                <div className="dn12-brand-sub">{brandSub}</div>
              </div>
            )}
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              className="dn12-mobile-only"
              style={{ marginLeft: 'auto', background: 'transparent', border: 'none', color: '#cbd5e1', cursor: 'pointer' }}
              aria-label="Close navigation"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <nav className="dn12-nav">
            {navGroups.map((grp, gIdx) => (
              <div key={grp.label || gIdx} style={{ display: 'flex', flexDirection: 'column', gap: 2, marginTop: gIdx > 0 ? 8 : 0 }}>
                {!collapsed && grp.label && (
                  <div className="dn12-nav-group-label">{grp.label}</div>
                )}
                {(grp.items || []).map((item) => {
                  const Icon = item.icon;
                  const active = activeNav === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        onSelectNav(item.id);
                        setMobileOpen(false);
                      }}
                      className={`dn12-nav-btn ${active ? 'dn12-active' : ''}`}
                      title={collapsed ? item.label : undefined}
                    >
                      {Icon && <Icon className="w-4 h-4 shrink-0" />}
                      {!collapsed && <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{item.label}</span>}
                      {!collapsed && item.badge ? (
                        <span className="dn12-nav-badge">{item.badge}</span>
                      ) : null}
                    </button>
                  );
                })}
              </div>
            ))}
          </nav>

          <div className="dn12-sidebar-foot">
            <button
              type="button"
              onClick={onSyncOffline}
              className="dn12-sync-pill"
              title="Click to sync offline records"
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                <span className={`dn12-dot ${!isOnline ? 'dn12-dot-warn' : offlineQueueCount > 0 ? 'dn12-dot-warn' : 'dn12-dot-good'}`} />
                {!collapsed && (
                  <span>{!isOnline ? `Offline (${offlineQueueCount})` : offlineQueueCount > 0 ? `Syncing (${offlineQueueCount})` : 'Online · Synced'}</span>
                )}
              </span>
              {!collapsed && <RefreshCw className="w-3.5 h-3.5 opacity-75" />}
            </button>

            {!collapsed && (
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '4px 6px', fontSize: 11.5, color: '#94a3b8' }}>
                <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {currentUser?.name || currentUser?.username || 'Workspace User'}
                </span>
                <button
                  type="button"
                  onClick={() => setCollapsed((v) => !v)}
                  style={{ background: 'transparent', border: 'none', color: '#94a3b8', cursor: 'pointer', fontSize: 11 }}
                  title="Collapse sidebar"
                >
                  ‹›
                </button>
              </div>
            )}
          </div>
        </aside>

        {/* Main Workspace */}
        <div className="dn12-main">
          <header className="dn12-topbar">
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, minWidth: 0 }}>
              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                className="dn12-icon-btn dn12-mobile-only"
                aria-label="Open menu"
              >
                <Menu className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setCollapsed((v) => !v)}
                className="dn12-icon-btn dn12-desktop-only"
                title="Toggle sidebar"
                aria-label="Toggle sidebar"
              >
                <Menu className="w-4 h-4" />
              </button>
              <div className="dn12-breadcrumb">
                <span>{breadcrumbRoot}</span>
                <ChevronRight className="w-3.5 h-3.5 shrink-0" />
                <strong>{activeNavLabel}</strong>
              </div>
            </div>

            <div className="dn12-topbar-right">
              {branches.length > 1 && onChangeBranch && (
                <select
                  value={activeBranchId}
                  onChange={(e) => onChangeBranch(e.target.value)}
                  className="dn12-select hidden sm:block"
                  style={{ width: 'auto', minWidth: 135, height: 34, fontSize: 12 }}
                  aria-label="Active Branch"
                >
                  <option value="ALL">All Branches</option>
                  {branches.map((b) => (
                    <option key={b.id} value={b.id}>{b.name}</option>
                  ))}
                </select>
              )}

              <button type="button" onClick={() => setSearchOpen(true)} className="dn12-search-trigger">
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7 }}>
                  <Search className="w-3.5 h-3.5" />
                  <span>Search...</span>
                </span>
                <kbd>Ctrl K</kbd>
              </button>

              {canViewClinicAdmin && onSwitchRole && (
                <button
                  type="button"
                  onClick={() => onSwitchRole(activeRole === 'STAFF' ? 'CLINIC_ADMIN' : 'STAFF')}
                  className="dn12-btn dn12-btn-sm hidden sm:inline-flex"
                  title="Switch between Admin & Staff POS view"
                >
                  <ArrowLeftRight className="w-3.5 h-3.5" />
                  <span>{activeRole === 'STAFF' ? 'Admin View' : 'Frontline POS'}</span>
                </button>
              )}

              {canViewSuperAdmin && onSwitchRole && (
                <button
                  type="button"
                  onClick={() => onSwitchRole('SUPER_ADMIN')}
                  className="dn12-btn dn12-btn-sm hidden md:inline-flex"
                  title="Return to Platform Super Admin"
                >
                  <Crown className="w-3.5 h-3.5" style={{ color: '#d97706' }} />
                  <span>Super Admin</span>
                </button>
              )}

              <span className="dn12-role-chip hidden md:inline-flex">{roleLabel}</span>

              {onOpenScannerModal && (
                <button type="button" onClick={onOpenScannerModal} className="dn12-icon-btn" title="Pair Wireless Mobile Scanner">
                  <Smartphone className="w-4 h-4" />
                </button>
              )}

              {onOpenInstallModal && (
                <button type="button" onClick={onOpenInstallModal} className="dn12-icon-btn hidden sm:inline-grid" title="Install App / PWA">
                  <Download className="w-4 h-4" />
                </button>
              )}

              <div style={{ position: 'relative' }}>
                <button type="button" onClick={() => setNotifOpen((v) => !v)} className="dn12-icon-btn" title="Alerts & Approvals">
                  <Bell className="w-4 h-4" />
                  {alertTotal > 0 && (
                    <span
                      style={{
                        position: 'absolute',
                        top: -4,
                        right: -4,
                        minWidth: 17,
                        height: 17,
                        borderRadius: 999,
                        background: '#dc2626',
                        color: '#ffffff',
                        fontSize: 10,
                        fontWeight: 700,
                        display: 'grid',
                        placeItems: 'center',
                        padding: '0 4px'
                      }}
                    >
                      {alertTotal}
                    </span>
                  )}
                </button>
                {notifOpen && (
                  <div className="dn12-card" style={{ position: 'absolute', right: 0, top: 44, width: 310, zIndex: 60, padding: 14, boxShadow: 'var(--shadow-md)' }}>
                    <div style={{ fontWeight: 700, fontSize: 13, marginBottom: 8 }}>Workspace Alerts ({alertTotal})</div>
                    {alertTotal === 0 ? (
                      <div style={{ fontSize: 12, color: 'var(--muted)' }}>No pending approvals or reset requests.</div>
                    ) : (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: 8, fontSize: 12 }}>
                        {pendingDiscounts.map((d) => (
                          <div key={d.id} style={{ padding: 8, borderRadius: 8, background: 'var(--surface-alt)', border: '1px solid var(--border)' }}>
                            Discount request by <strong>{d.cashierName || 'Staff'}</strong> ({d.discountPercent || d.amount}%)
                          </div>
                        ))}
                        {pendingResets.map((r) => (
                          <div key={r.id} style={{ padding: 8, borderRadius: 8, background: 'var(--surface-alt)', border: '1px solid var(--border)' }}>
                            Password reset requested for <strong>{r.username}</strong>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>

              {onToggleTheme && (
                <button type="button" onClick={onToggleTheme} className="dn12-icon-btn" title="Toggle light/dark theme">
                  {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                </button>
              )}

              <div style={{ position: 'relative' }}>
                <button
                  type="button"
                  onClick={() => setProfileOpen((v) => !v)}
                  style={{
                    height: 36,
                    padding: '0 10px 0 5px',
                    borderRadius: 999,
                    border: '1px solid var(--border)',
                    background: 'var(--surface)',
                    color: 'var(--ink)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 8,
                    cursor: 'pointer',
                    fontSize: 12.5,
                    fontWeight: 600
                  }}
                >
                  <span style={{ width: 26, height: 26, borderRadius: 999, background: 'var(--accent)', color: '#fff', display: 'grid', placeItems: 'center', fontSize: 11, fontWeight: 700 }}>
                    {initials}
                  </span>
                  <span className="hidden lg:inline">{currentUser?.name?.split(' ')[0] || 'Account'}</span>
                </button>
                {profileOpen && (
                  <div className="dn12-card" style={{ position: 'absolute', right: 0, top: 44, width: 230, zIndex: 60, padding: 10, boxShadow: 'var(--shadow-md)' }}>
                    <div style={{ padding: '6px 8px 10px 8px', borderBottom: '1px solid var(--border)', marginBottom: 6 }}>
                      <div style={{ fontWeight: 700, fontSize: 13 }}>{currentUser?.name || currentUser?.username}</div>
                      <div style={{ fontSize: 11.5, color: 'var(--muted)' }}>{tenant?.name || 'DigitalsNova'} · {roleLabel}</div>
                    </div>
                    {onOpenProfileModal && (
                      <button
                        type="button"
                        onClick={() => { setProfileOpen(false); onOpenProfileModal(); }}
                        className="dn12-btn"
                        style={{ width: '100%', justifyContent: 'flex-start', border: 'none', marginBottom: 4 }}
                      >
                        <UserCog className="w-4 h-4" />
                        <span>Account & Branding</span>
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => { setProfileOpen(false); onLogout(); }}
                      className="dn12-btn"
                      style={{ width: '100%', justifyContent: 'flex-start', border: 'none', color: 'var(--bad)' }}
                    >
                      <LogOut className="w-4 h-4" />
                      <span>Sign Out</span>
                    </button>
                  </div>
                )}
              </div>
            </div>
          </header>

          <main className="dn12-content">{children}</main>
        </div>
      </div>

      {/* Ctrl+K Global Command Search */}
      {searchOpen && (
        <div
          style={{ position: 'fixed', inset: 0, background: 'rgba(15, 23, 42, 0.58)', zIndex: 90, display: 'grid', placeItems: 'start center', paddingTop: 90 }}
          onClick={() => setSearchOpen(false)}
        >
          <div className="dn12-card" style={{ width: '92%', maxWidth: 520, padding: 14 }} onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, paddingBottom: 10, borderBottom: '1px solid var(--border)' }}>
              <Search className="w-4 h-4" style={{ color: 'var(--muted)' }} />
              <input
                autoFocus
                value={searchQ}
                onChange={(e) => setSearchQ(e.target.value)}
                placeholder="Jump to module, item, patient, or action..."
                style={{ border: 'none', outline: 'none', background: 'transparent', width: '100%', fontSize: 13.5, color: 'var(--ink)' }}
              />
              <button type="button" onClick={() => setSearchOpen(false)} className="dn12-icon-btn" style={{ width: 28, height: 28 }}>
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
            <div style={{ marginTop: 8, maxHeight: 300, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 4 }}>
              {filteredSearch.length === 0 ? (
                <div style={{ padding: 16, textAlign: 'center', fontSize: 12.5, color: 'var(--muted)' }}>No matching module or record found.</div>
              ) : (
                filteredSearch.map((it, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => {
                      it.onRun && it.onRun();
                      setSearchOpen(false);
                      setSearchQ('');
                    }}
                    className="dn12-btn"
                    style={{ width: '100%', justifyContent: 'space-between', border: 'none', height: 38 }}
                  >
                    <span style={{ fontWeight: 600 }}>{it.label}</span>
                    <span style={{ fontSize: 11.5, color: 'var(--muted)' }}>{it.sub || it.group}</span>
                  </button>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
