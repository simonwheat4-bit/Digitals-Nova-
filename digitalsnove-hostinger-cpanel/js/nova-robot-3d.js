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
            '<stop offset="0%" stop-color="#4F46E5" stop-opacity="0.45"/>' +
            '<stop offset="70%" stop-color="#4F46E5" stop-opacity="0.12"/>' +
            '<stop offset="100%" stop-color="#4F46E5" stop-opacity="0"/>' +
          '</radialGradient>' +
          '<linearGradient id="novaShell_' + uid + '" x1="18" y1="18" x2="102" y2="112" gradientUnits="userSpaceOnUse">' +
            '<stop offset="0%" stop-color="#FFFFFF"/>' +
            '<stop offset="48%" stop-color="#F1F5F9"/>' +
            '<stop offset="100%" stop-color="#CBD5E1"/>' +
          '</linearGradient>' +
          '<linearGradient id="novaMetal_' + uid + '" x1="25" y1="74" x2="95" y2="118" gradientUnits="userSpaceOnUse">' +
            '<stop offset="0%" stop-color="#E2E8F0"/>' +
            '<stop offset="55%" stop-color="#94A3B8"/>' +
            '<stop offset="100%" stop-color="#475569"/>' +
          '</linearGradient>' +
          '<linearGradient id="novaVisor_' + uid + '" x1="32" y1="30" x2="88" y2="68" gradientUnits="userSpaceOnUse">' +
            '<stop offset="0%" stop-color="#1E293B"/>' +
            '<stop offset="50%" stop-color="#0F172A"/>' +
            '<stop offset="100%" stop-color="#020617"/>' +
          '</linearGradient>' +
          '<linearGradient id="novaAccent_' + uid + '" x1="0%" y1="0%" x2="100%" y2="100%">' +
            '<stop offset="0%" stop-color="#818CF8"/>' +
            '<stop offset="50%" stop-color="#4F46E5"/>' +
            '<stop offset="100%" stop-color="#4338CA"/>' +
          '</linearGradient>' +
        '</defs>' +

        // Floor shadow & soft ambient aura (transparent canvas safe)
        '<ellipse cx="60" cy="121" rx="28" ry="6" fill="#0F172A" opacity="0.22" class="nova-shadow"/>' +
        '<circle cx="60" cy="64" r="56" fill="url(#novaGlow_' + uid + ')" class="nova-aura"/>' +

        '<g class="nova-bot-float">' +
          // Antenna Beacon
          '<rect x="57.5" y="10" width="5" height="12" rx="2.5" fill="url(#novaMetal_' + uid + ')"/>' +
          '<circle cx="60" cy="9" r="5" fill="url(#novaAccent_' + uid + ')" class="nova-beacon"/>' +

          // Rounded Sculpted Metallic Torso / Hover Pod
          '<path d="M35 79 C35 72, 85 72, 85 79 L89 96 C89 109, 31 109, 31 96 Z" fill="url(#novaShell_' + uid + ')" stroke="#CBD5E1" stroke-width="1.5"/>' +
          // Chest Core Reactor
          '<circle cx="60" cy="91" r="7.5" fill="#0F172A" stroke="#CBD5E1" stroke-width="1.4"/>' +
          '<circle cx="60" cy="91" r="4.3" fill="#4F46E5" class="nova-core-ring"/>' +

          // Left & Right Articulated Arms (right arm waves on greeting!)
          '<ellipse cx="26" cy="90" rx="6" ry="10" transform="rotate(14 26 90)" fill="url(#novaShell_' + uid + ')" stroke="#CBD5E1" stroke-width="1.2" class="nova-arm-l"/>' +
          '<ellipse cx="94" cy="90" rx="6" ry="10" transform="rotate(-14 94 90)" fill="url(#novaShell_' + uid + ')" stroke="#CBD5E1" stroke-width="1.2" class="nova-arm-r"/>' +

          // Rounded Futuristic 3D Head Pod
          '<rect x="22" y="21" width="76" height="54" rx="26" fill="url(#novaShell_' + uid + ')" stroke="#CBD5E1" stroke-width="1.6"/>' +
          // Side Ear Sensors
          '<rect x="17" y="40" width="7" height="16" rx="3.5" fill="url(#novaAccent_' + uid + ')" class="nova-ear-l"/>' +
          '<rect x="96" y="40" width="7" height="16" rx="3.5" fill="url(#novaAccent_' + uid + ')" class="nova-ear-r"/>' +

          // Black Glass Facial Visor Display
          '<rect x="30" y="29" width="60" height="38" rx="17" fill="url(#novaVisor_' + uid + ')" stroke="#334155" stroke-width="1.2"/>' +
          // Specular Glass Reflection
          '<path d="M38 33 C48 30, 70 30, 82 34 C72 35, 50 35, 38 33 Z" fill="#FFFFFF" opacity="0.22"/>' +

          // Expressive Digital Eyes (Normal / Blink / Thinking / Happy / Error / Sleep toggled via CSS classes)
          '<g class="nova-eyes">' +
            '<rect x="40" y="40" width="11" height="14" rx="5.5" fill="#818CF8" class="nova-eye nova-eye-l"/>' +
            '<rect x="69" y="40" width="11" height="14" rx="5.5" fill="#818CF8" class="nova-eye nova-eye-r"/>' +
            '<circle cx="43.5" cy="44" r="2" fill="#FFFFFF" opacity="0.9"/>' +
            '<circle cx="72.5" cy="44" r="2" fill="#FFFFFF" opacity="0.9"/>' +
          '</g>' +

          // Happy / Greeting Curved Eyes
          '<g class="nova-eyes-happy">' +
            '<path d="M39 48 Q45.5 40 52 48" stroke="#A5B4FC" stroke-width="3.2" stroke-linecap="round" fill="none"/>' +
            '<path d="M68 48 Q74.5 40 81 48" stroke="#A5B4FC" stroke-width="3.2" stroke-linecap="round" fill="none"/>' +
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
    var size = options.size || 74;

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

    function applyMood(mood, autoRevertMs) {
      var safeMood = VALID_MOODS.indexOf(mood) >= 0 ? mood : 'idle';
      currentMood = safeMood;
      VALID_MOODS.forEach(function (m) {
        wrap.classList.remove('nova-mood-' + m);
      });
      wrap.classList.add('nova-mood-' + safeMood);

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

    // Natural autonomous blinking while idle
    function scheduleBlink() {
      if (blinkTimer) clearTimeout(blinkTimer);
      blinkTimer = setTimeout(function () {
        if (currentMood === 'idle') {
          wrap.classList.add('nova-mood-blink');
          setTimeout(function () {
            wrap.classList.remove('nova-mood-blink');
          }, 150);
        }
        scheduleBlink();
      }, 3200 + Math.floor(Math.random() * 2400));
    }

    if (!window.matchMedia || !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      scheduleBlink();
      // Subtle 3D mouse-follow tilt when interactive
      if (options.interactiveTilt) {
        wrap.addEventListener('mousemove', function (e) {
          var rect = wrap.getBoundingClientRect();
          var dx = ((e.clientX - rect.left) / rect.width) - 0.5;
          var dy = ((e.clientY - rect.top) / rect.height) - 0.5;
          wrap.style.transform = 'perspective(360px) rotateY(' + (dx * 16).toFixed(1) + 'deg) rotateX(' + (-dy * 14).toFixed(1) + 'deg) scale(1.04)';
        });
        wrap.addEventListener('mouseleave', function () {
          wrap.style.transform = '';
        });
      }
    }

    return {
      element: wrap,
      setMood: applyMood,
      getMood: function () { return currentMood; },
      destroy: function () {
        if (blinkTimer) clearTimeout(blinkTimer);
        if (revertTimer) clearTimeout(revertTimer);
      }
    };
  }

  global.createNovaRobot = createNovaRobot;
})(window);
