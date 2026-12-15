/**
 * NOVA AI — Portal Integration Adapter & Reusable Guided-Tour Engine
 * Syncs verified login sessions across Clinics, Pharmacy, Restaurant, Retail & Super Admin portals.
 */
(function (global, doc) {
  'use strict';

  // 1. Capture signed novaToken returned from verified /api/sync.php?action=login OR register_tenant responses
  if (typeof global.fetch === 'function' && !global.__dnNovaFetchWrapped) {
    var origFetch = global.fetch.bind(global);
    global.__dnNovaFetchWrapped = true;
    global.fetch = function (input, init) {
      var urlStr = typeof input === 'string' ? input : (input && input.url ? input.url : '');
      return origFetch(input, init).then(function (resp) {
        if (urlStr.indexOf('sync.php') >= 0 && (urlStr.indexOf('action=login') >= 0 || urlStr.indexOf('action=register') >= 0) && resp.ok) {
          try {
            resp.clone().json().then(function (data) {
              if (data && data.success && data.novaToken) {
                localStorage.setItem('dn_nova_auth_token', data.novaToken);
                global.dispatchEvent(new CustomEvent('dn-nova-auth-changed', { detail: data.user || {} }));
              }
            }).catch(function () {});
          } catch (_) {}
        }
        return resp;
      });
    };
  }

  // 1b. Autonomous Environment & Real-Time Screen Context Engine
  // Never scrapes sensitive inputs (passwords, PINs, emails, customer phones, payment fields)
  function isStandalonePwaRuntime() {
    try {
      return Boolean(
        (global.matchMedia && (
          global.matchMedia('(display-mode: standalone)').matches ||
          global.matchMedia('(display-mode: window-controls-overlay)').matches
        )) ||
        global.navigator.standalone === true ||
        global._pwaInstalled === true
      );
    } catch (_) {
      return false;
    }
  }

  function detectPlatformFormFactor(isPortalPath, isPwa) {
    var vw = Math.max(doc.documentElement ? doc.documentElement.clientWidth : 0, global.innerWidth || 0);
    var mobile = vw > 0 && vw <= 768;
    if (isPwa) return mobile ? 'mobile_pwa' : 'desktop_pwa';
    if (isPortalPath) return mobile ? 'portal_mobile_browser' : 'portal_browser';
    return mobile ? 'public_mobile_browser' : 'public_browser';
  }

  function normalizeSectorHint(raw) {
    var u = String(raw || '').toUpperCase();
    if (!u) return '';
    if (u.indexOf('REST') >= 0 || u.indexOf('FOOD') >= 0 || u.indexOf('CAFE') >= 0) return 'RESTAURANT';
    if (u.indexOf('CLIN') >= 0 || u.indexOf('HOSP') >= 0 || u.indexOf('HMS') >= 0) return 'CLINIC_HMS';
    if (u.indexOf('PHARM') >= 0 || u.indexOf('MED') >= 0) return 'PHARMACY';
    if (u.indexOf('RETAIL') >= 0 || u.indexOf('MART') >= 0) return 'RETAIL_MART';
    if (u.indexOf('SUPER') >= 0) return 'SUPER_ADMIN';
    return '';
  }

  var recentUiActions = [];
  function pushUiAction(label) {
    var clean = String(label || '').replace(/\s+/g, ' ').trim().slice(0, 72);
    if (!clean) return;
    if (recentUiActions.length && recentUiActions[recentUiActions.length - 1].action === clean) return;
    recentUiActions.push({ action: clean, at: new Date().toISOString() });
    if (recentUiActions.length > 5) recentUiActions = recentUiActions.slice(-5);
  }

  var cachedCaps = [];
  function collectVisibleCapabilities(limit) {
    if (global.__dnNovaStreaming && cachedCaps.length) return cachedCaps;
    var out = [];
    var seen = {};
    try {
      var nodes = doc.querySelectorAll('aside button, header button, [role="tab"]');
      var capLim = Math.min(nodes.length, 32);
      for (var i = 0; i < capLim && out.length < (limit || 10); i++) {
        var el = nodes[i];
        if (el.closest('#novaAiPanel') || el.closest('#nova-launcher-root') || el.closest('#novaAdminRoot') || el.closest('.ds-nova-tour-tooltip')) continue;
        var t = (el.getAttribute('title') || el.textContent || '').replace(/\s+/g, ' ').trim();
        if (!t || t.length > 48) continue;
        if (/^[0-9\W]+$/.test(t)) continue;
        if (!seen[t]) {
          seen[t] = true;
          out.push(t);
        }
      }
      cachedCaps = out;
    } catch (_) {}
    return out;
  }

  function detectOpenModalTitle() {
    try {
      var modals = doc.querySelectorAll('.fixed.inset-0 h2, .fixed.inset-0 h3, [role="dialog"] h2, [role="dialog"] h3');
      for (var i = modals.length - 1; i >= 0; i--) {
        var el = modals[i];
        if (el.closest('#novaAiPanel') || el.closest('#nova-launcher-root') || el.closest('#novaAdminRoot') || el.closest('.ds-nova-tour-tooltip')) continue;
        if (el.offsetParent === null) continue;
        var txt = (el.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 80);
        if (txt) return txt;
      }
    } catch (_) {}
    return '';
  }

  function detectPublicSectionInView() {
    var anchors = ['pricing', 'calculator', 'faq', 'portfolio', 'capabilities', 'features', 'contact'];
    var midY = (global.innerHeight || 800) * 0.45;
    for (var i = 0; i < anchors.length; i++) {
      var el = doc.getElementById(anchors[i]);
      if (el) {
        var r = el.getBoundingClientRect();
        if (r.top <= midY && r.bottom >= 80) return '#' + anchors[i];
      }
    }
    return (global.location && global.location.hash) || '';
  }

  function getLivePortalContext() {
    var pathStr = String((global.location && global.location.pathname) || '/');
    var searchStr = String((global.location && global.location.search) || '');
    var fullRoute = pathStr + searchStr;
    var isPwa = isStandalonePwaRuntime();
    var pLow = pathStr.toLowerCase();
    var isPortalPath = pLow.indexOf('/portal') === 0 || pLow.indexOf('/super-admin') === 0 || pLow.indexOf('/admin') === 0 || /[?&](store|sector)=/i.test(searchStr);
    var platform = detectPlatformFormFactor(isPortalPath, isPwa);

    if (!isPortalPath && !isPwa) {
      var h1El = doc.querySelector('main h1, section h1, h1');
      var secHash = detectPublicSectionInView();
      return {
        isPortal: false,
        isPwa: false,
        platform: platform,
        surface: 'public_website',
        route: fullRoute || '/',
        currentPage: pathStr || '/',
        currentModule: 'Public Website',
        currentSubModule: secHash || (doc.title ? doc.title.split('|')[0].trim().slice(0, 60) : 'Overview'),
        pageHeading: h1El ? h1El.textContent.replace(/\s+/g, ' ').trim().slice(0, 90) : null,
        activeSection: secHash || null,
        activeWorkflow: secHash === '#calculator' ? 'project_cost_calculator' : (secHash === '#pricing' ? 'pricing_evaluation' : 'browsing_service'),
        availableFeatures: collectVisibleCapabilities(8),
        recentActions: recentUiActions.slice(-3)
      };
    }

    var authUser = null;
    try { authUser = JSON.parse(localStorage.getItem('digitalsnova_auth_user') || 'null'); } catch (_) {}
    var sp = null;
    try { sp = new URLSearchParams(searchStr); } catch (_) {}

    var subHint = (sp && sp.get('store')) || (authUser && authUser.subdomain) || '';
    try { if (!subHint) subHint = localStorage.getItem('digitalsnova_subdomain') || ''; } catch (_) {}
    subHint = String(subHint || '').toLowerCase().trim();

    var activeRoleBtn = doc.querySelector('aside button.bg-blue-600, aside button[data-sa-page].text-white');
    var activeSubBtn = doc.querySelector('aside button.border-blue-500, aside button[data-sa-page].font-semibold');
    var entSaEl = doc.querySelector('[data-enterprise-superadmin="true"]');
    var headerTrailEl = doc.querySelector('header .text-blue-600, header .dark\\:text-blue-400, header nav[aria-label="Breadcrumb"] span:last-child');
    var headerSectorBadge = doc.querySelector('header .rounded-full.font-extrabold, header nav[aria-label="Breadcrumb"] + span');
    var headerTitleEl = doc.querySelector('header .font-extrabold.truncate, header .whitespace-nowrap');
    var subBadgeEl = doc.querySelector('aside .font-mono.font-extrabold');

    var roleTxt = activeRoleBtn ? activeRoleBtn.textContent.replace(/\s+/g, ' ').trim() : '';
    var subTxt = activeSubBtn ? activeSubBtn.textContent.replace(/\s+/g, ' ').trim() : '';
    var trailTxt = headerTrailEl ? headerTrailEl.textContent.replace(/\s+/g, ' ').trim() : '';

    var uiModule = 'Portal Workspace';
    if (entSaEl || /super\s*admin/i.test(roleTxt) || pLow.indexOf('super-admin') >= 0 || pLow === '/admin') {
      uiModule = 'Super Admin Control Center';
    } else if (/2\.\s*admin|admin\s*portal|store\s*admin/i.test(roleTxt) || (headerTrailEl && trailTxt && trailTxt.indexOf('POS Counter') === -1 && /report|inventory|menu|treatment|staff|subscription|audit/i.test(trailTxt))) {
      uiModule = 'Store / Facility Admin';
    } else if (/3\.\s*cashier|pos/i.test(roleTxt) || /POS Counter/i.test(trailTxt)) {
      uiModule = 'POS Counter';
    } else if (!authUser) {
      uiModule = 'Login / Onboarding';
    }

    var uiSubModule = subTxt || (entSaEl ? (entSaEl.getAttribute('data-active-page') || 'overview') : '') || trailTxt.replace(/^POS Counter\s*•\s*/i, '').trim() || '';
    var vertical = normalizeSectorHint(
      (authUser && (authUser.vertical || authUser.sector)) ||
      (headerSectorBadge && headerSectorBadge.textContent) ||
      (sp && (sp.get('sector') || sp.get('vertical'))) ||
      (function () { try { return localStorage.getItem('digitalsnova_active_sector') || ''; } catch (_) { return ''; } })()
    );
    var branchId = '';
    var branchLabel = '';
    try { if (subHint) branchId = localStorage.getItem('digitalsnova_active_branch_' + subHint) || ''; } catch (_) {}
    try {
      var branchSel = doc.querySelector('header select, aside select');
      if (branchSel && branchSel.selectedOptions && branchSel.selectedOptions[0]) {
        var bOpt = branchSel.selectedOptions[0].textContent.trim();
        if (bOpt && bOpt.length < 48) branchLabel = bOpt;
      }
    } catch (_) {}

    // Authoritative React Bridge state when available (fast zero-DOM-scrape source of truth)
    var bridge = global.__dnPortalBridge || null;
    var bNav = bridge && bridge.nav && bridge.nav.getState ? bridge.nav.getState() : null;
    var bPos = bridge && bridge.pos && bridge.pos.getState ? bridge.pos.getState() : null;
    var bAdm = bridge && bridge.admin && bridge.admin.getState ? bridge.admin.getState() : null;

    var selectedTable = (bPos && bPos.selectedTable) || '';
    var assignedWaiter = (bPos && bPos.waiter) || '';
    var cartItemCount = bPos ? Number(bPos.cartCount || 0) : 0;
    var shiftOpen = bPos ? Boolean(bPos.activeShift) : null;
    try {
      if (!bPos) {
        var allSpans = doc.querySelectorAll('main span.bg-amber-600, main .bg-amber-100, main button.bg-amber-600, main button[class*="emerald"], main button[class*="rose"]');
        var scanMax = Math.min(allSpans.length, 32);
        for (var si = 0; si < scanMax; si++) {
          var node = allSpans[si];
          if (node.closest('#novaAiPanel')) continue;
          var stxt = (node.textContent || '').replace(/\s+/g, ' ').trim();
          if (!selectedTable && /^Selected:\s*(.+)$/i.test(stxt)) {
            selectedTable = stxt.replace(/^Selected:\s*/i, '').trim().slice(0, 32);
          }
          if (!assignedWaiter && /^Order Handled by:\s*(.+)$/i.test(stxt)) {
            assignedWaiter = stxt.replace(/^Order Handled by:\s*/i, '').trim().slice(0, 40);
          }
          var kotMatch = stxt.match(/Fire KOT to Kitchen\s*\((\d+)\)/i);
          if (kotMatch) cartItemCount = parseInt(kotMatch[1], 10) || 0;
          if (node.tagName === 'BUTTON') {
            if (/Close Shift\s*\/\s*Z-Report|Close Register/i.test(stxt)) shiftOpen = true;
            else if (/Open Shift|Start Register/i.test(stxt) && shiftOpen === null) shiftOpen = false;
          }
        }
      }
    } catch (_) {}
    if (bNav) {
      if (bNav.activeRole === 'SUPER_ADMIN') {
        uiModule = 'Super Admin Control Center';
        if (bNav.superAdminPage) uiSubModule = bNav.superAdminBreadcrumb || bNav.superAdminPage;
      }
      else if (bNav.activeRole === 'CLINIC_ADMIN') uiModule = 'Store / Facility Admin';
      else if (bNav.activeRole === 'STAFF') uiModule = 'POS Counter';
      if (bNav.activeRole === 'STAFF' && bPos && bPos.subTab) uiSubModule = bPos.subTab;
      else if (bNav.activeRole === 'CLINIC_ADMIN' && bAdm && bAdm.section) uiSubModule = bAdm.section;
      if (bNav.branchId) branchId = bNav.branchId;
    }

    var openModalTitle = detectOpenModalTitle();
    var novaAdminSubEl = doc.querySelector('#novaAdminRoot .ds-nv-tab.is-active, #novaAdminRoot [data-active="1"]');
    var selectedTab = uiSubModule || (novaAdminSubEl ? novaAdminSubEl.textContent.trim() : '');

    var activeWorkflow = 'workspace_overview';
    var lowSub = (uiSubModule + ' ' + openModalTitle).toLowerCase();
    if (/kot|kitchen order/i.test(openModalTitle)) activeWorkflow = 'kot_dispatch';
    else if (/z-report|close shift|open shift|register/i.test(openModalTitle)) activeWorkflow = 'shift_closing';
    else if (/register.*patient|add patient|customer/i.test(openModalTitle)) activeWorkflow = 'patient_or_customer_registration';
    else if (/csv|import/i.test(openModalTitle)) activeWorkflow = 'csv_bulk_import';
    else if (/dine-in|tables|fast pos/i.test(lowSub)) activeWorkflow = vertical === 'RESTAURANT' ? 'table_order_billing' : 'pos_checkout';
    else if (/patient sessions|ledger/i.test(lowSub)) activeWorkflow = 'patient_treatment_ledger';
    else if (/menu items|medicines|stock entry|inventory|recipe stocks/i.test(lowSub)) activeWorkflow = 'inventory_stock_management';
    else if (/completed orders|completed invoices/i.test(lowSub)) activeWorkflow = 'completed_invoices_review';
    else if (/financial reports|closing/i.test(lowSub)) activeWorkflow = 'financial_reports_and_z_report';
    else if (/treatment catalog/i.test(lowSub)) activeWorkflow = 'treatment_catalog_management';
    else if (/waiters|staff|pin/i.test(lowSub)) activeWorkflow = 'staff_and_pin_management';
    else if (/subscription|license/i.test(lowSub)) activeWorkflow = 'subscription_and_licensing';
    else if (/audit/i.test(lowSub)) activeWorkflow = 'audit_logs_review';
    else if (/super admin/i.test(uiModule)) activeWorkflow = 'super_admin_platform';

    var hasToken = false;
    try { hasToken = Boolean(localStorage.getItem('dn_nova_auth_token')); } catch (_) {}

    var resolvedVert = vertical || (pLow.indexOf('super-admin') >= 0 ? 'SUPER_ADMIN' : '');
    var resolvedTenant = (bNav && bNav.tenantName) || (authUser && (authUser.tenantName || authUser.clinicName)) || (headerTitleEl ? headerTitleEl.textContent.trim() : null);
    var resolvedBranch = (bNav && bNav.branchId) || branchLabel || branchId || null;
    var resolvedAuthRole = (bNav && bNav.authenticatedRole) || (authUser && authUser.role ? String(authUser.role).toUpperCase() : '') || '';
    var resolvedIfaceRole = (bNav && bNav.interfaceRole) || (uiModule === 'POS Counter' ? 'STAFF' : (uiModule === 'Super Admin Control Center' ? 'SUPER_ADMIN' : resolvedAuthRole));

    return {
      isPortal: true,
      isPwa: isPwa,
      platform: platform,
      surface: 'portal',
      route: fullRoute || '/portal/',
      currentPage: pathStr || '/portal/',
      subdomainHint: subHint || null,
      storeSubdomain: (bNav && bNav.subdomain) || subHint || null,
      tenantNameHint: resolvedTenant,
      tenantName: resolvedTenant,
      verticalHint: resolvedVert,
      sector: resolvedVert,
      authenticatedRole: resolvedAuthRole || null,
      interfaceRole: resolvedIfaceRole || null,
      uiRoleHint: resolvedAuthRole || resolvedIfaceRole || '',
      currentModule: uiModule,
      module: uiModule,
      currentSubModule: uiSubModule || null,
      subModule: uiSubModule || null,
      selectedTab: selectedTab || null,
      branchHint: resolvedBranch,
      branch: resolvedBranch,
      availableBranches: (bNav && bNav.branches) || [],
      availableWaiters: (bNav && bNav.availableWaiters) || [],
      catalogPreview: (bNav && bNav.catalogPreview) || [],
      subscriptionBadge: subBadgeEl ? subBadgeEl.textContent.trim().slice(0, 32) : null,
      activeWorkflow: activeWorkflow,
      workflowState: {
        selectedTable: selectedTable || null,
        assignedWaiter: assignedWaiter || null,
        cartItemCount: cartItemCount,
        cartItems: (bPos && Array.isArray(bPos.cartItems)) ? bPos.cartItems : [],
        shiftOpen: shiftOpen,
        openModalTitle: openModalTitle || null
      },
      actionMemory: getActionMemorySnapshot(subHint, authUser && authUser.id),
      availableFeatures: collectVisibleCapabilities(12),
      recentActions: recentUiActions.slice(-5),
      hasAuthUserStorage: Boolean(authUser),
      hasNovaToken: hasToken
    };
  }

  function getActionMemoryKey(sub, uid) {
    return 'dn_nova_action_mem_' + String(sub || 'pub').toLowerCase() + '_' + String(uid || 'guest').toLowerCase();
  }

  function getActionMemorySnapshot(sub, uid) {
    try {
      var auth = JSON.parse(localStorage.getItem('digitalsnova_auth_user') || 'null');
      var k = getActionMemoryKey(sub || (auth && auth.subdomain) || 'pub', uid || (auth && auth.id) || 'guest');
      return JSON.parse(localStorage.getItem(k) || 'null') || {};
    } catch (_) { return {}; }
  }

  function recordActionMemoryOutcome(actionReq, outcome) {
    try {
      var auth = JSON.parse(localStorage.getItem('digitalsnova_auth_user') || 'null');
      var br = global.__dnPortalBridge && global.__dnPortalBridge.nav ? global.__dnPortalBridge.nav.getState() : null;
      var k = getActionMemoryKey((br && br.subdomain) || (auth && auth.subdomain) || 'pub', (auth && auth.id) || 'guest');
      var cur = JSON.parse(localStorage.getItem(k) || 'null') || {};
      var rec = {
        actionId: actionReq && actionReq.actionId,
        params: (actionReq && actionReq.params) || null,
        steps: (actionReq && actionReq.steps) || null,
        status: outcome && outcome.ok ? 'executed' : (outcome && outcome.needsClarification ? 'clarify' : 'failed'),
        error: (outcome && outcome.error) || null,
        summary: (outcome && outcome.summary) || '',
        timestamp: new Date().toISOString()
      };
      cur.lastAction = rec;
      if (outcome && !outcome.ok && !outcome.needsConfirmation && !outcome.needsUnsavedCartConfirm) cur.lastFailedAction = rec;
      else if (outcome && outcome.ok) cur.lastFailedAction = null;
      if (actionReq && actionReq.params && actionReq.params.query && actionReq.params.query !== 'current') {
        cur.lastTargetItem = actionReq.params.query;
      } else if (outcome && outcome.lastTargetItem) {
        cur.lastTargetItem = outcome.lastTargetItem;
      }
      cur.recent = [rec].concat(Array.isArray(cur.recent) ? cur.recent : []).slice(0, 6);
      localStorage.setItem(k, JSON.stringify(cur));
    } catch (_) {}
  }

  global.dsGetNovaPortalContext = getLivePortalContext;

  var lastFingerprint = '';
  var lastContextSnapshot = null;
  var lastBroadcastTs = 0;
  var isBroadcasting = false;
  var obsTimer = null;
  var clickTimer = null;
  var activeObserver = null;

  function checkAndBroadcastContextChange(force) {
    if (isBroadcasting || doc.hidden || global.__dnNovaStreaming) return;
    var now = Date.now();
    if (!force && (now - lastBroadcastTs) < 400) return;
    isBroadcasting = true;
    try {
      var ctx = getLivePortalContext();
      var fp = JSON.stringify({
        p: ctx.platform,
        r: ctx.route,
        v: ctx.verticalHint,
        m: ctx.currentModule,
        s: ctx.currentSubModule,
        b: ctx.branchHint,
        w: ctx.activeWorkflow,
        ws: ctx.workflowState
      });
      if (force || fp !== lastFingerprint) {
        lastFingerprint = fp;
        lastContextSnapshot = ctx;
        lastBroadcastTs = now;
        global.dispatchEvent(new CustomEvent('dn-nova-portal-context-changed', { detail: ctx }));
      }
    } finally {
      isBroadcasting = false;
    }
  }

  function disconnectPortalObserver() {
    if (obsTimer) { clearTimeout(obsTimer); obsTimer = null; }
    if (clickTimer) { clearTimeout(clickTimer); clickTimer = null; }
    if (activeObserver) {
      try { activeObserver.disconnect(); } catch (_) {}
      activeObserver = null;
    }
  }
  global.__dnNovaDisconnectObserver = disconnectPortalObserver;

  // Record ONLY non-PII navigation/button interactions (ignoring NOVA AI widget & robot interactions)
  function onDocClick(ev) {
    if (global.__dnNovaStreaming) return;
    var raw = ev.target;
    var el = raw && raw.nodeType === 1 ? raw : (raw ? raw.parentElement : null);
    var btn = el && el.closest ? el.closest('button, a, [role="tab"]') : null;
    if (btn && !btn.closest('#novaAiPanel') && !btn.closest('#nova-launcher-root') && !btn.closest('#novaAdminRoot') && !btn.closest('.ds-nova-tour-tooltip')) {
      var lbl = (btn.getAttribute('title') || btn.textContent || '').replace(/\s+/g, ' ').trim();
      if (lbl && lbl.length <= 48) {
        if (btn.closest('aside')) pushUiAction('Navigated -> ' + lbl);
        else pushUiAction('Clicked -> ' + lbl);
      }
      if (clickTimer) clearTimeout(clickTimer);
      clickTimer = setTimeout(function () { checkAndBroadcastContextChange(false); }, 180);
    }
  }

  function onDocSelectChange(ev) {
    if (global.__dnNovaStreaming) return;
    var el = ev.target;
    if (!el || el.tagName !== 'SELECT' || (el.closest && el.closest('#novaAiPanel'))) return;
    var optTxt = el.selectedOptions && el.selectedOptions[0] ? el.selectedOptions[0].textContent.trim() : '';
    if (optTxt && optTxt.length <= 48 && !/password|pin|card/i.test(el.name || '')) {
      pushUiAction('Selected -> ' + optTxt);
      if (clickTimer) clearTimeout(clickTimer);
      clickTimer = setTimeout(function () { checkAndBroadcastContextChange(false); }, 160);
    }
  }

  function onRouteChange() {
    if (obsTimer) clearTimeout(obsTimer);
    obsTimer = setTimeout(function () { checkAndBroadcastContextChange(true); }, 120);
  }

  doc.addEventListener('click', onDocClick, true);
  doc.addEventListener('change', onDocSelectChange, true);
  global.addEventListener('popstate', onRouteChange);
  global.addEventListener('hashchange', onRouteChange);
  global.addEventListener('pagehide', disconnectPortalObserver);

  if (typeof global.MutationObserver === 'function') {
    var attachObserver = function () {
      // Strictly observe React app #root only — NEVER attach subtree observer to document.body (avoids all NOVA widget/robot/SSE DOM churn)
      var rootEl = doc.getElementById('root');
      if (!rootEl || activeObserver) return;
      activeObserver = new MutationObserver(function (muts) {
        if (global.__dnNovaStreaming || doc.hidden || isBroadcasting) return;
        var relevant = false;
        for (var i = 0; i < muts.length; i++) {
          var t = muts[i].target;
          var el = t && t.nodeType === 1 ? t : (t ? t.parentElement : null);
          if (!el) continue;
          if (el.closest('#novaAiPanel') || el.closest('#nova-launcher-root') || el.closest('#novaAdminRoot') || el.closest('.ds-nova-tour-tooltip') || el.closest('.nova-robot-stage')) {
            continue;
          }
          relevant = true;
          break;
        }
        if (!relevant) return;
        if (obsTimer) clearTimeout(obsTimer);
        obsTimer = setTimeout(function () { checkAndBroadcastContextChange(false); }, 350);
      });
      activeObserver.observe(rootEl, { childList: true, subtree: true });
    };
    if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', attachObserver);
    else attachObserver();
  }

  // Clear server HttpOnly session cookie cleanly if portal logs out / clears user storage
  global.addEventListener('storage', function (e) {
    if (e.key === 'digitalsnova_auth_user' && !e.newValue) {
      try { localStorage.removeItem('dn_nova_auth_token'); } catch (_) {}
      fetch('/api/nova-ai.php?action=logout', { method: 'POST' }).catch(function () {});
    }
  });

  // 2. Reusable Interactive Guided-Tour Engine with Verified Completion Detection
  var activeTourEl = null;
  var spotlightTarget = null;
  var completionCleanup = null;

  function clearTour() {
    if (completionCleanup) {
      try { completionCleanup(); } catch (_) {}
      completionCleanup = null;
    }
    if (spotlightTarget) {
      spotlightTarget.classList.remove('ds-nova-tour-spotlight');
      spotlightTarget = null;
    }
    if (activeTourEl) {
      activeTourEl.remove();
      activeTourEl = null;
    }
  }

  function findPortalTargetButton(patternStr) {
    if (!patternStr) return null;
    var rx = new RegExp(patternStr, 'i');
    var candidates = doc.querySelectorAll('button, a, [role="tab"], select, input');
    for (var i = 0; i < candidates.length; i++) {
      var el = candidates[i];
      if (el.closest('#novaAiPanel') || el.closest('#nova-launcher-root') || el.closest('.ds-nova-tour-tooltip')) continue;
      if (el.type === 'password') continue;
      var txt = (el.getAttribute('title') || el.getAttribute('placeholder') || el.textContent || '').trim();
      if (txt && rx.test(txt) && el.offsetParent !== null) {
        return el;
      }
    }
    return null;
  }

  function runNovaGuidedTour(tour) {
    if (!tour) return;
    clearTour();

    var rawSteps = Array.isArray(tour.steps) && tour.steps.length ? tour.steps : ['Open the highlighted module to begin.'];
    var stepIdx = 0;
    var verifiedFlags = {};

    var box = doc.createElement('aside');
    box.className = 'ds-nova-tour-tooltip';
    box.setAttribute('aria-label', 'NOVA Interactive Guided Tour');
    doc.body.appendChild(box);
    activeTourEl = box;

    function highlightStepControl() {
      if (completionCleanup) { try { completionCleanup(); } catch (_) {} completionCleanup = null; }
      if (spotlightTarget) { spotlightTarget.classList.remove('ds-nova-tour-spotlight'); spotlightTarget = null; }

      var cur = rawSteps[stepIdx];
      var matchExpr = (cur && typeof cur === 'object' && cur.targetMatch) ? cur.targetMatch : tour.targetMatch;
      var targetEl = findPortalTargetButton(matchExpr);
      if (targetEl) {
        setTimeout(function () {
          try { targetEl.scrollIntoView({ behavior: 'smooth', block: 'center' }); } catch (_) {}
          targetEl.classList.add('ds-nova-tour-spotlight');
          spotlightTarget = targetEl;
        }, 120);

        var evName = targetEl.tagName === 'SELECT' || targetEl.tagName === 'INPUT' ? 'change' : 'click';
        var onVerified = function () {
          verifiedFlags[stepIdx] = true;
          pushUiAction('Completed Guided Step ' + (stepIdx + 1));
          setTimeout(function () {
            checkAndBroadcastContextChange(true);
            if (!activeTourEl) return;
            if (stepIdx < rawSteps.length - 1) { stepIdx++; drawStep(); }
            else { drawStep(); }
          }, 260);
        };
        targetEl.addEventListener(evName, onVerified, { once: true });
        completionCleanup = function () {
          try { targetEl.removeEventListener(evName, onVerified); } catch (_) {}
        };
      }
    }

    function drawStep() {
      var cur = rawSteps[stepIdx];
      var stepText = (cur && typeof cur === 'object') ? String(cur.text || cur.instruction || '') : String(cur);
      var isDone = Boolean(verifiedFlags[stepIdx]);
      box.innerHTML =
        '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:6px;">' +
          '<span style="font-size:10px;font-weight:800;color:#818CF8;text-transform:uppercase;letter-spacing:0.06em;">NOVA Guided Tour &bull; Step ' + (stepIdx + 1) + ' of ' + rawSteps.length + '</span>' +
          '<button type="button" id="dsTourCloseBtn" style="background:transparent;border:none;color:#94A3B8;font-size:16px;cursor:pointer;line-height:1;">&times;</button>' +
        '</div>' +
        '<div style="font-weight:800;font-size:13.5px;margin-bottom:6px;color:#FFFFFF;">' + String(tour.title || 'Workflow Guide').replace(/</g, '&lt;') + '</div>' +
        '<p style="margin:0 0 10px;color:#E2E8F0;line-height:1.5;">' + stepText.replace(/</g, '&lt;') + '</p>' +
        (isDone ? '<div style="margin-bottom:10px;padding:4px 8px;border-radius:8px;background:rgba(16,185,129,0.2);color:#6EE7B7;font-size:11px;font-weight:800;">&#10003; Verified action completed on screen</div>' : '') +
        '<div style="display:flex;justify-content:space-between;gap:8px;">' +
          '<button type="button" id="dsTourPrevBtn" class="nova-action-pill" ' + (stepIdx === 0 ? 'disabled style="opacity:0.45;"' : '') + '>&larr; Back</button>' +
          '<button type="button" id="dsTourNextBtn" class="nova-send-btn" style="height:32px;">' + (stepIdx >= rawSteps.length - 1 ? 'Finish Tour' : 'Next Step &rarr;') + '</button>' +
        '</div>';

      doc.getElementById('dsTourCloseBtn').onclick = clearTour;
      doc.getElementById('dsTourPrevBtn').onclick = function () {
        if (stepIdx > 0) { stepIdx--; drawStep(); }
      };
      doc.getElementById('dsTourNextBtn').onclick = function () {
        if (stepIdx < rawSteps.length - 1) { stepIdx++; drawStep(); }
        else clearTour();
      };
      highlightStepControl();
    }

    drawStep();
  }

  global.dsRunNovaGuidedTour = runNovaGuidedTour;

  // ============================================================================
  // SHOPIFY SIDEKICK-INSPIRED CLIENT ACTION DISPATCHER & VERIFICATION ENGINE
  // ============================================================================
  var executedIdempotencyKeys = {};

  function resolveActionAuditEndpoint() {
    var pathStr = String((global.location && global.location.pathname) || '/');
    return pathStr.indexOf('/portal') === 0 ? '/portal/api/nova-ai.php?action=audit_action' : '/api/nova-ai.php?action=audit_action';
  }

  function logActionAuditToBackend(actionReq, status, verification) {
    try {
      var tok = '';
      try { tok = localStorage.getItem('dn_nova_auth_token') || ''; } catch (_) {}
      var hdrs = { 'Content-Type': 'application/json' };
      if (tok) hdrs.Authorization = 'Bearer ' + tok;
      global.fetch(resolveActionAuditEndpoint(), {
        method: 'POST',
        headers: hdrs,
        keepalive: true,
        body: JSON.stringify({
          actionId: actionReq && actionReq.actionId ? actionReq.actionId : 'unknown',
          status: status || 'executed',
          riskLevel: actionReq && actionReq.riskLevel ? actionReq.riskLevel : 'low',
          idempotencyKey: actionReq && actionReq.idempotencyKey ? actionReq.idempotencyKey : '',
          currentPage: (global.location && (global.location.pathname + global.location.search)) || '/portal/',
          verification: verification || null
        })
      }).catch(function () {});
    } catch (_) {}
  }

  function waitForBridgePart(partKey, timeoutMs) {
    return new Promise(function (resolve) {
      var br = global.__dnPortalBridge;
      if (br && br[partKey]) return resolve(br[partKey]);
      var done = false;
      var finish = function (val) {
        if (done) return;
        done = true;
        global.removeEventListener('dn-nova-bridge-updated', onUpd);
        clearTimeout(tm);
        resolve(val);
      };
      var onUpd = function () {
        var b2 = global.__dnPortalBridge;
        if (b2 && b2[partKey]) finish(b2[partKey]);
      };
      global.addEventListener('dn-nova-bridge-updated', onUpd);
      var tm = setTimeout(function () {
        var b2 = global.__dnPortalBridge;
        finish(b2 && b2[partKey] ? b2[partKey] : null);
      }, timeoutMs || 1400);
    });
  }

  function waitTick(ms) {
    return new Promise(function (r) { setTimeout(r, ms || 70); });
  }

  async function executeSingleRegistryAction(step, opts) {
    var actionId = String((step && step.actionId) || '');
    var params = (step && step.params && typeof step.params === 'object') ? step.params : {};
    var bridge = global.__dnPortalBridge || {};
    var nav = bridge.nav;

    // Public Website Navigation
    if (actionId === 'public.navigate_page') {
      var targetPath = String(params.path || '/services');
      var whitelist = ['/', '/services', '/pricing', '/portfolio', '/quote', '/contact', '/cloud-pos-saas', '/restaurants', '/clinics', '/pharmacy', '/retail', '/service-seo', '/service-web-development', '/service-ecommerce', '/service-google-ads', '/service-meta-ads', '/service-ai-automation', '/nova-ai', '/nova-ai/studio/'];
      if (whitelist.indexOf(targetPath) === -1) {
        return { ok: false, code: 'INVALID_ROUTE', error: 'Requested route is not in verified public whitelist.' };
      }
      if ((global.location.pathname || '/') !== targetPath) {
        global.location.href = targetPath;
      }
      return { ok: true, verified: true, summary: 'Navigated to ' + targetPath };
    }

    if (!nav) {
      return { ok: false, code: 'BRIDGE_UNAVAILABLE', error: 'Portal application is not currently active or still loading.' };
    }

    // Unsaved POS Cart Protection when navigating away from POS Counter (STAFF)
    var curNav = nav.getState ? nav.getState() : {};
    var posSt = bridge.pos && bridge.pos.getState ? bridge.pos.getState() : null;
    var leavesPos = (actionId.indexOf('nav.open_') === 0 && actionId !== 'nav.open_pos_counter' && actionId !== 'nav.open_recent_sales' && actionId !== 'nav.open_stock_entry' && actionId !== 'nav.open_patients_ledger') || actionId === 'admin.filter_sales_report';
    if (leavesPos && posSt && posSt.cartCount > 0 && !(opts && opts.ignoreUnsavedCart)) {
      return {
        ok: false,
        needsUnsavedCartConfirm: true,
        cartCount: posSt.cartCount,
        code: 'UNSAVED_CART',
        error: 'You have ' + posSt.cartCount + ' item(s) in your active POS cart. Confirm navigation anyway so you do not lose an unfinished order.'
      };
    }

    // Map Admin / Staff Navigation
    if (actionId === 'nav.open_pos_counter') {
      var r1 = nav.navigate({ role: 'STAFF', posSubTab: 'POS' });
      if (!r1.ok) return r1;
      await waitForBridgePart('pos', 1400);
      await waitTick(70);
      var v1 = nav.getState();
      if (v1.activeRole !== 'STAFF' || v1.posSubTab !== 'POS') {
        nav.navigate({ role: 'STAFF', posSubTab: 'POS' });
        await waitTick(90);
        v1 = nav.getState();
      }
      var okPos = v1.activeRole === 'STAFF' && v1.posSubTab === 'POS';
      return { ok: okPos, verified: okPos, expectedState: 'STAFF / POS', actualState: v1.activeRole + ' / ' + v1.posSubTab, error: okPos ? null : 'POS Counter did not mount as active screen.', summary: okPos ? 'Opened POS Counter' : 'Could not verify POS Counter open' };
    }
    if (actionId === 'nav.open_recent_sales' || actionId === 'nav.open_stock_entry' || actionId === 'nav.open_patients_ledger') {
      var subMap = { 'nav.open_recent_sales': 'RECENT_SALES', 'nav.open_stock_entry': 'STOCK_ENTRY', 'nav.open_patients_ledger': 'PATIENTS_LEDGER' };
      var expTab = subMap[actionId];
      var r2 = nav.navigate({ role: 'STAFF', posSubTab: expTab });
      if (!r2.ok) return r2;
      await waitForBridgePart('pos', 1400);
      await waitTick(70);
      var v2 = nav.getState();
      var okSub = v2.activeRole === 'STAFF' && v2.posSubTab === expTab;
      return { ok: okSub, verified: okSub, expectedState: 'STAFF / ' + expTab, actualState: v2.activeRole + ' / ' + v2.posSubTab, summary: 'Opened ' + expTab };
    }
    if (actionId === 'nav.open_admin_panel' || actionId === 'nav.open_admin_reports' || actionId === 'nav.open_inventory_control' || actionId === 'nav.open_treatment_catalog' || actionId === 'nav.open_staff_management' || actionId === 'nav.open_subscription_billing' || actionId === 'nav.open_audit_logs') {
      var rawSec = String(params.section || 'APPROVALS_AND_REPORTS').toUpperCase();
      var secAlias = { OVERVIEW: 'APPROVALS_AND_REPORTS', REPORTS: 'APPROVALS_AND_REPORTS', APPROVALS: 'APPROVALS_AND_REPORTS', STOCK: 'INVENTORY', MENU: 'INVENTORY', AUDIT: 'AUDIT_SMS', LOGS: 'AUDIT_SMS', BILLING: 'SUBSCRIPTION' };
      var normSec = secAlias[rawSec] || rawSec;
      var secMap = {
        'nav.open_admin_panel': normSec,
        'nav.open_admin_reports': 'APPROVALS_AND_REPORTS',
        'nav.open_inventory_control': 'INVENTORY',
        'nav.open_treatment_catalog': 'TREATMENT_CATALOG',
        'nav.open_staff_management': 'STAFF',
        'nav.open_subscription_billing': 'SUBSCRIPTION',
        'nav.open_audit_logs': 'AUDIT_SMS'
      };
      var secTarget = secMap[actionId] || 'APPROVALS_AND_REPORTS';
      var r3 = nav.navigate({ role: 'CLINIC_ADMIN', clinicSection: secTarget });
      if (!r3.ok) return r3;
      await waitForBridgePart('admin', 1400);
      await waitTick(80);
      var v3 = nav.getState();
      // Safe recovery retry if Admin role transition lagged on mount
      if (v3.activeRole !== 'CLINIC_ADMIN' || v3.clinicSection !== secTarget) {
        nav.navigate({ role: 'CLINIC_ADMIN', clinicSection: secTarget });
        await waitForBridgePart('admin', 1000);
        await waitTick(90);
        v3 = nav.getState();
      }
      var admMounted = bridge.admin && bridge.admin.getState ? bridge.admin.getState() : null;
      var okAdm = Boolean(v3.activeRole === 'CLINIC_ADMIN' && admMounted && admMounted.section === secTarget);
      return {
        ok: okAdm,
        verified: okAdm,
        expectedState: 'CLINIC_ADMIN / ' + secTarget,
        actualState: v3.activeRole + ' / ' + ((admMounted && admMounted.section) || v3.clinicSection || 'UNKNOWN'),
        error: okAdm ? null : 'Admin Panel destination could not be verified (currently on ' + v3.activeRole + ').',
        summary: okAdm ? ('Opened Admin Panel (' + secTarget + ')') : 'Failed to verify Admin Panel open'
      };
    }
    if (actionId === 'nav.open_saas_management' || actionId.indexOf('sa_saas.') === 0) {
      var targetFromAction = {
        'sa_saas.create_customer': 'create-customer',
        'sa_saas.grant_complimentary_access': 'complimentary',
        'sa_saas.generate_license_or_voucher': (params.module === 'coupons' ? 'coupons' : 'licenses'),
        'sa_saas.start_website_research': 'assistants',
        'sa_saas.generate_install_code': 'installations'
      }[actionId];
      var saasMod = String(targetFromAction || params.module || 'overview').toLowerCase();
      var validMods = ['overview', 'customers', 'create-customer', 'licenses', 'coupons', 'complimentary', 'support-access', 'subscriptions', 'purchases', 'transactions', 'invoices', 'revenue', 'assistants', 'installations', 'usage-costs', 'plans', 'manual-payments', 'notifications', 'support', 'security', 'expenses'];
      if (validMods.indexOf(saasMod) === -1) saasMod = 'overview';
      var rSaasNav = nav.navigate({ role: 'SUPER_ADMIN', superAdminTab: 'NOVA_SAAS', saasModule: saasMod, filter: params.filter || '' });
      if (!rSaasNav.ok) return rSaasNav;
      await waitTick(90);
      try { global.dispatchEvent(new CustomEvent('dn-saas-navigate', { detail: { module: saasMod, subpage: saasMod, filter: params.filter || '' } })); } catch (_) {}
      await waitTick(110);
      var saasMounted = Boolean(doc.getElementById('dn-nova-saas-superadmin-mount') || doc.querySelector('[data-enterprise-superadmin="true"]'));
      var okSaas = nav.getState().activeRole === 'SUPER_ADMIN' && saasMounted;
      return {
        ok: okSaas,
        verified: okSaas,
        expectedState: 'SUPER_ADMIN / nova-saas / ' + saasMod,
        actualState: nav.getState().activeRole + (saasMounted ? ' / mounted (' + saasMod + ')' : ' / unmounted'),
        summary: okSaas ? ('Opened Platform Owner workspace (' + saasMod + ')') : 'Could not verify Platform Owner workspace mount'
      };
    }
    if (actionId === 'nav.open_super_admin_section') {
      var sVal = String(params.section || 'overview').trim().toLowerCase().replace(/[\s_]+/g, '-');
      var novaList = ['overview', 'configuration', 'knowledge', 'knowledge-base', 'conversations', 'playground', 'registry', 'action-registry', 'universal-action-registry', 'analytics', 'portals', 'security', 'nova-overview', 'nova-registry', 'nova-analytics', 'nova-playground', 'nova-configuration', 'nova-knowledge-base'];
      var isNova = novaList.indexOf(sVal) >= 0;
      var mappedEnt = {
        all: 'overview', overview: 'overview', 'platform-overview': 'overview',
        stores: 'pos-all', businesses: 'pos-all', 'pos-all': 'pos-all', 'all-businesses': 'pos-all',
        restaurant: 'pos-restaurant', 'pos-restaurant': 'pos-restaurant',
        clinic: 'pos-clinic', 'pos-clinic': 'pos-clinic',
        pharmacy: 'pos-pharmacy', 'pos-pharmacy': 'pos-pharmacy',
        retail: 'pos-retail', 'pos-retail': 'pos-retail',
        pricing: 'pos-pricing', 'pos-pricing': 'pos-pricing', 'software-pricing': 'pos-pricing',
        gateway: 'finance-gateway', 'finance-gateway': 'finance-gateway',
        licenses: 'pos-licenses', keys: 'pos-licenses', 'pos-licenses': 'pos-licenses',
        preview: 'software-preview', 'software-preview': 'software-preview', 'preview-workspace': 'software-preview',
        expenses: 'finance-expenses', 'finance-expenses': 'finance-expenses',
        cron: 'platform-webhooks-cron', webhooks: 'platform-webhooks-cron', 'platform-webhooks-cron': 'platform-webhooks-cron',
        notifications: 'platform-support-notifications', support: 'platform-support-notifications', 'platform-support-notifications': 'platform-support-notifications',
        settings: 'platform-settings', 'system-settings': 'platform-settings', 'platform-settings': 'platform-settings',
        security: 'platform-security-audit', 'audit-logs': 'platform-security-audit', 'platform-security-audit': 'platform-security-audit',
        configuration: 'nova-configuration', 'nova-configuration': 'nova-configuration',
        knowledge: 'nova-knowledge-base', 'knowledge-base': 'nova-knowledge-base', 'nova-knowledge-base': 'nova-knowledge-base',
        playground: 'nova-playground', 'nova-playground': 'nova-playground',
        registry: 'nova-registry', 'action-registry': 'nova-registry', 'universal-action-registry': 'nova-registry', 'nova-registry': 'nova-registry',
        analytics: 'nova-analytics', 'nova-analytics': 'nova-analytics',
        conversations: 'nova-analytics', portals: 'nova-analytics', 'nova-ai': 'nova-overview', 'nova-overview': 'nova-overview'
      }[sVal] || 'overview';
      var saTab = mappedEnt === 'pos-all' ? 'STORES' : (mappedEnt === 'pos-pricing' ? 'PRICING' : (mappedEnt === 'finance-gateway' ? 'GATEWAY' : (mappedEnt === 'pos-licenses' ? 'KEYS' : (mappedEnt === 'platform-webhooks-cron' ? 'CRON' : (mappedEnt === 'software-preview' ? 'PREVIEW' : 'ALL')))));
      var rSa = nav.navigate(isNova ? { role: 'SUPER_ADMIN', novaSubpage: sVal, enterprisePage: mappedEnt } : { role: 'SUPER_ADMIN', superAdminTab: saTab, enterprisePage: mappedEnt });
      if (!rSa.ok) return rSa;
      try { global.dispatchEvent(new CustomEvent('dn-ent-navigate', { detail: { pageId: mappedEnt } })); } catch (_) {}
      await waitTick(80);
      var okSa = nav.getState().activeRole === 'SUPER_ADMIN';
      return { ok: okSa, verified: okSa, expectedState: 'SUPER_ADMIN / ' + mappedEnt, actualState: nav.getState().activeRole + ' / ' + (nav.getState().superAdminPage || mappedEnt), summary: 'Opened Super Admin: ' + mappedEnt };
    }
    if (actionId === 'workspace.switch_branch') {
      var rBr = nav.navigate({ branchId: params.branchQuery || 'ALL' });
      if (!rBr.ok) return rBr;
      await waitTick(60);
      return { ok: true, verified: true, summary: 'Switched branch filter' };
    }
    if (actionId === 'workspace.export_csv') {
      var rExNav = nav.navigate({ role: 'CLINIC_ADMIN', clinicSection: 'APPROVALS_AND_REPORTS' });
      if (!rExNav.ok) return rExNav;
      var admExp = await waitForBridgePart('admin', 1400);
      if (!admExp || !admExp.exportCsv) return { ok: false, error: 'Admin CSV export handler unavailable.' };
      var exRes = admExp.exportCsv(params);
      await waitTick(60);
      return { ok: Boolean(exRes.ok), verified: Boolean(exRes.ok), error: exRes.error, summary: 'Exported ' + (exRes.exportType || 'sales') + ' CSV report' };
    }

    // Admin Report Filters & Product Modal / Create
    if (actionId === 'admin.filter_sales_report' || actionId === 'admin.prepare_new_product_form' || actionId === 'admin.create_product') {
      if (actionId === 'admin.prepare_new_product_form' && !curNav.canViewClinicAdmin) {
        var rpStaff = nav.navigate({ role: 'STAFF', posSubTab: 'STOCK_ENTRY' });
        if (!rpStaff.ok) return rpStaff;
        var posBr = await waitForBridgePart('pos', 1400);
        if (!posBr) return { ok: false, error: 'POS Stock Entry bridge unavailable.' };
        var resSt = posBr.openStockEntry({ prefill: params });
        await waitTick(60);
        return Object.assign({}, resSt, { verified: true, summary: 'Opened POS Quick Stock Entry form' });
      }
      var rAdm = nav.navigate({ role: 'CLINIC_ADMIN', clinicSection: actionId === 'admin.filter_sales_report' ? 'APPROVALS_AND_REPORTS' : 'INVENTORY' });
      if (!rAdm.ok) return rAdm;
      var admBr = await waitForBridgePart('admin', 1400);
      if (!admBr) return { ok: false, error: 'Admin panel bridge did not mount in time.' };
      if (actionId === 'admin.filter_sales_report') {
        var fRes = admBr.applyReportFilter(params);
        await waitTick(60);
        var aSt = admBr.getState();
        return { ok: Boolean(fRes.ok && aSt.section === 'APPROVALS_AND_REPORTS'), verified: aSt.reportDateFilter === (params.datePreset || 'TODAY'), summary: 'Opened Financial Reports (' + (params.datePreset || 'TODAY') + ')' };
      }
      if (actionId === 'admin.prepare_new_product_form') {
        var pmRes = admBr.openAddProductModal({ prefill: params });
        await waitTick(60);
        return { ok: Boolean(pmRes.ok && admBr.getState().productModalOpen), verified: Boolean(admBr.getState().productModalOpen), summary: 'Opened Add Product / Menu Dish modal' };
      }
      if (actionId === 'admin.create_product') {
        var cpRes = await admBr.createProductRecord(params);
        await waitTick(80);
        return { ok: Boolean(cpRes.ok), verified: Boolean(cpRes.ok), error: cpRes.error, summary: cpRes.ok ? ('Saved product "' + params.name + '"') : cpRes.error };
      }
    }

    // POS Counter & Restaurant Operations (auto-switch to STAFF POS if currently in Admin!)
    if (curNav.activeRole !== 'STAFF') {
      var rSw = nav.navigate({ role: 'STAFF', posSubTab: 'POS' });
      if (!rSw.ok) return rSw;
    }
    var pos = await waitForBridgePart('pos', 1400);
    if (!pos) return { ok: false, error: 'POS Counter workspace could not be mounted.' };

    if (actionId === 'pos.restaurant.select_table_or_mode') {
      var rt = pos.selectTable(params.table || 'T1');
      await waitTick(60);
      var p1 = pos.getState();
      return { ok: Boolean(rt.ok && p1.selectedTable === rt.selectedTable), verified: p1.selectedTable === rt.selectedTable, error: rt.error, summary: rt.ok ? ('Selected ' + rt.selectedTable) : rt.error };
    }
    if (actionId === 'pos.restaurant.assign_waiter') {
      var rw = pos.assignWaiter(params.waiter || 'Waiter Ali');
      await waitTick(60);
      var p2 = pos.getState();
      return { ok: Boolean(rw.ok && p2.waiter === rw.waiter), verified: p2.waiter === rw.waiter, error: rw.error, summary: rw.ok ? ('Assigned ' + rw.waiter) : rw.error };
    }
    if (actionId === 'pos.search_items') {
      var rs = pos.searchItems(params);
      await waitTick(60);
      return { ok: Boolean(rs.ok), verified: true, summary: 'Filtered items (' + (rs.matchCount || 0) + ' matches)' };
    }
    if (actionId === 'pos.cart.add_item') {
      var beforeCnt = pos.getState().cartCount;
      var ra = pos.addItemToCart(params);
      if (ra && ra.needsClarification) return ra;
      await waitTick(70);
      var after = pos.getState();
      return { ok: Boolean(ra.ok), verified: Boolean(ra.ok && (after.cartCount > beforeCnt || after.cartItems.some(function (x) { return x.qty >= ra.newQty; }))), error: ra.error, lastTargetItem: ra.item && ra.item.name, summary: ra.ok ? ('Added ' + ra.qtyAdded + 'x ' + ra.item.name + ' (Rs. ' + ra.item.unitPrice + ')') : ra.error, cartSummary: { count: after.cartCount, total: after.cartTotal } };
    }
    if (actionId === 'pos.cart.update_item_qty') {
      var am = getActionMemorySnapshot();
      var ru = pos.updateCartItemQty(Object.assign({ lastTargetName: am.lastTargetItem || '' }, params));
      if (ru && ru.needsClarification) return ru;
      await waitTick(60);
      return { ok: Boolean(ru.ok), verified: Boolean(ru.ok), error: ru.error, lastTargetItem: ru.item, summary: ru.ok ? ('Updated ' + ru.item + ' qty -> ' + ru.newQty) : ru.error };
    }
    if (actionId === 'pos.cart.remove_item') {
      var rr = pos.removeCartItem(params);
      await waitTick(60);
      return { ok: Boolean(rr.ok), verified: Boolean(rr.ok), error: rr.error, summary: rr.ok ? ('Removed ' + rr.removed + ' from cart') : rr.error };
    }
    if (actionId === 'pos.cart.view_summary') {
      pos.setSubTab('POS');
      await waitTick(50);
      var pView = pos.getState();
      return { ok: true, verified: true, summary: pView.cartCount + ' item(s) • Subtotal Rs. ' + pView.cartTotal.toLocaleString() };
    }
    if (actionId === 'pos.cart.clear_draft') {
      var rc = pos.clearCart();
      await waitTick(60);
      return { ok: pos.getState().cartCount === 0, verified: pos.getState().cartCount === 0, summary: 'Cleared ' + (rc.clearedCount || 0) + ' cart item(s)' };
    }
    if (actionId === 'pos.restaurant.prepare_kot') {
      var rk = pos.prepareKot(params);
      await waitTick(60);
      return { ok: Boolean(rk.ok && pos.getState().showKotModal), verified: pos.getState().showKotModal, error: rk.error, summary: rk.ok ? ('Opened Fire KOT modal for ' + rk.table + ' (' + rk.itemCount + ' items)') : rk.error };
    }
    if (actionId === 'pos.hold_current_bill') {
      var rh = pos.holdBill(params);
      await waitTick(70);
      return { ok: Boolean(rh.ok), verified: Boolean(rh.ok), error: rh.error, summary: rh.parkedModalOpen ? 'Opened Parked Bills list' : 'Held / Parked current bill (F6)' };
    }
    if (actionId === 'pos.open_existing_order') {
      var ro = pos.openExistingOrder(params);
      await waitTick(60);
      return { ok: Boolean(ro.ok), verified: true, summary: ro.invoiceNumber ? ('Opened invoice #' + ro.invoiceNumber) : 'Opened Completed Bills list' };
    }
    if (actionId === 'pos.prepare_customer_bill') {
      var rb = pos.prepareBill(params);
      await waitTick(60);
      return { ok: Boolean(rb.ok), verified: Boolean(rb.ok), error: rb.error, summary: rb.ok ? ('Prepared bill summary (' + rb.paymentMethod + ', Rs. ' + Number(rb.subtotal || 0).toLocaleString() + ')') : rb.error };
    }
    if (actionId === 'pos.checkout_bill') {
      var rchk = await pos.commitCheckout(params);
      await waitTick(80);
      return { ok: Boolean(rchk.ok), verified: Boolean(rchk.ok), error: rchk.error, summary: rchk.ok ? 'Invoice checked out & receipt triggered' : rchk.error };
    }
    if (actionId === 'pos.open_new_customer_modal') {
      var rnc = pos.openNewCustomerModal(params);
      await waitTick(60);
      return { ok: Boolean(rnc.ok && pos.getState().showNewPatientModal), verified: pos.getState().showNewPatientModal, summary: 'Opened New Customer / Patient (F4) modal' };
    }
    if (actionId === 'pos.prepare_shift_modal') {
      var rsh = pos.prepareShiftModal(params);
      await waitTick(60);
      return { ok: Boolean(rsh.ok), verified: Boolean(rsh.ok), error: rsh.error, summary: rsh.ok ? ('Opened ' + rsh.modal + ' dialog') : rsh.error };
    }

    return { ok: false, code: 'UNHANDLED_ACTION', error: 'Action handler not mapped on client: ' + actionId };
  }

  async function executeNovaAction(actionReq, opts) {
    if (!actionReq || !actionReq.actionId) return { ok: false, error: 'Missing action request.' };
    var idem = String(actionReq.idempotencyKey || '');
    if (idem && !actionReq.idempotent && executedIdempotencyKeys[idem]) {
      return { ok: true, deduplicated: true, verified: true, summary: actionReq.title + ' already executed.' };
    }
    if (actionReq.requiresConfirmation && !(opts && opts.userConfirmed)) {
      return { ok: false, requiresConfirmation: true, error: 'Explicit user confirmation required before executing this action.' };
    }

    try {
      var execT0 = Date.now();
      var steps = actionReq.actionId === 'composite.workflow' && Array.isArray(actionReq.steps)
        ? actionReq.steps
        : [{ actionId: actionReq.actionId, params: actionReq.params || {} }];

      var stepResults = [];
      for (var i = 0; i < steps.length; i++) {
        var res = await executeSingleRegistryAction(steps[i], opts);
        if (!res.ok) {
          res.executionLatencyMs = Date.now() - execT0;
          recordActionMemoryOutcome(actionReq, res);
          logActionAuditToBackend(actionReq, res.needsUnsavedCartConfirm ? 'awaiting_unsaved_confirm' : (res.needsClarification ? 'clarify_halt' : 'failed'), res);
          return res;
        }
        stepResults.push(res);
      }

      if (idem) executedIdempotencyKeys[idem] = true;
      var lastStep = stepResults[stepResults.length - 1] || {};
      var combined = {
        ok: true,
        verified: stepResults.every(function (x) { return x.verified !== false; }),
        summary: stepResults.map(function (x) { return x.summary; }).filter(Boolean).join(' • '),
        expectedState: lastStep.expectedState || null,
        actualState: lastStep.actualState || null,
        lastTargetItem: lastStep.lastTargetItem || null,
        executionLatencyMs: Date.now() - execT0,
        steps: stepResults
      };
      recordActionMemoryOutcome(actionReq, combined);
      logActionAuditToBackend(actionReq, 'executed', combined);
      setTimeout(function () { checkAndBroadcastContextChange(true); }, 90);
      return combined;
    } catch (err) {
      var failRes = { ok: false, error: (err && err.message) || 'Action execution failed.' };
      recordActionMemoryOutcome(actionReq, failRes);
      logActionAuditToBackend(actionReq, 'failed', failRes);
      return failRes;
    }
  }

  global.dsExecuteNovaAction = executeNovaAction;
  global.dsLogNovaActionAudit = logActionAuditToBackend;
})(window, document);
