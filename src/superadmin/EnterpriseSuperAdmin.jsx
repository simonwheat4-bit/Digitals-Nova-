import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  SUPERADMIN_PAGE_BY_ID,
  resolveSuperAdminPath,
  resolveLegacyNavigationEvent
} from './navigationConfig.js';
import GlobalOverviewView from './views/GlobalOverviewView.jsx';
import SoftwarePreviewView from './views/SoftwarePreviewView.jsx';
import NotificationCenterView from './views/NotificationCenterView.jsx';
import SystemBackupsView from './views/SystemBackupsView.jsx';
import { PosBusinessesView, PosPricingView, PosLicensesView } from './views/PosHmsViews.jsx';
import {
  NovaBusinessProductView,
  OperatingExpensesView,
  PaymentGatewayView,
  WebhooksAndCronView,
  SystemSettingsView
} from './views/FinanceAndPlatformViews.jsx';
import { PageHeader, StatusBadge } from './components/DesignSystem.jsx';
import {
  CustomerManagementView,
  CreateCustomerView,
  SupportAccessView
} from './views/PlatformOwnerCustomersView.jsx';
import {
  LicenseGeneratorView,
  DiscountCouponsView,
  ComplimentaryAccessView,
  AssistantsAndResearchView,
  InstallationsAndCodeGenView
} from './views/PlatformOwnerLicensingAndAssistantsView.jsx';

const NATIVE_PLATFORM_OWNER_PAGES = [
  'saas-customers',
  'saas-create-customer',
  'saas-licenses',
  'finance-coupons',
  'saas-complimentary',
  'saas-assistants',
  'saas-installations',
  'platform-support-access'
];

const DEFAULT_PRICING = {
  pricingVersion: 2,
  monthlyFee: 7999,
  yearlyFee: 79990,
  threeYearFee: 229000,
  trialDays: 3,
  currency: 'Rs.',
  retailMonthly: 4999,
  retailYearly: 49990,
  retailThreeYear: 139000,
  pharmacyMonthly: 5999,
  pharmacyYearly: 59990,
  pharmacyThreeYear: 169000,
  restaurantMonthly: 6999,
  restaurantYearly: 69990,
  restaurantThreeYear: 199000,
  clinicMonthly: 7999,
  clinicYearly: 79990,
  clinicThreeYear: 229000
};

function normalizeTenants(rawTenants = [], cloudTenants = []) {
  const map = new Map();
  [...(rawTenants || []), ...(cloudTenants || [])].forEach((t) => {
    if (t && (t.id || t.subdomain)) {
      map.set((t.subdomain || t.id).toLowerCase(), t);
    }
  });
  try {
    const reg = JSON.parse(localStorage.getItem('digitalsnova_registered_tenants') || '[]');
    if (Array.isArray(reg)) {
      reg.forEach((t) => {
        if (t && (t.id || t.subdomain)) {
          const k = (t.subdomain || t.id).toLowerCase();
          if (!map.has(k)) map.set(k, t);
        }
      });
    }
  } catch {}

  return Array.from(map.values()).map((t) => {
    const name = t.name || t.subdomain || 'Store';
    const sub = String(t.subdomain || '').toLowerCase();
    const bt = String(t.businessType || t.business_type || t.vertical || t.sector || '').toLowerCase();
    let vert = 'RETAIL_MART';
    if (t.vertical && ['RESTAURANT', 'CLINIC_HMS', 'PHARMACY', 'RETAIL_MART'].includes(String(t.vertical).toUpperCase())) {
      vert = String(t.vertical).toUpperCase();
    } else if (/restaurant|cafe|food|dining|kitchen/.test(name + ' ' + sub + ' ' + bt)) {
      vert = 'RESTAURANT';
    } else if (/pharmacy|pharma|medical store|chemist/.test(name + ' ' + sub + ' ' + bt)) {
      vert = 'PHARMACY';
    } else if (/clinic|hospital|hms|dental/.test(name + ' ' + sub + ' ' + bt)) {
      vert = 'CLINIC_HMS';
    }
    const feeFallback = vert === 'RESTAURANT' ? 6999 : vert === 'PHARMACY' ? 5999 : vert === 'CLINIC_HMS' ? 7999 : 4999;
    const rawFee = Number(t.monthlyFee || t.monthly_fee || 0);
    return {
      ...t,
      name,
      vertical: vert,
      sector: vert,
      monthlyFee: rawFee > 0 ? rawFee : feeFallback
    };
  });
}

export default function EnterpriseSuperAdmin({
  platformBrand,
  allTenants = [],
  currentTenant,
  cronLogs = [],
  licenseKeys = [],
  passwordResetRequests = [],
  remoteConfig,
  onSaveRemoteConfig,
  onSavePlatformBrand,
  onSelectTenant,
  onCreateTenant,
  onUpdateTenant,
  onDeleteTenant,
  onResolvePasswordReset,
  onGenerateLicenseKey,
  onToggleLicenseKeyStatus,
  onDeleteLicenseKey,
  onTriggerMidnightCron,
  resetTrigger,
  activePage: controlledPage,
  onNavigatePage,
  onSwitchWorkspaceRole,
  onOpenInstallModal,
  canViewSuperAdmin = true,
  saasOverview,
  novaDashboard,
  onRefreshCommercialData
}) {
  const [internalPage, setInternalPage] = useState(() =>
    resolveSuperAdminPath(window.location.pathname, window.location.search)
  );
  const activePage = controlledPage || internalPage;

  const [pageFilter, setPageFilter] = useState('');
  const [intelAnalyticsSubtab, setIntelAnalyticsSubtab] = useState('analytics');
  const [securityTab, setSecurityTab] = useState('saas');
  const [cloudTenants, setCloudTenants] = useState([]);
  const [cloudResets, setCloudResets] = useState([]);
  const [localSaasOverview, setLocalSaasOverview] = useState(null);
  const [localNovaDashboard, setLocalNovaDashboard] = useState(null);
  const [keyGenPresetTenant, setKeyGenPresetTenant] = useState(null);

  const [globalPricing, setGlobalPricing] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('digitalsnova_global_pricing') || 'null');
      if (saved) return { ...DEFAULT_PRICING, ...saved };
    } catch {}
    return DEFAULT_PRICING;
  });
  const [pricingNotice, setPricingNotice] = useState('');

  const [paymentSettings, setPaymentSettings] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('digitalsnova_payment_settings') || 'null');
      if (saved) return saved;
    } catch {}
    return {
      cardGateway: { provider: 'STRIPE', mode: 'TEST', publishableKey: '', secretKey: '' },
      localAccounts: { customMethods: [] }
    };
  });
  const [savingPayment, setSavingPayment] = useState(false);
  const [paymentNotice, setPaymentNotice] = useState('');

  const saasMountRef = useRef(null);
  const novaMountRef = useRef(null);

  const navigate = (pageId, opts = {}) => {
    const meta = SUPERADMIN_PAGE_BY_ID[pageId] || SUPERADMIN_PAGE_BY_ID.overview;
    setPageFilter(opts.filter || '');
    if (onNavigatePage) {
      onNavigatePage(meta.id, opts);
    } else {
      setInternalPage(meta.id);
    }
    try {
      const targetUrl = opts.filter
        ? `${meta.path}?filter=${encodeURIComponent(opts.filter)}`
        : meta.path;
      window.history.pushState(null, '', targetUrl);
    } catch {}
    window.dispatchEvent(new CustomEvent('dn-ent-page-changed', { detail: { pageId: meta.id, meta, filter: opts.filter || '' } }));
  };

  useEffect(() => {
    if (resetTrigger) navigate('overview');
  }, [resetTrigger]);

  // Suppress legacy portal announcement bars cleanly while Enterprise Super Admin is mounted
  useEffect(() => {
    document.body.classList.add('dn-superadmin-enterprise-active');
    return () => {
      document.body.classList.remove('dn-superadmin-enterprise-active');
    };
  }, []);

  // Listen to legacy & NOVA AI events and browser history
  useEffect(() => {
    const onEntNav = (ev) => {
      if (ev?.detail?.pageId) navigate(ev.detail.pageId, ev.detail);
    };
    const onLegacy = (ev) => {
      const resolved = resolveLegacyNavigationEvent(ev.type, ev.detail || {});
      if (resolved?.pageId) {
        if (ev.type === 'dn-nova-navigate' && ['analytics', 'conversations', 'portals'].includes(resolved.novaSubpage)) {
          setIntelAnalyticsSubtab(resolved.novaSubpage);
        }
        navigate(resolved.pageId, { filter: resolved.filter || '' });
      }
    };
    const onPop = () => {
      const pid = resolveSuperAdminPath(window.location.pathname, window.location.search);
      if (onNavigatePage) onNavigatePage(pid);
      else setInternalPage(pid);
    };

    window.addEventListener('dn-ent-navigate', onEntNav);
    window.addEventListener('dn-sa-navigate', onLegacy);
    window.addEventListener('dn-nova-navigate', onLegacy);
    window.addEventListener('dn-saas-navigate', onLegacy);
    window.addEventListener('popstate', onPop);
    return () => {
      window.removeEventListener('dn-ent-navigate', onEntNav);
      window.removeEventListener('dn-sa-navigate', onLegacy);
      window.removeEventListener('dn-nova-navigate', onLegacy);
      window.removeEventListener('dn-saas-navigate', onLegacy);
      window.removeEventListener('popstate', onPop);
    };
  }, [onNavigatePage]);

  const loadEnterpriseTelemetry = async () => {
    try {
      const tok = localStorage.getItem('dn_nova_auth_token') || '';
      const hdrs = tok ? { Authorization: `Bearer ${tok}` } : {};
      const [ovRes, ntfRes, usageRes, purRes, custRes, aiRes, syncRes] = await Promise.all([
        fetch('/api/nova-saas.php?action=sa_commercial_overview', { headers: hdrs, credentials: 'include' }).then((r) => (r.ok ? r.json() : null)).catch(() => null),
        fetch('/api/nova-saas.php?action=sa_notifications_list', { headers: hdrs, credentials: 'include' }).then((r) => (r.ok ? r.json() : null)).catch(() => null),
        fetch('/api/nova-saas.php?action=sa_usage_costs', { headers: hdrs, credentials: 'include' }).then((r) => (r.ok ? r.json() : null)).catch(() => null),
        fetch('/api/nova-saas.php?action=sa_purchases_list', { headers: hdrs, credentials: 'include' }).then((r) => (r.ok ? r.json() : null)).catch(() => null),
        fetch('/api/nova-saas.php?action=sa_customers_list', { headers: hdrs, credentials: 'include' }).then((r) => (r.ok ? r.json() : null)).catch(() => null),
        fetch('/api/nova-ai.php?action=admin_dashboard', { headers: hdrs, credentials: 'include' }).then((r) => (r.ok ? r.json() : null)).catch(() => null),
        fetch('/api/sync.php?action=get_all', { headers: hdrs, credentials: 'include', cache: 'no-store' }).then((r) => (r.ok ? r.json() : null)).catch(() => null)
      ]);

      if (syncRes) {
        if (Array.isArray(syncRes.tenants)) setCloudTenants(syncRes.tenants);
        if (Array.isArray(syncRes.password_reset_requests)) setCloudResets(syncRes.password_reset_requests);
      }
      if (aiRes && aiRes.success) setLocalNovaDashboard(aiRes);

      if (ovRes && ovRes.ok) {
        const mergedSaas = {
          ...ovRes,
          notifications: (ntfRes && Array.isArray(ntfRes.notifications)) ? ntfRes.notifications : (ovRes.notifications || []),
          recentNotifications: (ntfRes && Array.isArray(ntfRes.notifications)) ? ntfRes.notifications.slice(0, 6) : (ovRes.recentNotifications || []),
          expenses: (usageRes && Array.isArray(usageRes.operatingExpenses)) ? usageRes.operatingExpenses : (ovRes.operatingExpenses || []),
          recentPurchases: (purRes && Array.isArray(purRes.purchases)) ? purRes.purchases : (ovRes.recentPurchases || []),
          customers: (custRes && Array.isArray(custRes.customers)) ? custRes.customers : (ovRes.customers || []),
          unreadCount: (ntfRes && ntfRes.unreadCount !== undefined) ? ntfRes.unreadCount : Number(ovRes.commercialMetrics?.unreadNotifications || 0)
        };
        setLocalSaasOverview(mergedSaas);
        const resetsLen = Array.isArray(syncRes?.password_reset_requests)
          ? syncRes.password_reset_requests.filter((x) => x?.status === 'PENDING').length
          : 0;
        window.dispatchEvent(new CustomEvent('dn-ent-telemetry-updated', { detail: { ...mergedSaas, pendingResetCount: resetsLen } }));
      }
    } catch {}
  };

  // Initial sync of pricing, payment settings, cloud tenants and telemetry
  useEffect(() => {
    fetch('/api/sync.php?action=get_pricing_plans')
      .then((r) => r.json())
      .then((d) => {
        if (d?.plans) setGlobalPricing((p) => ({ ...p, ...d.plans }));
      })
      .catch(() => {});

    const tok = localStorage.getItem('dn_nova_auth_token') || '';
    fetch('/api/sync.php?action=get_payment_settings', {
      credentials: 'include',
      headers: tok ? { Authorization: `Bearer ${tok}` } : {}
    })
      .then((r) => r.json())
      .then((d) => {
        if (d?.success && d.settings) setPaymentSettings(d.settings);
      })
      .catch(() => {});

    loadEnterpriseTelemetry();
  }, []);

  const effectiveSaasOverview = localSaasOverview || saasOverview;
  const effectiveNovaDashboard = localNovaDashboard || novaDashboard;
  const handleRefreshAll = () => {
    loadEnterpriseTelemetry();
    if (onRefreshCommercialData) onRefreshCommercialData();
  };

  const safeTenants = useMemo(
    () => normalizeTenants(allTenants, cloudTenants),
    [allTenants, cloudTenants]
  );

  const safeLicenseKeys = Array.isArray(licenseKeys) ? licenseKeys : [];
  const safeCronLogs = Array.isArray(cronLogs) ? cronLogs : [];
  const safeResetReqs = useMemo(() => {
    const map = new Map();
    [...(Array.isArray(passwordResetRequests) ? passwordResetRequests : []), ...cloudResets].forEach((r) => {
      if (r && r.id && !map.has(r.id)) map.set(r.id, r);
    });
    return Array.from(map.values());
  }, [passwordResetRequests, cloudResets]);
  const pendingResetCount = safeResetReqs.filter((r) => r?.status === 'PENDING').length;

  const pageMeta = SUPERADMIN_PAGE_BY_ID[activePage] || SUPERADMIN_PAGE_BY_ID.overview;

  // Mount Commercial AI SaaS console when activePage maps to a saasModule (except native React Platform Owner views)
  const activeSaasModule = useMemo(() => {
    if (activePage === 'platform-security-audit' && securityTab === 'saas') return 'security';
    if (NATIVE_PLATFORM_OWNER_PAGES.includes(activePage)) return null;
    return pageMeta.saasModule || null;
  }, [activePage, pageMeta, securityTab]);

  // Mount NOVA AI Intelligence console when activePage maps to novaSubpage
  const activeNovaSubpage = useMemo(() => {
    if (activePage === 'platform-security-audit' && securityTab === 'nova') return 'security';
    if (activePage === 'nova-analytics') return intelAnalyticsSubtab;
    return pageMeta.novaSubpage || null;
  }, [activePage, pageMeta, securityTab, intelAnalyticsSubtab]);

  useEffect(() => {
    if (activeSaasModule && saasMountRef.current && typeof window.dsMountNovaSaasSuperAdmin === 'function') {
      window.dsMountNovaSaasSuperAdmin(
        saasMountRef.current,
        activeSaasModule,
        (nextMod) => {
          const resolved = resolveLegacyNavigationEvent('dn-saas-navigate', { module: nextMod });
          if (resolved?.pageId) navigate(resolved.pageId);
        },
        { embedded: true, filter: pageFilter || '' }
      );
    }
  }, [activeSaasModule, pageFilter]);

  useEffect(() => {
    if (activeNovaSubpage && novaMountRef.current && typeof window.dsMountNovaSuperAdminSection === 'function') {
      window.dsMountNovaSuperAdminSection(
        novaMountRef.current,
        activeNovaSubpage,
        (nextSub) => {
          if (['analytics', 'conversations', 'portals'].includes(nextSub)) {
            setIntelAnalyticsSubtab(nextSub);
            navigate('nova-analytics');
            return;
          }
          const resolved = resolveLegacyNavigationEvent('dn-nova-navigate', { subpage: nextSub });
          if (resolved?.pageId) navigate(resolved.pageId);
        },
        { embedded: true }
      );
    }
  }, [activeNovaSubpage]);

  const handleSaveGlobalPricing = async (e) => {
    e.preventDefault();
    try {
      const tok = localStorage.getItem('dn_nova_auth_token') || '';
      localStorage.setItem('digitalsnova_global_pricing', JSON.stringify(globalPricing));
      await fetch('/api/sync.php?action=save_pricing_plans', {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json', ...(tok ? { Authorization: `Bearer ${tok}` } : {}) },
        body: JSON.stringify({ plans: globalPricing })
      }).catch(() => {});
      setPricingNotice('POS & HMS 4-sector pricing saved and synced cleanly.');
      setTimeout(() => setPricingNotice(''), 3500);
    } catch (err) {
      setPricingNotice(`Error: ${err.message}`);
    }
  };

  const handleSavePaymentSettings = async (e) => {
    e.preventDefault();
    setSavingPayment(true);
    try {
      const tok = localStorage.getItem('dn_nova_auth_token') || '';
      const r = await fetch('/api/sync.php?action=save_payment_settings', {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json', ...(tok ? { Authorization: `Bearer ${tok}` } : {}) },
        body: JSON.stringify({ settings: paymentSettings })
      });
      const d = await r.json();
      localStorage.setItem('digitalsnova_payment_settings', JSON.stringify(paymentSettings));
      setPaymentNotice(d?.success ? 'Payment gateway & local transfer accounts saved.' : (d?.error || 'Saved locally.'));
      setTimeout(() => setPaymentNotice(''), 3500);
    } catch {
      localStorage.setItem('digitalsnova_payment_settings', JSON.stringify(paymentSettings));
      setPaymentNotice('Saved locally (offline fallback).');
    } finally {
      setSavingPayment(false);
    }
  };

  const handleMarkSaasNotifRead = async (notificationId) => {
    try {
      const tok = localStorage.getItem('dn_nova_auth_token') || '';
      await fetch('/api/nova-saas.php?action=sa_notifications_read', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', ...(tok ? { Authorization: `Bearer ${tok}` } : {}) },
        credentials: 'include',
        body: JSON.stringify({ notificationId })
      });
      if (onRefreshCommercialData) onRefreshCommercialData();
    } catch {}
  };

  const handleMarkAllSaasRead = async () => {
    try {
      const tok = localStorage.getItem('dn_nova_auth_token') || '';
      await fetch('/api/nova-saas.php?action=sa_notifications_read', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', ...(tok ? { Authorization: `Bearer ${tok}` } : {}) },
        credentials: 'include',
        body: JSON.stringify({ markAll: true })
      });
      if (onRefreshCommercialData) onRefreshCommercialData();
    } catch {}
  };

  return (
    <div className="space-y-5 pb-12" data-enterprise-superadmin="true" data-active-page={activePage}>
      {/* Workspace Views */}
      {activePage === 'overview' && (
        <GlobalOverviewView
          safeTenants={safeTenants}
          saasOverview={effectiveSaasOverview}
          novaDashboard={effectiveNovaDashboard}
          pendingResetCount={pendingResetCount}
          onNavigate={navigate}
          onRefreshAll={handleRefreshAll}
        />
      )}

      {['pos-all', 'pos-restaurant', 'pos-clinic', 'pos-pharmacy', 'pos-retail'].includes(activePage) && (
        <PosBusinessesView
          sectorFilter={pageMeta.sectorFilter || 'ALL'}
          safeTenants={safeTenants}
          onSelectTenant={onSelectTenant}
          onCreateTenant={onCreateTenant}
          onUpdateTenant={onUpdateTenant}
          onDeleteTenant={onDeleteTenant}
          onOpenPreview={() => navigate('software-preview')}
          onOpenKeyGenerator={(t) => {
            setKeyGenPresetTenant(t);
            navigate('pos-licenses');
          }}
        />
      )}

      {activePage === 'pos-pricing' && (
        <PosPricingView
          globalPricing={globalPricing}
          setGlobalPricing={setGlobalPricing}
          onSaveGlobalPricing={handleSaveGlobalPricing}
          notice={pricingNotice}
        />
      )}

      {activePage === 'pos-licenses' && (
        <PosLicensesView
          safeTenants={safeTenants}
          safeLicenseKeys={safeLicenseKeys}
          onGenerateLicenseKey={onGenerateLicenseKey}
          onToggleLicenseKeyStatus={onToggleLicenseKeyStatus}
          onDeleteLicenseKey={onDeleteLicenseKey}
          presetTenant={keyGenPresetTenant}
        />
      )}

      {activePage === 'software-preview' && (
        <SoftwarePreviewView
          safeTenants={safeTenants}
          currentTenant={currentTenant}
          onSelectTenant={onSelectTenant}
          onSwitchWorkspaceRole={onSwitchWorkspaceRole}
          canViewSuperAdmin={canViewSuperAdmin}
        />
      )}

      {activePage === 'saas-nova-business' && (
        <NovaBusinessProductView saasOverview={effectiveSaasOverview} onNavigate={navigate} />
      )}

      {activePage === 'saas-customers' && (
        <CustomerManagementView
          saasOverview={effectiveSaasOverview}
          onRefreshSaas={handleRefreshAll}
          onNavigate={navigate}
        />
      )}

      {activePage === 'saas-create-customer' && (
        <CreateCustomerView
          saasOverview={effectiveSaasOverview}
          onRefreshSaas={handleRefreshAll}
          onNavigate={navigate}
        />
      )}

      {activePage === 'saas-licenses' && (
        <LicenseGeneratorView onRefreshSaas={handleRefreshAll} />
      )}

      {activePage === 'finance-coupons' && (
        <DiscountCouponsView />
      )}

      {activePage === 'saas-complimentary' && (
        <ComplimentaryAccessView onRefreshSaas={handleRefreshAll} />
      )}

      {activePage === 'saas-assistants' && (
        <AssistantsAndResearchView
          saasOverview={effectiveSaasOverview}
          onRefreshSaas={handleRefreshAll}
        />
      )}

      {activePage === 'saas-installations' && (
        <InstallationsAndCodeGenView />
      )}

      {activePage === 'platform-support-access' && (
        <SupportAccessView />
      )}

      {activePage === 'finance-expenses' && (
        <OperatingExpensesView saasOverview={effectiveSaasOverview} onRefreshSaas={handleRefreshAll} />
      )}

      {activePage === 'finance-gateway' && (
        <PaymentGatewayView
          paymentSettings={paymentSettings}
          setPaymentSettings={setPaymentSettings}
          onSavePaymentSettings={handleSavePaymentSettings}
          savingPayment={savingPayment}
          notice={paymentNotice}
        />
      )}

      {activePage === 'platform-support-notifications' && (
        <NotificationCenterView
          saasNotifications={effectiveSaasOverview?.notifications || effectiveSaasOverview?.recentNotifications || []}
          saasUnreadCount={Number(effectiveSaasOverview?.commercialMetrics?.unreadNotifications || 0)}
          passwordResetRequests={safeResetReqs}
          onResolvePasswordReset={onResolvePasswordReset}
          onMarkSaasNotificationRead={async (nid) => { await handleMarkSaasNotifRead(nid); loadEnterpriseTelemetry(); }}
          onMarkAllSaasRead={async () => { await handleMarkAllSaasRead(); loadEnterpriseTelemetry(); }}
          onRefreshSaas={handleRefreshAll}
          onOpenSaaSSupportModule={() => navigate('saas-customers')}
        />
      )}

      {activePage === 'platform-webhooks-cron' && (
        <WebhooksAndCronView safeCronLogs={safeCronLogs} onTriggerMidnightCron={onTriggerMidnightCron} />
      )}

      {activePage === 'platform-backups' && (
        <SystemBackupsView onRefreshAll={handleRefreshAll} />
      )}

      {activePage === 'platform-settings' && (
        <SystemSettingsView
          platformBrand={platformBrand}
          onSavePlatformBrand={onSavePlatformBrand}
          remoteConfig={remoteConfig}
          onSaveRemoteConfig={onSaveRemoteConfig}
          onOpenInstallModal={onOpenInstallModal}
        />
      )}

      {/* Commercial AI SaaS Hosted Views */}
      {activeSaasModule && activePage !== 'platform-security-audit' && (
        <div className="space-y-4">
          <PageHeader
            category={`${pageMeta.groupLabel}${pageMeta.subgroupLabel ? ' · ' + pageMeta.subgroupLabel : ''}`}
            title={pageMeta.label}
            subtitle={pageMeta.description}
            badge={<StatusBadge tone="indigo">USD · Commercial AI SaaS</StatusBadge>}
          />
          <div id="dn-nova-saas-superadmin-mount" ref={saasMountRef} className="dn-ent-embedded w-full min-h-[420px]" />
        </div>
      )}

      {/* NOVA AI Intelligence Hosted Views */}
      {activeNovaSubpage && activePage !== 'platform-security-audit' && (
        <div className="space-y-4">
          <PageHeader
            category="Intelligence · NOVA AI Engine"
            title={pageMeta.label}
            subtitle={pageMeta.description}
            badge={<StatusBadge tone="emerald">AI Infrastructure</StatusBadge>}
            actions={
              activePage === 'nova-analytics' && (
                <div className="flex items-center p-0.5 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs">
                  {[
                    { id: 'analytics', label: 'Analytics' },
                    { id: 'conversations', label: 'Conversations' },
                    { id: 'portals', label: 'Portal Scopes' }
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setIntelAnalyticsSubtab(tab.id)}
                      className={`px-2.5 py-1 rounded-md font-semibold cursor-pointer ${
                        intelAnalyticsSubtab === tab.id
                          ? 'bg-white dark:bg-slate-900 text-[#5145E5] shadow-xs'
                          : 'text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              )
            }
          />
          <div id="dn-nova-superadmin-mount" ref={novaMountRef} className="dn-ent-embedded w-full min-h-[420px]" />
        </div>
      )}

      {/* Consolidated Security & Audit Logs (Tabs for Commercial SaaS Security + NOVA AI Security) */}
      {activePage === 'platform-security-audit' && (
        <div className="space-y-4">
          <PageHeader
            category="Platform Management"
            title="Security &amp; Audit Logs"
            subtitle="Monitor administrative audit trails, role permissions and emergency platform controls."
            actions={
              <div className="flex items-center p-0.5 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs">
                <button
                  type="button"
                  onClick={() => setSecurityTab('saas')}
                  className={`px-3 py-1.5 rounded-md font-semibold cursor-pointer ${
                    securityTab === 'saas'
                      ? 'bg-white dark:bg-slate-900 text-[#5145E5] shadow-xs'
                      : 'text-slate-600 dark:text-slate-300'
                  }`}
                >
                  AI SaaS Security &amp; Kill Switch
                </button>
                <button
                  type="button"
                  onClick={() => setSecurityTab('nova')}
                  className={`px-3 py-1.5 rounded-md font-semibold cursor-pointer ${
                    securityTab === 'nova'
                      ? 'bg-white dark:bg-slate-900 text-[#5145E5] shadow-xs'
                      : 'text-slate-600 dark:text-slate-300'
                  }`}
                >
                  NOVA AI Audit Logs
                </button>
              </div>
            }
          />
          {securityTab === 'saas' ? (
            <div id="dn-nova-saas-superadmin-mount" ref={saasMountRef} className="dn-ent-embedded w-full min-h-[420px]" />
          ) : (
            <div id="dn-nova-superadmin-mount" ref={novaMountRef} className="dn-ent-embedded w-full min-h-[420px]" />
          )}
        </div>
      )}
    </div>
  );
}
