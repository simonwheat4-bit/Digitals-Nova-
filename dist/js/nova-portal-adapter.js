/**
 * NOVA AI — Portal Integration Adapter & Reusable Guided-Tour Engine
 * Syncs verified login sessions across Clinics, Pharmacy, Restaurant, Retail & Super Admin portals.
 */
(function (global, doc) {
  'use strict';

  // 1. Capture signed novaToken returned from verified /api/sync.php?action=login responses
  if (typeof global.fetch === 'function' && !global.__dnNovaFetchWrapped) {
    var origFetch = global.fetch.bind(global);
    global.__dnNovaFetchWrapped = true;
    global.fetch = function (input, init) {
      var urlStr = typeof input === 'string' ? input : (input && input.url ? input.url : '');
      return origFetch(input, init).then(function (resp) {
        if (urlStr.indexOf('sync.php') >= 0 && urlStr.indexOf('action=login') >= 0 && resp.ok) {
          try {
            resp.clone().json().then(function (data) {
              if (data && data.success && data.novaToken) {
                localStorage.setItem('dn_nova_auth_token', data.novaToken);
                global.dispatchEvent(new CustomEvent('nova-auth-changed', { detail: data.user || {} }));
              }
            }).catch(function () {});
          } catch (_) {}
        }
        return resp;
      });
    };
  }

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
