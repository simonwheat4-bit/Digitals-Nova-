/**
 * NOVA AI — Global Website & Portal Intelligent Assistant Widget
 * Features: 3D Robot States, SSE Streaming, Multilingual RTL (Urdu/Arabic/Roman Urdu),
 * Voice STT/TTS, Image/File Preview, Conversational Lead Qualification with Consent,
 * Context-Aware Page/Portal Sync, Guided Tour Integration, Light/Dark Modes.
 */
(function (global, doc) {
  'use strict';

  var API_BASE = '/api/nova-ai.php';
  var SESSION_STORAGE_KEY = 'dn_nova_guest_session_v1';
  var THEME_STORAGE_KEY = 'dn_nova_widget_theme_v1';
  var VOICE_OUT_KEY = 'dn_nova_voice_out_v1';

  function getSessionKey() {
    try {
      var k = localStorage.getItem(SESSION_STORAGE_KEY);
      if (!k) {
        k = 'guest_' + Date.now() + '_' + Math.random().toString(36).slice(2, 8);
        localStorage.setItem(SESSION_STORAGE_KEY, k);
      }
      return k;
    } catch (_) {
      return 'guest_ephemeral';
    }
  }

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function safeHref(rawUrl) {
    var u = String(rawUrl || '').trim();
    if (!u || /^(javascript|data|vbscript):/i.test(u)) return '';
    if (u.charAt(0) === '/' || u.charAt(0) === '#' || /^https?:\/\//i.test(u)) return u;
    return '';
  }

  function formatInlineMd(raw) {
    var codeTokens = [];
    var s = String(raw || '').replace(/`([^`\n]+)`/g, function (_, code) {
      var idx = codeTokens.length;
      codeTokens.push('<code class="nova-md-code">' + esc(code) + '</code>');
      return '\u0000CODE' + idx + '\u0000';
    });
    s = esc(s);
    s = s.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, function (_, label, url) {
      var clean = safeHref(url);
      if (!clean) return label;
      var ext = /^https?:\/\//i.test(clean) ? ' target="_blank" rel="noopener noreferrer"' : '';
      return '<a class="nova-md-link" href="' + esc(clean) + '"' + ext + '>' + label + '</a>';
    });
    s = s.replace(/\*\*([^*\n]+)\*\*/g, '<strong>$1</strong>');
    s = s.replace(/\*([^*\n]+)\*/g, '<em>$1</em>');
    s = s.replace(/\u0000CODE(\d+)\u0000/g, function (_, i) { return codeTokens[Number(i)] || ''; });
    return s;
  }

  function formatRichText(text) {
    var src = String(text == null ? '' : text).replace(/\r\n?/g, '\n');
    if (!src.trim()) return '';
    var lines = src.split('\n');
    var html = [];
    var i = 0;

    function isTableSep(ln) {
      return /^\s*\|?(?:\s*:?-{2,}:?\s*\|)+\s*:?-{2,}:?\s*\|?\s*$/.test(ln || '');
    }
    function parseRow(ln) {
      var trimmed = String(ln || '').trim().replace(/^\|/, '').replace(/\|$/, '');
      return trimmed.split('|').map(function (c) { return c.trim(); });
    }

    while (i < lines.length) {
      var startI = i;
      var ln = lines[i];
      if (!ln.trim()) { i++; continue; }

      // Markdown heading (#..####)
      var hm = ln.match(/^\s*(#{1,4})\s+(.+)$/);
      if (hm) {
        var lvl = Math.min(4, Math.max(2, hm[1].length + 1));
        html.push('<h' + lvl + ' class="nova-md-h">' + formatInlineMd(hm[2]) + '</h' + lvl + '>');
        i++;
        continue;
      }

      // Markdown GFM Table
      if (ln.indexOf('|') !== -1 && i + 1 < lines.length && isTableSep(lines[i + 1])) {
        var headers = parseRow(ln);
        var ths = headers.map(function (h) { return '<th>' + formatInlineMd(h) + '</th>'; }).join('');
        i += 2;
        var rows = [];
        while (i < lines.length && lines[i].trim() && lines[i].indexOf('|') !== -1) {
          var cells = parseRow(lines[i]);
          rows.push('<tr>' + headers.map(function (_, ci) { return '<td>' + formatInlineMd(cells[ci] || '') + '</td>'; }).join('') + '</tr>');
          i++;
        }
        html.push('<div class="nova-md-table-wrap"><table class="nova-md-table"><thead><tr>' + ths + '</tr></thead><tbody>' + rows.join('') + '</tbody></table></div>');
        continue;
      }

      // Unordered List
      if (/^\s*[-*•]\s+/.test(ln)) {
        var ulItems = [];
        while (i < lines.length && /^\s*[-*•]\s+/.test(lines[i])) {
          ulItems.push('<li>' + formatInlineMd(lines[i].replace(/^\s*[-*•]\s+/, '')) + '</li>');
          i++;
        }
        html.push('<ul class="nova-md-list">' + ulItems.join('') + '</ul>');
        continue;
      }

      // Ordered List
      if (/^\s*\d+\.\s+/.test(ln)) {
        var olItems = [];
        while (i < lines.length && /^\s*\d+\.\s+/.test(lines[i])) {
          olItems.push('<li>' + formatInlineMd(lines[i].replace(/^\s*\d+\.\s+/, '')) + '</li>');
          i++;
        }
        html.push('<ol class="nova-md-list is-ordered">' + olItems.join('') + '</ol>');
        continue;
      }

      // Paragraph block (regex guards must match above block conditions strictly so i always advances)
      var para = [];
      while (
        i < lines.length &&
        lines[i].trim() &&
        !/^\s*(#{1,4})\s+(.+)$/.test(lines[i]) &&
        !/^\s*[-*•]\s+/.test(lines[i]) &&
        !/^\s*\d+\.\s+/.test(lines[i]) &&
        !(lines[i].indexOf('|') !== -1 && i + 1 < lines.length && isTableSep(lines[i + 1]))
      ) {
        para.push(formatInlineMd(lines[i]));
        i++;
      }
      if (para.length) html.push('<p class="nova-md-p">' + para.join('<br>') + '</p>');
      if (i <= startI) {
        html.push('<p class="nova-md-p">' + formatInlineMd(lines[i]) + '</p>');
        i++;
      }
    }
    return '<div class="nova-md">' + html.join('') + '</div>';
  }

  function stripNovaActionMarkup(text) {
    return String(text == null ? '' : text)
      .replace(/<nova_action>[\s\S]*?<\/nova_action>/gi, '')
      .replace(/<nova_action[\s\S]*$/i, '')
      .trimEnd();
  }

  function formatStreamingLite(text) {
    var clean = stripNovaActionMarkup(text);
    var safe = esc(clean.replace(/\r\n?/g, '\n'));
    safe = safe.replace(/\*\*([^*\n]+)\*\*/g, '<strong>$1</strong>');
    return '<div class="nova-md"><p class="nova-md-p">' + safe.replace(/\n/g, '<br>') + '</p></div>';
  }

  global.NOVA_RENDER_MARKDOWN = formatRichText;

  function isPortalPagePath(p) {
    var pathStr = String(p || (global.location && global.location.pathname) || '/').toLowerCase();
    if (pathStr.indexOf('/portal') === 0 || pathStr.indexOf('/super-admin') === 0 || pathStr.indexOf('/admin') === 0) return true;
    try {
      if (global.matchMedia && (global.matchMedia('(display-mode: standalone)').matches || global.matchMedia('(display-mode: window-controls-overlay)').matches)) {
        return true;
      }
    } catch (_) {}
    return false;
  }

  function getLivePortalTelemetry() {
    if (typeof global.dsGetNovaPortalContext === 'function') {
      try {
        return global.dsGetNovaPortalContext() || {};
      } catch (_) {}
    }
    return {
      isPortal: isPortalPagePath(),
      route: (global.location && (global.location.pathname + (global.location.search || ''))) || '/'
    };
  }

  function getAuthHeaders(pageOverride) {
    var headers = { 'Content-Type': 'application/json' };
    // Never send portal / SUPER_ADMIN credentials automatically when browsing public website pages
    if (!isPortalPagePath(pageOverride)) return headers;
    try {
      var tok = localStorage.getItem('dn_nova_auth_token');
      if (tok) headers.Authorization = 'Bearer ' + tok;
    } catch (_) {}
    return headers;
  }

  function bootNovaWidget() {
    if (doc.getElementById('nova-launcher-root')) return;

    var currentPage = (global.location && global.location.pathname) || '/';
    var initialTelemetry = getLivePortalTelemetry();
    var isPortalWorkspace = isPortalPagePath(currentPage) || Boolean(initialTelemetry.isPortal || initialTelemetry.isPwa);
    var isMobile = global.innerWidth <= 640;
    var launcherSize = isMobile ? 68 : 87;

    // 1. Floating Bottom-Right 3D Robot Launcher
    var launcherRoot = doc.createElement('div');
    launcherRoot.id = 'nova-launcher-root';
    launcherRoot.className = 'nova-launcher-root';
    launcherRoot.innerHTML =
      '<div class="nova-hover-bubble" id="novaHoverBubble" role="status">' +
        (isPortalWorkspace ? 'Need help operating your portal or POS?' : 'Hi! Need help growing your business?') +
      '</div>' +
      '<button type="button" class="nova-launcher-btn" id="novaLauncherBtn" aria-label="Open NOVA AI Intelligent Assistant">' +
        '<span id="novaLauncherRobotSlot"></span>' +
      '</button>';
    doc.body.appendChild(launcherRoot);

    var launcherBot = typeof global.createNovaRobot === 'function'
      ? global.createNovaRobot(doc.getElementById('novaLauncherRobotSlot'), { size: launcherSize, interactiveTilt: !isMobile })
      : null;

    var hoverBubble = doc.getElementById('novaHoverBubble');
    var launcherBtn = doc.getElementById('novaLauncherBtn');
    var sleepTimer = null;

    function resetSleepTimer() {
      if (sleepTimer) clearTimeout(sleepTimer);
      if (launcherBot && launcherBot.getMood() === 'sleep') launcherBot.setMood('idle');
      sleepTimer = setTimeout(function () {
        if (launcherBot && !panel.classList.contains('is-open')) launcherBot.setMood('sleep');
      }, 45000);
    }

    launcherBtn.addEventListener('mouseenter', function () {
      if (launcherBot) launcherBot.setMood('greeting');
      hoverBubble.classList.add('is-visible');
      resetSleepTimer();
    });
    launcherBtn.addEventListener('mouseleave', function () {
      if (launcherBot) launcherBot.setMood('idle');
      hoverBubble.classList.remove('is-visible');
    });

    // 2. Main Conversational Drawer
    var panel = doc.createElement('section');
    panel.id = 'novaAiPanel';
    panel.className = 'nova-panel';
    panel.setAttribute('aria-label', 'NOVA AI Intelligent Assistant');
    try {
      if (localStorage.getItem(THEME_STORAGE_KEY) === 'dark') panel.classList.add('is-dark');
    } catch (_) {}

    panel.innerHTML =
      '<header class="nova-header">' +
        '<div class="nova-header-brand">' +
          '<span id="novaHeaderRobotSlot"></span>' +
          '<div class="nova-header-meta">' +
            '<h3>NOVA AI <span class="nova-ai-pill">AI Copilot</span></h3>' +
            '<div class="nova-header-sub" id="novaHeaderSubtitle">' +
              (isPortalWorkspace ? 'Portal Operations & Workflow Assistant' : 'Your Digital Growth Partner') +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div class="nova-header-controls">' +
          '<button type="button" class="nova-icon-btn" id="novaHistoryBtn" title="Conversation History">&#128338;</button>' +
          '<button type="button" class="nova-icon-btn" id="novaThemeBtn" title="Toggle Light/Dark Theme">&#9788;</button>' +
          '<button type="button" class="nova-icon-btn" id="novaNewChatBtn" title="New Conversation">&#43;</button>' +
          '<button type="button" class="nova-icon-btn" id="novaExpandBtn" title="Maximize / Fullscreen">&#9974;</button>' +
          '<button type="button" class="nova-icon-btn" id="novaMinBtn" title="Minimize">&minus;</button>' +
          '<button type="button" class="nova-icon-btn" id="novaCloseBtn" title="Close">&times;</button>' +
        '</div>' +
      '</header>' +
      '<div class="nova-context-strip">' +
        '<span id="novaContextLabel">Context: <strong>Public Website</strong></span>' +
        '<div style="display:flex;align-items:center;gap:8px;">' +
          '<label style="display:inline-flex;align-items:center;gap:4px;cursor:pointer;font-weight:700;"><input type="checkbox" id="novaVoiceOutToggle" style="accent-color:#4F46E5;"> Voice Read</label>' +
          '<button type="button" class="nova-mini-btn" id="novaClearMemoryBtn" title="Clear Saved Memory & History">Clear Memory</button>' +
        '</div>' +
      '</div>' +
      '<div class="nova-body-wrap">' +
        '<div class="nova-history-drawer" id="novaHistoryDrawer"></div>' +
        '<div class="nova-messages" id="novaMessages" aria-live="polite"></div>' +
      '</div>' +
      '<div class="nova-suggestions" id="novaSuggestions"></div>' +
      '<form class="nova-composer" id="novaComposerForm">' +
        '<div id="novaAttachmentBar" style="display:none;font-size:11px;color:#4F46E5;font-weight:700;"></div>' +
        '<div class="nova-input-row">' +
          '<label class="nova-icon-btn" style="background:#F8FAFC;color:#0F172A;border-color:#CBD5E1;width:36px;height:40px;" title="Attach Reference File or Image">&#128206;<input type="file" id="novaFileInput" accept=".txt,.md,.json,.csv,image/*" hidden></label>' +
          '<button type="button" class="nova-icon-btn" id="novaMicBtn" style="background:#F8FAFC;color:#0F172A;border-color:#CBD5E1;width:36px;height:40px;" title="Voice Input (English / Urdu / Arabic)">&#127908;</button>' +
          '<textarea class="nova-textarea" id="novaPromptInput" rows="1" placeholder="Message NOVA AI..."></textarea>' +
          '<button type="submit" class="nova-send-btn" id="novaSendBtn">Send &uarr;</button>' +
        '</div>' +
        '<div class="nova-composer-footer">' +
          '<span id="novaComposerFooterLabel">' + (isPortalWorkspace ? 'NOVA AI · Verified Workspace Guidance' : 'AI Consultant · Verified Platform Data') + '</span>' +
          '<div style="display:flex;gap:8px;flex-shrink:0;">' +
            '<button type="button" class="nova-mini-btn" id="novaLeadQuickBtn" style="color:#4F46E5;' + (isPortalWorkspace ? 'display:none;' : '') + '">Quote</button>' +
            '<button type="button" class="nova-mini-btn" id="novaEscalateBtn">Support</button>' +
          '</div>' +
        '</div>' +
      '</form>';

    doc.body.appendChild(panel);

    var headerBot = typeof global.createNovaRobot === 'function'
      ? global.createNovaRobot(doc.getElementById('novaHeaderRobotSlot'), { size: 42 })
      : null;

    var state = {
      session: { authenticated: false, role: 'GUEST', vertical: 'PUBLIC_WEB' },
      assistantCfg: {},
      conversationId: 'conv_' + Date.now(),
      messages: [],
      sending: false,
      abortCtrl: null,
      quotationPrefill: {},
      lastUserPrompt: '',
      attachmentName: '',
      sizeStep: 0, // 0=normal, 1=maximized, 2=fullscreen
      voiceOut: false,
      recognition: null,
      isListening: false
    };

    try {
      state.voiceOut = localStorage.getItem(VOICE_OUT_KEY) === '1';
      doc.getElementById('novaVoiceOutToggle').checked = state.voiceOut;
    } catch (_) {}

    function setBotMood(mood, ms) {
      if (launcherBot) launcherBot.setMood(mood, ms);
      if (headerBot) headerBot.setMood(mood, ms);
    }

    function speakText(text, langCode) {
      if (!state.voiceOut || !('speechSynthesis' in global)) return;
      try {
        global.speechSynthesis.cancel();
        var clean = String(text || '').replace(/\*\*/g, '').replace(/#+\s/g, '').slice(0, 600);
        var u = new SpeechSynthesisUtterance(clean);
        u.lang = langCode === 'ur' ? 'ur-PK' : (langCode === 'ar' ? 'ar-SA' : 'en-US');
        u.onstart = function () { setBotMood('speaking'); };
        u.onend = function () { setBotMood('idle'); };
        global.speechSynthesis.speak(u);
      } catch (_) {}
    }

    function renderSuggestions(list) {
      var box = doc.getElementById('novaSuggestions');
      if (!box) return;
      var items = Array.isArray(list) && list.length ? list : [];
      if (!items.length) {
        var docLang = (doc.documentElement.lang || '').toLowerCase();
        var lastLang = state.messages.length ? (state.messages[state.messages.length - 1].language || '') : '';
        var liveCtx = getLivePortalTelemetry();
        var inPortal = isPortalPagePath() || Boolean(liveCtx.isPortal);
        if (inPortal) {
          var v = String((state.session && state.session.vertical) || liveCtx.sector || 'RETAIL_MART').toUpperCase();
          var r = String((state.session && state.session.role) || liveCtx.uiRole || '').toUpperCase();
          var wf = String(liveCtx.activeWorkflow || '').toLowerCase();
          if (r === 'SUPER_ADMIN') {
            items = lastLang === 'roman_ur'
              ? ['Platform MRR aur active tenants dikhao', 'NOVA AI configuration aur latency check karo', 'Tenant license keys aur cron logs kaise dekhein?']
              : ['Show platform MRR and active tenants', 'How does tenant license management work?', 'Check NOVA AI configuration & health'];
          } else if (wf.indexOf('inventory') >= 0 || wf.indexOf('csv') >= 0) {
            items = lastLang === 'roman_ur'
              ? ['Yahan CSV se bulk items kaise import karein?', 'Low stock items kaise check aur update karein?', 'New item aur barcode kaise add karein?']
              : ['How do I import stock using CSV here?', 'Show low-stock items for this branch', 'How do I add a new item & barcode?'];
          } else if (wf.indexOf('financial') >= 0 || wf.indexOf('z_report') >= 0 || wf.indexOf('shift_closing') >= 0) {
            items = lastLang === 'roman_ur'
              ? ['Shift Z-Report aur cash closing kaise check karein?', 'Discount approval ya refund kaise kaam karta hai?', 'Aaj aur is mahine ki sales summary dikhao']
              : ['How do Shift Z-Report and closing work?', 'How do admin discount approvals & refunds work?', 'Summarize today & monthly revenue'];
          } else if (wf.indexOf('staff') >= 0) {
            items = lastLang === 'roman_ur'
              ? ['Naya waiter ya cashier 4-digit PIN kaise banayen?', 'Staff ko specific branch par lock kaise karein?', 'Cashier aur Admin permissions mein kya farq hai?']
              : ['How do I create a 4-digit staff/waiter PIN?', 'How to lock staff to one branch?', 'Difference between Cashier and Admin permissions?'];
          } else if (v === 'RESTAURANT') {
            items = lastLang === 'roman_ur'
              ? ['Dine-in table select aur KOT kitchen ko kaise bhejein?', 'Takeaway/parcel bill aur receipt print kaise karein?', 'Aaj ki restaurant sales aur shift Z-Report dikhao']
              : ['How do dining tables & Fire KOT work?', 'How to apply discount & print receipt (F2)?', 'Show today\'s restaurant sales summary'];
          } else if (v === 'CLINIC_HMS') {
            items = lastLang === 'roman_ur'
              ? ['New patient register (F4) aur billing kaise karein?', 'Treatment catalog aur installment dues kaise dekhein?', 'Aaj ki clinic sales aur pending dues dikhao']
              : ['How do I register a patient (F4) & create a bill?', 'How does multi-session treatment ledger work?', 'Show today\'s clinic revenue & low stock'];
          } else if (v === 'PHARMACY') {
            items = lastLang === 'roman_ur'
              ? ['Barcode scan aur batch expiry sell kaise karein?', 'Near-expiry aur low stock medicines dikhao', 'CSV se pharmacy inventory import kaise karein?']
              : ['How to bill medicines with batch & expiry?', 'Show near-expiry & low stock medicines', 'How do I import medicines via CSV?'];
          } else {
            items = lastLang === 'roman_ur'
              ? ['Fast POS billing aur parked cart (F6) kaise use karein?', 'Barcode scanner aur stock entry kaise karein?', 'Aaj ki total sales aur register Z-Report dikhao']
              : ['How to process fast POS billing & held bills (F6)?', 'How do I add stock & print barcodes?', 'Show today\'s sales summary & low stock'];
          }
        } else if (lastLang === 'roman_ur') {
          items = ['Mere business ki sales kaise barhaun?', 'Mujhe SEO services chahiye', 'Mere liye konsa package suitable hai?'];
        } else if (lastLang === 'ur' || docLang === 'ur') {
          items = ['اپنے کاروبار کی فروخت کیسے بڑھاؤں؟', 'مجھے SEO سروسز چاہیے', 'میرے کاروبار کے لیے کوٹیشن بنائیں'];
        } else {
          items = ['How can I grow my online sales?', 'Compare SEO & Web packages', 'I need a customized quotation'];
        }
      }
      var suggKey = items.join('||');
      if (box.dataset.lastKey === suggKey) return;
      box.dataset.lastKey = suggKey;
      box.innerHTML = items.map(function (q) {
        return '<button type="button" class="nova-suggest-chip">' + esc(q) + '</button>';
      }).join('');
      box.querySelectorAll('.nova-suggest-chip').forEach(function (btn) {
        btn.addEventListener('click', function () {
          sendMessage(btn.textContent);
        });
      });
    }

    function renderMessages() {
      var listEl = doc.getElementById('novaMessages');
      if (!listEl) return;
      listEl.innerHTML = state.messages.map(function (m) {
        var isUser = m.role === 'user';
        var dirAttr = m.rtl ? ' dir="rtl"' : '';
        var html = '<div class="nova-msg-row ' + (isUser ? 'is-user' : 'is-assistant') + '">';
        if (!isUser && m.thinkingState) {
          html += '<div id="novaActiveThinkingBubble" class="nova-bubble nova-thinking-bubble"' + dirAttr + '><span class="nova-status-dot"></span> ' + esc(m.thinkingState) + '</div>';
        } else if (!isUser && m.isStreaming) {
          html += '<div id="novaActiveStreamBubble" class="nova-bubble"' + dirAttr + '>' + formatStreamingLite(m.content) + '</div>';
        } else {
          html += '<div class="nova-bubble' + (m.temporaryFailure ? ' is-temp-error' : '') + '"' + dirAttr + '>' + formatRichText(m.content) + '</div>';
        }

        if (!isUser && (m.temporaryFailure || m.truncated)) {
          html += '<div class="nova-msg-actions">' +
            (m.truncated ? '<button type="button" class="nova-action-pill ds-continue-msg">Continue Response &rarr;</button>' : '') +
            '<button type="button" class="nova-action-pill ds-retry-msg" data-retry="' + esc(m.retryPrompt || state.lastUserPrompt || '') + '" data-mid="' + esc(m.id) + '">&#8635; Retry Request</button>' +
          '</div>';
        }

        if (!isUser && m.toolResult && m.toolResult.summary) {
          var s = m.toolResult.summary;
          var kv = Object.keys(s).map(function (k) {
            return '<span><strong>' + esc(k.replace(/([A-Z])/g, ' $1')) + ':</strong> ' + esc(s[k]) + '</span>';
          }).join(' &bull; ');
          html += '<div class="nova-tool-card"><strong>&#128202; Verified Workspace Data:</strong><div style="margin-top:4px;line-height:1.5;">' + kv + '</div></div>';
        }

        if (!isUser && m.actionDenied) {
          html += '<div class="nova-copilot-badge is-denied"><span>&#128274;</span><div><strong>Permission / Action Check:</strong> ' + esc(m.actionDenied.reason || 'Action not permitted.') + '</div></div>';
        }

        if (!isUser && m.clarification && Array.isArray(m.clarification.options) && m.clarification.options.length) {
          html += '<div class="nova-clarify-box"><strong>&#128269; Select exact option:</strong><div class="nova-clarify-opts">' +
            m.clarification.options.map(function (opt) {
              var lbl = typeof opt === 'string' ? opt : (opt.label || opt.name || opt.prompt || '');
              var val = typeof opt === 'string' ? opt : (opt.prompt || opt.label || opt.name || '');
              return '<button type="button" class="nova-clarify-btn ds-nova-clarify-opt" data-clarify="' + esc(val) + '">' + esc(lbl) + '</button>';
            }).join('') +
          '</div></div>';
        }

        if (!isUser && m.copilotAction) {
          var ca = m.copilotAction;
          var caReq = ca.request || {};
          if (ca.status === 'executed') {
            var latStr = ca.executionLatencyMs != null ? (' <span style="opacity:.75;font-weight:600;">(' + esc(ca.executionLatencyMs) + 'ms)</span>') : '';
            html += '<div class="nova-copilot-badge is-ok"><span>&#10003;</span><div><strong>' + (ca.verified !== false ? 'Executed &amp; Verified' : 'Executed') + ':</strong> ' + esc(ca.summary || caReq.title || 'Done') + latStr + '</div></div>';
          } else if (ca.status === 'running') {
            html += '<div class="nova-copilot-badge is-pending"><div>&#9881; Executing &amp; Verifying: ' + esc(caReq.title || caReq.actionId) + '...</div></div>';
          } else if (ca.status === 'pending_confirm' || ca.status === 'unsaved_confirm') {
            var pDesc = ca.status === 'unsaved_confirm'
              ? (ca.message || ('You have ' + (ca.cartCount || 1) + ' item(s) in your active POS cart. Proceed anyway?'))
              : ('Confirm "' + (caReq.title || caReq.actionId) + '"' + (caReq.params && Object.keys(caReq.params).length ? ' (' + JSON.stringify(caReq.params) + ')' : ''));
            html += '<div class="nova-copilot-badge is-pending">' +
              '<div><strong>' + (ca.status === 'unsaved_confirm' ? '&#9888; Unsaved POS Cart Draft' : '&#128737; Action Confirmation Required') + ':</strong> ' + esc(pDesc) + '</div>' +
              '<div class="nova-copilot-confirm-row">' +
                '<button type="button" class="nova-copilot-confirm-btn ds-nova-copilot-approve" data-mid="' + esc(m.id) + '">' + (ca.status === 'unsaved_confirm' ? 'Continue Anyway &rarr;' : 'Approve &amp; Execute &rarr;') + '</button>' +
                '<button type="button" class="nova-copilot-cancel-btn ds-nova-copilot-cancel" data-mid="' + esc(m.id) + '">Cancel</button>' +
              '</div>' +
            '</div>';
          } else if (ca.status === 'cancelled') {
            html += '<div class="nova-copilot-badge is-denied"><span>&times;</span><div>Action cancelled by user.</div></div>';
          } else if (ca.status === 'failed') {
            var actualNote = (ca.actualState && (ca.actualState.subModule || ca.actualState.module))
              ? (' <span style="opacity:.8;">[Current Screen: ' + esc(ca.actualState.subModule || ca.actualState.module) + ']</span>')
              : '';
            html += '<div class="nova-copilot-badge is-denied"><span>&#9888;</span><div><strong>Action Not Completed:</strong> ' + esc(ca.error || 'Could not verify execution.') + actualNote +
              (ca.request ? '<div class="nova-copilot-confirm-row"><button type="button" class="nova-copilot-confirm-btn ds-nova-copilot-retry" data-mid="' + esc(m.id) + '">Retry Action &#8635;</button></div>' : '') +
            '</div></div>';
          }
        }

        if (!isUser && m.guidedTour) {
          html += '<div class="nova-msg-actions"><button type="button" class="nova-action-pill ds-nova-run-tour" data-tour=\'' + esc(JSON.stringify(m.guidedTour)) + '\'>&#129517; ' + esc(m.guidedTour.buttonLabel) + ' &rarr;</button></div>';
        }

        if (!isUser && !m.truncated && !m.temporaryFailure && Array.isArray(m.actions) && m.actions.length) {
          html += '<div class="nova-msg-actions">' + m.actions.map(function (a) {
            if (a.type === 'compare') {
              return '<button type="button" class="nova-action-pill ds-nova-compare-pkg" data-slug="' + esc(a.slug || 'service-seo') + '">' + esc(a.label) + ' &rarr;</button>';
            }
            if (a.type === 'quote') {
              return '<button type="button" class="nova-action-pill ds-nova-quote-pkg" data-service="' + esc(a.service || '') + '">' + esc(a.label) + ' &rarr;</button>';
            }
            if (a.type === 'prompt') {
              return '<button type="button" class="nova-action-pill ds-nova-action-prompt" data-prompt="' + esc(a.promptText || a.label) + '">' + esc(a.label) + ' &rarr;</button>';
            }
            return '<a href="' + esc(a.href) + '" class="nova-action-pill">' + esc(a.label) + ' &rarr;</a>';
          }).join('') + '</div>';
        }

        if (!isUser && !m.truncated && !m.temporaryFailure && Array.isArray(m.serviceCards) && m.serviceCards.length) {
          html += '<div class="nova-svc-stack">' + m.serviceCards.map(function (sc) {
            var dels = Array.isArray(sc.deliverables) ? sc.deliverables.map(function (d) { return '<li>' + esc(d) + '</li>'; }).join('') : '';
            return '<div class="nova-service-card">' +
              '<div class="nova-svc-top"><strong>' + esc(sc.serviceName) + '</strong><span class="nova-svc-price">' + esc(sc.startingPrice) + '</span></div>' +
              (sc.billingPeriod ? '<div class="nova-svc-bill">' + esc(sc.billingPeriod) + '</div>' : '') +
              (sc.businessBenefit ? '<p class="nova-svc-benefit">' + esc(sc.businessBenefit) + '</p>' : '') +
              (dels ? '<ul class="nova-svc-list">' + dels + '</ul>' : '') +
              '<div class="nova-svc-btns">' +
                '<a href="' + esc(sc.serviceUrl || '/services') + '" class="nova-mini-link">View Service</a>' +
                '<button type="button" class="nova-action-pill ds-nova-compare-pkg" data-slug="' + esc(sc.slug) + '">Compare Packages</button>' +
                '<button type="button" class="nova-action-pill ds-nova-quote-pkg" data-service="' + esc(sc.serviceName) + '">Request Quotation &rarr;</button>' +
              '</div>' +
            '</div>';
          }).join('') + '</div>';
        }

        if (!isUser && !m.truncated && !m.temporaryFailure && m.comparisonServiceSlug) {
          html += '<div class="nova-msg-actions"><button type="button" class="nova-action-pill ds-nova-compare-pkg" data-slug="' + esc(m.comparisonServiceSlug) + '">Open Side-by-Side Package Comparison &rarr;</button></div>';
        }

        if (!isUser && !m.truncated && !m.temporaryFailure && m.leadIntentDetected && !(Array.isArray(m.serviceCards) && m.serviceCards.length)) {
          html += '<div class="nova-msg-actions"><button type="button" class="nova-action-pill ds-nova-open-lead-preview">&#9993; Request Customized Quotation &rarr;</button></div>';
        }

        if (!isUser && m.id !== 'welcome') {
          html += '<div class="nova-msg-tools">' +
            '<button type="button" class="nova-mini-btn ds-copy-msg" data-id="' + esc(m.id) + '">Copy</button>' +
            '<button type="button" class="nova-mini-btn ds-regen-msg">Regenerate</button>' +
            '<button type="button" class="nova-mini-btn ds-speak-msg" data-id="' + esc(m.id) + '">Listen</button>' +
            '<button type="button" class="nova-mini-btn ds-fb-btn" data-id="' + esc(m.id) + '" data-fb="up">&#128077;</button>' +
            '<button type="button" class="nova-mini-btn ds-fb-btn" data-id="' + esc(m.id) + '" data-fb="down">&#128078;</button>' +
          '</div>';
        }
        html += '</div>';
        return html;
      }).join('');

      listEl.scrollTop = listEl.scrollHeight;

      // Wire message tools
      listEl.querySelectorAll('.ds-copy-msg').forEach(function (b) {
        b.addEventListener('click', function () {
          var found = state.messages.find(function (x) { return x.id === b.dataset.id; });
          if (found && navigator.clipboard) {
            navigator.clipboard.writeText(found.content);
            b.textContent = 'Copied';
            setTimeout(function () { b.textContent = 'Copy'; }, 1500);
          }
        });
      });
      listEl.querySelectorAll('.ds-regen-msg').forEach(function (b) {
        b.addEventListener('click', function () {
          if (state.lastUserPrompt && !state.sending) sendMessage(state.lastUserPrompt);
        });
      });
      listEl.querySelectorAll('.ds-speak-msg').forEach(function (b) {
        b.addEventListener('click', function () {
          var found = state.messages.find(function (x) { return x.id === b.dataset.id; });
          if (found) {
            var old = state.voiceOut;
            state.voiceOut = true;
            speakText(found.content, found.language);
            state.voiceOut = old;
          }
        });
      });
      listEl.querySelectorAll('.ds-fb-btn').forEach(function (b) {
        b.addEventListener('click', function () {
          fetch(API_BASE + '?action=feedback', {
            method: 'POST',
            headers: getAuthHeaders(),
            body: JSON.stringify({ conversationId: state.conversationId, messageId: b.dataset.id, feedback: b.dataset.fb })
          }).catch(function () {});
          b.style.color = '#4F46E5';
        });
      });
      listEl.querySelectorAll('.ds-nova-run-tour').forEach(function (b) {
        b.addEventListener('click', function () {
          try {
            var tour = JSON.parse(b.getAttribute('data-tour'));
            if (global.dsRunNovaGuidedTour) global.dsRunNovaGuidedTour(tour);
            else if (tour.route) global.location.href = tour.route;
          } catch (_) {}
        });
      });
      listEl.querySelectorAll('.ds-nova-open-lead-preview').forEach(function (b) {
        b.addEventListener('click', function () { showLeadConfirmationCard(); });
      });
      listEl.querySelectorAll('.ds-nova-compare-pkg').forEach(function (b) {
        b.addEventListener('click', function () { showPackageComparisonCard(b.getAttribute('data-slug') || 'service-seo'); });
      });
      listEl.querySelectorAll('.ds-nova-quote-pkg').forEach(function (b) {
        b.addEventListener('click', function () { showLeadConfirmationCard({ selectedService: b.getAttribute('data-service') || '' }); });
      });
      listEl.querySelectorAll('.ds-nova-action-prompt').forEach(function (b) {
        b.addEventListener('click', function () {
          var p = b.getAttribute('data-prompt') || b.textContent;
          if (p && !state.sending) sendMessage(p);
        });
      });
      listEl.querySelectorAll('.ds-continue-msg').forEach(function (b) {
        b.addEventListener('click', function () {
          if (!state.sending) sendMessage('Please continue and complete your previous explanation cleanly without repeating what you already shared.');
        });
      });
      listEl.querySelectorAll('.ds-retry-msg').forEach(function (b) {
        b.addEventListener('click', function () {
          var p = b.getAttribute('data-retry') || state.lastUserPrompt;
          var mid = b.getAttribute('data-mid');
          if (p && !state.sending) sendMessage(p, { retryLast: true, replaceId: mid });
        });
      });
      function handleActionExecutionResult(msgObj, req, res) {
        var lang = msgObj.language || 'en';
        if (res && res.needsClarification) {
          var cands = Array.isArray(res.candidates) ? res.candidates : [];
          var qText = res.error || (lang === 'roman_ur'
            ? 'Ek se zyada matching options mile hain. Aap kis ko select karna chahte hain?'
            : (lang === 'ur' ? 'ایک سے زیادہ ملتے جلتے آپشن ملے ہیں۔ آپ کس کو منتخب کرنا چاہتے ہیں؟' : 'Multiple matching options were found. Which specific one would you like?'));
          msgObj.content = qText;
          msgObj.clarification = {
            question: qText,
            options: cands.map(function (c) {
              var nm = typeof c === 'string' ? c : (c.name || String(c));
              var pr = (c && c.sellingPrice != null) ? (' (Rs ' + c.sellingPrice + ')') : '';
              return { label: nm + pr, prompt: nm };
            })
          };
          msgObj.copilotAction = null;
          setBotMood('idle', 1600);
          return;
        }
        if (res && res.needsUnsavedCartConfirm) {
          msgObj.copilotAction = { status: 'unsaved_confirm', request: req, cartCount: res.cartCount, message: res.error };
          return;
        }
        if (res && res.ok && res.verified !== false) {
          var sum = res.summary || req.title || 'Completed';
          if (lang === 'roman_ur') {
            msgObj.content = 'Ji, **' + sum + '** verify aur execute ho gaya hai.';
          } else if (lang === 'ur') {
            msgObj.content = 'جی، **' + sum + '** مکمل اور تصدیق ہو گیا ہے۔';
          } else {
            msgObj.content = 'Done — **' + sum + '** is completed and verified.';
          }
          msgObj.clarification = null;
          msgObj.copilotAction = {
            status: 'executed',
            request: req,
            summary: res.summary,
            verified: res.verified,
            expectedState: res.expectedState || null,
            actualState: res.actualState || null,
            executionLatencyMs: res.executionLatencyMs
          };
          setBotMood('happy', 2400);
          setTimeout(function () {
            if (!state.sending) {
              updateContextLabel();
              renderSuggestions();
            }
          }, 120);
          return;
        }
        var errMsg = (res && res.error) || 'Execution could not be verified on the current screen.';
        if (lang === 'roman_ur') {
          msgObj.content = 'Maaf kijiye, yeh action verify ya complete nahi ho saka: ' + errMsg;
        } else if (lang === 'ur') {
          msgObj.content = 'معذرت، یہ عمل مکمل یا تصدیق نہیں ہو سکا: ' + errMsg;
        } else {
          msgObj.content = 'I could not complete or verify that action: ' + errMsg;
        }
        msgObj.copilotAction = {
          status: 'failed',
          request: req,
          error: errMsg,
          expectedState: res && res.expectedState ? res.expectedState : null,
          actualState: res && res.actualState ? res.actualState : null
        };
        setBotMood('error', 1800);
      }

      listEl.querySelectorAll('.ds-nova-clarify-opt').forEach(function (b) {
        b.addEventListener('click', function () {
          var val = b.getAttribute('data-clarify');
          if (val && !state.sending) sendMessage(val);
        });
      });
      listEl.querySelectorAll('.ds-nova-copilot-approve').forEach(function (b) {
        b.addEventListener('click', function () {
          var mid = b.getAttribute('data-mid');
          var found = state.messages.find(function (x) { return x.id === mid; });
          if (!found || !found.copilotAction || !global.dsExecuteNovaAction) return;
          var reqCopy = found.copilotAction.request;
          var wasUnsaved = found.copilotAction.status === 'unsaved_confirm';
          found.copilotAction = { status: 'running', request: reqCopy };
          found.content = found.language === 'roman_ur' ? 'Execute aur verify kiya ja raha hai...' : 'Executing and verifying...';
          renderMessages();
          global.dsExecuteNovaAction(reqCopy, {
            userConfirmed: true,
            ignoreUnsavedCart: wasUnsaved
          }).then(function (res) {
            handleActionExecutionResult(found, reqCopy, res);
            renderMessages();
          });
        });
      });
      listEl.querySelectorAll('.ds-nova-copilot-retry').forEach(function (b) {
        b.addEventListener('click', function () {
          var mid = b.getAttribute('data-mid');
          var found = state.messages.find(function (x) { return x.id === mid; });
          if (!found || !found.copilotAction || !found.copilotAction.request || !global.dsExecuteNovaAction) return;
          var reqCopy = found.copilotAction.request;
          found.copilotAction = { status: 'running', request: reqCopy };
          found.content = found.language === 'roman_ur' ? 'Dobara koshish aur verify ki ja rahi hai...' : 'Retrying execution and verification...';
          renderMessages();
          global.dsExecuteNovaAction(reqCopy, {
            userConfirmed: Boolean(reqCopy.requiresConfirmation),
            isRetry: true
          }).then(function (res) {
            handleActionExecutionResult(found, reqCopy, res);
            renderMessages();
          });
        });
      });
      listEl.querySelectorAll('.ds-nova-copilot-cancel').forEach(function (b) {
        b.addEventListener('click', function () {
          var mid = b.getAttribute('data-mid');
          var found = state.messages.find(function (x) { return x.id === mid; });
          if (!found || !found.copilotAction) return;
          if (global.dsLogNovaActionAudit) global.dsLogNovaActionAudit(found.copilotAction.request, 'cancelled_by_user', null);
          found.copilotAction = { status: 'cancelled', request: found.copilotAction.request };
          renderMessages();
        });
      });
    }

    function applyCopilotActionOutcome(msgObj, evObj) {
      msgObj.content = stripNovaActionMarkup(msgObj.content);
      msgObj.actionDenied = evObj.actionDenied || null;
      if (evObj.clarification && Array.isArray(evObj.clarification.options) && evObj.clarification.options.length) {
        msgObj.clarification = evObj.clarification;
      }
      var req = evObj.actionRequest || null;
      if (!req || evObj.temporaryFailure || evObj.truncated) return;
      if (req.requiresConfirmation) {
        msgObj.copilotAction = { status: 'pending_confirm', request: req };
        return;
      }
      if (!global.dsExecuteNovaAction) {
        msgObj.copilotAction = { status: 'failed', request: req, error: 'Client action dispatcher unavailable.' };
        return;
      }
      msgObj.content = msgObj.language === 'roman_ur'
        ? 'Execute aur verify kiya ja raha hai...'
        : (msgObj.language === 'ur' ? 'تصدیق اور عمل کیا جا رہا ہے...' : 'Executing and verifying on screen...');
      msgObj.copilotAction = { status: 'running', request: req };
      global.dsExecuteNovaAction(req, {}).then(function (res) {
        if (!res || !res.ok || res.needsClarification || res.needsUnsavedCartConfirm) {
          if (!res) res = { ok: false, error: 'No response from client action dispatcher.' };
        }
        var lang = msgObj.language || 'en';
        if (res.needsClarification) {
          var cands = Array.isArray(res.candidates) ? res.candidates : [];
          var qText = res.error || (lang === 'roman_ur'
            ? 'Ek se zyada matching options mile hain. Aap kis ko select karna chahte hain?'
            : 'Multiple matching options were found. Which specific one would you like?');
          msgObj.content = qText;
          msgObj.clarification = {
            question: qText,
            options: cands.map(function (c) {
              var nm = typeof c === 'string' ? c : (c.name || String(c));
              var pr = (c && c.sellingPrice != null) ? (' (Rs ' + c.sellingPrice + ')') : '';
              return { label: nm + pr, prompt: nm };
            })
          };
          msgObj.copilotAction = null;
          setBotMood('idle', 1600);
        } else if (res.needsUnsavedCartConfirm) {
          msgObj.copilotAction = { status: 'unsaved_confirm', request: req, cartCount: res.cartCount, message: res.error };
        } else if (res.ok && res.verified !== false) {
          var sum = res.summary || req.title || 'Completed';
          if (lang === 'roman_ur') {
            msgObj.content = 'Ji, **' + sum + '** verify aur execute ho gaya hai.';
          } else if (lang === 'ur') {
            msgObj.content = 'جی، **' + sum + '** مکمل اور تصدیق ہو گیا ہے۔';
          } else {
            msgObj.content = 'Done — **' + sum + '** is completed and verified.';
          }
          msgObj.clarification = null;
          msgObj.copilotAction = {
            status: 'executed',
            request: req,
            summary: res.summary,
            verified: res.verified,
            expectedState: res.expectedState || null,
            actualState: res.actualState || null,
            executionLatencyMs: res.executionLatencyMs
          };
          setBotMood('happy', 2400);
          setTimeout(function () {
            if (!state.sending) {
              updateContextLabel();
              renderSuggestions();
            }
          }, 120);
        } else {
          var errMsg = res.error || 'Action could not be completed or verified.';
          if (lang === 'roman_ur') {
            msgObj.content = 'Maaf kijiye, yeh action verify ya complete nahi ho saka: ' + errMsg;
          } else if (lang === 'ur') {
            msgObj.content = 'معذرت، یہ عمل مکمل یا تصدیق نہیں ہو سکا: ' + errMsg;
          } else {
            msgObj.content = 'I could not complete or verify that action: ' + errMsg;
          }
          msgObj.copilotAction = {
            status: 'failed',
            request: req,
            error: errMsg,
            expectedState: res.expectedState || null,
            actualState: res.actualState || null
          };
          setBotMood('error', 1800);
        }
        renderMessages();
      });
    }

    async function showPackageComparisonCard(serviceSlug) {
      var listEl = doc.getElementById('novaMessages');
      if (!listEl) return;
      var old = doc.getElementById('novaPackageCompareBox');
      if (old) old.remove();
      var box = doc.createElement('div');
      box.id = 'novaPackageCompareBox';
      box.className = 'nova-compare-card';
      box.innerHTML = '<strong>Loading verified packages...</strong>';
      listEl.appendChild(box);
      listEl.scrollTop = listEl.scrollHeight;
      try {
        var r = await fetch(API_BASE + '?action=packages&service=' + encodeURIComponent(serviceSlug || 'service-seo'));
        var d = await r.json();
        var pg = d && d.packageGroup;
        if (!pg || !Array.isArray(pg.plans)) {
          box.innerHTML = '<div style="display:flex;justify-content:space-between;align-items:center;"><strong>Package Information</strong><button type="button" class="nova-mini-btn" id="novaCloseCmpBtn">Close</button></div><p style="margin:6px 0 0;font-size:12px;">Custom quotation required for this exact scope. <button type="button" class="nova-action-pill ds-cmp-quote">Request Quotation</button></p>';
        } else {
          box.innerHTML =
            '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;">' +
              '<strong style="font-size:13px;">' + esc(pg.name) + ' — Verified Packages</strong>' +
              '<button type="button" class="nova-mini-btn" id="novaCloseCmpBtn">Close</button>' +
            '</div>' +
            '<div class="nova-cmp-grid">' +
              pg.plans.map(function (pl) {
                var dels = (pl.deliverables || []).slice(0, 4).map(function (item) { return '<li>' + esc(item) + '</li>'; }).join('');
                return '<div class="nova-cmp-tier">' +
                  '<div class="nova-cmp-head"><span>' + esc(pl.name) + '</span><strong>' + esc(pl.price) + '</strong></div>' +
                  '<div class="nova-cmp-sub">' + esc(pl.billing || '') + (pl.timeline ? ' · ' + esc(pl.timeline) : '') + '</div>' +
                  '<ul class="nova-svc-list">' + dels + '</ul>' +
                  (pl.scopeLimit ? '<div class="nova-cmp-limit">' + esc(pl.scopeLimit) + '</div>' : '') +
                  '<button type="button" class="nova-action-pill ds-cmp-select" data-svc="' + esc(pg.name) + '" data-pkg="' + esc(pl.name + ' (' + pl.price + ')') + '" style="margin-top:6px;width:100%;justify-content:center;">Select &amp; Request Quote &rarr;</button>' +
                '</div>';
              }).join('') +
            '</div>' +
            '<div style="font-size:10.5px;color:#64748B;margin-top:6px;">' + esc(d.disclaimer || pg.note || '') + '</div>';
        }
        listEl.scrollTop = listEl.scrollHeight;
        var cb = doc.getElementById('novaCloseCmpBtn');
        if (cb) cb.onclick = function () { box.remove(); };
        box.querySelectorAll('.ds-cmp-select').forEach(function (btn) {
          btn.onclick = function () {
            box.remove();
            showLeadConfirmationCard({ selectedService: btn.getAttribute('data-svc'), recommendedPackage: btn.getAttribute('data-pkg') });
          };
        });
        box.querySelectorAll('.ds-cmp-quote').forEach(function (btn) {
          btn.onclick = function () { box.remove(); showLeadConfirmationCard(); };
        });
      } catch (_) {
        box.innerHTML = '<div style="color:#B91C1C;font-size:12px;">Unable to load packages right now.</div>';
      }
    }

    function showLeadConfirmationCard(overridePrefill) {
      var listEl = doc.getElementById('novaMessages');
      if (!listEl) return;
      var existingCard = doc.getElementById('novaLeadConfirmCard');
      if (existingCard) existingCard.remove();
      var pre = Object.assign({}, state.quotationPrefill || {}, overridePrefill || {});
      var svcVal = pre.selectedService || '';
      var pkgVal = pre.recommendedPackage || '';
      var bizSummary = [pre.businessType, pre.platform ? ('Platform: ' + pre.platform) : ''].filter(Boolean).join(' · ');
      var subKey = 'q_' + Date.now() + '_' + Math.random().toString(36).slice(2, 7);

      var card = doc.createElement('div');
      card.id = 'novaLeadConfirmCard';
      card.className = 'nova-confirm-box';
      card.innerHTML =
        '<strong>&#128221; Request Personalized Quotation</strong>' +
        (bizSummary || pkgVal ? '<div style="margin:5px 0 8px;padding:7px 9px;border-radius:8px;background:#EEF2FF;font-size:11px;color:#3730A3;line-height:1.45;"><strong>Auto-filled from our chat:</strong> ' + esc([bizSummary, pkgVal ? ('Package: ' + pkgVal) : ''].filter(Boolean).join(' | ')) + '</div>' : '<p style="margin:4px 0 8px;color:#64748B;">Confirm your details before submitting to DigitalsNova.</p>') +
        '<input type="text" id="novaLeadHp" value="" style="display:none;" tabindex="-1">' +
        '<input type="text" id="novaLeadName" placeholder="Your Full Name *" required>' +
        '<input type="text" id="novaLeadBusiness" placeholder="Business / Store Name" value="' + esc(pre.businessType || '') + '">' +
        '<input type="text" id="novaLeadWebsite" placeholder="Website URL (if any)" value="' + esc(pre.websiteUrl || '') + '">' +
        '<input type="email" id="novaLeadEmail" placeholder="Work Email (or leave blank if WhatsApp provided)">' +
        '<input type="text" id="novaLeadPhone" placeholder="WhatsApp / Phone Number *">' +
        '<input type="text" id="novaLeadService" placeholder="Selected Service *" value="' + esc(svcVal || 'SEO / Web Growth') + '">' +
        '<div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;">' +
          '<input type="text" id="novaLeadBudget" placeholder="Budget (optional)" value="' + esc(pre.budget || '') + '">' +
          '<input type="text" id="novaLeadTimeline" placeholder="Timeline (e.g. 2 weeks)" value="' + esc(pre.timeline || '') + '">' +
        '</div>' +
        '<label style="display:flex;align-items:flex-start;gap:6px;font-size:11px;margin:4px 0 8px;cursor:pointer;"><input type="checkbox" id="novaLeadConsent" style="width:auto;"> I consent to DigitalsNova contacting me regarding this quotation per our Privacy Policy.</label>' +
        '<div style="display:flex;gap:8px;">' +
          '<button type="button" class="nova-send-btn" id="novaLeadConfirmBtn" style="height:34px;">Submit Quotation Request</button>' +
          '<button type="button" class="nova-action-pill" id="novaLeadCancelBtn">Cancel</button>' +
        '</div>' +
        '<div id="novaLeadStatus" style="margin-top:6px;font-weight:700;"></div>';
      listEl.appendChild(card);
      listEl.scrollTop = listEl.scrollHeight;

      doc.getElementById('novaLeadCancelBtn').onclick = function () { card.remove(); };
      doc.getElementById('novaLeadConfirmBtn').onclick = async function () {
        var st = doc.getElementById('novaLeadStatus');
        var consent = doc.getElementById('novaLeadConsent').checked;
        if (!consent) { st.style.color = '#EF4444'; st.textContent = 'Please check consent first.'; return; }
        var btn = doc.getElementById('novaLeadConfirmBtn');
        btn.disabled = true;
        btn.textContent = 'Submitting...';
        try {
          var res = await fetch(API_BASE + '?action=lead', {
            method: 'POST',
            headers: getAuthHeaders(),
            body: JSON.stringify({
              website_hp: doc.getElementById('novaLeadHp').value,
              consentAccepted: true,
              submissionKey: subKey,
              name: doc.getElementById('novaLeadName').value,
              business: doc.getElementById('novaLeadBusiness').value,
              websiteUrl: doc.getElementById('novaLeadWebsite').value,
              email: doc.getElementById('novaLeadEmail').value,
              phone: doc.getElementById('novaLeadPhone').value,
              service: doc.getElementById('novaLeadService').value || state.lastUserPrompt,
              recommendedPackage: pkgVal,
              budget: doc.getElementById('novaLeadBudget').value,
              timeline: doc.getElementById('novaLeadTimeline').value,
              platform: pre.platform || '',
              buyingStage: pre.buyingStage || 'quotation_request',
              objections: pre.objections || '',
              sourcePage: currentPage,
              notes: 'Conversation ID: ' + state.conversationId + ' | Last Query: ' + state.lastUserPrompt
            })
          });
          var data = await res.json();
          if (!res.ok || !data.success) throw new Error(data.error || 'Submission rejected');
          setBotMood('success', 2600);
          card.remove();
          state.messages.push({
            id: 'm_lead_' + Date.now(),
            role: 'assistant',
            content: 'Quotation request confirmed! Reference ID: `' + data.leadId + '`. Our DigitalsNova specialist team will follow up shortly with your tailored proposal.'
          });
          renderMessages();
        } catch (err) {
          setBotMood('error', 2000);
          st.style.color = '#EF4444';
          st.textContent = err.message || 'Submission failed. Please check fields and try again.';
        } finally {
          btn.disabled = false;
          btn.textContent = 'Submit Quotation Request';
        }
      };
    }

    async function sendMessage(rawText, opts) {
      opts = opts || {};
      var msg = String(rawText || '').trim();
      if (!msg || state.sending) return;
      state.sending = true;
      global.__dnNovaStreaming = true;
      state.lastUserPrompt = msg;
      state.abortCtrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
      var sendBtnEl = doc.getElementById('novaSendBtn');
      if (sendBtnEl) { sendBtnEl.textContent = 'Stop'; sendBtnEl.type = 'button'; }

      if (!opts.retryLast) {
        var promptInputEl = doc.getElementById('novaPromptInput');
        promptInputEl.value = '';
        promptInputEl.style.height = '40px';
        state.messages.push({ id: 'm_u_' + Date.now(), role: 'user', content: msg });
      } else if (opts.replaceId) {
        state.messages = state.messages.filter(function (x) { return x.id !== opts.replaceId; });
      }

      var assistantPlaceholder = { id: 'm_a_' + Date.now(), role: 'assistant', content: '', thinkingState: 'Thinking...', isStreaming: false, rtl: false };
      state.messages.push(assistantPlaceholder);
      renderMessages();
      setBotMood('thinking');

      function updateThinkingLabel(lbl) {
        assistantPlaceholder.thinkingState = lbl;
        var tEl = doc.getElementById('novaActiveThinkingBubble');
        if (tEl) tEl.innerHTML = '<span class="nova-status-dot"></span> ' + esc(lbl);
      }

      var prepTimer = setTimeout(function () {
        if (assistantPlaceholder.thinkingState && !assistantPlaceholder.content) {
          updateThinkingLabel('Preparing your response...');
        }
      }, 2200);
      var reconnectTimer = setTimeout(function () {
        if (assistantPlaceholder.thinkingState && !assistantPlaceholder.content) {
          updateThinkingLabel('Reconnecting...');
        }
      }, 4800);

      var streamRaf = 0;
      var streamFlushPending = false;
      var lastStreamPaintAt = 0;
      var streamShellMounted = false;
      var activeReader = null;

      function cancelPendingStreamPaint() {
        streamFlushPending = false;
        if (streamRaf && typeof global.cancelAnimationFrame === 'function') {
          try { global.cancelAnimationFrame(streamRaf); } catch (_) {}
          streamRaf = 0;
        }
      }

      function paintActiveStreamBubbleNow() {
        streamFlushPending = false;
        streamRaf = 0;
        lastStreamPaintAt = Date.now();
        var listEl = doc.getElementById('novaMessages');
        if (!streamShellMounted) {
          streamShellMounted = true;
          assistantPlaceholder.isStreaming = true;
          renderMessages();
          return;
        }
        var streamEl = doc.getElementById('novaActiveStreamBubble');
        if (streamEl) {
          streamEl.innerHTML = formatStreamingLite(assistantPlaceholder.content);
          if (assistantPlaceholder.rtl) streamEl.setAttribute('dir', 'rtl');
          if (listEl) listEl.scrollTop = listEl.scrollHeight;
        }
      }

      function scheduleStreamPaint() {
        if (streamFlushPending) return;
        streamFlushPending = true;
        var elapsed = Date.now() - lastStreamPaintAt;
        if (elapsed >= 55 && typeof global.requestAnimationFrame === 'function') {
          streamRaf = global.requestAnimationFrame(paintActiveStreamBubbleNow);
        } else {
          setTimeout(function () {
            if (!streamFlushPending) return;
            if (typeof global.requestAnimationFrame === 'function') {
              streamRaf = global.requestAnimationFrame(paintActiveStreamBubbleNow);
            } else {
              paintActiveStreamBubbleNow();
            }
          }, Math.max(16, 55 - elapsed));
        }
      }

      try {
        var telemetry = getLivePortalTelemetry();
        var res = await fetch(API_BASE + '?action=chat', {
          method: 'POST',
          headers: Object.assign({ Accept: 'text/event-stream' }, getAuthHeaders()),
          signal: state.abortCtrl ? state.abortCtrl.signal : undefined,
          body: JSON.stringify({
            message: msg,
            conversationId: state.conversationId,
            sessionKey: getSessionKey(),
            currentPage: (telemetry && telemetry.route) || currentPage,
            portalContext: telemetry,
            attachmentName: state.attachmentName || undefined,
            retryLast: Boolean(opts.retryLast),
            stream: true
          })
        });

        state.attachmentName = '';
        doc.getElementById('novaAttachmentBar').style.display = 'none';

        if (!res.ok) {
          var errJson = await res.json().catch(function () { return {}; });
          throw new Error(errJson.error || 'Unable to process request right now.');
        }

        var ctype = res.headers.get('content-type') || '';
        if (ctype.indexOf('text/event-stream') >= 0 && res.body) {
          activeReader = res.body.getReader();
          var decoder = new TextDecoder();
          var buffer = '';
          var sawDone = false;
          assistantPlaceholder.content = '';
          setBotMood('speaking');

          function handleSseBlock(evBlock) {
            var line = String(evBlock || '').replace(/^data:\s*/, '').trim();
            if (!line) return;
            try {
              var ev = JSON.parse(line);
              if (ev.type === 'meta') {
                if (ev.conversationId) state.conversationId = ev.conversationId;
                assistantPlaceholder.rtl = Boolean(ev.rtl);
              } else if (ev.type === 'status') {
                if (assistantPlaceholder.thinkingState && !assistantPlaceholder.content) {
                  updateThinkingLabel(ev.statusLabel || 'Reconnecting...');
                }
              } else if (ev.type === 'chunk') {
                clearTimeout(prepTimer);
                clearTimeout(reconnectTimer);
                assistantPlaceholder.thinkingState = '';
                assistantPlaceholder.content += (ev.delta || '');
                scheduleStreamPaint();
              } else if (ev.type === 'done') {
                sawDone = true;
                clearTimeout(prepTimer);
                clearTimeout(reconnectTimer);
                cancelPendingStreamPaint();
                assistantPlaceholder.isStreaming = false;
                assistantPlaceholder.thinkingState = '';
                assistantPlaceholder.id = ev.messageId || assistantPlaceholder.id;
                assistantPlaceholder.language = ev.language?.code || 'en';
                assistantPlaceholder.rtl = Boolean(ev.rtl);
                assistantPlaceholder.temporaryFailure = Boolean(ev.temporaryFailure);
                assistantPlaceholder.truncated = Boolean(ev.truncated);
                assistantPlaceholder.retryPrompt = (ev.temporaryFailure || ev.truncated) ? msg : '';
                var hidePortalMkt = (isPortalPagePath() || Boolean(telemetry.isPortal)) && !ev.allowPortalMarketingCards;
                if (!assistantPlaceholder.truncated && !assistantPlaceholder.temporaryFailure) {
                  assistantPlaceholder.actions = ev.actions || [];
                  assistantPlaceholder.serviceCards = hidePortalMkt ? [] : (ev.serviceCards || []);
                  assistantPlaceholder.comparisonServiceSlug = hidePortalMkt ? null : (ev.comparisonServiceSlug || null);
                  assistantPlaceholder.leadIntentDetected = hidePortalMkt ? false : Boolean(ev.leadIntentDetected);
                } else {
                  assistantPlaceholder.actions = [];
                  assistantPlaceholder.serviceCards = [];
                  assistantPlaceholder.comparisonServiceSlug = null;
                  assistantPlaceholder.leadIntentDetected = false;
                }
                if (ev.portalContext && typeof ev.portalContext === 'object') {
                  state.session = Object.assign({}, state.session, ev.portalContext);
                }
                assistantPlaceholder.toolResult = ev.toolResult || null;
                assistantPlaceholder.guidedTour = ev.guidedTour || null;
                if (ev.reply && !assistantPlaceholder.content) {
                  assistantPlaceholder.content = ev.reply;
                }
                applyCopilotActionOutcome(assistantPlaceholder, ev);
                if (ev.quotationPrefill) state.quotationPrefill = ev.quotationPrefill;
                if (ev.assistantMode) updateContextLabel(ev.assistantMode, ev.statusLabel);
                if (ev.suggestedQuestions) renderSuggestions(ev.suggestedQuestions);
                setBotMood(ev.robotMood || 'idle', 2400);
                renderMessages();
                if (!ev.temporaryFailure && !ev.truncated) speakText(assistantPlaceholder.content, assistantPlaceholder.language);
              }
            } catch (_) {}
          }

          while (true) {
            var chunk = await activeReader.read();
            if (chunk.done) break;
            buffer += decoder.decode(chunk.value, { stream: true });
            var parts = buffer.split('\n\n');
            buffer = parts.pop() || '';
            for (var pi = 0; pi < parts.length; pi++) handleSseBlock(parts[pi]);
          }
          if (buffer.trim()) handleSseBlock(buffer);
          if (!sawDone) {
            clearTimeout(prepTimer);
            clearTimeout(reconnectTimer);
            cancelPendingStreamPaint();
            assistantPlaceholder.isStreaming = false;
            assistantPlaceholder.thinkingState = '';
            assistantPlaceholder.truncated = true;
            assistantPlaceholder.retryPrompt = msg;
            assistantPlaceholder.actions = [];
            assistantPlaceholder.serviceCards = [];
            if (!assistantPlaceholder.content) {
              assistantPlaceholder.content = 'Connection interrupted before response finished. Click Retry below to complete cleanly.';
              assistantPlaceholder.temporaryFailure = true;
            }
            setBotMood('error', 2200);
            renderMessages();
          }
        } else {
          clearTimeout(prepTimer);
          clearTimeout(reconnectTimer);
          cancelPendingStreamPaint();
          assistantPlaceholder.isStreaming = false;
          assistantPlaceholder.thinkingState = '';
          var json = await res.json();
          assistantPlaceholder.id = json.messageId || assistantPlaceholder.id;
          assistantPlaceholder.content = json.reply || 'Done.';
          assistantPlaceholder.rtl = Boolean(json.rtl);
          assistantPlaceholder.temporaryFailure = Boolean(json.temporaryFailure);
          assistantPlaceholder.truncated = Boolean(json.truncated);
          assistantPlaceholder.retryPrompt = (json.temporaryFailure || json.truncated) ? msg : '';
          var hidePortalMktJson = (isPortalPagePath() || Boolean(telemetry.isPortal)) && !json.allowPortalMarketingCards;
          assistantPlaceholder.actions = (!json.truncated && !json.temporaryFailure) ? (json.actions || []) : [];
          assistantPlaceholder.serviceCards = (!json.truncated && !json.temporaryFailure && !hidePortalMktJson) ? (json.serviceCards || []) : [];
          assistantPlaceholder.comparisonServiceSlug = (!json.truncated && !json.temporaryFailure && !hidePortalMktJson) ? (json.comparisonServiceSlug || null) : null;
          assistantPlaceholder.toolResult = json.toolResult || null;
          assistantPlaceholder.guidedTour = json.guidedTour || null;
          assistantPlaceholder.leadIntentDetected = hidePortalMktJson ? false : Boolean(json.leadIntentDetected);
          applyCopilotActionOutcome(assistantPlaceholder, json);
          if (json.portalContext && typeof json.portalContext === 'object') {
            state.session = Object.assign({}, state.session, json.portalContext);
          }
          if (json.quotationPrefill) state.quotationPrefill = json.quotationPrefill;
          if (json.assistantMode) updateContextLabel(json.assistantMode, json.statusLabel);
          if (json.suggestedQuestions) renderSuggestions(json.suggestedQuestions);
          setBotMood(json.robotMood || 'idle', 2400);
          renderMessages();
          if (!json.temporaryFailure) speakText(assistantPlaceholder.content, json.language?.code);
        }
      } catch (err) {
        clearTimeout(prepTimer);
        clearTimeout(reconnectTimer);
        cancelPendingStreamPaint();
        assistantPlaceholder.isStreaming = false;
        assistantPlaceholder.thinkingState = '';
        if (err && err.name === 'AbortError') {
          if (!assistantPlaceholder.content) assistantPlaceholder.content = 'Generation stopped. You can edit or retry anytime.';
          assistantPlaceholder.temporaryFailure = true;
          assistantPlaceholder.retryPrompt = msg;
        } else {
          assistantPlaceholder.temporaryFailure = true;
          assistantPlaceholder.retryPrompt = msg;
          assistantPlaceholder.content = err.message || "I'm taking a little longer to respond right now. Your conversation is saved — click Retry below.";
        }
        setBotMood('error', 2600);
        renderMessages();
      } finally {
        clearTimeout(prepTimer);
        clearTimeout(reconnectTimer);
        cancelPendingStreamPaint();
        if (activeReader) {
          try { activeReader.cancel(); } catch (_) {}
          activeReader = null;
        }
        global.__dnNovaStreaming = false;
        state.sending = false;
        state.abortCtrl = null;
        if (sendBtnEl) { sendBtnEl.disabled = false; sendBtnEl.type = 'submit'; sendBtnEl.innerHTML = 'Send &uarr;'; }
      }
    }

    function formatSectorTitle(v) {
      var s = String(v || '').toUpperCase();
      if (s === 'RESTAURANT') return 'Restaurant & Cafe POS';
      if (s === 'CLINIC_HMS') return 'Hospital & Clinic HMS';
      if (s === 'PHARMACY') return 'Pharmacy POS';
      if (s === 'RETAIL_MART') return 'Retail Mart POS';
      return s || 'Portal';
    }

    function updateContextLabel(assistantMode, statusLabelText) {
      var ctxEl = doc.getElementById('novaContextLabel');
      if (!ctxEl) return;
      var s = state.session || {};
      var liveCtx = getLivePortalTelemetry();
      var inPortal = isPortalPagePath() || Boolean(liveCtx.isPortal);
      var mode = assistantMode || (state.assistantCfg && state.assistantCfg.assistantMode) || 'limited_knowledge_mode';
      // Strict white-label status tags — NEVER render external providers or technical model IDs to customers
      var modeBadge = mode === 'live_llm'
        ? '<span class="nova-mode-tag is-live">NOVA AI Online</span>'
        : mode === 'provider_temporarily_unavailable'
          ? '<span class="nova-mode-tag is-limited">Temporary Delay</span>'
          : '<span class="nova-mode-tag is-limited">NOVA AI Unavailable</span>';
      if (inPortal) {
        var tName = s.tenantName || liveCtx.tenantName || liveCtx.storeSubdomain || 'DigitalsNova Portal';
        var vName = s.softwareProduct || formatSectorTitle((s.vertical && s.vertical !== 'PUBLIC_WEB') ? s.vertical : liveCtx.sector);
        var screenLabel = liveCtx.subModule || liveCtx.module || '';
        var modPart = screenLabel ? (' · ' + screenLabel) : '';
        var wfBadge = (liveCtx.workflowState && liveCtx.workflowState.openModalTitle)
          ? (' [' + liveCtx.workflowState.openModalTitle + ']')
          : (liveCtx.workflowState && liveCtx.workflowState.selectedTable ? (' (' + liveCtx.workflowState.selectedTable + ')') : '');
        ctxEl.innerHTML = 'Workspace: <strong>' + esc(tName + ' · ' + vName + modPart + wfBadge) + '</strong>' + modeBadge;
      } else {
        var secPart = liveCtx.activeSection ? (' ' + liveCtx.activeSection) : '';
        ctxEl.innerHTML = 'Page: <strong>' + esc((currentPage === '/' ? 'Home' : currentPage.replace('/', '')) + secPart) + '</strong>' + modeBadge;
      }
    }

    async function hydrateSession(quietSync) {
      try {
        var telemetry = getLivePortalTelemetry();
        var lastLang = state.messages.length ? (state.messages[state.messages.length - 1].language || '') : '';
        var qs = [
          'action=session',
          'currentPage=' + encodeURIComponent(telemetry.route || currentPage),
          telemetry.platform ? ('platform=' + encodeURIComponent(telemetry.platform)) : '',
          telemetry.sector ? ('sector=' + encodeURIComponent(telemetry.sector)) : '',
          telemetry.module ? ('module=' + encodeURIComponent(telemetry.module)) : '',
          telemetry.subModule ? ('subModule=' + encodeURIComponent(telemetry.subModule)) : '',
          telemetry.branch ? ('branch=' + encodeURIComponent(telemetry.branch)) : '',
          telemetry.activeWorkflow ? ('workflow=' + encodeURIComponent(telemetry.activeWorkflow)) : '',
          (telemetry.workflowState && telemetry.workflowState.openModalTitle) ? ('modal=' + encodeURIComponent(telemetry.workflowState.openModalTitle)) : '',
          telemetry.isPwa ? 'isPwa=1' : '',
          telemetry.tenantName ? ('tenantHint=' + encodeURIComponent(telemetry.tenantName)) : '',
          lastLang ? ('lang=' + encodeURIComponent(lastLang)) : ''
        ].filter(Boolean).join('&');
        var res = await fetch(API_BASE + '?' + qs, { method: 'GET', headers: getAuthHeaders(), cache: 'no-store' });
        if (!res.ok) return;
        var data = await res.json();
        if (data && data.session) {
          state.session = data.session;
          state.assistantCfg = data.assistant || {};
          updateContextLabel(state.assistantCfg.assistantMode, state.assistantCfg.statusLabel);
          var inPortal = isPortalPagePath() || Boolean(telemetry.isPortal);
          if (inPortal) {
            var prodLabel = data.session.softwareProduct || formatSectorTitle(data.session.vertical !== 'PUBLIC_WEB' ? data.session.vertical : telemetry.sector);
            var tenantLabel = data.session.tenantName || telemetry.tenantName || 'your workspace';
            hoverBubble.textContent = 'Need help inside ' + tenantLabel + ' (' + prodLabel + ')?';
            var subEl = doc.getElementById('novaHeaderSubtitle');
            if (subEl) subEl.textContent = prodLabel + (telemetry.subModule ? (' · ' + telemetry.subModule) : (telemetry.module ? (' · ' + telemetry.module) : ' Assistant'));
          }
          if (Array.isArray(data.suggestedQuestions) && data.suggestedQuestions.length && !state.sending) {
            renderSuggestions(data.suggestedQuestions);
          }
          if (!quietSync && state.messages.length === 0) {
            var welcomeMsg = data.assistant && data.assistant.welcomeEn;
            if (inPortal && data.session.authenticated) {
              welcomeMsg = 'Welcome back **' + (data.session.name || data.session.role) + '**! I am synced to **' + (data.session.tenantName || telemetry.tenantName || 'your portal') + '** (' + (data.session.softwareProduct || formatSectorTitle(data.session.vertical)) + '). Ask me how any workflow, POS tab, or authorized report works.';
            } else if (inPortal) {
              var gProd = formatSectorTitle(telemetry.sector);
              welcomeMsg = 'Hi! I am **NOVA AI**, your **' + gProd + '** assistant. Ask me how tables, KOT, billing, inventory, or any module works — or sign in again once if you also want live sales & stock data.';
            } else if (!welcomeMsg) {
              welcomeMsg = 'Hi! I am **NOVA AI**, your DigitalsNova business growth consultant. Tell me what you are working on or trying to grow, and we will figure it out together.';
            }
            state.messages.push({ id: 'welcome', role: 'assistant', content: welcomeMsg });
            renderMessages();
          }
        }
      } catch (_) {}
    }

    // Wire Launcher & Panel Controls
    if (headerBot && headerBot.setPaused) headerBot.setPaused(true);
    launcherBtn.addEventListener('click', function () {
      panel.classList.add('is-open');
      panel.classList.remove('is-minimized');
      launcherRoot.style.display = 'none';
      if (launcherBot && launcherBot.setPaused) launcherBot.setPaused(true);
      if (headerBot && headerBot.setPaused) headerBot.setPaused(false);
      setBotMood('greeting', 1800);
      hydrateSession();
      renderSuggestions();
      setTimeout(function () { doc.getElementById('novaPromptInput').focus(); }, 100);
    });

    doc.getElementById('novaCloseBtn').addEventListener('click', function () {
      panel.classList.remove('is-open');
      launcherRoot.style.display = 'flex';
      if (headerBot && headerBot.setPaused) headerBot.setPaused(true);
      if (launcherBot && launcherBot.setPaused) launcherBot.setPaused(false);
      setBotMood('idle');
    });

    doc.getElementById('novaMinBtn').addEventListener('click', function () {
      panel.classList.toggle('is-minimized');
    });

    doc.getElementById('novaExpandBtn').addEventListener('click', function () {
      state.sizeStep = (state.sizeStep + 1) % 3;
      panel.classList.toggle('is-maximized', state.sizeStep === 1);
      panel.classList.toggle('is-fullscreen', state.sizeStep === 2);
    });

    doc.getElementById('novaThemeBtn').addEventListener('click', function () {
      panel.classList.toggle('is-dark');
      try { localStorage.setItem(THEME_STORAGE_KEY, panel.classList.contains('is-dark') ? 'dark' : 'light'); } catch (_) {}
    });

    doc.getElementById('novaNewChatBtn').addEventListener('click', function () {
      state.conversationId = 'conv_' + Date.now();
      state.messages = [{
        id: 'welcome',
        role: 'assistant',
        content: state.assistantCfg.welcomeEn || 'Started a new conversation. How can I help you today?'
      }];
      renderMessages();
      doc.getElementById('novaHistoryDrawer').classList.remove('is-open');
    });

    doc.getElementById('novaHistoryBtn').addEventListener('click', async function () {
      var drawer = doc.getElementById('novaHistoryDrawer');
      var willOpen = !drawer.classList.contains('is-open');
      drawer.classList.toggle('is-open', willOpen);
      if (!willOpen) return;
      drawer.innerHTML = '<strong>Loading recent history...</strong>';
      try {
        var r = await fetch(API_BASE + '?action=history&sessionKey=' + encodeURIComponent(getSessionKey()), { headers: getAuthHeaders() });
        var d = await r.json();
        var list = d.conversations || [];
        if (!list.length) {
          drawer.innerHTML = '<div style="display:flex;justify-content:space-between;align-items:center;"><strong>Conversation History</strong><button type="button" class="nova-action-pill" id="novaCloseHistBtn">Back</button></div><p style="font-size:12px;color:#64748B;">No saved conversations yet.</p>';
        } else {
          drawer.innerHTML = '<div style="display:flex;justify-content:space-between;align-items:center;"><strong>Recent Conversations</strong><button type="button" class="nova-action-pill" id="novaCloseHistBtn">Back</button></div>' +
            list.map(function (c) {
              var preview = (c.messages && c.messages[0] && c.messages[0].content) || 'Thread';
              return '<button type="button" class="nova-tool-card ds-hist-item" data-cid="' + esc(c.id) + '" style="text-align:left;cursor:pointer;"><strong>' + esc(preview.slice(0, 60)) + '</strong><div style="font-size:10.5px;color:#64748B;">' + esc(c.detectedLanguage || 'en') + ' &bull; ' + esc(String(c.updatedAt || '').slice(0, 16)) + '</div></button>';
            }).join('');
          drawer.querySelectorAll('.ds-hist-item').forEach(function (btn, idx) {
            btn.addEventListener('click', function () {
              state.conversationId = list[idx].id;
              state.messages = list[idx].messages || [];
              drawer.classList.remove('is-open');
              renderMessages();
            });
          });
        }
        doc.getElementById('novaCloseHistBtn').onclick = function () { drawer.classList.remove('is-open'); };
      } catch (_) {
        drawer.innerHTML = '<p>Unable to load history right now.</p>';
      }
    });

    doc.getElementById('novaClearMemoryBtn').addEventListener('click', async function () {
      await fetch(API_BASE + '?action=clear_history', {
        method: 'POST',
        headers: getAuthHeaders(),
        body: JSON.stringify({ sessionKey: getSessionKey() })
      }).catch(function () {});
      state.conversationId = 'conv_' + Date.now();
      state.messages = [{ id: 'welcome', role: 'assistant', content: 'Conversation memory cleared cleanly. Fresh start — what would you like to discuss?' }];
      renderMessages();
      renderSuggestions();
    });

    doc.getElementById('novaVoiceOutToggle').addEventListener('change', function (e) {
      state.voiceOut = Boolean(e.target.checked);
      try { localStorage.setItem(VOICE_OUT_KEY, state.voiceOut ? '1' : '0'); } catch (_) {}
      if (!state.voiceOut && 'speechSynthesis' in global) global.speechSynthesis.cancel();
    });

    // Optional Voice Mic Input (Never auto-activates!)
    doc.getElementById('novaMicBtn').addEventListener('click', function () {
      var SpeechRec = global.SpeechRecognition || global.webkitSpeechRecognition;
      if (!SpeechRec) {
        state.messages.push({ id: 'm_mic_err', role: 'assistant', content: 'Voice microphone input requires a Chromium/Edge browser supporting Web Speech API. Please type your message below.' });
        renderMessages();
        return;
      }
      if (state.isListening && state.recognition) {
        state.recognition.stop();
        return;
      }
      var rec = new SpeechRec();
      rec.lang = 'en-US';
      rec.interimResults = false;
      state.recognition = rec;
      state.isListening = true;
      setBotMood('listening');
      doc.getElementById('novaMicBtn').style.background = '#EEF2FF';
      rec.onresult = function (ev) {
        var transcript = ev.results?.[0]?.[0]?.transcript || '';
        if (transcript) doc.getElementById('novaPromptInput').value = transcript;
      };
      rec.onerror = function () {
        setBotMood('error', 1500);
      };
      rec.onend = function () {
        state.isListening = false;
        doc.getElementById('novaMicBtn').style.background = '';
        setBotMood('idle');
      };
      rec.start();
    });

    doc.getElementById('novaFileInput').addEventListener('change', function (e) {
      var file = e.target.files && e.target.files[0];
      if (!file) return;
      state.attachmentName = file.name;
      var bar = doc.getElementById('novaAttachmentBar');
      bar.style.display = 'flex';
      bar.style.alignItems = 'center';
      bar.style.gap = '8px';
      bar.innerHTML = '<span>Attached: ' + esc(file.name) + ' (' + Math.round(file.size / 1024) + ' KB)</span>';
      if (file.type && file.type.indexOf('image/') === 0 && typeof FileReader !== 'undefined') {
        var fr = new FileReader();
        fr.onload = function (ev) {
          var img = doc.createElement('img');
          img.src = ev.target.result;
          img.alt = file.name;
          img.style.cssText = 'width:32px;height:32px;object-fit:cover;border-radius:6px;border:1px solid #C7D2FE;';
          bar.prepend(img);
        };
        fr.readAsDataURL(file);
      }
    });

    doc.getElementById('novaLeadQuickBtn').addEventListener('click', showLeadConfirmationCard);
    doc.getElementById('novaEscalateBtn').addEventListener('click', function () {
      var listEl = doc.getElementById('novaMessages');
      if (!listEl || doc.getElementById('novaEscalateConfirmCard')) return;
      var card = doc.createElement('div');
      card.id = 'novaEscalateConfirmCard';
      card.className = 'nova-confirm-box';
      card.innerHTML =
        '<strong>&#128100; Confirm Escalation to DigitalsNova Human Specialist</strong>' +
        '<p style="margin:4px 0 8px;color:#64748B;">NOVA AI will mark this conversation for specialist review and provide a WhatsApp handoff link.</p>' +
        '<div style="display:flex;gap:8px;">' +
          '<button type="button" class="nova-send-btn" id="novaEscConfirmBtn" style="height:34px;">Confirm Escalation</button>' +
          '<button type="button" class="nova-action-pill" id="novaEscCancelBtn">Cancel</button>' +
        '</div>';
      listEl.appendChild(card);
      listEl.scrollTop = listEl.scrollHeight;
      doc.getElementById('novaEscCancelBtn').onclick = function () { card.remove(); };
      doc.getElementById('novaEscConfirmBtn').onclick = async function () {
        var btn = doc.getElementById('novaEscConfirmBtn');
        btn.disabled = true;
        try {
          var r = await fetch(API_BASE + '?action=escalate', {
            method: 'POST',
            headers: getAuthHeaders(),
            body: JSON.stringify({ conversationId: state.conversationId, reason: state.lastUserPrompt || 'Direct human specialist requested', currentPage: currentPage })
          });
          var d = await r.json();
          if (!r.ok || !d.success) throw new Error(d.error || 'Escalation failed');
          card.remove();
          setBotMood('success', 2000);
          state.messages.push({
            id: 'm_esc_' + Date.now(),
            role: 'assistant',
            content: d.message || 'Escalated to DigitalsNova Human Support.',
            actions: d.whatsappUrl ? [{ label: 'Continue on WhatsApp Support', href: d.whatsappUrl, type: 'cta' }] : []
          });
          renderMessages();
        } catch (err) {
          setBotMood('error', 1800);
          card.innerHTML += '<p style="color:#EF4444;margin-top:6px;">Unable to escalate cleanly right now.</p>';
        }
      };
    });

    var form = doc.getElementById('novaComposerForm');
    var textarea = doc.getElementById('novaPromptInput');
    textarea.addEventListener('input', function () {
      textarea.style.height = '40px';
      textarea.style.height = Math.min(112, Math.max(40, textarea.scrollHeight)) + 'px';
    });
    var sendBtnWire = doc.getElementById('novaSendBtn');
    if (sendBtnWire) {
      sendBtnWire.addEventListener('click', function () {
        if (state.sending && state.abortCtrl) {
          state.abortCtrl.abort();
        }
      });
    }
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!state.sending) sendMessage(textarea.value);
    });
    textarea.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        sendMessage(textarea.value);
      }
    });

    var ctxSyncTimer = null;
    var lastContextRenderKey = '';
    var lastSessionSyncKey = '';
    global.addEventListener('dn-nova-portal-context-changed', function (ev) {
      if (state.sending || global.__dnNovaStreaming) return;
      var t = (ev && ev.detail) || getLivePortalTelemetry();
      var rk = [t.verticalHint || t.sector, t.module, t.subModule, t.activeWorkflow, t.workflowState && t.workflowState.selectedTable, t.workflowState && t.workflowState.openModalTitle].join('|');
      if (rk === lastContextRenderKey) return;
      lastContextRenderKey = rk;
      updateContextLabel();
      var subEl = doc.getElementById('novaHeaderSubtitle');
      if (subEl && isPortalPagePath()) {
        subEl.textContent = formatSectorTitle((state.session && state.session.vertical !== 'PUBLIC_WEB') ? state.session.vertical : t.sector) + (t.subModule ? (' · ' + t.subModule) : (t.module ? (' · ' + t.module) : ' Assistant'));
      }
      renderSuggestions();
      var sk = [t.verticalHint || t.sector, t.module, t.subModule, t.activeWorkflow].join('|');
      if (panel.classList.contains('is-open') && sk !== lastSessionSyncKey) {
        lastSessionSyncKey = sk;
        if (ctxSyncTimer) clearTimeout(ctxSyncTimer);
        ctxSyncTimer = setTimeout(function () {
          if (!state.sending && !global.__dnNovaStreaming) hydrateSession(true);
        }, 650);
      }
    });
    global.addEventListener('dn-nova-auth-changed', function () {
      hydrateSession(false);
    });

    resetSleepTimer();
    global.dsNovaWidget = { open: function () { launcherBtn.click(); }, send: sendMessage, setMood: setBotMood, syncContext: hydrateSession };
  }

  // Lazy non-blocking init so Core Web Vitals (LCP / INP) are zero-impact
  function scheduleBoot() {
    if (typeof global.requestIdleCallback === 'function') {
      global.requestIdleCallback(bootNovaWidget, { timeout: 1200 });
    } else {
      setTimeout(bootNovaWidget, 250);
    }
  }

  if (doc.readyState === 'complete' || doc.readyState === 'interactive') {
    scheduleBoot();
  } else {
    doc.addEventListener('DOMContentLoaded', scheduleBoot);
  }
})(window, document);
