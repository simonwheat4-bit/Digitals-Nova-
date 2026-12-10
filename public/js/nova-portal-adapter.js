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

  // 1b. Live Portal Context Reader (reads actual workspace/module/submodule/branch/PWA state)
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

  function getLivePortalContext() {
    var pathStr = String((global.location && global.location.pathname) || '/');
    var searchStr = String((global.location && global.location.search) || '');
    var isPwa = isStandalonePwaRuntime();
    var pLow = pathStr.toLowerCase();
    var isPortalPath = pLow.indexOf('/portal') === 0 || pLow.indexOf('/super-admin') === 0 || pLow.indexOf('/admin') === 0 || /[?&](store|sector)=/i.test(searchStr);

    if (!isPortalPath && !isPwa) {
      return { isPortal: false, isPwa: false, surface: 'public_website' };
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

    var roleTxt = activeRoleBtn ? activeRoleBtn.textContent.trim() : '';
    var subTxt = activeSubBtn ? activeSubBtn.textContent.trim() : '';
    var trailTxt = headerTrailEl ? headerTrailEl.textContent.trim() : '';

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
    try { if (subHint) branchId = localStorage.getItem('digitalsnova_active_branch_' + subHint) || ''; } catch (_) {}
    var hasToken = false;
    try { hasToken = Boolean(localStorage.getItem('dn_nova_auth_token')); } catch (_) {}

    return {
      isPortal: true,
      isPwa: isPwa,
      surface: 'portal',
      subdomainHint: subHint || null,
      tenantNameHint: (authUser && (authUser.tenantName || authUser.clinicName)) || (headerTitleEl ? headerTitleEl.textContent.trim() : null),
      verticalHint: vertical || (pLow.indexOf('super-admin') >= 0 ? 'SUPER_ADMIN' : ''),
      uiRoleHint: (authUser && authUser.role) || (uiModule === 'POS Counter' ? 'STAFF' : ''),
      currentModule: uiModule,
      currentSubModule: uiSubModule || null,
      branchHint: branchId || null,
      hasAuthUserStorage: Boolean(authUser),
      hasNovaToken: hasToken
    };
  }

  global.dsGetNovaPortalContext = getLivePortalContext;

  doc.addEventListener('click', function (ev) {
    if (ev.target && ev.target.closest && ev.target.closest('aside button, header button')) {
      setTimeout(function () {
        global.dispatchEvent(new CustomEvent('dn-nova-portal-context-changed', { detail: getLivePortalContext() }));
      }, 120);
    }
  });

  // Clear server HttpOnly session cookie cleanly if portal logs out / clears user storage
  global.addEventListener('storage', function (e) {
    if (e.key === 'digitalsnova_auth_user' && !e.newValue) {
      try { localStorage.removeItem('dn_nova_auth_token'); } catch (_) {}
      fetch('/api/nova-ai.php?action=logout', { method: 'POST' }).catch(function () {});
    }
  });

  // 2. Reusable Interactive Guided-Tour Engine across all Portals
  var activeTourEl = null;
  var spotlightTarget = null;

  function clearTour() {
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
    var candidates = doc.querySelectorAll('button, a, [role="tab"]');
    for (var i = 0; i < candidates.length; i++) {
      var el = candidates[i];
      if (el.closest('#novaAiPanel') || el.closest('#nova-launcher-root')) continue;
      var txt = (el.textContent || '').trim();
      if (txt && rx.test(txt) && el.offsetParent !== null) {
        return el;
      }
    }
    return null;
  }

  function runNovaGuidedTour(tour) {
    if (!tour) return;
    clearTour();

    // Try clicking matching navigation tab/button in active portal UI
    var targetBtn = findPortalTargetButton(tour.targetMatch);
    if (targetBtn) {
      try { targetBtn.click(); } catch (_) {}
      setTimeout(function () {
        targetBtn.scrollIntoView({ behavior: 'smooth', block: 'center' });
        targetBtn.classList.add('ds-nova-tour-spotlight');
        spotlightTarget = targetBtn;
      }, 150);
    }

    var steps = Array.isArray(tour.steps) && tour.steps.length ? tour.steps : ['Open the highlighted module to begin.'];
    var stepIdx = 0;

    var box = doc.createElement('aside');
    box.className = 'ds-nova-tour-tooltip';
    box.setAttribute('aria-label', 'NOVA Interactive Guided Tour');
    doc.body.appendChild(box);
    activeTourEl = box;

    function drawStep() {
      box.innerHTML =
        '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:6px;">' +
          '<span style="font-size:10px;font-weight:800;color:#818CF8;text-transform:uppercase;letter-spacing:0.06em;">NOVA Guided Tour &bull; Step ' + (stepIdx + 1) + ' of ' + steps.length + '</span>' +
          '<button type="button" id="dsTourCloseBtn" style="background:transparent;border:none;color:#94A3B8;font-size:16px;cursor:pointer;line-height:1;">&times;</button>' +
        '</div>' +
        '<div style="font-weight:800;font-size:13.5px;margin-bottom:6px;color:#FFFFFF;">' + String(tour.title || 'Workflow Guide').replace(/</g, '&lt;') + '</div>' +
        '<p style="margin:0 0 12px;color:#E2E8F0;line-height:1.5;">' + String(steps[stepIdx]).replace(/</g, '&lt;') + '</p>' +
        '<div style="display:flex;justify-content:space-between;gap:8px;">' +
          '<button type="button" id="dsTourPrevBtn" class="nova-action-pill" ' + (stepIdx === 0 ? 'disabled style="opacity:0.45;"' : '') + '>&larr; Back</button>' +
          '<button type="button" id="dsTourNextBtn" class="nova-send-btn" style="height:32px;">' + (stepIdx >= steps.length - 1 ? 'Finish Tour' : 'Next Step &rarr;') + '</button>' +
        '</div>';

      doc.getElementById('dsTourCloseBtn').onclick = clearTour;
      doc.getElementById('dsTourPrevBtn').onclick = function () {
        if (stepIdx > 0) { stepIdx--; drawStep(); }
      };
      doc.getElementById('dsTourNextBtn').onclick = function () {
        if (stepIdx < steps.length - 1) { stepIdx++; drawStep(); }
        else clearTour();
      };
    }

    drawStep();
  }

  global.dsRunNovaGuidedTour = runNovaGuidedTour;
})(window, document);
