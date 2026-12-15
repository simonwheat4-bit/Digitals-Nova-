import React, { useState, useEffect } from 'react';
import {
  LayoutDashboard,
  Store,
  Building2,
  Utensils,
  Stethoscope,
  Pill,
  ShoppingBag,
  Tag,
  KeyRound,
  MonitorPlay,
  Boxes,
  BarChart3,
  Sparkles,
  Bot,
  Globe,
  Gauge,
  Layers,
  Users,
  UserPlus,
  Repeat,
  TrendingUp,
  ShoppingCart,
  ArrowLeftRight,
  FileText,
  CheckCircle2,
  Receipt,
  CreditCard,
  Cpu,
  SlidersHorizontal,
  BookOpen,
  TerminalSquare,
  Workflow,
  PieChart,
  Bell,
  ShieldCheck,
  Webhook,
  Settings,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Shield,
  Barcode,
  Package,
  BellRing,
  X,
  MessageSquare
} from 'lucide-react';
import { SUPERADMIN_GROUPS, SUPERADMIN_PAGE_BY_ID } from './navigationConfig.js';
import { isClinicBusiness, isRestaurantBusiness, isPharmacyBusiness, getSectorLabel } from '../utils/businessTypes.js';

const ICON_MAP = {
  LayoutDashboard,
  Store,
  Building2,
  Utensils,
  Stethoscope,
  Pill,
  ShoppingBag,
  Tag,
  KeyRound,
  MonitorPlay,
  Boxes,
  BarChart3,
  Sparkles,
  Bot,
  Globe,
  Gauge,
  Layers,
  Users,
  UserPlus,
  Repeat,
  TrendingUp,
  ShoppingCart,
  ArrowLeftRight,
  FileText,
  CheckCircle2,
  Receipt,
  CreditCard,
  Cpu,
  SlidersHorizontal,
  BookOpen,
  TerminalSquare,
  Workflow,
  PieChart,
  Bell,
  ShieldCheck,
  Shield,
  Webhook,
  Settings
};

function NavIcon({ name, className = 'w-4 h-4 shrink-0' }) {
  const Icon = ICON_MAP[name] || LayoutDashboard;
  return <Icon className={className} />;
}

export default function EnterpriseSidebar({
  collapsed,
  onToggleCollapse,
  mobileOpen = false,
  onCloseMobile,
  activeRole,
  onSelectRole,
  canViewClinicAdmin,
  canViewSuperAdmin,
  currentTenant,
  loggedInUser,
  platformBrand,
  clinicSection,
  onSelectClinicSection,
  posSubTab,
  onSelectPosSubTab,
  pendingDiscountsCount = 0,
  pendingResetCount = 0,
  onGoToDashboard,
  activeSuperAdminPage = 'overview',
  onSelectSuperAdminPage,
  unreadAlertsCount = 0
}) {
  const isSuperAdminView = activeRole === 'SUPER_ADMIN' && canViewSuperAdmin;
  const activeMeta = SUPERADMIN_PAGE_BY_ID[activeSuperAdminPage] || SUPERADMIN_PAGE_BY_ID.overview;

  // Only active navigation group expands by default on page change
  const [expandedGroups, setExpandedGroups] = useState(() => ({
    overview: true,
    [activeMeta.groupId || 'overview']: true
  }));
  const [expandedSubgroups, setExpandedSubgroups] = useState(() => ({
    'pos-hms-group': activeMeta.subgroupId === 'pos-hms-group',
    'ai-saas-group': activeMeta.subgroupId === 'ai-saas-group'
  }));

  // Client portal accordions preserved for CLINIC_ADMIN / STAFF workspaces
  const [clinicMenuOpen, setClinicMenuOpen] = useState(true);
  const [posMenuOpen, setPosMenuOpen] = useState(true);

  useEffect(() => {
    const gId = activeMeta?.groupId || 'overview';
    const subId = activeMeta?.subgroupId || null;
    setExpandedGroups({ [gId]: true });
    if (subId) {
      setExpandedSubgroups({
        'pos-hms-group': subId === 'pos-hms-group',
        'ai-saas-group': subId === 'ai-saas-group'
      });
    } else {
      setExpandedSubgroups({ 'pos-hms-group': false, 'ai-saas-group': false });
    }
  }, [activeSuperAdminPage]);

  const toggleGroup = (groupId) => {
    setExpandedGroups((prev) => ({ ...prev, [groupId]: !prev[groupId] }));
  };

  const toggleSubgroup = (subId) => {
    setExpandedSubgroups((prev) => ({ ...prev, [subId]: !prev[subId] }));
  };

  const navigateSuperAdmin = (pageId) => {
    if (onSelectSuperAdminPage) {
      onSelectSuperAdminPage(pageId);
    } else {
      window.dispatchEvent(new CustomEvent('dn-ent-navigate', { detail: { pageId } }));
    }
    if (mobileOpen && onCloseMobile) onCloseMobile();
  };

  const handleBrandClick = () => {
    if (isSuperAdminView) {
      navigateSuperAdmin('overview');
    } else if (onGoToDashboard) {
      onGoToDashboard();
    } else if (activeRole === 'CLINIC_ADMIN') {
      onSelectClinicSection('APPROVALS_AND_REPORTS');
    } else {
      onSelectPosSubTab('POS');
    }
    if (mobileOpen && onCloseMobile) onCloseMobile();
  };

  const isClinic = isClinicBusiness(currentTenant);
  const isRestaurant = isRestaurantBusiness(currentTenant);
  const isPharmacy = isPharmacyBusiness(currentTenant);
  const subState = currentTenant?.subscription?.state || 'ACTIVE';
  const cycleDay = currentTenant?.billingCycleDay || 1;
  const totalDays = currentTenant?.cycleDays || 30;
  const enabledMods = currentTenant?.enabledModules || {
    pos: true,
    inventory: true,
    patientsLedger: true
  };

  const brandLogo = platformBrand?.logoUrl || '/assets/logo.png';
  const brandName = platformBrand?.name || 'DigitalsNova';

  const renderSidebarBody = (isMobileDrawer = false) => {
    const isRail = !isMobileDrawer && collapsed;
    return (
      <div className="flex flex-col h-full justify-between">
        {/* TOP BRAND */}
        <div className="h-16 px-3.5 border-b border-white/[0.08] flex items-center justify-between gap-2 shrink-0">
          {!isRail ? (
            <button
              type="button"
              onClick={handleBrandClick}
              className="flex items-center gap-2.5 min-w-0 text-left cursor-pointer group"
              title="Platform Overview"
            >
              <img
                src={brandLogo}
                alt={brandName}
                className="h-8 w-auto max-w-[96px] rounded-md bg-white px-1.5 py-0.5 object-contain shrink-0"
              />
              <div className="min-w-0">
                <div className="text-xs font-bold text-white tracking-tight truncate">
                  {brandName}
                </div>
                <div className="text-[10px] font-medium text-indigo-300/80 truncate">
                  {isSuperAdminView
                    ? 'Enterprise Admin'
                    : (currentTenant?.subdomain ? `${currentTenant.subdomain}.digitalsnova.com` : 'Cloud Portal')}
                </div>
              </div>
            </button>
          ) : (
            <button
              type="button"
              onClick={handleBrandClick}
              className="mx-auto w-9 h-9 rounded-lg bg-white p-1 flex items-center justify-center cursor-pointer"
              title={brandName}
            >
              <img src={brandLogo} alt={brandName} className="w-full h-full object-contain" />
            </button>
          )}

          {isMobileDrawer ? (
            <button
              type="button"
              onClick={onCloseMobile}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 cursor-pointer"
              aria-label="Close sidebar"
            >
              <X className="w-4 h-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={onToggleCollapse}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition cursor-pointer shrink-0 hidden md:flex items-center justify-center"
              title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
              aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            >
              {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
            </button>
          )}
        </div>

        {/* CLIENT TENANT BADGE ONLY ON CLIENT ADMIN / POS VIEWS (Never on Super Admin) */}
        {!isRail && !isSuperAdminView && (
          <div className="px-3 pt-3">
            <div className="p-2.5 rounded-lg bg-white/[0.04] border border-white/[0.08] flex items-center justify-between text-[11px]">
              <div className="flex items-center gap-2 min-w-0">
                <span
                  className={`w-2 h-2 rounded-full shrink-0 ${
                    subState === 'ACTIVE'
                      ? 'bg-emerald-400'
                      : subState === 'GRACE_PERIOD'
                      ? 'bg-amber-400'
                      : 'bg-rose-500'
                  }`}
                />
                <div className="min-w-0">
                  <div className="font-semibold text-white truncate text-[11px]">
                    {currentTenant?.name || loggedInUser?.tenantName || 'Store'}
                  </div>
                  <div className="text-[10px] text-indigo-300 truncate">
                    {getSectorLabel(currentTenant)}
                  </div>
                </div>
              </div>
              <span className="px-1.5 py-0.5 rounded text-[10px] font-mono bg-white/10 text-slate-200 shrink-0">
                Day {cycleDay}/{totalDays}
              </span>
            </div>
          </div>
        )}

        {/* NAVIGATION LIST WITH INDEPENDENT SCROLL */}
        <nav
          aria-label="Workspace Navigation"
          className="flex-1 overflow-y-auto dn-ent-sidebar-scroll px-2.5 py-3 space-y-2.5 text-[12.5px]"
        >
          {isSuperAdminView ? (
            SUPERADMIN_GROUPS.map((group) => {
              const isGroupOpen = isRail || Boolean(expandedGroups[group.id]);
              return (
                <div key={group.id} className="space-y-1">
                  {!isRail && (
                    <button
                      type="button"
                      onClick={() => toggleGroup(group.id)}
                      aria-expanded={isGroupOpen}
                      className="w-full px-2.5 py-1.5 flex items-center justify-between text-[10.5px] font-semibold uppercase tracking-wider text-slate-400 hover:text-slate-200 transition cursor-pointer"
                    >
                      <span>{group.label}</span>
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform duration-150 ${
                          isGroupOpen ? 'rotate-0' : '-rotate-90'
                        }`}
                      />
                    </button>
                  )}

                  {isGroupOpen && (
                    <div className="space-y-0.5">
                      {group.items.map((item) => {
                        if (item.isSubgroup && Array.isArray(item.children)) {
                          const isSubOpen = isRail || Boolean(expandedSubgroups[item.id]);
                          const hasActiveChild = item.children.some((ch) => ch.id === activeSuperAdminPage);
                          if (isRail) {
                            return item.children.map((child) => {
                              const active = activeSuperAdminPage === child.id;
                              return (
                                <button
                                  key={child.id}
                                  type="button"
                                  data-sa-page={child.id}
                                  onClick={() => navigateSuperAdmin(child.id)}
                                  title={child.label}
                                  className={`w-full p-2.5 rounded-lg flex items-center justify-center transition cursor-pointer ${
                                    active
                                      ? 'bg-[#5145E5] text-white'
                                      : 'text-slate-400 hover:text-white hover:bg-white/[0.06]'
                                  }`}
                                >
                                  <NavIcon name={child.icon} className="w-4 h-4 shrink-0" />
                                </button>
                              );
                            });
                          }
                          return (
                            <div key={item.id} className="space-y-0.5">
                              <button
                                type="button"
                                onClick={() => toggleSubgroup(item.id)}
                                aria-expanded={isSubOpen}
                                className={`w-full px-2.5 py-2 rounded-lg flex items-center justify-between text-left transition cursor-pointer ${
                                  hasActiveChild
                                    ? 'text-white bg-white/[0.06] font-semibold'
                                    : 'text-slate-300 hover:text-white hover:bg-white/[0.05] font-medium'
                                }`}
                              >
                                <span className="flex items-center gap-2.5 min-w-0">
                                  <NavIcon name={item.icon} className="w-4 h-4 text-indigo-400 shrink-0" />
                                  <span className="truncate">{item.label}</span>
                                </span>
                                <ChevronDown
                                  className={`w-3.5 h-3.5 text-slate-400 transition-transform duration-150 shrink-0 ${
                                    isSubOpen ? 'rotate-0' : '-rotate-90'
                                  }`}
                                />
                              </button>
                              {isSubOpen && (
                                <div className="pl-4 ml-3 border-l border-white/[0.08] space-y-0.5 py-0.5">
                                  {item.children.map((child) => {
                                    const active = activeSuperAdminPage === child.id;
                                    return (
                                      <button
                                        key={child.id}
                                        type="button"
                                        data-sa-page={child.id}
                                        onClick={() => navigateSuperAdmin(child.id)}
                                        title={child.label}
                                        className={`w-full px-2.5 py-1.5 rounded-lg flex items-center gap-2 text-left text-[12px] transition cursor-pointer ${
                                          active
                                            ? 'bg-[#5145E5] text-white font-semibold'
                                            : 'text-slate-400 hover:text-white hover:bg-white/[0.05] font-medium'
                                        }`}
                                      >
                                        <NavIcon name={child.icon} className="w-3.5 h-3.5 shrink-0 opacity-90" />
                                        <span className="truncate">{child.label}</span>
                                      </button>
                                    );
                                  })}
                                </div>
                              )}
                            </div>
                          );
                        }

                        const active = activeSuperAdminPage === item.id;
                        const showBadge = item.id === 'platform-support-notifications' && unreadAlertsCount > 0;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            data-sa-page={item.id}
                            onClick={() => navigateSuperAdmin(item.id)}
                            title={item.label}
                            className={`w-full ${isRail ? 'p-2.5 justify-center' : 'px-2.5 py-2 justify-between'} rounded-lg flex items-center text-left transition cursor-pointer ${
                              active
                                ? 'bg-[#5145E5] text-white font-semibold'
                                : 'text-slate-300 hover:text-white hover:bg-white/[0.06] font-medium'
                            }`}
                          >
                            <span className="flex items-center gap-2.5 min-w-0">
                              <NavIcon name={item.icon} className="w-4 h-4 shrink-0" />
                              {!isRail && <span className="truncate">{item.label}</span>}
                            </span>
                            {!isRail && showBadge && (
                              <span className="px-1.5 py-0.5 rounded-full text-[10px] font-bold bg-rose-500 text-white">
                                {unreadAlertsCount}
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })
          ) : (
            /* Standard Client Workspace Navigation preserved untouched */
            <>
              <div>
                {!isRail && (
                  <div className="px-2 pb-1.5 text-[10px] font-bold tracking-wider uppercase text-slate-500">
                    Workspace
                  </div>
                )}
                <div className="space-y-1">
                  <button
                    type="button"
                    onClick={() => onSelectRole('STAFF')}
                    className={`w-full p-2.5 rounded-lg flex items-center justify-between transition cursor-pointer ${
                      activeRole === 'STAFF'
                        ? 'bg-[#5145E5] text-white'
                        : 'hover:bg-white/[0.06] text-slate-300 hover:text-white'
                    }`}
                    title="Cashier / POS Counter"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <ShoppingCart className="w-4 h-4 shrink-0" />
                      {!isRail && <span className="font-semibold text-xs truncate">Cashier / POS</span>}
                    </div>
                  </button>

                  {canViewClinicAdmin && (
                    <button
                      type="button"
                      onClick={() => onSelectRole('CLINIC_ADMIN')}
                      className={`w-full p-2.5 rounded-lg flex items-center justify-between transition cursor-pointer ${
                        activeRole === 'CLINIC_ADMIN'
                          ? 'bg-[#5145E5] text-white'
                          : 'hover:bg-white/[0.06] text-slate-300 hover:text-white'
                      }`}
                      title="Store / Clinic Admin"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <Shield className="w-4 h-4 shrink-0" />
                        {!isRail && <span className="font-semibold text-xs truncate">Store Admin</span>}
                      </div>
                      {!isRail && pendingDiscountsCount + pendingResetCount > 0 && (
                        <span className="px-1.5 py-0.5 rounded-full bg-rose-500 text-white font-bold text-[10px]">
                          {pendingDiscountsCount + pendingResetCount}
                        </span>
                      )}
                    </button>
                  )}

                  {canViewSuperAdmin && (
                    <button
                      type="button"
                      onClick={() => onSelectRole('SUPER_ADMIN')}
                      className="w-full p-2.5 rounded-lg flex items-center gap-2.5 hover:bg-white/[0.06] text-indigo-300 hover:text-white transition cursor-pointer"
                      title="Return to Enterprise Super Admin"
                    >
                      <LayoutDashboard className="w-4 h-4 shrink-0" />
                      {!isRail && <span className="font-semibold text-xs truncate">Super Admin Console</span>}
                    </button>
                  )}
                </div>
              </div>

              {activeRole === 'CLINIC_ADMIN' && (
                <div className="space-y-1 pt-2 border-t border-white/[0.08]">
                  {!isRail && (
                    <button
                      type="button"
                      onClick={() => setClinicMenuOpen((p) => !p)}
                      className="w-full px-2 py-1 flex items-center justify-between text-[10px] font-bold tracking-wider uppercase text-slate-400 cursor-pointer"
                    >
                      <span>{isClinic ? 'Clinic Admin' : isRestaurant ? 'Restaurant Admin' : isPharmacy ? 'Pharmacy Admin' : 'Store Admin'}</span>
                      <ChevronDown className={`w-3.5 h-3.5 transition-transform ${clinicMenuOpen ? '' : '-rotate-90'}`} />
                    </button>
                  )}
                  {(clinicMenuOpen || isRail) && (
                    <div className="space-y-0.5">
                      {[
                        { id: 'APPROVALS_AND_REPORTS', label: 'Financial Reports & Closing', icon: BarChart3 },
                        { id: 'INVENTORY', label: isClinic ? 'Pharmacy & Medicine Stock' : isRestaurant ? 'Food Menu & Recipe Stocks' : isPharmacy ? 'Pharmacy Stock & Expiry' : 'Inventory & Stock Management', icon: Package },
                        ...(isClinic && enabledMods.patientsLedger !== false
                          ? [{ id: 'TREATMENT_CATALOG', label: 'Treatment Catalog & Dues', icon: Layers }]
                          : []),
                        { id: 'STAFF', label: isRestaurant ? 'Waiters & Cashier Accounts' : 'Staff / Cashier Accounts', icon: KeyRound },
                        { id: 'SUBSCRIPTION', label: 'Subscription & License Key', icon: CreditCard },
                        { id: 'AUDIT_SMS', label: 'Audit Logs & History', icon: BellRing }
                      ].map((it) => {
                        const Ic = it.icon;
                        const cur = clinicSection === it.id;
                        return (
                          <button
                            key={it.id}
                            type="button"
                            onClick={() => onSelectClinicSection(it.id)}
                            className={`w-full p-2 rounded-lg flex items-center gap-2.5 text-left text-xs transition cursor-pointer ${
                              cur ? 'bg-[#5145E5] text-white font-semibold' : 'text-slate-400 hover:text-white hover:bg-white/[0.06]'
                            }`}
                            title={it.label}
                          >
                            <Ic className="w-3.5 h-3.5 shrink-0" />
                            {!isRail && <span className="truncate">{it.label}</span>}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              )}

              {activeRole === 'STAFF' && (
                <div className="space-y-1 pt-2 border-t border-white/[0.08]">
                  {!isRail && (
                    <button
                      type="button"
                      onClick={() => setPosMenuOpen((p) => !p)}
                      className="w-full px-2 py-1 flex items-center justify-between text-[10px] font-bold tracking-wider uppercase text-slate-400 cursor-pointer"
                    >
                      <span>POS Counter</span>
                      <ChevronDown className={`w-3.5 h-3.5 transition-transform ${posMenuOpen ? '' : '-rotate-90'}`} />
                    </button>
                  )}
                  {(posMenuOpen || isRail) && (
                    <div className="space-y-0.5">
                      {[
                        ...(enabledMods.pos !== false
                          ? [{ id: 'POS', label: isRestaurant ? '1. Dine-In Tables & POS' : '1. Fast POS Billing & Cart', icon: ShoppingCart }]
                          : []),
                        ...(isClinic && enabledMods.patientsLedger !== false
                          ? [{ id: 'PATIENTS_LEDGER', label: '2. Patient Sessions & Ledger', icon: Layers }]
                          : []),
                        ...(enabledMods.inventory !== false
                          ? [{ id: 'STOCK_ENTRY', label: isRestaurant ? '3. Menu Items & Ingredients' : isPharmacy ? '3. Medicines & Formulations' : '3. Stock Entry & Barcodes', icon: Barcode }]
                          : []),
                        { id: 'RECENT_SALES', label: isRestaurant ? '4. Completed Orders & Bills' : '4. Completed Invoices', icon: Receipt }
                      ].map((it) => {
                        const Ic = it.icon;
                        const cur = posSubTab === it.id;
                        return (
                          <button
                            key={it.id}
                            type="button"
                            onClick={() => onSelectPosSubTab(it.id)}
                            className={`w-full p-2 rounded-lg flex items-center gap-2.5 text-left text-xs transition cursor-pointer ${
                              cur ? 'bg-[#5145E5] text-white font-semibold' : 'text-slate-400 hover:text-white hover:bg-white/[0.06]'
                            }`}
                            title={it.label}
                          >
                            <Ic className="w-3.5 h-3.5 shrink-0" />
                            {!isRail && <span className="truncate">{it.label}</span>}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              )}
            </>
          )}
        </nav>

        {/* COMPACT SIDEBAR FOOTER */}
        <div className="p-3 border-t border-white/[0.08] shrink-0">
          {!isRail ? (
            <div className="flex items-center justify-between text-[11px] text-slate-400">
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-400" />
                <span>DigitalsNova v2.0</span>
              </span>
              <a
                href="https://wa.me/923131094557"
                target="_blank"
                rel="noreferrer"
                className="text-indigo-300 hover:text-white inline-flex items-center gap-1 font-medium"
                title="Technical Support"
              >
                <MessageSquare className="w-3 h-3" />
                <span>Help</span>
              </a>
            </div>
          ) : (
            <a
              href="https://wa.me/923131094557"
              target="_blank"
              rel="noreferrer"
              className="w-8 h-8 rounded-lg bg-white/[0.06] hover:bg-white/[0.12] text-indigo-300 flex items-center justify-center mx-auto"
              title="Technical Support"
            >
              <MessageSquare className="w-4 h-4" />
            </a>
          )}
        </div>
      </div>
    );
  };

  return (
    <>
      {/* Desktop Sticky Sidebar */}
      <aside
        className={`${
          collapsed ? 'w-[72px]' : 'w-[264px]'
        } dn-ent-sidebar h-screen sticky top-0 hidden md:flex flex-col transition-all duration-200 select-none z-40 shrink-0`}
      >
        {renderSidebarBody(false)}
      </aside>

      {/* Mobile Off-Canvas Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-[60] md:hidden flex">
          <div
            className="fixed inset-0 bg-slate-950/60 backdrop-blur-[1px]"
            onClick={onCloseMobile}
          />
          <aside className="relative w-[280px] max-w-[85vw] dn-ent-sidebar h-full flex flex-col z-10 shadow-2xl">
            {renderSidebarBody(true)}
          </aside>
        </div>
      )}
    </>
  );
}
