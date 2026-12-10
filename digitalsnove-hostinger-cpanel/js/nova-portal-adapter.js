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

    var activeRoleBtn = doc.querySelector('aside button.bg-blue-600');
    var activeSubBtn = doc.querySelector('aside button.border-blue-500');
    var headerTrailEl = doc.querySelector('header .text-blue-600, header .dark\\:text-blue-400');
    var headerSectorBadge = doc.querySelector('header .rounded-full.font-extrabold');
    var headerTitleEl = doc.querySelector('header .font-extrabold.truncate, header .whitespace-nowrap');
    var subBadgeEl = doc.querySelector('aside .font-mono.font-extrabold');

    var roleTxt = activeRoleBtn ? activeRoleBtn.textContent.replace(/\s+/g, ' ').trim() : '';
    var subTxt = activeSubBtn ? activeSubBtn.textContent.replace(/\s+/g, ' ').trim() : '';
    var trailTxt = headerTrailEl ? headerTrailEl.textContent.replace(/\s+/g, ' ').trim() : '';

    var uiModule = 'Portal Workspace';
    if (/super\s*admin/i.test(roleTxt) || pLow.indexOf('super-admin') >= 0 || pLow === '/admin') {
      uiModule = 'Super Admin Control Center';
    } else if (/2\.\s*admin|admin\s*portal/i.test(roleTxt) || (headerTrailEl && trailTxt && trailTxt.indexOf('POS Counter') === -1 && /report|inventory|menu|treatment|staff|subscription|audit/i.test(trailTxt))) {
      uiModule = 'Store / Facility Admin';
    } else if (/3\.\s*cashier|pos/i.test(roleTxt) || /POS Counter/i.test(trailTxt)) {
      uiModule = 'POS Counter';
    } else if (!authUser) {
      uiModule = 'Login / Onboarding';
    }

    var uiSubModule = subTxt || trailTxt.replace(/^POS Counter\s*•\s*/i, '').trim() || '';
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

    // Safe operational workflow metadata (strictly non-PII bounded selector scan)
    var selectedTable = '';
    var assignedWaiter = '';
    var cartItemCount = 0;
    var shiftOpen = null;
    try {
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
    } catch (_) {}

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
    var resolvedTenant = (authUser && (authUser.tenantName || authUser.clinicName)) || (headerTitleEl ? headerTitleEl.textContent.trim() : null);
    var resolvedBranch = branchLabel || branchId || null;

    return {
      isPortal: true,
      isPwa: isPwa,
      platform: platform,
      surface: 'portal',
      route: fullRoute || '/portal/',
      currentPage: pathStr || '/portal/',
      subdomainHint: subHint || null,
      storeSubdomain: subHint || null,
      tenantNameHint: resolvedTenant,
      tenantName: resolvedTenant,
      verticalHint: resolvedVert,
      sector: resolvedVert,
      uiRoleHint: (authUser && authUser.role) || (uiModule === 'POS Counter' ? 'STAFF' : ''),
      currentModule: uiModule,
      module: uiModule,
      currentSubModule: uiSubModule || null,
      subModule: uiSubModule || null,
      selectedTab: selectedTab || null,
      branchHint: resolvedBranch,
      branch: resolvedBranch,
      subscriptionBadge: subBadgeEl ? subBadgeEl.textContent.trim().slice(0, 32) : null,
      activeWorkflow: activeWorkflow,
      workflowState: {
        selectedTable: selectedTable || null,
        assignedWaiter: assignedWaiter || null,
        cartItemCount: cartItemCount,
        shiftOpen: shiftOpen,
        openModalTitle: openModalTitle || null
      },
      availableFeatures: collectVisibleCapabilities(12),
      recentActions: recentUiActions.slice(-5),
      hasAuthUserStorage: Boolean(authUser),
      hasNovaToken: hasToken
    };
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
})(window, document);
