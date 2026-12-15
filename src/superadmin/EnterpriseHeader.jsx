import React, { useState, useRef, useEffect } from 'react';
import {
  Menu,
  Search,
  Bell,
  BellRing,
  Moon,
  Sun,
  UserCog,
  LogOut,
  ChevronDown,
  ChevronRight,
  Crown,
  Shield,
  ShoppingCart,
  Download,
  Check,
  AlertTriangle,
  Sparkles,
  Laptop,
  CreditCard,
  Smartphone,
  Wifi,
  WifiOff,
  RefreshCw,
  Stethoscope
} from 'lucide-react';
import { getBreadcrumbForPage, searchEnterpriseNav } from './navigationConfig.js';
import { getSectorLabel } from '../utils/businessTypes.js';

export default function EnterpriseHeader({
  sidebarCollapsed,
  onToggleSidebar,
  onOpenMobileSidebar,
  activeRole,
  onSelectRole,
  canViewClinicAdmin,
  canViewSuperAdmin,
  currentTenant,
  allTenants = [],
  platformBrand,
  loggedInUser,
  isOnline = true,
  offlineQueueCount = 0,
  onSyncOffline,
  pendingDiscountsCount = 0,
  pendingClinicResetCount = 0,
  pendingSuperResetCount = 0,
  saasNotifications = [],
  saasUnreadCount = 0,
  liveSocketToast,
  onDismissToast,
  theme = 'light',
  themePreference = 'light',
  onSetTheme,
  onToggleTheme,
  onOpenProfileModal,
  onOpenBilling,
  onOpenMobileScannerModal,
  onOpenInstallModal,
  onLogout,
  currentSectionTitle,
  activeSuperAdminPage = 'overview',
  onSelectSuperAdminPage,
  onSelectTenant,
  saasCustomers = []
}) {
  const [profileOpen, setProfileOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [liveTelem, setLiveTelem] = useState(null);

  const profileRef = useRef(null);
  const notifRef = useRef(null);
  const searchRef = useRef(null);

  const isSuperAdminView = activeRole === 'SUPER_ADMIN' && canViewSuperAdmin;

  useEffect(() => {
    const onTelem = (ev) => {
      if (ev?.detail) setLiveTelem(ev.detail);
    };
    window.addEventListener('dn-ent-telemetry-updated', onTelem);
    return () => window.removeEventListener('dn-ent-telemetry-updated', onTelem);
  }, []);

  useEffect(() => {
    const onDocClick = (ev) => {
      if (profileRef.current && !profileRef.current.contains(ev.target)) setProfileOpen(false);
      if (notifRef.current && !notifRef.current.contains(ev.target)) setNotifOpen(false);
      if (searchRef.current && !searchRef.current.contains(ev.target)) setSearchOpen(false);
    };
    const onKeyDown = (ev) => {
      if ((ev.ctrlKey || ev.metaKey) && ev.key.toLowerCase() === 'k') {
        if (isSuperAdminView) {
          ev.preventDefault();
          setSearchOpen(true);
        }
      } else if (ev.key === 'Escape') {
        setProfileOpen(false);
        setNotifOpen(false);
        setSearchOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onDocClick);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [isSuperAdminView]);

  const breadcrumbs = isSuperAdminView
    ? getBreadcrumbForPage(activeSuperAdminPage)
    : [
        currentTenant?.name || loggedInUser?.tenantName || 'Workspace',
        activeRole === 'CLINIC_ADMIN' ? (currentSectionTitle || 'Store Admin') : `POS · ${currentSectionTitle || 'Counter'}`
      ];

  const mergedNotifs = (liveTelem?.notifications && liveTelem.notifications.length) ? liveTelem.notifications : saasNotifications;
  const mergedUnread = liveTelem ? Number(liveTelem.unreadCount ?? liveTelem.commercialMetrics?.unreadNotifications ?? 0) : Number(saasUnreadCount || 0);
  const mergedResets = liveTelem ? Number(liveTelem.pendingResetCount ?? pendingSuperResetCount ?? 0) : Number(pendingSuperResetCount || 0);
  const mergedCustomers = (liveTelem?.customers && liveTelem.customers.length) ? liveTelem.customers : saasCustomers;

  const totalAlerts = isSuperAdminView
    ? mergedUnread + mergedResets
    : Number(pendingDiscountsCount || 0) + Number(pendingClinicResetCount || 0) + (currentTenant?.subscription?.state === 'GRACE_PERIOD' ? 1 : 0);

  const searchResults = isSuperAdminView
    ? searchEnterpriseNav(searchQuery, allTenants, mergedCustomers)
    : [];

  const handleToggleNav = () => {
    if (typeof window !== 'undefined' && window.innerWidth < 768 && onOpenMobileSidebar) {
      onOpenMobileSidebar();
    } else if (onToggleSidebar) {
      onToggleSidebar();
    }
  };

  return (
    <header className="h-16 dn-ent-header sticky top-0 z-30 px-3 sm:px-6 transition-colors">
      <div className="h-full max-w-[1680px] mx-auto flex items-center justify-between gap-3">
        {/* LEFT: Sidebar Toggle + Clean Page Breadcrumb */}
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={handleToggleNav}
            className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white cursor-pointer shrink-0 transition"
            title={sidebarCollapsed ? 'Open / expand sidebar' : 'Toggle sidebar'}
            aria-label="Toggle navigation"
          >
            <Menu className="w-4 h-4" />
          </button>

          <nav aria-label="Breadcrumb" className="min-w-0 flex items-center gap-1.5 text-xs sm:text-sm">
            {breadcrumbs.map((seg, i) => {
              const isLast = i === breadcrumbs.length - 1;
              return (
                <React.Fragment key={i}>
                  {i > 0 && <ChevronRight className="w-3.5 h-3.5 text-slate-500 dark:text-slate-400 shrink-0 hidden sm:inline" />}
                  <span
                    className={
                      isLast
                        ? 'dn-ent-heading font-semibold text-slate-900 dark:text-slate-50 truncate'
                        : 'dn-ent-secondary text-slate-600 dark:text-slate-300 font-medium truncate hidden sm:inline'
                    }
                  >
                    {seg}
                  </span>
                </React.Fragment>
              );
            })}
            {!isSuperAdminView && (
              <span className="hidden md:inline-flex px-2 py-0.5 rounded-md text-[10px] font-semibold bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 ml-1 shrink-0">
                {getSectorLabel(currentTenant)}
              </span>
            )}
          </nav>
        </div>

        {/* RIGHT SECTION: Strictly Global Search (Super Admin), Notification Bell, Theme Toggle, Profile Dropdown */}
        <div className="flex items-center gap-2 shrink-0">
          {/* Non-Super-Admin compact POS/Admin status indicators preserved cleanly */}
          {!isSuperAdminView && (
            <>
              <div
                className={`hidden sm:flex px-2.5 py-1 rounded-full text-[11px] font-semibold items-center gap-1.5 border ${
                  isOnline
                    ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800'
                    : 'bg-rose-50 dark:bg-rose-950/40 text-rose-700 dark:text-rose-400 border-rose-200 dark:border-rose-800'
                }`}
              >
                {isOnline ? <Wifi className="w-3.5 h-3.5" /> : <WifiOff className="w-3.5 h-3.5" />}
                <span className="text-[10px]">{isOnline ? 'Online' : 'Offline'}</span>
              </div>
              {offlineQueueCount > 0 && isOnline && (
                <button
                  type="button"
                  onClick={onSyncOffline}
                  className="px-2.5 py-1 rounded-lg bg-indigo-600 text-white font-semibold text-xs flex items-center gap-1 cursor-pointer"
                >
                  <RefreshCw className="w-3 h-3 animate-spin" />
                  <span>Sync ({offlineQueueCount})</span>
                </button>
              )}
              <div className="hidden xl:flex items-center p-0.5 bg-slate-100 dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700">
                <button
                  type="button"
                  onClick={() => onSelectRole('STAFF')}
                  className={`px-2.5 py-1 rounded-md text-xs font-semibold flex items-center gap-1 cursor-pointer ${
                    activeRole === 'STAFF' ? 'bg-white dark:bg-slate-900 text-indigo-600 shadow-xs' : 'text-slate-600 dark:text-slate-400'
                  }`}
                >
                  <Stethoscope className="w-3.5 h-3.5" />
                  <span>POS</span>
                </button>
                {canViewClinicAdmin && (
                  <button
                    type="button"
                    onClick={() => onSelectRole('CLINIC_ADMIN')}
                    className={`px-2.5 py-1 rounded-md text-xs font-semibold flex items-center gap-1 cursor-pointer ${
                      activeRole === 'CLINIC_ADMIN' ? 'bg-white dark:bg-slate-900 text-indigo-600 shadow-xs' : 'text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    <Shield className="w-3.5 h-3.5" />
                    <span>Admin</span>
                  </button>
                )}
              </div>
            </>
          )}

          {/* 3. Global Search (Super Admin) */}
          {isSuperAdminView && (
            <div className="relative" ref={searchRef}>
              <button
                type="button"
                onClick={() => setSearchOpen((v) => !v)}
                className="flex items-center gap-2 px-2.5 sm:px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 hover:border-slate-300 dark:hover:border-slate-600 text-xs text-slate-600 dark:text-slate-300 cursor-pointer transition"
                title="Global Search (Ctrl+K)"
                aria-label="Global Search"
              >
                <Search className="w-3.5 h-3.5 text-slate-500 dark:text-slate-400" />
                <span className="hidden md:inline font-medium">Search workspace...</span>
                <kbd className="hidden lg:inline px-1.5 py-0.5 text-[10px] font-mono bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded text-slate-600 dark:text-slate-300">
                  ⌘K
                </kbd>
              </button>

              {searchOpen && (
                <div className="absolute right-0 mt-2 w-80 sm:w-96 dn-ent-card shadow-xl z-50 overflow-hidden">
                  <div className="p-2.5 border-b border-slate-200 dark:border-slate-800 flex items-center gap-2">
                    <Search className="w-4 h-4 text-slate-500 dark:text-slate-400 shrink-0" />
                    <input
                      autoFocus
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Jump to page, business, or customer..."
                      className="w-full text-xs bg-transparent outline-none text-slate-900 dark:text-white placeholder:text-slate-500 dark:placeholder:text-slate-400"
                    />
                  </div>
                  <div className="max-h-72 overflow-y-auto p-1.5 space-y-0.5">
                    {searchResults.length === 0 ? (
                      <div className="p-4 text-center text-xs text-slate-600 dark:text-slate-300">
                        No matching pages, businesses, or customers.
                      </div>
                    ) : (
                      searchResults.map((res, idx) => (
                        <button
                          key={`${res.kind}_${res.id}_${idx}`}
                          type="button"
                          onClick={() => {
                            setSearchOpen(false);
                            setSearchQuery('');
                            if (res.kind === 'business' && res.tenant && onSelectTenant) {
                              if (onSelectSuperAdminPage) onSelectSuperAdminPage('pos-all');
                            } else if (onSelectSuperAdminPage) {
                              onSelectSuperAdminPage(res.pageId);
                            }
                          }}
                          className="w-full px-3 py-2 rounded-lg text-left hover:bg-indigo-50 dark:hover:bg-indigo-950/50 transition flex items-center justify-between gap-2 cursor-pointer"
                        >
                          <div className="min-w-0">
                            <div className="text-xs font-semibold text-slate-900 dark:text-white truncate">
                              {res.title}
                            </div>
                            <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                              {res.subtitle}
                            </div>
                          </div>
                          <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                        </button>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* 4. Notification Bell */}
          <div className="relative" ref={notifRef}>
            <button
              type="button"
              onClick={() => setNotifOpen((p) => !p)}
              className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white cursor-pointer relative transition"
              title="Notifications"
              aria-label="Notification Center"
            >
              {totalAlerts > 0 ? (
                <BellRing className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
              ) : (
                <Bell className="w-4 h-4" />
              )}
              {totalAlerts > 0 && (
                <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-rose-500 text-white font-bold text-[10px] flex items-center justify-center">
                  {totalAlerts > 99 ? '99+' : totalAlerts}
                </span>
              )}
            </button>

            {notifOpen && (
              <div className="absolute right-0 mt-2 w-80 sm:w-96 dn-ent-card shadow-xl py-2.5 z-50">
                <div className="px-4 pb-2 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
                  <span className="font-semibold text-xs text-slate-900 dark:text-white">
                    Notifications ({totalAlerts} unread)
                  </span>
                  {isSuperAdminView && (
                    <button
                      type="button"
                      onClick={() => {
                        setNotifOpen(false);
                        if (onSelectSuperAdminPage) onSelectSuperAdminPage('platform-support-notifications');
                      }}
                      className="text-[11px] font-semibold text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer"
                    >
                      Open Center →
                    </button>
                  )}
                </div>

                <div className="max-h-72 overflow-y-auto px-2 py-2 space-y-1.5 text-xs">
                  {liveSocketToast && (
                    <div className="p-2.5 rounded-lg bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-800 flex items-start gap-2">
                      <Sparkles className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
                      <div className="flex-1 text-slate-700 dark:text-slate-300">{liveSocketToast}</div>
                      {onDismissToast && (
                        <button type="button" onClick={onDismissToast} className="text-slate-400 hover:text-slate-600">×</button>
                      )}
                    </div>
                  )}

                  {isSuperAdminView && pendingSuperResetCount > 0 && (
                    <button
                      type="button"
                      onClick={() => {
                        setNotifOpen(false);
                        if (onSelectSuperAdminPage) onSelectSuperAdminPage('platform-support-notifications');
                      }}
                      className="w-full text-left p-2.5 rounded-lg bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 flex items-start gap-2 cursor-pointer"
                    >
                      <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                      <div>
                        <div className="font-semibold text-rose-800 dark:text-rose-200">
                          {pendingSuperResetCount} Account Recovery Request{pendingSuperResetCount > 1 ? 's' : ''}
                        </div>
                        <div className="text-[11px] text-rose-700 dark:text-rose-300">
                          Review pending POS/HMS password resets.
                        </div>
                      </div>
                    </button>
                  )}

                  {isSuperAdminView && (mergedNotifs || []).slice(0, 4).map((n) => (
                    <button
                      key={n.id}
                      type="button"
                      onClick={() => {
                        setNotifOpen(false);
                        if (onSelectSuperAdminPage) onSelectSuperAdminPage('platform-support-notifications');
                      }}
                      className="w-full text-left p-2.5 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800/70 border border-slate-100 dark:border-slate-800 cursor-pointer"
                    >
                      <div className="font-semibold text-slate-900 dark:text-slate-100 truncate">{n.title}</div>
                      <div className="text-[11px] text-slate-600 dark:text-slate-300 truncate mt-0.5">{n.message}</div>
                    </button>
                  ))}

                  {!isSuperAdminView && pendingDiscountsCount > 0 && (
                    <div
                      onClick={() => { onSelectRole('CLINIC_ADMIN'); setNotifOpen(false); }}
                      className="p-2.5 rounded-lg bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 cursor-pointer"
                    >
                      <div className="font-semibold text-amber-900 dark:text-amber-200">{pendingDiscountsCount} Pending Discount Request(s)</div>
                    </div>
                  )}

                  {totalAlerts === 0 && !liveSocketToast && (mergedNotifs || []).length === 0 && (
                    <div className="py-5 text-center text-slate-400 text-xs">
                      <Check className="w-5 h-5 mx-auto mb-1 text-emerald-500" />
                      All caught up
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* 5. Light / Dark Theme Toggle */}
          <button
            type="button"
            onClick={onToggleTheme}
            className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white cursor-pointer transition"
            title={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`}
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
          </button>

          {/* 6. User Profile Dropdown (Houses Authorized Workspace Switcher & Install App) */}
          <div className="relative" ref={profileRef}>
            <button
              type="button"
              onClick={() => setProfileOpen((p) => !p)}
              className="flex items-center gap-2 pl-1.5 pr-2 py-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:border-slate-300 dark:hover:border-slate-600 cursor-pointer transition"
              aria-label="User profile and workspace menu"
            >
              <div className="w-7 h-7 rounded-md bg-indigo-600 text-white font-bold text-xs flex items-center justify-center overflow-hidden shrink-0">
                {platformBrand?.logoUrl && canViewSuperAdmin ? (
                  <img src={platformBrand.logoUrl} alt="Brand" className="w-full h-full object-contain bg-white p-0.5" />
                ) : (
                  (loggedInUser?.name || 'UA').slice(0, 2).toUpperCase()
                )}
              </div>
              <div className="hidden md:block text-left leading-tight">
                <div className="text-xs font-semibold text-slate-800 dark:text-slate-100 truncate max-w-[120px]">
                  {loggedInUser?.name || 'Super Admin'}
                </div>
                <div className="text-[10px] text-slate-500 dark:text-slate-400 truncate max-w-[120px]">
                  {loggedInUser?.role === 'SUPER_ADMIN' ? 'Platform Owner' : loggedInUser?.role === 'CLINIC_ADMIN' ? 'Store Admin' : 'POS Counter'}
                </div>
              </div>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400 hidden sm:block" />
            </button>

            {profileOpen && (
              <div className="absolute right-0 mt-2 w-72 dn-ent-card shadow-xl py-2.5 z-50 text-xs">
                <div className="px-4 pb-2.5 border-b border-slate-200 dark:border-slate-800">
                  <div className="font-semibold text-sm text-slate-900 dark:text-white truncate">
                    {loggedInUser?.name || 'Platform Owner'}
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400 font-mono mt-0.5">
                    @{loggedInUser?.username || 'superadmin'} • {loggedInUser?.role || activeRole}
                  </div>
                </div>

                {/* Authorized Workspace Switcher */}
                <div className="px-3 py-2 border-b border-slate-200 dark:border-slate-800">
                  <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1.5">
                    Authorized Workspace
                  </div>
                  <div className="space-y-1">
                    {canViewSuperAdmin && (
                      <button
                        type="button"
                        onClick={() => { setProfileOpen(false); onSelectRole('SUPER_ADMIN'); }}
                        className={`w-full px-2.5 py-1.5 rounded-lg flex items-center justify-between cursor-pointer ${
                          activeRole === 'SUPER_ADMIN' ? 'bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 font-semibold' : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                        }`}
                      >
                        <span className="flex items-center gap-2"><Crown className="w-3.5 h-3.5 text-indigo-600" />Super Admin HQ</span>
                        {activeRole === 'SUPER_ADMIN' && <Check className="w-3.5 h-3.5" />}
                      </button>
                    )}
                    {canViewClinicAdmin && (
                      <button
                        type="button"
                        onClick={() => { setProfileOpen(false); onSelectRole('CLINIC_ADMIN'); }}
                        className={`w-full px-2.5 py-1.5 rounded-lg flex items-center justify-between cursor-pointer ${
                          activeRole === 'CLINIC_ADMIN' ? 'bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 font-semibold' : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                        }`}
                      >
                        <span className="flex items-center gap-2"><Shield className="w-3.5 h-3.5 text-slate-500" />Store / Clinic Admin</span>
                        {activeRole === 'CLINIC_ADMIN' && <Check className="w-3.5 h-3.5" />}
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => { setProfileOpen(false); onSelectRole('STAFF'); }}
                      className={`w-full px-2.5 py-1.5 rounded-lg flex items-center justify-between cursor-pointer ${
                        activeRole === 'STAFF' ? 'bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 font-semibold' : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                      }`}
                    >
                      <span className="flex items-center gap-2"><ShoppingCart className="w-3.5 h-3.5 text-slate-500" />Cashier / POS Counter</span>
                      {activeRole === 'STAFF' && <Check className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                </div>

                <div className="p-2 space-y-1">
                  <button
                    type="button"
                    onClick={() => { setProfileOpen(false); onOpenProfileModal && onOpenProfileModal(); }}
                    className="w-full px-2.5 py-1.5 rounded-lg flex items-center gap-2 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer text-left font-medium"
                  >
                    <UserCog className="w-3.5 h-3.5 text-indigo-500" />
                    <span>Account & Branding</span>
                  </button>

                  {onOpenInstallModal && (
                    <button
                      type="button"
                      onClick={() => { setProfileOpen(false); onOpenInstallModal(); }}
                      className="w-full px-2.5 py-1.5 rounded-lg flex items-center gap-2 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer text-left font-medium"
                    >
                      <Download className="w-3.5 h-3.5 text-indigo-500" />
                      <span>Install Desktop / Mobile App</span>
                    </button>
                  )}

                  {!isSuperAdminView && canViewClinicAdmin && (
                    <button
                      type="button"
                      onClick={() => { setProfileOpen(false); onOpenBilling && onOpenBilling(); }}
                      className="w-full px-2.5 py-1.5 rounded-lg flex items-center gap-2 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer text-left font-medium"
                    >
                      <CreditCard className="w-3.5 h-3.5 text-emerald-500" />
                      <span>Subscription & Billing</span>
                    </button>
                  )}

                  {!isSuperAdminView && onOpenMobileScannerModal && (
                    <button
                      type="button"
                      onClick={() => { setProfileOpen(false); onOpenMobileScannerModal(); }}
                      className="w-full px-2.5 py-1.5 rounded-lg flex items-center gap-2 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer text-left font-medium"
                    >
                      <Smartphone className="w-3.5 h-3.5 text-violet-500" />
                      <span>Pair Barcode Scanner</span>
                    </button>
                  )}

                  {/* Quick Theme Selector */}
                  {onSetTheme && (
                    <div className="grid grid-cols-3 gap-1 p-1 mt-1 rounded-lg bg-slate-100 dark:bg-slate-800">
                      {[
                        { id: 'light', label: 'Light', Ic: Sun },
                        { id: 'dark', label: 'Dark', Ic: Moon },
                        { id: 'system', label: 'Auto', Ic: Laptop }
                      ].map(({ id, label, Ic }) => (
                        <button
                          key={id}
                          type="button"
                          onClick={() => onSetTheme(id)}
                          className={`py-1 rounded-md text-[11px] font-medium flex items-center justify-center gap-1 cursor-pointer ${
                            themePreference === id
                              ? 'bg-white dark:bg-slate-900 text-indigo-600 shadow-xs'
                              : 'text-slate-500 hover:text-slate-800 dark:hover:text-white'
                          }`}
                        >
                          <Ic className="w-3 h-3" />
                          <span>{label}</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                <div className="pt-1.5 px-2 border-t border-slate-200 dark:border-slate-800">
                  <button
                    type="button"
                    onClick={() => { setProfileOpen(false); onLogout && onLogout(); }}
                    className="w-full px-2.5 py-1.5 rounded-lg flex items-center gap-2 text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 cursor-pointer font-semibold"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>Sign Out</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
