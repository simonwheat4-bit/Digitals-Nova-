/**
 * NOVA AI — Bespoke 3D Animated Robot Character Engine
 * Clean, lightweight, GPU-accelerated vector-3D mascot with 11 synced moods,
 * smooth spring levitation, mouse-tracking tilt, reduced-motion & mobile parity.
 */
(function (global) {
  'use strict';

  var VALID_MOODS = [
    'idle', 'blink', 'greeting', 'listening', 'thinking',
    'processing', 'speaking', 'happy', 'success', 'error', 'sleep'
  ];

  function createSvgMarkup(uid) {
    return (
      '<svg class="nova-robot-svg" viewBox="0 0 120 132" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
        '<defs>' +
          '<radialGradient id="novaGlow_' + uid + '" cx="50%" cy="50%" r="50%">' +
            '<stop offset="0%" stop-color="#6366F1" stop-opacity="0.54"/>' +
            '<stop offset="48%" stop-color="#7C3AED" stop-opacity="0.24"/>' +
            '<stop offset="78%" stop-color="#38BDF8" stop-opacity="0.10"/>' +
            '<stop offset="100%" stop-color="#4F46E5" stop-opacity="0"/>' +
          '</radialGradient>' +
          '<linearGradient id="novaShell_' + uid + '" x1="20" y1="16" x2="100" y2="112" gradientUnits="userSpaceOnUse">' +
            '<stop offset="0%" stop-color="#FFFFFF"/>' +
            '<stop offset="42%" stop-color="#F8FAFC"/>' +
            '<stop offset="76%" stop-color="#E6ECF5"/>' +
            '<stop offset="100%" stop-color="#CBD5E1"/>' +
          '</linearGradient>' +
          '<linearGradient id="novaShellSheen_' + uid + '" x1="30" y1="22" x2="88" y2="50" gradientUnits="userSpaceOnUse">' +
            '<stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.95"/>' +
            '<stop offset="100%" stop-color="#E0E7FF" stop-opacity="0.1"/>' +
          '</linearGradient>' +
          '<linearGradient id="novaMetal_' + uid + '" x1="25" y1="74" x2="95" y2="118" gradientUnits="userSpaceOnUse">' +
            '<stop offset="0%" stop-color="#F1F5F9"/>' +
            '<stop offset="50%" stop-color="#94A3B8"/>' +
            '<stop offset="100%" stop-color="#475569"/>' +
          '</linearGradient>' +
          '<linearGradient id="novaVisor_' + uid + '" x1="32" y1="28" x2="88" y2="68" gradientUnits="userSpaceOnUse">' +
            '<stop offset="0%" stop-color="#131F3D"/>' +
            '<stop offset="52%" stop-color="#0B1328"/>' +
            '<stop offset="100%" stop-color="#050914"/>' +
          '</linearGradient>' +
          '<linearGradient id="novaAccent_' + uid + '" x1="0%" y1="0%" x2="100%" y2="100%">' +
            '<stop offset="0%" stop-color="#A78BFA"/>' +
            '<stop offset="48%" stop-color="#6366F1"/>' +
            '<stop offset="100%" stop-color="#4338CA"/>' +
          '</linearGradient>' +
          '<linearGradient id="novaEyeGrad_' + uid + '" x1="0%" y1="0%" x2="100%" y2="100%">' +
            '<stop offset="0%" stop-color="#60A5FA"/>' +
            '<stop offset="52%" stop-color="#818CF8"/>' +
            '<stop offset="100%" stop-color="#A855F7"/>' +
          '</linearGradient>' +
          '<filter id="novaEyeGlow_' + uid + '" x="-45%" y="-45%" width="190%" height="190%">' +
            '<feGaussianBlur stdDeviation="2.1" result="blur"/>' +
            '<feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>' +
          '</filter>' +
        '</defs>' +

        // Floor shadow & soft ambient aura (transparent canvas safe)
        '<ellipse cx="60" cy="122" rx="28" ry="6" fill="#0F172A" opacity="0.26" class="nova-shadow"/>' +
        '<circle cx="60" cy="64" r="57" fill="url(#novaGlow_' + uid + ')" class="nova-aura"/>' +

        '<g class="nova-bot-float">' +
          // Antenna Beacon
          '<rect x="57.5" y="10" width="5" height="12" rx="2.5" fill="url(#novaMetal_' + uid + ')"/>' +
          '<circle cx="60" cy="9" r="5.3" fill="url(#novaAccent_' + uid + ')" stroke="#E0E7FF" stroke-width="0.9" class="nova-beacon"/>' +

          // Rounded Sculpted Metallic Torso / Hover Pod
          '<path d="M35 79 C35 72, 85 72, 85 79 L89 96 C89 109, 31 109, 31 96 Z" fill="url(#novaShell_' + uid + ')" stroke="#94A3B8" stroke-width="1.5"/>' +
          // Chest Core Reactor
          '<circle cx="60" cy="91" r="7.8" fill="#0B1328" stroke="#94A3B8" stroke-width="1.3"/>' +
          '<circle cx="60" cy="91" r="4.5" fill="url(#novaEyeGrad_' + uid + ')" class="nova-core-ring"/>' +

          // Left & Right Articulated Arms (right arm waves on greeting!)
          '<ellipse cx="26" cy="90" rx="6" ry="10" transform="rotate(14 26 90)" fill="url(#novaShell_' + uid + ')" stroke="#94A3B8" stroke-width="1.35" class="nova-arm-l"/>' +
          '<ellipse cx="94" cy="90" rx="6" ry="10" transform="rotate(-14 94 90)" fill="url(#novaShell_' + uid + ')" stroke="#94A3B8" stroke-width="1.35" class="nova-arm-r"/>' +

          // Rounded Futuristic 3D Head Pod
          '<rect x="22" y="21" width="76" height="54" rx="26" fill="url(#novaShell_' + uid + ')" stroke="#94A3B8" stroke-width="1.65"/>' +
          '<path d="M36 24 C48 22, 72 22, 84 24 C74 28, 46 28, 36 24 Z" fill="url(#novaShellSheen_' + uid + ')"/>' +
          // Side Ear Sensors
          '<rect x="16.5" y="40" width="7.5" height="16" rx="3.75" fill="url(#novaAccent_' + uid + ')" stroke="#C7D2FE" stroke-width="0.8" class="nova-ear-l"/>' +
          '<rect x="96" y="40" width="7.5" height="16" rx="3.75" fill="url(#novaAccent_' + uid + ')" stroke="#C7D2FE" stroke-width="0.8" class="nova-ear-r"/>' +

          // Dark Navy / Midnight Glass Facial Visor Display
          '<rect x="30" y="29" width="60" height="38" rx="17" fill="url(#novaVisor_' + uid + ')" stroke="#475569" stroke-width="1.4"/>' +
          // Subtle Indigo Inner Visor Rim
          '<rect x="31.5" y="30.5" width="57" height="35" rx="15.5" fill="none" stroke="#6366F1" stroke-opacity="0.32" stroke-width="0.9"/>' +
          // Specular Glass Reflection
          '<path d="M38 33 C48 30, 70 30, 82 34 C72 35, 50 35, 38 33 Z" fill="#FFFFFF" opacity="0.26"/>' +

          // Expressive Digital Eyes (Normal / Blink / Thinking / Happy / Error / Sleep toggled via CSS classes)
          '<g class="nova-eyes">' +
            '<rect x="39.5" y="39.5" width="11.5" height="14.5" rx="5.75" fill="url(#novaEyeGrad_' + uid + ')" class="nova-eye nova-eye-l"/>' +
            '<rect x="69" y="39.5" width="11.5" height="14.5" rx="5.75" fill="url(#novaEyeGrad_' + uid + ')" class="nova-eye nova-eye-r"/>' +
            '<circle cx="43.5" cy="43.8" r="2.1" fill="#FFFFFF" opacity="0.95"/>' +
            '<circle cx="73" cy="43.8" r="2.1" fill="#FFFFFF" opacity="0.95"/>' +
          '</g>' +

          // Happy / Greeting Curved Eyes
          '<g class="nova-eyes-happy">' +
            '<path d="M39 48 Q45.5 39.5 52 48" stroke="#93C5FD" stroke-width="3.3" stroke-linecap="round" fill="none"/>' +
            '<path d="M68 48 Q74.5 39.5 81 48" stroke="#93C5FD" stroke-width="3.3" stroke-linecap="round" fill="none"/>' +
          '</g>' +

          // Thinking / Processing Bars inside Visor
          '<g class="nova-visor-loader">' +
            '<circle cx="46" cy="47" r="3.5" fill="#818CF8" class="nova-dot nova-dot-1"/>' +
            '<circle cx="60" cy="47" r="3.5" fill="#C7D2FE" class="nova-dot nova-dot-2"/>' +
            '<circle cx="74" cy="47" r="3.5" fill="#818CF8" class="nova-dot nova-dot-3"/>' +
          '</g>' +

          // Speaking Voice Equalizer Bars inside Visor
          '<g class="nova-visor-wave">' +
            '<rect x="43" y="55" width="4" height="6" rx="2" fill="#A5B4FC" class="nova-eq nova-eq-1"/>' +
            '<rect x="51" y="52" width="4" height="10" rx="2" fill="#FFFFFF" class="nova-eq nova-eq-2"/>' +
            '<rect x="59" y="50" width="4" height="12" rx="2" fill="#818CF8" class="nova-eq nova-eq-3"/>' +
            '<rect x="67" y="52" width="4" height="10" rx="2" fill="#FFFFFF" class="nova-eq nova-eq-4"/>' +
            '<rect x="75" y="55" width="4" height="6" rx="2" fill="#A5B4FC" class="nova-eq nova-eq-5"/>' +
          '</g>' +

          // Sleep Zzz
          '<g class="nova-visor-sleep">' +
            '<path d="M40 48 Q45.5 51 51 48" stroke="#64748B" stroke-width="2.5" stroke-linecap="round" fill="none"/>' +
            '<path d="M69 48 Q74.5 51 80 48" stroke="#64748B" stroke-width="2.5" stroke-linecap="round" fill="none"/>' +
            '<text x="74" y="39" fill="#94A3B8" font-size="9" font-weight="800" font-family="sans-serif">zZ</text>' +
          '</g>' +
        '</g>' +
      '</svg>'
    );
  }

  function createNovaRobot(targetEl, opts) {
    if (!targetEl) return null;
    var options = opts || {};
    var uid = Math.random().toString(36).slice(2, 8);
    var size = options.size || 87;

    var wrap = document.createElement('div');
    wrap.className = 'nova-robot-stage nova-mood-idle';
    wrap.style.width = size + 'px';
    wrap.style.height = Math.round(size * 1.08) + 'px';
    wrap.innerHTML = createSvgMarkup(uid);
    targetEl.innerHTML = '';
    targetEl.appendChild(wrap);

    var currentMood = 'idle';
    var blinkTimer = null;
    var revertTimer = null;
    var blinkResetTimer = null;
    var isPaused = false;
    var cachedRect = null;
    var tiltRaf = 0;

    function applyMood(mood, autoRevertMs) {
      var safeMood = VALID_MOODS.indexOf(mood) >= 0 ? mood : 'idle';
      if (currentMood !== safeMood) {
        currentMood = safeMood;
        for (var vi = 0; vi < VALID_MOODS.length; vi++) {
          wrap.classList.remove('nova-mood-' + VALID_MOODS[vi]);
        }
        wrap.classList.add('nova-mood-' + safeMood);
      }
      if (revertTimer) {
        clearTimeout(revertTimer);
        revertTimer = null;
      }
      if (autoRevertMs && autoRevertMs > 0) {
        revertTimer = setTimeout(function () {
          applyMood('idle', 0);
        }, autoRevertMs);
      }
    }

    function setPaused(paused) {
      isPaused = Boolean(paused);
      wrap.classList.toggle('is-paused', isPaused);
      if (isPaused && blinkTimer) {
        clearTimeout(blinkTimer);
        blinkTimer = null;
      } else if (!isPaused && !blinkTimer && (!window.matchMedia || !window.matchMedia('(prefers-reduced-motion: reduce)').matches)) {
        scheduleBlink();
      }
    }

    // Natural autonomous blinking while idle & visible
    function scheduleBlink() {
      if (blinkTimer) clearTimeout(blinkTimer);
      if (isPaused) return;
      blinkTimer = setTimeout(function () {
        if (!isPaused && !document.hidden && currentMood === 'idle') {
          wrap.classList.add('nova-mood-blink');
          if (blinkResetTimer) clearTimeout(blinkResetTimer);
          blinkResetTimer = setTimeout(function () {
            wrap.classList.remove('nova-mood-blink');
          }, 150);
        }
        scheduleBlink();
      }, 3400 + Math.floor(Math.random() * 2400));
    }

    if (!window.matchMedia || !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      scheduleBlink();
      // GPU-composited rAF-throttled 3D mouse tilt without per-pixel layout reflow
      if (options.interactiveTilt) {
        wrap.addEventListener('mouseenter', function () {
          cachedRect = wrap.getBoundingClientRect();
        });
        wrap.addEventListener('mousemove', function (e) {
          if (isPaused || tiltRaf) return;
          var cx = e.clientX;
          var cy = e.clientY;
          tiltRaf = window.requestAnimationFrame(function () {
            tiltRaf = 0;
            var rect = cachedRect || wrap.getBoundingClientRect();
            cachedRect = rect;
            if (!rect.width || !rect.height) return;
            var dx = ((cx - rect.left) / rect.width) - 0.5;
            var dy = ((cy - rect.top) / rect.height) - 0.5;
            wrap.style.transform = 'perspective(360px) rotateY(' + (dx * 16).toFixed(1) + 'deg) rotateX(' + (-dy * 14).toFixed(1) + 'deg) scale(1.04)';
          });
        }, { passive: true });
        wrap.addEventListener('mouseleave', function () {
          cachedRect = null;
          if (tiltRaf) { window.cancelAnimationFrame(tiltRaf); tiltRaf = 0; }
          wrap.style.transform = '';
        });
      }
    }

    return {
      element: wrap,
      setMood: applyMood,
      setPaused: setPaused,
      getMood: function () { return currentMood; },
      destroy: function () {
        isPaused = true;
        if (blinkTimer) clearTimeout(blinkTimer);
        if (blinkResetTimer) clearTimeout(blinkResetTimer);
        if (revertTimer) clearTimeout(revertTimer);
        if (tiltRaf) window.cancelAnimationFrame(tiltRaf);
      }
    };
  }

  global.createNovaRobot = createNovaRobot;
})(window);
