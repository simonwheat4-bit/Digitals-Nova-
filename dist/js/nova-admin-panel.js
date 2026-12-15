/**
 * NOVA AI — Integrated Super Admin Control Center (8 Subpages + Encrypted Key Config + Live Playground)
 * Mounts natively inside #dn-nova-superadmin-mount inside SuperAdminPanel & HostingerSidebar.
 * Subpages: overview | configuration | knowledge-base | conversations | playground | analytics | portals | security
 */
(function (global, doc) {
  'use strict';

  var API = '/api/nova-ai.php';
  var SAAS_API = '/api/nova-saas.php';
  var hostEl = null;
  var activeSubpage = 'overview';
  var embeddedMode = false;
  var onSubpageCallback = null;
  var dashboardData = null;
  var registryData = null;
  var saasData = null;
  var pgConvId = 'pg_' + Date.now();
  var pgHistory = [];
  var pgLastMeta = null;
  var pgSimState = {
    simulateVertical: 'RESTAURANT',
    simulateRole: 'STORE_ADMIN',
    module: 'POS Counter',
    subModule: '1. Dine-In Tables & POS',
    platform: 'desktop_pwa',
    isPwa: true,
    tenantName: 'United Foods'
  };
  var statusBanner = null;
  var triggerBtn = null;
  var autoDiscoverTried = {};
  var discoveringNow = false;

  var SUBPAGES = [
    { id: 'overview', label: 'AI Overview' },
    { id: 'configuration', label: 'AI Configuration' },
    { id: 'knowledge-base', label: 'Knowledge Base' },
    { id: 'conversations', label: 'Conversation History' },
    { id: 'playground', label: 'AI Playground' },
    { id: 'analytics', label: 'Usage & Analytics' },
    { id: 'portals', label: 'Portal Configuration' },
    { id: 'registry', label: 'Universal Action Registry' },
    { id: 'saas-platform', label: 'Commercial SaaS' },
    { id: 'security', label: 'Security & Audit Logs' }
  ];

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function renderPlaygroundMarkdown(text) {
    if (typeof global.NOVA_RENDER_MARKDOWN === 'function') {
      return global.NOVA_RENDER_MARKDOWN(text);
    }
    var src = String(text == null ? '' : text).replace(/\r\n?/g, '\n');
    if (!src.trim()) return '';
    function fmtInline(raw) {
      var s = esc(raw);
      s = s.replace(/`([^`\n]+)`/g, '<code class="nova-md-code">$1</code>');
      s = s.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, function (_, lbl, url) {
        if (/^(javascript|data|vbscript):/i.test(url)) return lbl;
        if (!/^(\/|#|https?:\/\/)/i.test(url)) return lbl;
        return '<a class="nova-md-link" href="' + esc(url) + '" target="_blank" rel="noopener noreferrer">' + lbl + '</a>';
      });
      s = s.replace(/\*\*([^*\n]+)\*\*/g, '<strong>$1</strong>');
      s = s.replace(/\*([^*\n]+)\*/g, '<em>$1</em>');
      return s;
    }
    var lines = src.split('\n');
    var out = [];
    for (var i = 0; i < lines.length; i++) {
      var ln = lines[i];
      if (!ln.trim()) continue;
      var hm = ln.match(/^\s*(#{1,4})\s+(.+)$/);
      if (hm) { out.push('<h3 class="nova-md-h">' + fmtInline(hm[2]) + '</h3>'); continue; }
      if (/^\s*[-*•]\s+/.test(ln)) {
        var items = [];
        while (i < lines.length && /^\s*[-*•]\s+/.test(lines[i])) { items.push('<li>' + fmtInline(lines[i].replace(/^\s*[-*•]\s+/, '')) + '</li>'); i++; }
        i--;
        out.push('<ul class="nova-md-list">' + items.join('') + '</ul>');
        continue;
      }
      if (/^\s*\d+\.\s+/.test(ln)) {
        var oitems = [];
        while (i < lines.length && /^\s*\d+\.\s+/.test(lines[i])) { oitems.push('<li>' + fmtInline(lines[i].replace(/^\s*\d+\.\s+/, '')) + '</li>'); i++; }
        i--;
        out.push('<ol class="nova-md-list is-ordered">' + oitems.join('') + '</ol>');
        continue;
      }
      out.push('<p class="nova-md-p">' + fmtInline(ln) + '</p>');
    }
    return '<div class="nova-pg-md">' + out.join('') + '</div>';
  }

  function authHeaders() {
    var h = { 'Content-Type': 'application/json' };
    try {
      var tok = localStorage.getItem('dn_nova_auth_token');
      if (tok) h.Authorization = 'Bearer ' + tok;
    } catch (_) {}
    return h;
  }

  function setBanner(ok, msg) {
    statusBanner = msg ? { ok: ok, msg: msg } : null;
  }

  async function apiPost(action, payload) {
    var r = await fetch(API + '?action=' + encodeURIComponent(action), {
      method: 'POST',
      headers: authHeaders(),
      body: JSON.stringify(payload || {})
    });
    var d = await r.json().catch(function () { return {}; });
    if (!r.ok && d.error) throw new Error(d.error);
    return d;
  }

  async function loadDashboard() {
    var r = await fetch(API + '?action=admin_dashboard', { headers: authHeaders(), cache: 'no-store' });
    if (r.status === 401 || r.status === 403) {
      var err = new Error('AUTH_REQUIRED');
      err.code = 403;
      throw err;
    }
    if (!r.ok) throw new Error('Unable to load NOVA AI dashboard.');
    dashboardData = await r.json();
    try {
      var rr = await fetch(API + '?action=admin_registry', { headers: authHeaders(), cache: 'no-store' });
      if (rr.ok) registryData = await rr.json();
    } catch (_) {}
    try {
      var sr = await fetch(SAAS_API + '?action=sa_overview', { headers: authHeaders(), cache: 'no-store' });
      if (sr.ok) saasData = await sr.json();
    } catch (_) {}
    return dashboardData;
  }

  function kpiBox(label, val, sub, accent) {
    return '<div style="background:#FFFFFF;border:1px solid #E2E8F0;border-left:4px solid ' + (accent || '#4F46E5') + ';border-radius:14px;padding:14px;">' +
      '<div style="font-size:10.5px;font-weight:800;color:#64748B;text-transform:uppercase;letter-spacing:.04em;">' + esc(label) + '</div>' +
      '<div style="font-size:22px;font-weight:900;color:#0F172A;margin-top:4px;">' + esc(val) + '</div>' +
      (sub ? '<div style="font-size:11px;color:#64748B;margin-top:3px;">' + esc(sub) + '</div>' : '') +
    '</div>';
  }

  function renderAuthGate(container) {
    container.innerHTML =
      '<div style="background:#FFFFFF;border:1px solid #E2E8F0;border-radius:18px;padding:28px;max-width:460px;margin:24px auto;box-shadow:0 10px 30px rgba(15,23,42,0.08);">' +
        '<div style="font-size:11px;font-weight:800;color:#4F46E5;text-transform:uppercase;letter-spacing:.06em;">Zero-Trust Server Verification</div>' +
        '<h3 style="margin:6px 0 8px;font-size:18px;font-weight:800;color:#0F172A;">Unlock NOVA AI Admin Controls</h3>' +
        '<p style="margin:0 0 16px;font-size:12.5px;color:#64748B;line-height:1.5;">Verify your Super Admin password with the server to manage encrypted API keys, Gemini integration, and live AI analytics.</p>' +
        '<form id="novaInlineSaAuthForm" style="display:grid;gap:10px;">' +
          '<input type="password" id="novaInlineSaPass" placeholder="Super Admin Password" required style="padding:10px 12px;border:1px solid #CBD5E1;border-radius:10px;font-size:13px;">' +
          '<div id="novaInlineSaErr" style="display:none;color:#DC2626;font-size:12px;font-weight:700;"></div>' +
          '<button type="submit" style="padding:10px 16px;border-radius:10px;border:none;background:#4F46E5;color:#FFFFFF;font-weight:800;font-size:13px;cursor:pointer;">Verify &amp; Open NOVA AI</button>' +
        '</form>' +
      '</div>';

    var f = doc.getElementById('novaInlineSaAuthForm');
    if (f) {
      f.onsubmit = async function (e) {
        e.preventDefault();
        var errBox = doc.getElementById('novaInlineSaErr');
        errBox.style.display = 'none';
        try {
          var pw = doc.getElementById('novaInlineSaPass').value;
          var rs = await fetch('/api/sync.php?action=login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ identifier: 'ubaid', password: pw })
          });
          var dt = await rs.json().catch(function () { return {}; });
          if (!rs.ok || !dt.success || !dt.novaToken) {
            throw new Error(dt.error || 'Server rejected credentials.');
          }
          localStorage.setItem('dn_nova_auth_token', dt.novaToken);
          global.dispatchEvent(new Event('dn-nova-auth-changed'));
          renderHost();
        } catch (ex) {
          errBox.textContent = ex.message || 'Verification failed.';
          errBox.style.display = 'block';
        }
      };
    }
  }

  function renderSubpageHtml() {
    var st = dashboardData.stats || {};
    var cfg = dashboardData.settings || {};
    var kb = dashboardData.knowledge || {};
    var convs = dashboardData.conversations || [];
    var logs = dashboardData.auditLogs || [];
    var health = cfg.connectionHealth || {};
    var hints = cfg.keyHints || {};
    var prov = cfg.provider || 'gemini';
    var modelMeta = (cfg.discoveredModelsMeta && cfg.discoveredModelsMeta[prov]) || {};
    var modelList = Array.isArray(cfg.discoveredModels && cfg.discoveredModels[prov])
      ? cfg.discoveredModels[prov].slice()
      : [];
    var routineInList = cfg.routineModel && modelList.indexOf(cfg.routineModel) !== -1;
    var complexInList = cfg.complexModel && modelList.indexOf(cfg.complexModel) !== -1;
    var isCustomRoutine = Boolean(cfg.routineModel && !routineInList);
    var isCustomComplex = Boolean(cfg.complexModel && !complexInList);

    // 1. AI OVERVIEW
    if (activeSubpage === 'overview') {
      var isLive = cfg.assistantMode === 'live_llm';
      var sucRate = st.successRate != null ? st.successRate + '%' : (health.status === 'connected' ? '100%' : '—');
      return (
        '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(175px,1fr));gap:12px;">' +
          kpiBox('AI Engine Status', cfg.enabled === false ? 'Paused' : (isLive ? 'Live LLM Ready' : 'Fallback Mode'), (prov.toUpperCase() + ' • ' + (cfg.activeModel || 'limited-rag')), isLive ? '#10B981' : '#F59E0B') +
          kpiBox('Success Rate', sucRate, (st.timeoutCount || 0) + ' timeouts • ' + (st.retryCount || 0) + ' retries', Number(st.successRate ?? 100) >= 95 ? '#10B981' : '#F59E0B') +
          kpiBox('Total Requests', st.totalRequests || 0, (st.websiteRequests || 0) + ' web • ' + (st.portalRequests || 0) + ' portal', '#4F46E5') +
          kpiBox('Latency & TTFB', (health.latencyMs || st.avgLatencyMs || 0) + ' ms', 'Avg TTFB ' + (st.avgTtfbMs || 0) + ' ms', '#0EA5E9') +
          kpiBox('Tokens Consumed', ((st.totalTokensIn || 0) + (st.totalTokensOut || 0)).toLocaleString(), 'Est. $' + Number(st.estimatedCostUsd || 0).toFixed(4), '#8B5CF6') +
          kpiBox('Quotations & Leads', (st.quotationsSubmitted || st.qualifiedLeads || 0), (kb.docCount || 0) + ' KB docs • ' + convs.length + ' threads', '#10B981') +
        '</div>' +
        '<div style="margin-top:16px;display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:14px;">' +
          '<div style="background:#FFFFFF;border:1px solid #E2E8F0;border-radius:14px;padding:16px;">' +
            '<h4 style="margin:0 0 8px;font-size:14px;font-weight:800;color:#0F172A;">Centralized Provider &amp; Encryption Status</h4>' +
            '<p style="margin:0 0 10px;font-size:12px;color:#64748B;">One encrypted server-side configuration powers DigitalsNova public website + Clinics HMS + Pharmacy, Restaurant &amp; Retail POS portals.</p>' +
            '<div style="display:flex;flex-wrap:wrap;gap:6px;">' +
              Object.keys(cfg.configuredProviders || {}).map(function (k) {
                var ready = cfg.configuredProviders[k];
                return '<span style="padding:4px 10px;border-radius:999px;font-size:11px;font-weight:800;background:' + (ready ? '#ECFDF5' : '#F1F5F9') + ';color:' + (ready ? '#047857' : '#64748B') + ';border:1px solid ' + (ready ? '#A7F3D0' : '#E2E8F0') + ';">' + esc(k.toUpperCase()) + ': ' + (ready ? 'Encrypted Key Active' : 'Unconfigured') + '</span>';
              }).join('') +
            '</div>' +
            '<div style="margin-top:14px;display:flex;gap:8px;flex-wrap:wrap;">' +
              '<button type="button" class="ds-nv-jump" data-sub="configuration" style="padding:8px 14px;border-radius:10px;border:none;background:#4F46E5;color:#FFFFFF;font-size:12px;font-weight:800;cursor:pointer;">Configure Gemini API Key &rarr;</button>' +
              '<button type="button" class="ds-nv-jump" data-sub="playground" style="padding:8px 14px;border-radius:10px;border:1px solid #CBD5E1;background:#FFFFFF;color:#0F172A;font-size:12px;font-weight:700;cursor:pointer;">Open AI Playground</button>' +
            '</div>' +
          '</div>' +
          '<div style="background:#FFFFFF;border:1px solid #E2E8F0;border-radius:14px;padding:16px;">' +
            '<h4 style="margin:0 0 8px;font-size:14px;font-weight:800;color:#0F172A;">Connection Diagnostics</h4>' +
            '<div style="font-size:12px;color:#334155;display:grid;gap:6px;">' +
              '<div><strong>Status:</strong> <span style="font-weight:800;color:' + (health.status === 'connected' ? '#047857' : (health.status === 'error' ? '#DC2626' : '#D97706')) + ';">' + esc(String(health.status || 'untested').toUpperCase()) + '</span></div>' +
              '<div><strong>Last Successful API Call:</strong> ' + esc(health.lastSuccessAt ? String(health.lastSuccessAt).replace('T', ' ').slice(0, 19) : 'None recorded yet') + '</div>' +
              '<div><strong>Active Model:</strong> <code>' + esc(cfg.routineModel || 'Not selected yet — Refresh Models') + '</code></div>' +
              (health.lastError ? '<div style="color:#DC2626;background:#FEF2F2;padding:6px 8px;border-radius:8px;font-size:11px;"><strong>Error:</strong> ' + esc(health.lastError) + '</div>' : '') +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }

    // 2. AI CONFIGURATION
    if (activeSubpage === 'configuration') {
      var hColor = health.status === 'connected' ? '#047857' : (health.status === 'error' ? '#DC2626' : '#B45309');
      var hBg = health.status === 'connected' ? '#ECFDF5' : (health.status === 'error' ? '#FEF2F2' : '#FFFBEB');
      return (
        '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:16px;align-items:start;">' +
          '<form id="novaCfgForm" style="background:#FFFFFF;border:1px solid #E2E8F0;border-radius:16px;padding:18px;display:grid;gap:12px;font-size:12.5px;">' +
            '<div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #F1F5F9;padding-bottom:10px;">' +
              '<div><h4 style="margin:0;font-size:15px;font-weight:800;color:#0F172A;">Provider &amp; Encrypted Credentials</h4><div style="font-size:11px;color:#64748B;">AES-256-GCM encrypted at rest · Separate master key · Write-only UI</div></div>' +
              '<label style="display:inline-flex;align-items:center;gap:6px;font-weight:800;color:#0F172A;cursor:pointer;"><input type="checkbox" id="cfgEnabled"' + (cfg.enabled !== false ? ' checked' : '') + ' style="width:16px;height:16px;accent-color:#4F46E5;"> NOVA AI Active</label>' +
            '</div>' +
            '<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">' +
              '<label style="font-weight:700;color:#334155;">Primary AI Provider' +
                '<select id="cfgProvider" style="margin-top:4px;width:100%;padding:8px 10px;border:1px solid #CBD5E1;border-radius:10px;background:#F8FAFC;">' +
                  [['gemini', 'Google Gemini (Official REST)'], ['openai', 'OpenAI GPT'], ['anthropic', 'Anthropic Claude'], ['openrouter', 'OpenRouter Gateway'], ['local', 'Local / Ollama OpenAI-Compat']].map(function (p) {
                    return '<option value="' + p[0] + '"' + (prov === p[0] ? ' selected' : '') + '>' + p[1] + '</option>';
                  }).join('') +
                '</select>' +
              '</label>' +
              '<label style="font-weight:700;color:#334155;">Fallback Provider' +
                '<select id="cfgFallback" style="margin-top:4px;width:100%;padding:8px 10px;border:1px solid #CBD5E1;border-radius:10px;background:#F8FAFC;">' +
                  '<option value="">None (Fallback RAG Only)</option>' +
                  ['gemini', 'openai', 'anthropic', 'openrouter', 'local'].map(function (p) {
                    return '<option value="' + p + '"' + (cfg.fallbackProvider === p ? ' selected' : '') + '>' + p.toUpperCase() + '</option>';
                  }).join('') +
                '</select>' +
              '</label>' +
            '</div>' +
            '<div style="background:#F8FAFC;border:1px solid #E2E8F0;border-radius:12px;padding:12px;">' +
              '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">' +
                '<span style="font-weight:800;color:#0F172A;">' + esc(prov.toUpperCase()) + ' API Key (Write-Only)</span>' +
                '<span style="font-size:11px;font-weight:700;color:' + (cfg.configuredProviders && cfg.configuredProviders[prov] ? '#047857' : '#64748B') + ';">' + (hints[prov] ? 'Saved: ' + esc(hints[prov]) : 'Not set yet') + '</span>' +
              '</div>' +
              '<div style="display:flex;gap:6px;align-items:center;">' +
                '<input type="password" id="cfgActiveApiKey" autocomplete="new-password" placeholder="' + (hints[prov] ? 'Leave blank to keep saved encrypted key, or paste new key to replace' : 'Paste your ' + prov.toUpperCase() + ' API key here...') + '" style="flex:1;padding:9px 10px;border:1px solid #CBD5E1;border-radius:10px;background:#FFFFFF;font-size:12.5px;">' +
                '<button type="button" id="cfgToggleEye" style="padding:8px 10px;border:1px solid #CBD5E1;border-radius:10px;background:#FFFFFF;font-size:11px;font-weight:700;cursor:pointer;">Show</button>' +
                (hints[prov] ? '<button type="button" id="cfgClearKeyBtn" style="padding:8px 10px;border:1px solid #FECACA;border-radius:10px;background:#FEF2F2;color:#DC2626;font-size:11px;font-weight:700;cursor:pointer;">Remove Key</button>' : '') +
              '</div>' +
              (prov === 'local' ? '<label style="display:block;margin-top:8px;font-weight:700;">Local Base URL<input id="cfgLocalUrl" value="' + esc(cfg.localBaseUrl || 'http://127.0.0.1:11434/v1') + '" style="margin-top:4px;width:100%;padding:8px;border:1px solid #CBD5E1;border-radius:10px;background:#FFFFFF;"></label>' : '') +
            '</div>' +
            '<div style="background:#F8FAFC;border:1px solid #E2E8F0;border-radius:12px;padding:12px;display:grid;gap:10px;">' +
              '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">' +
                '<div style="font-size:11.5px;color:#475569;">' +
                  '<strong>Available Models (' + modelList.length + ')</strong>' +
                  (modelMeta.fetchedAt ? ' &bull; Synced ' + esc(String(modelMeta.fetchedAt).replace('T', ' ').slice(0, 16)) : '') +
                  (prov === 'gemini' && modelMeta.verifiedFlashLite ? ' <span style="margin-left:4px;padding:2px 7px;border-radius:999px;background:#ECFDF5;color:#047857;font-size:10px;font-weight:800;">gemini-3.5-flash-lite verified</span>' : '') +
                '</div>' +
                '<button type="button" id="cfgDiscoverBtn" ' + (discoveringNow ? 'disabled' : '') + ' style="padding:6px 12px;border-radius:8px;border:1px solid #4F46E5;background:#EEF2FF;color:#4F46E5;font-size:11.5px;font-weight:800;cursor:pointer;">' + (discoveringNow ? 'Refreshing...' : '&#8635; Refresh Models') + '</button>' +
              '</div>' +
              '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:10px;">' +
                '<div>' +
                  '<label style="font-weight:700;color:#334155;display:block;">Primary Model' +
                    '<select id="cfgRoutineModel" style="margin-top:4px;width:100%;padding:8px 10px;border:1px solid #CBD5E1;border-radius:10px;background:#FFFFFF;">' +
                      (modelList.length ? '' : '<option value="">-- Click Refresh Models or enter Custom ID --</option>') +
                      modelList.map(function (m) { return '<option value="' + esc(m) + '"' + (cfg.routineModel === m ? ' selected' : '') + '>' + esc(m) + '</option>'; }).join('') +
                      '<option value="__custom__"' + (isCustomRoutine ? ' selected' : '') + '>Custom Model ID...</option>' +
                    '</select>' +
                  '</label>' +
                  '<input id="cfgCustomRoutineModel" value="' + esc(isCustomRoutine ? cfg.routineModel : '') + '" placeholder="Custom Primary Model ID (e.g. gemini-3.5-flash-lite)" style="margin-top:6px;width:100%;padding:7px 9px;border:1px solid #CBD5E1;border-radius:8px;background:#FFFFFF;font-size:11.5px;display:' + (isCustomRoutine || !modelList.length ? 'block' : 'none') + ';">' +
                '</div>' +
                '<div>' +
                  '<label style="font-weight:700;color:#334155;display:block;">Reasoning / Complex Model' +
                    '<select id="cfgComplexModel" style="margin-top:4px;width:100%;padding:8px 10px;border:1px solid #CBD5E1;border-radius:10px;background:#FFFFFF;">' +
                      (modelList.length ? '' : '<option value="">-- Click Refresh Models or enter Custom ID --</option>') +
                      modelList.map(function (m) { return '<option value="' + esc(m) + '"' + (cfg.complexModel === m ? ' selected' : '') + '>' + esc(m) + '</option>'; }).join('') +
                      '<option value="__custom__"' + (isCustomComplex ? ' selected' : '') + '>Custom Model ID...</option>' +
                    '</select>' +
                  '</label>' +
                  '<input id="cfgCustomComplexModel" value="' + esc(isCustomComplex ? cfg.complexModel : '') + '" placeholder="Custom Complex Model ID (e.g. gemini-3.5-flash)" style="margin-top:6px;width:100%;padding:7px 9px;border:1px solid #CBD5E1;border-radius:8px;background:#FFFFFF;font-size:11.5px;display:' + (isCustomComplex || !modelList.length ? 'block' : 'none') + ';">' +
                '</div>' +
              '</div>' +
            '</div>' +
            '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:10px;">' +
              '<label style="font-weight:700;">Max Tokens<input type="number" id="cfgMaxTokens" min="128" max="8192" value="' + esc(cfg.maxTokensPerResponse || 1400) + '" style="margin-top:4px;width:100%;padding:8px;border:1px solid #CBD5E1;border-radius:10px;"></label>' +
              '<label style="font-weight:700;">Temperature<input type="number" id="cfgTemp" step="0.05" min="0" max="1.5" value="' + esc(cfg.temperature ?? 0.55) + '" style="margin-top:4px;width:100%;padding:8px;border:1px solid #CBD5E1;border-radius:10px;"></label>' +
              '<label style="font-weight:700;">Daily Request Limit<input type="number" id="cfgDailyLimit" min="10" value="' + esc(cfg.dailyRequestLimit || 1500) + '" style="margin-top:4px;width:100%;padding:8px;border:1px solid #CBD5E1;border-radius:10px;"></label>' +
              '<label style="font-weight:700;">Monthly Token Cap<input type="number" id="cfgMonthlyCap" min="10000" value="' + esc(cfg.monthlyTokenCap || 5000000) + '" style="margin-top:4px;width:100%;padding:8px;border:1px solid #CBD5E1;border-radius:10px;"></label>' +
            '</div>' +
            '<label style="font-weight:700;">Global System Instructions<textarea id="cfgSysPrompt" rows="3" style="margin-top:4px;width:100%;padding:8px 10px;border:1px solid #CBD5E1;border-radius:10px;font-size:12px;">' + esc(cfg.systemInstructions || '') + '</textarea></label>' +
            (function () {
              var si = cfg.salesIntelligence || {};
              return '<div style="background:#F8FAFC;border:1px solid #E2E8F0;border-radius:12px;padding:12px;display:grid;gap:10px;">' +
                '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">' +
                  '<strong style="font-size:13px;color:#0F172A;">Sales Intelligence &amp; Objection Reasoning</strong>' +
                  '<select id="cfgSalesTone" style="padding:6px 10px;border:1px solid #CBD5E1;border-radius:8px;background:#FFFFFF;font-size:11.5px;font-weight:700;">' +
                    [['consultative_confident', 'Tone: Consultative & Confident'], ['advisory_soft', 'Tone: Advisory (Soft Touch)'], ['direct_conversion', 'Tone: ROI-Clear Conversion']].map(function (t) {
                      return '<option value="' + t[0] + '"' + ((si.persuasionTone || 'consultative_confident') === t[0] ? ' selected' : '') + '>' + t[1] + '</option>';
                    }).join('') +
                  '</select>' +
                '</div>' +
                '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(175px,1fr));gap:6px;font-size:11.5px;">' +
                  '<label style="display:flex;align-items:center;gap:6px;cursor:pointer;"><input type="checkbox" id="cfgSalesObjection"' + (si.objectionHandlingEnabled !== false ? ' checked' : '') + '> Objection Handling Engine</label>' +
                  '<label style="display:flex;align-items:center;gap:6px;cursor:pointer;"><input type="checkbox" id="cfgSalesValue"' + (si.valueSellingEnabled !== false ? ' checked' : '') + '> Value-Based Selling</label>' +
                  '<label style="display:flex;align-items:center;gap:6px;cursor:pointer;"><input type="checkbox" id="cfgSalesBenefit"' + (si.benefitExplanationEnabled !== false ? ' checked' : '') + '> Feature &rarr; Benefit &rarr; Value</label>' +
                  '<label style="display:flex;align-items:center;gap:6px;cursor:pointer;"><input type="checkbox" id="cfgSalesBudget"' + (si.budgetRecommendationsEnabled !== false ? ' checked' : '') + '> Budget Recommendations</label>' +
                  '<label style="display:flex;align-items:center;gap:6px;cursor:pointer;"><input type="checkbox" id="cfgSalesActions"' + (si.contextualActionsEnabled !== false ? ' checked' : '') + '> Contextual Action Pills</label>' +
                '</div>' +
                '<label style="font-weight:700;font-size:11.5px;color:#334155;">Verified DigitalsNova Differentiators (grounding for "Why Choose Us?")<textarea id="cfgSalesDiffs" rows="3" style="margin-top:4px;width:100%;padding:7px 9px;border:1px solid #CBD5E1;border-radius:8px;background:#FFFFFF;font-size:11.5px;">' + esc(si.verifiedDifferentiators || '') + '</textarea></label>' +
                '<label style="font-weight:700;font-size:11.5px;color:#334155;">Approved Claims &amp; Guardrails<textarea id="cfgSalesClaims" rows="2" style="margin-top:4px;width:100%;padding:7px 9px;border:1px solid #CBD5E1;border-radius:8px;background:#FFFFFF;font-size:11.5px;">' + esc(si.approvedServiceClaims || '') + '</textarea></label>' +
              '</div>';
            })() +
            '<div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:space-between;align-items:center;padding-top:4px;">' +
              '<label style="display:inline-flex;align-items:center;gap:6px;font-weight:700;cursor:pointer;"><input type="checkbox" id="cfgVoice"' + (cfg.voiceEnabled ? ' checked' : '') + '> Voice STT / TTS Enabled</label>' +
              '<div style="display:flex;gap:8px;">' +
                '<button type="button" id="cfgTestBtn" style="padding:9px 15px;border-radius:10px;border:1px solid #0F172A;background:#FFFFFF;color:#0F172A;font-size:12.5px;font-weight:800;cursor:pointer;">Test Connection</button>' +
                '<button type="submit" id="cfgSaveBtn" style="padding:9px 16px;border-radius:10px;border:none;background:#4F46E5;color:#FFFFFF;font-size:12.5px;font-weight:800;cursor:pointer;">Save Configuration</button>' +
              '</div>' +
            '</div>' +
          '</form>' +
          '<div style="display:grid;gap:12px;">' +
            '<div style="background:' + hBg + ';border:1px solid ' + hColor + ';border-radius:16px;padding:16px;">' +
              '<div style="font-size:10.5px;font-weight:800;text-transform:uppercase;color:' + hColor + ';">Live Connection Telemetry</div>' +
              '<div style="font-size:18px;font-weight:900;color:#0F172A;margin-top:4px;">' + (health.status === 'connected' ? 'Connected &amp; Verified' : (health.status === 'error' ? 'Connection Error' : 'Pending Test')) + '</div>' +
              '<div style="margin-top:8px;font-size:12px;color:#334155;display:grid;gap:4px;">' +
                '<div><strong>Provider / Model:</strong> ' + esc((health.provider || prov) + ' / ' + (health.model || cfg.routineModel || '')) + '</div>' +
                '<div><strong>Response Latency:</strong> ' + esc(health.latencyMs != null ? health.latencyMs + ' ms' : 'Not tested yet') + '</div>' +
                '<div><strong>Last Successful API Request:</strong> ' + esc(health.lastSuccessAt ? String(health.lastSuccessAt).replace('T', ' ').slice(0, 19) : 'None yet') + '</div>' +
                '<div><strong>Last Checked:</strong> ' + esc(health.lastCheckedAt ? String(health.lastCheckedAt).replace('T', ' ').slice(0, 19) : '—') + '</div>' +
                (health.lastDiagnostics ? '<div style="font-size:11.5px;color:#475569;"><strong>Network Metrics:</strong> HTTP ' + esc(health.lastDiagnostics.httpStatus ?? '—') + ' | Connect ' + esc((health.lastDiagnostics.connectTimeMs ?? '—') + 'ms') + ' | TTFB ' + esc((health.lastDiagnostics.ttfbMs ?? '—') + 'ms') + ' | Attempts ' + esc(health.lastDiagnostics.attempts || 1) + '</div>' : '') +
                (health.lastError ? '<div style="margin-top:6px;padding:8px;border-radius:8px;background:#FFFFFF;border:1px solid #FECACA;color:#B91C1C;font-size:11.5px;"><strong>Sanitized Diagnostics:</strong> ' + esc(health.lastError) + '</div>' : '') +
              '</div>' +
            '</div>' +
            '<div style="background:#FFFFFF;border:1px solid #E2E8F0;border-radius:16px;padding:16px;font-size:12px;color:#475569;line-height:1.55;">' +
              '<strong style="color:#0F172A;display:block;margin-bottom:6px;">Security Guarantees</strong>' +
              '&bull; Keys are encrypted on the server with AES-256-GCM before storage.<br>' +
              '&bull; Master encryption key lives separately from settings JSON.<br>' +
              '&bull; API keys are never sent back to browser code, localStorage, or chat logs.<br>' +
              '&bull; Test Connection sends an actual live generation call (never mocked).' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }

    // 3. KNOWLEDGE BASE
    if (activeSubpage === 'knowledge-base') {
      return (
        '<div style="background:#FFFFFF;border:1px solid #E2E8F0;border-radius:16px;padding:18px;">' +
          '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:14px;">' +
            '<div><h4 style="margin:0;font-size:15px;font-weight:800;color:#0F172A;">Dynamic RAG Knowledge Base (' + esc(kb.docCount || 0) + ' docs)</h4><div style="font-size:11.5px;color:#64748B;">Last indexed: ' + esc(kb.indexedAt || '') + '</div></div>' +
            '<button type="button" id="novaAdminReindexBtn" style="padding:8px 14px;border-radius:10px;border:none;background:#4F46E5;color:#FFFFFF;font-size:12px;font-weight:800;cursor:pointer;">Re-Index Website Pages</button>' +
          '</div>' +
          '<form id="novaAdminAddDocForm" style="background:#F8FAFC;border:1px solid #E2E8F0;border-radius:12px;padding:14px;margin-bottom:16px;display:grid;gap:8px;font-size:12px;">' +
            '<strong>Add Custom Knowledge Document</strong>' +
            '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:8px;">' +
              '<input id="kbDocTitle" placeholder="Document Title *" required style="padding:8px;border:1px solid #CBD5E1;border-radius:8px;">' +
              '<input id="kbDocUrl" placeholder="Route (e.g. /pricing)" value="/services" style="padding:8px;border:1px solid #CBD5E1;border-radius:8px;">' +
              '<select id="kbDocScope" style="padding:8px;border:1px solid #CBD5E1;border-radius:8px;"><option value="public">Public Website Scope</option><option value="portal_manual">Authenticated Portal Only</option></select>' +
            '</div>' +
            '<textarea id="kbDocText" rows="3" placeholder="Knowledge content..." required style="padding:8px;border:1px solid #CBD5E1;border-radius:8px;"></textarea>' +
            '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">' +
              '<input type="file" id="kbFileUpload" accept=".txt,.md,.json,.csv" style="font-size:11.5px;">' +
              '<button type="submit" style="padding:8px 14px;border-radius:10px;border:none;background:#0F172A;color:#FFFFFF;font-weight:800;font-size:12px;cursor:pointer;">Save &amp; Index</button>' +
            '</div>' +
          '</form>' +
          '<div style="max-height:360px;overflow-y:auto;border:1px solid #E2E8F0;border-radius:12px;">' +
            (kb.docs || []).map(function (d) {
              return '<div style="display:flex;justify-content:space-between;align-items:center;padding:10px 14px;border-bottom:1px solid #F1F5F9;font-size:12px;">' +
                '<div><strong style="color:#0F172A;">' + esc(d.title) + '</strong> <span style="color:#4F46E5;font-weight:700;">[' + esc(d.scope) + ']</span><div style="font-size:11px;color:#64748B;">' + esc(d.sourceUrl) + ' &bull; ' + esc(d.category) + '</div></div>' +
                (String(d.id).indexOf('custom_') === 0 ? '<button type="button" class="ds-del-doc" data-id="' + esc(d.id) + '" style="padding:5px 10px;border-radius:8px;border:1px solid #FECACA;background:#FEF2F2;color:#DC2626;font-weight:700;cursor:pointer;">Delete</button>' : '') +
              '</div>';
            }).join('') +
          '</div>' +
        '</div>'
      );
    }

    // 4. CONVERSATION HISTORY
    if (activeSubpage === 'conversations') {
      return (
        '<div style="background:#FFFFFF;border:1px solid #E2E8F0;border-radius:16px;padding:18px;">' +
          '<div style="display:flex;gap:8px;align-items:center;margin-bottom:14px;flex-wrap:wrap;">' +
            '<input id="novaConvSearch" placeholder="Filter conversations by message, portal, language..." style="flex:1;min-width:220px;padding:9px 12px;border:1px solid #CBD5E1;border-radius:10px;font-size:12.5px;">' +
            '<span style="font-size:12px;color:#64748B;font-weight:700;">' + convs.length + ' threads</span>' +
          '</div>' +
          '<div id="novaConvListBox" style="max-height:460px;overflow-y:auto;display:grid;gap:10px;">' +
            (convs.length ? convs.map(function (c) {
              var last = c.messages && c.messages[c.messages.length - 1];
              var first = c.messages && c.messages[0];
              return '<div style="border:1px solid #E2E8F0;border-radius:12px;padding:12px;font-size:12px;background:#F8FAFC;">' +
                '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">' +
                  '<div><strong style="color:#0F172A;">' + esc(c.portalVertical || 'PUBLIC_WEB') + '</strong> &bull; <span style="color:#4F46E5;font-weight:700;">' + esc(c.detectedLanguage || 'en') + '</span> &bull; <span style="color:#64748B;">' + esc(c.userRole || 'GUEST') + '</span></div>' +
                  '<div style="display:flex;gap:8px;align-items:center;"><span style="font-size:11px;color:#64748B;">' + esc(String(c.updatedAt || '').slice(0, 19)) + '</span><button type="button" class="ds-del-conv" data-cid="' + esc(c.id) + '" style="padding:3px 8px;border-radius:6px;border:1px solid #CBD5E1;background:#FFFFFF;font-size:11px;cursor:pointer;">Delete</button></div>' +
                '</div>' +
                '<div style="margin-top:6px;color:#334155;"><strong>User:</strong> ' + esc((first && first.content || '').slice(0, 160)) + '</div>' +
                (last ? '<div style="margin-top:4px;color:#0F172A;"><strong>NOVA:</strong> ' + esc(String(last.content || '').slice(0, 180)) + '</div>' : '') +
              '</div>';
            }).join('') : '<div style="padding:24px;text-align:center;color:#64748B;">No recorded conversations yet.</div>') +
          '</div>' +
        '</div>'
      );
    }

    // 5. AI PLAYGROUND
    if (activeSubpage === 'playground') {
      return (
        '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(310px,1fr));gap:16px;align-items:start;">' +
          '<div style="background:#FFFFFF;border:1px solid #E2E8F0;border-radius:16px;padding:16px;display:flex;flex-direction:column;gap:12px;">' +
            '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">' +
              '<div><h4 style="margin:0;font-size:15px;font-weight:800;color:#0F172A;">Super Admin AI Playground</h4><div style="font-size:11.5px;color:#64748B;">Test Gemini / Roman Urdu / Memory &amp; inspect raw RAG telemetry</div></div>' +
              '<div style="display:flex;gap:6px;"><button type="button" id="pgSoakBtn" style="padding:6px 10px;border-radius:8px;border:1px solid #C7D2FE;background:#EEF2FF;color:#4F46E5;font-size:11.5px;font-weight:700;cursor:pointer;">Run 20-Turn Stability Test</button><button type="button" id="pgResetBtn" style="padding:6px 10px;border-radius:8px;border:1px solid #CBD5E1;background:#F8FAFC;font-size:11.5px;font-weight:700;cursor:pointer;">Reset Thread</button></div>' +
            '</div>' +
            '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:6px;padding:10px;border-radius:12px;background:#F8FAFC;border:1px solid #E2E8F0;font-size:11px;">' +
              '<div><label style="font-weight:700;color:#475569;display:block;margin-bottom:2px;">Simulate Product</label><select id="pgSimVertical" style="width:100%;padding:5px 7px;border:1px solid #CBD5E1;border-radius:7px;font-size:11.5px;">' +
                ['RESTAURANT', 'CLINIC_HMS', 'PHARMACY', 'RETAIL_MART', 'SUPER_ADMIN', 'PUBLIC_WEB'].map(function (v) {
                  return '<option value="' + v + '"' + (pgSimState.simulateVertical === v ? ' selected' : '') + '>' + v + '</option>';
                }).join('') +
              '</select></div>' +
              '<div><label style="font-weight:700;color:#475569;display:block;margin-bottom:2px;">Role</label><select id="pgSimRole" style="width:100%;padding:5px 7px;border:1px solid #CBD5E1;border-radius:7px;font-size:11.5px;">' +
                ['STORE_ADMIN', 'STAFF', 'CLINIC_ADMIN', 'SUPER_ADMIN'].map(function (r) {
                  return '<option value="' + r + '"' + (pgSimState.simulateRole === r ? ' selected' : '') + '>' + r + '</option>';
                }).join('') +
              '</select></div>' +
              '<div><label style="font-weight:700;color:#475569;display:block;margin-bottom:2px;">Platform</label><select id="pgSimPlatform" style="width:100%;padding:5px 7px;border:1px solid #CBD5E1;border-radius:7px;font-size:11.5px;">' +
                ['desktop_pwa', 'mobile_pwa', 'portal_browser', 'public_browser'].map(function (p) {
                  return '<option value="' + p + '"' + (pgSimState.platform === p ? ' selected' : '') + '>' + p + '</option>';
                }).join('') +
              '</select></div>' +
              '<div><label style="font-weight:700;color:#475569;display:block;margin-bottom:2px;">Active Module / Screen</label><input id="pgSimSubMod" value="' + esc(pgSimState.subModule || '') + '" placeholder="e.g. 1. Dine-In Tables & POS" style="width:100%;padding:5px 7px;border:1px solid #CBD5E1;border-radius:7px;font-size:11.5px;"></div>' +
            '</div>' +
            '<div style="display:flex;flex-wrap:wrap;gap:6px;">' +
              ['Admin kholo', 'Mujhe wapis admin panel par le jao', 'Restaurant POS kholo, table 5 select karo', 'Aaj ki sales dikhao', 'POS kaise open karun?', 'YAH KASA WORK KRTA HAI?', 'Tumhari company meri kya help kar sakti hai?'].map(function (smp) {
                return '<button type="button" class="ds-pg-sample" style="padding:4px 9px;border-radius:999px;border:1px solid #C7D2FE;background:#EEF2FF;color:#4F46E5;font-size:11px;font-weight:700;cursor:pointer;">' + esc(smp) + '</button>';
              }).join('') +
            '</div>' +
            '<div id="pgMessagesBox" style="min-height:220px;max-height:330px;overflow-y:auto;border:1px solid #E2E8F0;border-radius:12px;padding:12px;background:#F8FAFC;display:flex;flex-direction:column;gap:10px;">' +
              (pgHistory.length ? pgHistory.map(function (m) {
                var isU = m.role === 'user';
                var bodyHtml = isU ? esc(m.content) : renderPlaygroundMarkdown(m.content);
                var retryBtn = (!isU && m.temporaryFailure) ? '<div style="margin-top:8px;"><button type="button" class="ds-pg-retry" data-retry="' + esc(m.retryPrompt || '') + '" style="padding:5px 10px;border-radius:8px;border:1px solid #C7D2FE;background:#EEF2FF;color:#4F46E5;font-size:11.5px;font-weight:800;cursor:pointer;">&#8635; Retry Turn</button></div>' : '';
                return '<div style="align-self:' + (isU ? 'flex-end' : 'flex-start') + ';max-width:88%;padding:10px 13px;border-radius:12px;font-size:12.5px;line-height:1.55;background:' + (isU ? '#4F46E5' : (m.temporaryFailure ? '#FEF2F2' : '#FFFFFF')) + ';color:' + (isU ? '#FFFFFF' : (m.temporaryFailure ? '#991B1B' : '#0F172A')) + ';border:' + (isU ? 'none' : (m.temporaryFailure ? '1px solid #FECACA' : '1px solid #E2E8F0')) + ';"' + (m.rtl ? ' dir="rtl"' : '') + '>' + bodyHtml + retryBtn + '</div>';
              }).join('') : '<div style="color:#64748B;font-size:12px;margin:auto;">Send any message above or type below to test live model orchestration &amp; memory.</div>') +
            '</div>' +
            '<form id="pgSendForm" style="display:flex;gap:8px;">' +
              '<input id="pgPromptInput" placeholder="Enter test message (English, Roman Urdu, Urdu)..." required style="flex:1;padding:10px 12px;border:1px solid #CBD5E1;border-radius:10px;font-size:13px;">' +
              '<button type="submit" id="pgRunBtn" style="padding:10px 16px;border-radius:10px;border:none;background:#4F46E5;color:#FFFFFF;font-weight:800;font-size:12.5px;cursor:pointer;">Run Test &uarr;</button>' +
            '</form>' +
          '</div>' +
          '<div style="background:#FFFFFF;border:1px solid #E2E8F0;border-radius:16px;padding:16px;font-size:12px;min-width:0;overflow-wrap:anywhere;word-break:break-word;">' +
            '<h4 style="margin:0 0 10px;font-size:14px;font-weight:800;color:#0F172A;">Context &amp; Intent Debugger + RAG Telemetry</h4>' +
            (pgLastMeta ? (
              '<div style="display:grid;gap:8px;min-width:0;">' +
                '<div style="padding:8px 10px;border-radius:10px;font-weight:800;background:' + (pgLastMeta.isRealLlm ? '#ECFDF5' : (pgLastMeta.temporaryFailure ? '#FEF2F2' : '#FFFBEB')) + ';color:' + (pgLastMeta.isRealLlm ? '#047857' : (pgLastMeta.temporaryFailure ? '#B91C1C' : '#B45309')) + ';">' +
                  (pgLastMeta.isRealLlm ? 'Verified Live LLM Response (' + esc(pgLastMeta.provider + ' / ' + pgLastMeta.model) + ')' : (pgLastMeta.temporaryFailure ? 'Temporary Provider Failure (Memory Preserved — Retry Ready)' : 'Limited Knowledge Mode (No API Key Configured)')) +
                '</div>' +
                (pgLastMeta.contextDebug ? (
                  '<div style="padding:10px;border-radius:12px;background:#F8FAFC;border:1px solid #E2E8F0;display:grid;gap:4px;font-size:11.5px;">' +
                    '<div style="font-weight:800;color:#4F46E5;text-transform:uppercase;font-size:10px;letter-spacing:0.05em;">Universal Command &amp; Action Debugger</div>' +
                    '<div><strong>Original Instruction:</strong> ' + esc(pgLastMeta.contextDebug.originalInstruction || '—') + '</div>' +
                    '<div><strong>Semantic Goal:</strong> ' + esc(pgLastMeta.contextDebug.semanticGoal || pgLastMeta.contextDebug.detectedUserIntent || '—') + ' | <strong>Intent Mode:</strong> ' + esc(pgLastMeta.contextDebug.intentMode || '—') + '</div>' +
                    '<div><strong>Selected Capability:</strong> ' + esc(pgLastMeta.contextDebug.selectedActionId || 'NONE') + ' | <strong>Risk:</strong> ' + esc(pgLastMeta.contextDebug.actionRiskLevel || 'none') + '</div>' +
                    '<div><strong>Execution Plan:</strong> ' + esc(Array.isArray(pgLastMeta.contextDebug.executionPlan) && pgLastMeta.contextDebug.executionPlan.length ? pgLastMeta.contextDebug.executionPlan.map(function (s, idx) { return (idx + 1) + '. ' + s.actionId + (s.params && Object.keys(s.params).length ? ' ' + JSON.stringify(s.params) : ''); }).join(' -> ') : 'None (Guidance/Q&A)') + '</div>' +
                    '<div><strong>Missing Params:</strong> ' + esc(Array.isArray(pgLastMeta.contextDebug.missingParams) && pgLastMeta.contextDebug.missingParams.length ? pgLastMeta.contextDebug.missingParams.join(', ') : 'None') + ' | <strong>Confirmation Status:</strong> ' + (pgLastMeta.contextDebug.requiresConfirmation ? '<span style="color:#B45309;font-weight:700;">Required Before Execute</span>' : 'Direct / Not Required') + '</div>' +
                    '<div><strong>Authenticated Role:</strong> ' + esc(pgLastMeta.contextDebug.authenticatedRole || pgLastMeta.contextDebug.userRole || 'PUBLIC') + ' | <strong>Interface Role:</strong> ' + esc(pgLastMeta.contextDebug.interfaceRole || pgLastMeta.contextDebug.userRole || 'Same') + ' | <strong>Tenant:</strong> ' + esc(pgLastMeta.contextDebug.verifiedTenant) + '</div>' +
                    '<div><strong>Permission Validation:</strong> <span style="font-weight:700;color:' + (String(pgLastMeta.contextDebug.permissionValidation || '').indexOf('DENIED') === 0 ? '#B91C1C' : '#047857') + ';">' + esc(pgLastMeta.contextDebug.permissionValidation || 'NO_ACTION') + '</span>' + (pgLastMeta.contextDebug.actionDeniedReason ? ' — ' + esc(pgLastMeta.contextDebug.actionDeniedReason) : '') + '</div>' +
                    '<div><strong>Expected vs Actual State:</strong> Expected: ' + esc(pgLastMeta.actionRequest && pgLastMeta.actionRequest.expectedState ? JSON.stringify(pgLastMeta.actionRequest.expectedState) : 'Screen/Context Unchanged') + ' | Current: ' + esc(pgLastMeta.contextDebug.activeModule + (pgLastMeta.contextDebug.activeSubModule ? ' -> ' + pgLastMeta.contextDebug.activeSubModule : '')) + '</div>' +
                    '<div><strong>Failure Reason:</strong> ' + esc(pgLastMeta.contextDebug.actionDeniedReason || pgLastMeta.sanitizedError || 'None') + ' | <strong>Execution Latency:</strong> ' + esc((pgLastMeta.latencyMs || 0) + ' ms') + '</div>' +
                    '<div><strong>Platform &amp; Vertical:</strong> ' + esc(pgLastMeta.contextDebug.detectedPlatform + ' · ' + pgLastMeta.contextDebug.softwareVertical + ' · ' + (pgLastMeta.contextDebug.softwareProduct || '')) + '</div>' +
                    '<div><strong>Referenced Feature:</strong> ' + esc(pgLastMeta.contextDebug.referencedFeature + ' [' + (pgLastMeta.contextDebug.referenceSource || 'none') + ']') + (pgLastMeta.contextDebug.referenceAmbiguous ? ' <span style="color:#B45309;font-weight:700;">(Ambiguous)</span>' : '') + '</div>' +
                    '<div><strong>Retrieved Namespaces:</strong> ' + esc((pgLastMeta.contextDebug.retrievedNamespaces || []).join(', ') || 'none') + ' | <strong>Tools:</strong> ' + esc((pgLastMeta.contextDebug.availableAuthorizedTools || []).join(', ')) + '</div>' +
                  '</div>'
                ) : '') +
                '<div><strong>Conversation Language:</strong> ' + esc(pgLastMeta.language?.label + ' (' + pgLastMeta.language?.code + ')') + ' | <strong>RTL:</strong> ' + (pgLastMeta.rtl ? 'Yes' : 'No') + '</div>' +
                '<div><strong>Latency:</strong> ' + esc((pgLastMeta.latencyMs || 0) + ' ms') + ' | <strong>Tokens:</strong> in ' + esc(pgLastMeta.tokensIn || 0) + ' / out ' + esc(pgLastMeta.tokensOut || 0) + '</div>' +
                (pgLastMeta.diagnostics ? '<div><strong>Diagnostics:</strong> HTTP ' + esc(pgLastMeta.diagnostics.httpStatus ?? '—') + ' | Connect ' + esc((pgLastMeta.diagnostics.connectTimeMs ?? '—') + 'ms') + ' | TTFB ' + esc((pgLastMeta.diagnostics.ttfbMs ?? '—') + 'ms') + ' | Attempts ' + esc(pgLastMeta.diagnostics.attempts || 1) + ' | Model ' + esc(pgLastMeta.diagnostics.model || pgLastMeta.model || '') + '</div>' : '') +
                '<div style="overflow-wrap:anywhere;word-break:break-word;"><strong>Conversation Memory:</strong> <code style="display:inline-block;max-width:100%;white-space:pre-wrap;word-break:break-word;background:#F8FAFC;padding:4px 6px;border-radius:6px;">' + esc(JSON.stringify(pgLastMeta.memorySnapshot || {})) + '</code></div>' +
                '<div><strong>Retrieved Knowledge Sources (' + (pgLastMeta.sources || []).length + '):</strong>' +
                  ((pgLastMeta.sources || []).length ? '<ul style="margin:4px 0 0 18px;padding:0;">' + pgLastMeta.sources.map(function (s) {
                    return '<li><strong>' + esc(s.title) + '</strong> (' + esc(s.url) + ') — ' + esc(s.namespace || s.scope) + '</li>';
                  }).join('') + '</ul>' : ' None matched directly.') +
                '</div>' +
                (pgLastMeta.sanitizedError ? '<div style="padding:8px;border-radius:8px;background:#FEF2F2;border:1px solid #FECACA;color:#B91C1C;"><strong>Sanitized Provider Error:</strong> ' + esc(pgLastMeta.sanitizedError) + '</div>' : '') +
              '</div>'
            ) : '<p style="color:#64748B;">Run a prompt in the Playground to inspect Autonomous Context &amp; Intent Debugger fields, RAG namespaces, confidence scores, and sanitized provider diagnostics.</p>') +
          '</div>' +
        '</div>'
      );
    }

    // 6. USAGE & ANALYTICS
    if (activeSubpage === 'analytics') {
      var daily = st.dailyRequests || {};
      var todayStr = new Date().toISOString().slice(0, 10);
      var todayCount = daily[todayStr] || 0;
      var dailyCap = cfg.dailyRequestLimit || 1500;
      var totalToks = (st.totalTokensIn || 0) + (st.totalTokensOut || 0);
      var mCap = cfg.monthlyTokenCap || 5000000;
      return (
        '<div style="display:grid;gap:14px;">' +
          '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px;">' +
            kpiBox("Today's Requests", todayCount + ' / ' + dailyCap, Math.min(100, Math.round((todayCount / Math.max(1, dailyCap)) * 100)) + '% of daily quota', '#4F46E5') +
            kpiBox('Runtime Success Rate', (st.successRate != null ? st.successRate + '%' : '—'), (st.liveSuccessCount || 0) + '/' + (st.liveAttemptCount || 0) + ' live turns • ' + (st.timeoutCount || 0) + ' timeouts', '#10B981') +
            kpiBox('Latency & TTFB', (st.avgLatencyMs || 0) + ' ms', 'Avg TTFB: ' + (st.avgTtfbMs || 0) + ' ms • Retries: ' + (st.retryCount || 0), '#0EA5E9') +
            kpiBox('Quotations & Spend', (st.quotationsSubmitted || st.qualifiedLeads || 0) + ' quotes', totalToks.toLocaleString() + ' toks ($' + Number(st.estimatedCostUsd || 0).toFixed(4) + ')', '#8B5CF6') +
          '</div>' +
          '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:14px;">' +
            '<div style="background:#FFFFFF;border:1px solid #E2E8F0;border-radius:14px;padding:16px;font-size:12.5px;">' +
              '<h4 style="margin:0 0 10px;font-size:14px;font-weight:800;">Traffic by Portal &amp; Website</h4>' +
              Object.keys(st.portalBreakdown || { PUBLIC_WEB: st.websiteRequests || 0 }).map(function (pk) {
                var val = (st.portalBreakdown && st.portalBreakdown[pk]) || 0;
                return '<div style="display:flex;justify-content:space-between;padding:6px 0;border-bottom:1px solid #F1F5F9;"><span>' + esc(pk) + '</span><strong>' + esc(val) + '</strong></div>';
              }).join('') +
            '</div>' +
            '<div style="background:#FFFFFF;border:1px solid #E2E8F0;border-radius:14px;padding:16px;font-size:12.5px;">' +
              '<h4 style="margin:0 0 10px;font-size:14px;font-weight:800;">Provider &amp; Language Mix</h4>' +
              Object.keys(st.providerCounts || {}).map(function (pr) {
                return '<div style="display:flex;justify-content:space-between;padding:6px 0;border-bottom:1px solid #F1F5F9;"><span>Provider: ' + esc(pr) + '</span><strong>' + esc(st.providerCounts[pr]) + '</strong></div>';
              }).join('') +
              Object.keys(st.languageCounts || {}).map(function (lc) {
                return '<div style="display:flex;justify-content:space-between;padding:6px 0;border-bottom:1px solid #F1F5F9;"><span>Lang: ' + esc(lc) + '</span><strong>' + esc(st.languageCounts[lc]) + '</strong></div>';
              }).join('') +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }

    // 7. PORTAL CONFIGURATION
    if (activeSubpage === 'portals') {
      var pCfg = cfg.portalConfig || {};
      return (
        '<div style="background:#FFFFFF;border:1px solid #E2E8F0;border-radius:16px;padding:18px;display:grid;gap:12px;">' +
          '<div><h4 style="margin:0;font-size:15px;font-weight:800;color:#0F172A;">Centralized Ecosystem Access Controls</h4><p style="margin:4px 0 0;font-size:12px;color:#64748B;">All portals share your single encrypted AI provider key automatically while maintaining strict per-tenant isolation.</p></div>' +
          '<div style="display:grid;gap:8px;">' +
            Object.keys(pCfg).map(function (k) {
              var descMap = {
                PUBLIC_WEB: 'DigitalsNova Marketing Website, Pricing Calculator & Lead Qualification',
                CLINIC_HMS: 'Clinics & Hospitals HMS (Patients, OPD, Medical Disclaimer enforced)',
                PHARMACY: 'Pharmacy POS (Batches, Expiry Alerts, Inventory & Sales)',
                RESTAURANT: 'Restaurant & Cafe POS (KOT/BOT Kitchen & Tables)',
                RETAIL_MART: 'Retail Mart POS (Barcodes, Stock & Z-Reports)',
                SUPER_ADMIN: 'Platform Owner Command Workspace'
              };
              return '<label style="display:flex;justify-content:space-between;align-items:center;padding:12px 14px;border:1px solid #E2E8F0;border-radius:12px;background:#F8FAFC;cursor:pointer;">' +
                '<div><strong style="color:#0F172A;font-size:13px;">' + esc(k) + '</strong><div style="font-size:11.5px;color:#64748B;">' + esc(descMap[k] || 'Connected workspace adapter') + '</div></div>' +
                '<input type="checkbox" class="ds-portal-toggle" data-portal="' + esc(k) + '"' + (pCfg[k].enabled !== false ? ' checked' : '') + ' style="width:18px;height:18px;accent-color:#4F46E5;">' +
              '</label>';
            }).join('') +
          '</div>' +
          '<button type="button" id="novaSavePortalsBtn" style="justify-self:end;padding:9px 16px;border-radius:10px;border:none;background:#4F46E5;color:#FFFFFF;font-size:12.5px;font-weight:800;cursor:pointer;">Save Portal Controls</button>' +
        '</div>'
      );
    }

    if (activeSubpage === 'saas-platform') {
      var sd = saasData || {};
      var ss = sd.saasSettings || {};
      var orgs = sd.organizations || [];
      var plans = ss.plans || {};
      var jobs = sd.crawlJobs || [];
      var m = sd.metrics || {};
      var globalKilled = Boolean(ss.globalKillSwitch);
      return (
        '<div style="display:grid;gap:14px;">' +
          '<div style="background:linear-gradient(135deg,#EEF2FF,#F5F3FF);border:1px solid #C7D2FE;border-radius:16px;padding:16px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;">' +
            '<div><h4 style="margin:0;font-size:15px;font-weight:900;color:#312E81;">Full Commercial SaaS Super Admin Workspace</h4><div style="font-size:12px;color:#4338CA;margin-top:2px;">Inspect all 15 commercial modules: Customers, Subscriptions, Purchases, Manual Payment Verification, Revenue Reports &amp; Notifications.</div></div>' +
            '<button type="button" id="novaOpenFullSaasWorkspaceBtn" style="padding:9px 16px;border-radius:10px;border:none;background:#4F46E5;color:#FFFFFF;font-size:12.5px;font-weight:800;cursor:pointer;">Open AI SaaS Management &rarr;</button>' +
          '</div>' +
          '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:12px;">' +
            kpiBox('SaaS Organizations', m.orgCount || orgs.length || 0, 'External commercial accounts', '#4F46E5') +
            kpiBox('Client Assistants', m.assistantCount || (sd.assistants || []).length || 0, 'Isolated multi-tenant bots', '#0EA5E9') +
            kpiBox('SaaS Messages', m.totalMessages || 0, 'Tracked billing usage', '#10B981') +
            kpiBox('Est. Token Cost', '$' + Number(m.totalCostUsd || 0).toFixed(4), 'Cap: $' + Number(ss.maxMonthlyPlatformUsdCap || 250), '#F59E0B') +
          '</div>' +
          '<div style="background:#FFFFFF;border:1px solid ' + (globalKilled ? '#FCA5A5' : '#E2E8F0') + ';border-radius:16px;padding:18px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;">' +
            '<div><h4 style="margin:0;font-size:15px;font-weight:800;color:#0F172A;">Global Commercial SaaS Kill Switch &amp; Cap</h4><div style="font-size:12px;color:#64748B;">Immediately pause all external embeddable client widgets without affecting internal POS/HMS copilots.</div></div>' +
            '<div style="display:flex;align-items:center;gap:10px;">' +
              '<button type="button" id="novaSaasGlobalKillBtn" data-killed="' + (globalKilled ? '1' : '0') + '" style="padding:9px 16px;border-radius:10px;border:none;background:' + (globalKilled ? '#10B981' : '#DC2626') + ';color:#FFFFFF;font-size:12.5px;font-weight:800;cursor:pointer;">' + (globalKilled ? 'Resume External SaaS Widgets' : 'Emergency Pause All SaaS Widgets') + '</button>' +
            '</div>' +
          '</div>' +
          '<div style="background:#FFFFFF;border:1px solid #E2E8F0;border-radius:16px;padding:18px;">' +
            '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;flex-wrap:wrap;gap:8px;"><h4 style="margin:0;font-size:15px;font-weight:800;color:#0F172A;">SaaS Plans &amp; Limits</h4><button type="button" id="novaSaasSavePlansBtn" style="padding:8px 14px;border-radius:10px;border:none;background:#4F46E5;color:#FFFFFF;font-size:12px;font-weight:800;cursor:pointer;">Save SaaS Plan Config</button></div>' +
            '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:10px;">' +
              Object.keys(plans).map(function (pid) {
                var p = plans[pid];
                return '<div style="border:1px solid #E2E8F0;border-radius:12px;padding:12px;">' +
                  '<strong style="font-size:13px;color:#0F172A;">' + esc(p.name) + '</strong>' +
                  '<div style="margin-top:8px;display:grid;gap:6px;font-size:11.5px;">' +
                    '<label>USD/mo <input type="number" class="ds-saas-plan-price" data-plan="' + esc(pid) + '" value="' + esc(p.priceUsd) + '" style="width:100%;padding:5px 8px;border:1px solid #CBD5E1;border-radius:6px;"></label>' +
                    '<label>Msg Limit <input type="number" class="ds-saas-plan-msgs" data-plan="' + esc(pid) + '" value="' + esc(p.monthlyMessages) + '" style="width:100%;padding:5px 8px;border:1px solid #CBD5E1;border-radius:6px;"></label>' +
                  '</div>' +
                '</div>';
              }).join('') +
            '</div>' +
          '</div>' +
          '<div style="background:#FFFFFF;border:1px solid #E2E8F0;border-radius:16px;padding:18px;">' +
            '<h4 style="margin:0 0 10px;font-size:15px;font-weight:800;color:#0F172A;">Customer Organizations &amp; Crawl Health</h4>' +
            '<div style="max-height:260px;overflow-y:auto;border:1px solid #E2E8F0;border-radius:12px;">' +
              (orgs.length ? orgs.map(function (o) {
                var susp = o.status === 'suspended';
                return '<div style="display:flex;justify-content:space-between;align-items:center;padding:10px 14px;border-bottom:1px solid #F1F5F9;font-size:12px;gap:10px;flex-wrap:wrap;">' +
                  '<div><strong>' + esc(o.name) + '</strong> <span style="color:#64748B;">(' + esc(o.primary_domain || 'no domain') + ' • Plan: ' + esc(o.plan_id) + ')</span></div>' +
                  '<button type="button" class="ds-saas-susp-btn" data-org="' + esc(o.id) + '" data-susp="' + (susp ? '0' : '1') + '" style="padding:5px 10px;border-radius:8px;border:1px solid #CBD5E1;background:#FFFFFF;color:' + (susp ? '#047857' : '#B91C1C') + ';font-size:11px;font-weight:700;cursor:pointer;">' + (susp ? 'Activate Org' : 'Suspend Org') + '</button>' +
                '</div>';
              }).join('') : '<div style="padding:18px;text-align:center;color:#64748B;font-size:12px;">No commercial SaaS customer organizations created yet.</div>') +
            '</div>' +
            '<div style="margin-top:10px;font-size:11.5px;color:#64748B;">Recent Crawl Jobs: ' + jobs.length + ' &bull; Verified Domains: ' + (sd.domains || []).filter(function (d) { return Number(d.verified) === 1; }).length + '</div>' +
          '</div>' +
        '</div>'
      );
    }

    // 8. UNIVERSAL ACTION REGISTRY + SECURITY & AUDIT LOGS
    var regItems = (registryData && Array.isArray(registryData.registry)) ? registryData.registry : [];
    var regPolicies = (registryData && registryData.policies) ? registryData.policies : {};
    var unsupList = (registryData && Array.isArray(registryData.unsupportedRequests)) ? registryData.unsupportedRequests : [];
    var registryCardsHtml =
      '<div class="nova-sa-card" style="background:#FFFFFF;border:1px solid #E2E8F0;border-radius:12px;padding:18px;">' +
        '<div style="margin-bottom:12px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">' +
          '<div><h4 style="margin:0;font-size:15px;font-weight:800;color:#0F172A;">Dynamic Universal Action Registry (Controlled Policy Editor)</h4><div style="font-size:11.5px;color:#64748B;">Inspect registered app capabilities. Non-security availability toggles are editable; RBAC &amp; confirmation locks remain enforced by the server.</div></div>' +
          '<button type="button" id="novaSaveRegistryBtn" style="padding:8px 14px;border-radius:10px;border:none;background:#5145E5;color:#FFFFFF;font-size:12px;font-weight:800;cursor:pointer;">Save Registry Policies</button>' +
        '</div>' +
        '<div style="max-height:380px;overflow-y:auto;border:1px solid #E2E8F0;border-radius:12px;">' +
          (regItems.length ? regItems.map(function (act) {
            var pol = regPolicies[act.actionId] || {};
            var isEn = pol.enabled !== false && act.enabled !== false;
            return '<label style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;padding:10px 14px;border-bottom:1px solid #F1F5F9;font-size:11.5px;cursor:pointer;">' +
              '<div style="min-width:0;">' +
                '<div><strong style="color:#0F172A;font-size:12.5px;">' + esc(act.title) + '</strong> <code style="background:#F1F5F9;padding:1px 6px;border-radius:5px;color:#475569;">' + esc(act.actionId) + '</code> <span style="padding:1px 7px;border-radius:999px;background:' + (act.riskLevel === 'high' ? '#FEF2F2;color:#B91C1C' : (act.riskLevel === 'medium' ? '#FFFBEB;color:#B45309' : '#ECFDF5;color:#047857')) + ';font-weight:700;font-size:10px;">' + esc(act.riskLevel) + (act.requiresConfirmation ? ' • Confirm Locked' : '') + '</span></div>' +
                '<div style="color:#475569;margin-top:2px;">' + esc(act.semanticPurpose || act.description || '') + '</div>' +
                '<div style="color:#64748B;margin-top:2px;font-size:10.5px;">Roles Locked: ' + esc((act.rolesAllowed || []).join(', ') || 'ALL') + ' &bull; Modules: ' + esc((act.requiredModules || []).join(', ') || 'ANY') + '</div>' +
              '</div>' +
              '<input type="checkbox" class="ds-reg-policy-toggle" data-action-id="' + esc(act.actionId) + '"' + (isEn ? ' checked' : '') + ' style="width:17px;height:17px;accent-color:#5145E5;flex-shrink:0;margin-top:2px;">' +
            '</label>';
          }).join('') : '<div style="padding:18px;text-align:center;color:#64748B;">Registry metadata loads after first Super Admin sync.</div>') +
        '</div>' +
      '</div>' +
      '<div class="nova-sa-card" style="background:#FFFFFF;border:1px solid #E2E8F0;border-radius:12px;padding:18px;">' +
        '<h4 style="margin:0 0 8px;font-size:15px;font-weight:800;color:#0F172A;">Unsupported &amp; Out-of-Scope Requests</h4>' +
        '<div style="max-height:220px;overflow-y:auto;border:1px solid #E2E8F0;border-radius:12px;">' +
          (unsupList.length ? unsupList.slice(0, 20).map(function (u) {
            return '<div style="padding:8px 12px;border-bottom:1px solid #F1F5F9;font-size:11.5px;">' +
              '<div style="display:flex;justify-content:space-between;"><strong style="color:#B45309;">' + esc(u.instruction || u.message || '') + '</strong><span style="color:#64748B;">' + esc(String(u.createdAt || '').slice(0, 19)) + '</span></div>' +
              '<div style="color:#475569;margin-top:2px;">Vertical: ' + esc(u.vertical || '—') + ' &bull; Role: ' + esc(u.role || '—') + ' &bull; Reason: ' + esc(u.reason || 'Unsupported feature') + '</div>' +
            '</div>';
          }).join('') : '<div style="padding:16px;text-align:center;color:#64748B;font-size:12px;">No unsupported or blocked capability requests logged yet.</div>') +
        '</div>' +
      '</div>';

    var auditTrailHtml =
      '<div class="nova-sa-card" style="background:#FFFFFF;border:1px solid #E2E8F0;border-radius:12px;padding:18px;">' +
        '<div style="margin-bottom:12px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">' +
          '<div><h4 style="margin:0;font-size:15px;font-weight:800;color:#0F172A;">Security Firewall &amp; Immutable Audit Trail</h4><div style="font-size:11.5px;color:#64748B;">AES-256-GCM secrets, zero-trust auth, prompt injection firewall &amp; strict tenant isolation active</div></div>' +
          '<span style="padding:4px 10px;border-radius:999px;background:#ECFDF5;color:#047857;font-size:11px;font-weight:800;">Isolation Enforced</span>' +
        '</div>' +
        '<div style="max-height:360px;overflow-y:auto;border:1px solid #E2E8F0;border-radius:12px;">' +
          (logs.length ? logs.map(function (l) {
            var c = l.severity === 'critical' ? '#DC2626' : (l.severity === 'warning' ? '#D97706' : '#5145E5');
            return '<div style="padding:10px 14px;border-bottom:1px solid #F1F5F9;font-size:12px;">' +
              '<div style="display:flex;justify-content:space-between;"><strong style="color:' + c + ';">' + esc(l.eventType) + ' (' + esc(l.severity) + ')</strong><span style="color:#64748B;">' + esc(String(l.createdAt || '').slice(0, 19)) + '</span></div>' +
              '<div style="color:#334155;margin-top:3px;">Role: ' + esc(l.role) + ' &bull; Page: ' + esc(l.sourcePage || '/') + ' &bull; ' + esc(l.detail) + '</div>' +
            '</div>';
          }).join('') : '<div style="padding:24px;text-align:center;color:#64748B;">No security events recorded yet.</div>') +
        '</div>' +
      '</div>';

    if (activeSubpage === 'registry') {
      return '<div style="display:grid;gap:14px;">' + registryCardsHtml + '</div>';
    }
    if (embeddedMode) {
      return '<div style="display:grid;gap:14px;">' + auditTrailHtml + '</div>';
    }
    return '<div style="display:grid;gap:14px;">' + registryCardsHtml + auditTrailHtml + '</div>';
  }

  function wireSubpageHandlers() {
    if (!hostEl) return;

    hostEl.querySelectorAll('.ds-nv-subbtn, .ds-nv-jump').forEach(function (btn) {
      btn.onclick = function () {
        var sub = btn.getAttribute('data-sub');
        setBanner(true, null);
        activeSubpage = sub;
        if (onSubpageCallback) onSubpageCallback(sub);
        global.dispatchEvent(new CustomEvent('dn-nova-navigate', { detail: { subpage: sub } }));
        renderHost();
      };
    });

    function resolveModelChoice(selId, customId) {
      var sel = doc.getElementById(selId);
      var cust = doc.getElementById(customId);
      var custVal = cust ? cust.value.trim() : '';
      if (!sel) return custVal;
      if (sel.value === '__custom__' || sel.value === '') return custVal;
      return sel.value.trim();
    }

    ['cfgRoutineModel', 'cfgComplexModel'].forEach(function (sid, i) {
      var selEl = doc.getElementById(sid);
      var custEl = doc.getElementById(i === 0 ? 'cfgCustomRoutineModel' : 'cfgCustomComplexModel');
      if (selEl && custEl) {
        selEl.onchange = function () {
          custEl.style.display = (selEl.value === '__custom__' || selEl.value === '') ? 'block' : 'none';
          if (selEl.value === '__custom__') custEl.focus();
        };
      }
    });

    // AI Configuration handlers
    var cfgProvider = doc.getElementById('cfgProvider');
    if (cfgProvider && dashboardData?.settings) {
      cfgProvider.onchange = function () {
        var nextProv = cfgProvider.value;
        dashboardData.settings.provider = nextProv;
        var nextList = (dashboardData.settings.discoveredModels && dashboardData.settings.discoveredModels[nextProv]) || [];
        dashboardData.settings.routineModel = nextList[0] || '';
        dashboardData.settings.complexModel = nextList[1] || nextList[0] || '';
        renderHost();
      };
    }

    var toggleEye = doc.getElementById('cfgToggleEye');
    if (toggleEye) {
      toggleEye.onclick = function () {
        var inp = doc.getElementById('cfgActiveApiKey');
        if (!inp) return;
        inp.type = inp.type === 'password' ? 'text' : 'password';
        toggleEye.textContent = inp.type === 'password' ? 'Show' : 'Hide';
      };
    }

    var clearKeyBtn = doc.getElementById('cfgClearKeyBtn');
    if (clearKeyBtn) {
      clearKeyBtn.onclick = async function () {
        var prov = doc.getElementById('cfgProvider').value;
        await apiPost('admin_settings', { clearApiKeys: [prov] });
        setBanner(true, prov.toUpperCase() + ' API key removed cleanly from server vault.');
        await loadDashboard();
        renderHost();
      };
    }

    async function runModelDiscovery(isAuto) {
      if (discoveringNow) return;
      discoveringNow = true;
      var discoverBtn = doc.getElementById('cfgDiscoverBtn');
      if (discoverBtn) { discoverBtn.disabled = true; discoverBtn.textContent = 'Refreshing...'; }
      try {
        var prov = (doc.getElementById('cfgProvider') && doc.getElementById('cfgProvider').value) || dashboardData?.settings?.provider || 'gemini';
        var keyInput = (doc.getElementById('cfgActiveApiKey') && doc.getElementById('cfgActiveApiKey').value.trim()) || '';
        var res = await apiPost('admin_discover_models', { provider: prov, apiKey: keyInput || undefined });
        if (!res.success) throw new Error(res.error || 'Discovery failed');
        if (res.settings) {
          dashboardData.settings = res.settings;
        } else {
          dashboardData.settings.discoveredModels = dashboardData.settings.discoveredModels || {};
          dashboardData.settings.discoveredModels[prov] = res.models;
          if (res.recommendedRoutine) dashboardData.settings.routineModel = res.recommendedRoutine;
          if (res.recommendedComplex) dashboardData.settings.complexModel = res.recommendedComplex;
        }
        setBanner(true, 'Synced ' + res.models.length + ' live model(s) from ' + prov.toUpperCase() + (res.verifiedFlashLite ? ' (gemini-3.5-flash-lite verified).' : '.'));
      } catch (ex) {
        if (!isAuto) setBanner(false, ex.message || 'Model discovery failed.');
      } finally {
        discoveringNow = false;
        renderHost();
      }
    }

    var discoverBtn = doc.getElementById('cfgDiscoverBtn');
    if (discoverBtn) {
      discoverBtn.onclick = function () { runModelDiscovery(false); };
    }

    var testBtn = doc.getElementById('cfgTestBtn');
    if (testBtn) {
      testBtn.onclick = async function () {
        testBtn.disabled = true; testBtn.textContent = 'Testing...';
        try {
          var prov = doc.getElementById('cfgProvider').value;
          var model = resolveModelChoice('cfgRoutineModel', 'cfgCustomRoutineModel');
          var keyInput = doc.getElementById('cfgActiveApiKey').value.trim();
          var res = await apiPost('admin_test_connection', { provider: prov, model: model, apiKey: keyInput || undefined });
          await loadDashboard();
          if (res.success) {
            setBanner(true, 'Live connection verified (' + res.provider + ' / ' + res.model + ') in ' + res.latencyMs + ' ms.');
          } else {
            setBanner(false, 'Test failed: ' + (res.error || 'Provider rejected request.'));
          }
        } catch (ex) {
          setBanner(false, ex.message || 'Connection test error.');
        } finally {
          renderHost();
        }
      };
    }

    var cfgForm = doc.getElementById('novaCfgForm');
    if (cfgForm) {
      cfgForm.onsubmit = async function (e) {
        e.preventDefault();
        var btn = doc.getElementById('cfgSaveBtn');
        btn.disabled = true; btn.textContent = 'Saving...';
        try {
          var prov = doc.getElementById('cfgProvider').value;
          var keyVal = doc.getElementById('cfgActiveApiKey').value.trim();
          var apiKeysObj = {};
          if (keyVal) apiKeysObj[prov] = keyVal;
          var nextRoutine = resolveModelChoice('cfgRoutineModel', 'cfgCustomRoutineModel');
          var nextComplex = resolveModelChoice('cfgComplexModel', 'cfgCustomComplexModel');
          await apiPost('admin_settings', {
            enabled: doc.getElementById('cfgEnabled').checked,
            provider: prov,
            fallbackProvider: doc.getElementById('cfgFallback').value,
            routineModel: nextRoutine,
            complexModel: nextComplex,
            maxTokensPerResponse: Number(doc.getElementById('cfgMaxTokens').value || 1400),
            temperature: Number(doc.getElementById('cfgTemp').value || 0.55),
            dailyRequestLimit: Number(doc.getElementById('cfgDailyLimit').value || 1500),
            monthlyTokenCap: Number(doc.getElementById('cfgMonthlyCap').value || 5000000),
            localBaseUrl: doc.getElementById('cfgLocalUrl') ? doc.getElementById('cfgLocalUrl').value : undefined,
            systemInstructions: doc.getElementById('cfgSysPrompt').value,
            salesIntelligence: {
              objectionHandlingEnabled: doc.getElementById('cfgSalesObjection') ? doc.getElementById('cfgSalesObjection').checked : true,
              valueSellingEnabled: doc.getElementById('cfgSalesValue') ? doc.getElementById('cfgSalesValue').checked : true,
              benefitExplanationEnabled: doc.getElementById('cfgSalesBenefit') ? doc.getElementById('cfgSalesBenefit').checked : true,
              budgetRecommendationsEnabled: doc.getElementById('cfgSalesBudget') ? doc.getElementById('cfgSalesBudget').checked : true,
              contextualActionsEnabled: doc.getElementById('cfgSalesActions') ? doc.getElementById('cfgSalesActions').checked : true,
              persuasionTone: doc.getElementById('cfgSalesTone') ? doc.getElementById('cfgSalesTone').value : 'consultative_confident',
              verifiedDifferentiators: doc.getElementById('cfgSalesDiffs') ? doc.getElementById('cfgSalesDiffs').value : '',
              approvedServiceClaims: doc.getElementById('cfgSalesClaims') ? doc.getElementById('cfgSalesClaims').value : ''
            },
            voiceEnabled: doc.getElementById('cfgVoice').checked,
            apiKeys: apiKeysObj
          });
          setBanner(true, 'Encrypted configuration saved centrally for DigitalsNova website & all portals.');
          await loadDashboard();
        } catch (ex) {
          setBanner(false, ex.message || 'Failed to save configuration.');
        } finally {
          renderHost();
        }
      };
    }

    // Auto-refresh live models when opening AI Configuration with an already-configured key
    if (activeSubpage === 'configuration' && dashboardData?.settings) {
      var curP = dashboardData.settings.provider || 'gemini';
      var hasCred = Boolean(dashboardData.settings.configuredProviders && dashboardData.settings.configuredProviders[curP]);
      var metaSrc = dashboardData.settings.discoveredModelsMeta?.[curP]?.source || 'none';
      if (hasCred && metaSrc !== 'live_api' && !autoDiscoverTried[curP]) {
        autoDiscoverTried[curP] = true;
        runModelDiscovery(true);
      }
    }

    // Knowledge Base handlers
    var reindexBtn = doc.getElementById('novaAdminReindexBtn');
    if (reindexBtn) {
      reindexBtn.onclick = async function () {
        reindexBtn.disabled = true; reindexBtn.textContent = 'Indexing...';
        await apiPost('admin_reindex', {});
        setBanner(true, 'Knowledge base re-indexed from live website & SaaS pages.');
        await loadDashboard();
        renderHost();
      };
    }
    var kbFile = doc.getElementById('kbFileUpload');
    if (kbFile) {
      kbFile.onchange = function (e) {
        var f = e.target.files && e.target.files[0];
        if (!f) return;
        var fr = new FileReader();
        fr.onload = function (ev) {
          doc.getElementById('kbDocText').value = String(ev.target.result || '');
          if (!doc.getElementById('kbDocTitle').value) doc.getElementById('kbDocTitle').value = f.name;
        };
        fr.readAsText(f);
      };
    }
    var docForm = doc.getElementById('novaAdminAddDocForm');
    if (docForm) {
      docForm.onsubmit = async function (e) {
        e.preventDefault();
        await apiPost('admin_save_doc', {
          title: doc.getElementById('kbDocTitle').value,
          sourceUrl: doc.getElementById('kbDocUrl').value,
          scope: doc.getElementById('kbDocScope').value,
          text: doc.getElementById('kbDocText').value
        });
        setBanner(true, 'Custom knowledge document saved & indexed.');
        await loadDashboard();
        renderHost();
      };
    }
    hostEl.querySelectorAll('.ds-del-doc').forEach(function (b) {
      b.onclick = async function () {
        await fetch(API + '?action=admin_delete_doc&id=' + encodeURIComponent(b.dataset.id), { method: 'DELETE', headers: authHeaders() });
        await loadDashboard();
        renderHost();
      };
    });

    // Conversations search + delete
    hostEl.querySelectorAll('.ds-del-conv').forEach(function (b) {
      b.onclick = async function () {
        await apiPost('admin_delete_conversation', { conversationId: b.dataset.cid });
        await loadDashboard();
        renderHost();
      };
    });

    // Playground handlers & context simulator
    var simV = doc.getElementById('pgSimVertical');
    var simR = doc.getElementById('pgSimRole');
    var simP = doc.getElementById('pgSimPlatform');
    var simS = doc.getElementById('pgSimSubMod');
    if (simV) simV.onchange = function () { pgSimState.simulateVertical = simV.value; };
    if (simR) simR.onchange = function () { pgSimState.simulateRole = simR.value; pgSimState.module = simR.value === 'STAFF' ? 'POS Counter' : 'Store / Facility Admin'; };
    if (simP) simP.onchange = function () { pgSimState.platform = simP.value; pgSimState.isPwa = simP.value.indexOf('pwa') >= 0; };
    if (simS) simS.oninput = function () { pgSimState.subModule = simS.value; };

    hostEl.querySelectorAll('.ds-pg-sample').forEach(function (btn) {
      btn.onclick = function () {
        var inp = doc.getElementById('pgPromptInput');
        if (inp) { inp.value = btn.textContent; doc.getElementById('pgSendForm')?.dispatchEvent(new Event('submit', { cancelable: true })); }
      };
    });
    var pgReset = doc.getElementById('pgResetBtn');
    if (pgReset) {
      pgReset.onclick = function () {
        pgConvId = 'pg_' + Date.now();
        pgHistory = [];
        pgLastMeta = null;
        renderHost();
      };
    }
    async function sendPlaygroundPrompt(msg, retryLast) {
      var btn = doc.getElementById('pgRunBtn');
      if (btn) { btn.disabled = true; btn.textContent = retryLast ? 'Reconnecting...' : 'Running...'; }
      if (!retryLast) {
        pgHistory.push({ role: 'user', content: msg });
      } else {
        pgHistory = pgHistory.filter(function (x) { return !x.temporaryFailure; });
      }
      renderHost();
      var timer = setTimeout(function () {
        var b = doc.getElementById('pgRunBtn');
        if (b && b.disabled) b.textContent = 'Reconnecting...';
      }, 3200);
      try {
        var d = await apiPost('admin_playground_test', {
          message: msg,
          conversationId: pgConvId,
          sessionKey: 'playground_admin',
          currentPage: pgSimState.simulateVertical === 'PUBLIC_WEB' ? '/service-seo' : '/portal/?sector=' + pgSimState.simulateVertical,
          portalContext: Object.assign({}, pgSimState, { isPortal: pgSimState.simulateVertical !== 'PUBLIC_WEB' }),
          retryLast: Boolean(retryLast)
        });
        clearTimeout(timer);
        pgHistory.push({ role: 'assistant', content: d.reply || '', rtl: Boolean(d.rtl), temporaryFailure: Boolean(d.temporaryFailure), retryPrompt: d.temporaryFailure ? msg : '' });
        pgLastMeta = d;
        await loadDashboard();
      } catch (ex) {
        clearTimeout(timer);
        pgHistory.push({ role: 'assistant', content: ex.message || 'Temporary connection timeout — context saved.', temporaryFailure: true, retryPrompt: msg });
      } finally {
        renderHost();
      }
    }

    var pgForm = doc.getElementById('pgSendForm');
    if (pgForm) {
      pgForm.onsubmit = async function (e) {
        e.preventDefault();
        var inp = doc.getElementById('pgPromptInput');
        var msg = String(inp.value || '').trim();
        if (!msg) return;
        inp.value = '';
        await sendPlaygroundPrompt(msg, false);
      };
    }
    hostEl.querySelectorAll('.ds-pg-retry').forEach(function (rb) {
      rb.onclick = function () {
        var p = rb.getAttribute('data-retry');
        if (p) sendPlaygroundPrompt(p, true);
      };
    });
    var pgSoak = doc.getElementById('pgSoakBtn');
    if (pgSoak) {
      pgSoak.onclick = async function () {
        var turns = [
          'Assalam o alaikum bhai',
          'I run an online pharmacy in Lahore',
          'Tumhari company meri kya help kar sakti hai?',
          'Mera budget around $350 hai, pehle kya priority honi chahiye?',
          'Abhi website slow hai aur mobile checkout par orders drop ho rahe hain',
          'Paid ads chala sakte hain pharmacy par ya policy issue hoga?',
          'Pharmacy Cloud POS mein expiry aur batch alerts kaise kaam karte hain?',
          'Okay switching topic: mera ek cousin clothing brand chala raha hai',
          'Uski website bani hui hai lekin sales nahi aa rahin',
          'Meta Ads vs SEO uske liye pehle kya better rahega?',
          'Actually wo already ek agency ke saath kaam kar raha hai',
          'Bas genuine checklist bata dein taake wo apni current agency ko check kar sake',
          'What about a dental clinic wanting local patient bookings?',
          'Iska Starter Website aur Local SEO package rate kya hai?',
          'Abhi hum buy karne ko ready nahi, sirf research kar rahe hain',
          'DIY steps bata dein jo hum khud is hafte kar sakte hain',
          'Compare Starter SEO ($399/mo) vs Growth SEO ($799/mo) in a table',
          'Online pharmacy + clinic mein common mistake kya hoti hai?',
          'Summarize what we discussed for my pharmacy in 3 bullet points',
          'Shukriya bhai, bohot clear guidance mili'
        ];
        pgSoak.disabled = true;
        pgConvId = 'pg_soak_' + Date.now();
        pgHistory = [];
        var passed = 0; var liveCount = 0; var ragHits = 0;
        for (var ti = 0; ti < turns.length; ti++) {
          pgSoak.textContent = 'Running ' + (ti + 1) + '/' + turns.length + '...';
          pgHistory.push({ role: 'user', content: turns[ti] });
          try {
            var res = await apiPost('admin_playground_test', { message: turns[ti], conversationId: pgConvId, sessionKey: 'playground_soak', currentPage: '/super-admin/nova-ai/playground' });
            pgHistory.push({ role: 'assistant', content: '[' + (ti + 1) + '/20 ' + (res.assistantMode || '') + ' ' + (res.latencyMs || 0) + 'ms] ' + (res.reply || ''), rtl: Boolean(res.rtl), temporaryFailure: Boolean(res.temporaryFailure) });
            pgLastMeta = res;
            if (!res.temporaryFailure) passed++;
            if (res.isRealLlm) liveCount++;
            if (Array.isArray(res.sources) && res.sources.length > 0) ragHits++;
          } catch (err) {
            pgHistory.push({ role: 'assistant', content: '[Turn ' + (ti + 1) + ' Error]: ' + err.message, temporaryFailure: true, retryPrompt: turns[ti] });
          }
          renderHost();
          await new Promise(function (r) { setTimeout(r, 1200); });
        }
        await loadDashboard();
        setBanner(liveCount === turns.length, '20-Turn Stability Test finished: ' + passed + '/20 delivered, ' + liveCount + '/20 live LLM responses, ' + ragHits + '/20 grounded with RAG sources.');
        renderHost();
      };
    }

    // Portals save
    var savePortalsBtn = doc.getElementById('novaSavePortalsBtn');
    if (savePortalsBtn) {
      savePortalsBtn.onclick = async function () {
        var nextCfg = Object.assign({}, dashboardData.settings.portalConfig || {});
        hostEl.querySelectorAll('.ds-portal-toggle').forEach(function (cb) {
          nextCfg[cb.dataset.portal] = Object.assign({}, nextCfg[cb.dataset.portal] || {}, { enabled: cb.checked });
        });
        await apiPost('admin_settings', { portalConfig: nextCfg });
        setBanner(true, 'Portal AI toggles saved cleanly.');
        await loadDashboard();
        renderHost();
      };
    }

    var saveRegBtn = doc.getElementById('novaSaveRegistryBtn');
    if (saveRegBtn) {
      saveRegBtn.onclick = async function () {
        saveRegBtn.disabled = true;
        saveRegBtn.textContent = 'Saving...';
        try {
          var nextPol = {};
          hostEl.querySelectorAll('.ds-reg-policy-toggle').forEach(function (cb) {
            var aid = cb.getAttribute('data-action-id');
            if (aid) nextPol[aid] = { enabled: cb.checked };
          });
          await apiPost('admin_registry_save', { policies: nextPol });
          setBanner(true, 'Controlled Action Registry policies saved cleanly (RBAC & confirmation locks preserved).');
          await loadDashboard();
        } catch (err) {
          setBanner(false, err.message || 'Failed to save registry policies.');
        } finally {
          renderHost();
        }
      };
    }

    var openFullSaasBtn = doc.getElementById('novaOpenFullSaasWorkspaceBtn');
    if (openFullSaasBtn) {
      openFullSaasBtn.onclick = function () {
        global.dispatchEvent(new CustomEvent('dn-saas-navigate', { detail: { subpage: 'overview' } }));
      };
    }
    var saasKillBtn = doc.getElementById('novaSaasGlobalKillBtn');
    if (saasKillBtn) {
      saasKillBtn.onclick = async function () {
        var nextKill = saasKillBtn.getAttribute('data-killed') !== '1';
        await fetch(SAAS_API + '?action=sa_kill_switch', {
          method: 'POST', headers: authHeaders(),
          body: JSON.stringify({ globalKillSwitch: nextKill })
        });
        await loadDashboard();
        setBanner(true, nextKill ? 'Emergency Global SaaS Kill Switch ENABLED.' : 'External SaaS Widgets resumed.');
        renderHost();
      };
    }
    var saasPlansBtn = doc.getElementById('novaSaasSavePlansBtn');
    if (saasPlansBtn) {
      saasPlansBtn.onclick = async function () {
        var nextPlans = {};
        hostEl.querySelectorAll('.ds-saas-plan-price').forEach(function (inp) {
          var pid = inp.getAttribute('data-plan');
          nextPlans[pid] = Object.assign(nextPlans[pid] || {}, { priceUsd: Number(inp.value || 0) });
        });
        hostEl.querySelectorAll('.ds-saas-plan-msgs').forEach(function (inp) {
          var pid = inp.getAttribute('data-plan');
          nextPlans[pid] = Object.assign(nextPlans[pid] || {}, { monthlyMessages: Number(inp.value || 50) });
        });
        await fetch(SAAS_API + '?action=sa_plans_save', {
          method: 'POST', headers: authHeaders(),
          body: JSON.stringify({ plans: nextPlans })
        });
        await loadDashboard();
        setBanner(true, 'Commercial SaaS plan pricing & quotas saved.');
        renderHost();
      };
    }
    hostEl.querySelectorAll('.ds-saas-susp-btn').forEach(function (btn) {
      btn.onclick = async function () {
        await fetch(SAAS_API + '?action=sa_suspend_org', {
          method: 'POST', headers: authHeaders(),
          body: JSON.stringify({ organizationId: btn.getAttribute('data-org'), suspend: btn.getAttribute('data-susp') === '1' })
        });
        await loadDashboard();
        renderHost();
      };
    });
  }

  async function renderHost() {
    if (!hostEl || !doc.body.contains(hostEl)) return;
    if (!dashboardData) {
      hostEl.innerHTML = '<div style="padding:36px;text-align:center;background:#FFFFFF;border:1px solid #E2E8F0;border-radius:16px;font-size:13px;color:#64748B;">Loading NOVA AI Control Center...</div>';
      try {
        await loadDashboard();
      } catch (err) {
        if (err && (err.code === 403 || err.message === 'AUTH_REQUIRED')) {
          renderAuthGate(hostEl);
          return;
        }
        hostEl.innerHTML = '<div style="padding:20px;background:#FEF2F2;border:1px solid #FECACA;border-radius:14px;color:#B91C1C;font-size:13px;">' + esc(err.message) + '</div>';
        return;
      }
    }

    var cfg = dashboardData.settings || {};
    var isLive = cfg.assistantMode === 'live_llm';
    var topHtml = embeddedMode ? (
      statusBanner ? '<div style="margin-bottom:14px;padding:10px 14px;border-radius:12px;font-size:12.5px;font-weight:700;background:' + (statusBanner.ok ? '#ECFDF5' : '#FEF2F2') + ';color:' + (statusBanner.ok ? '#047857' : '#B91C1C') + ';border:1px solid ' + (statusBanner.ok ? '#A7F3D0' : '#FECACA') + ';">' + esc(statusBanner.msg) + '</div>' : ''
    ) : (
      '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:14px;">' +
        '<div>' +
          '<h3 style="margin:0;font-size:20px;font-weight:900;color:#0F172A;">NOVA AI Control Center</h3>' +
          '<div style="font-size:12px;color:#64748B;margin-top:2px;">Centralized AI brain, encrypted credentials, live Gemini API, RAG &amp; portal permissions</div>' +
        '</div>' +
        '<span style="padding:5px 12px;border-radius:999px;font-size:11.5px;font-weight:800;background:' + (isLive ? '#ECFDF5' : '#FFFBEB') + ';color:' + (isLive ? '#047857' : '#B45309') + ';border:1px solid ' + (isLive ? '#A7F3D0' : '#FDE68A') + ';">' +
          (isLive ? 'Live LLM Active: ' + esc(cfg.routineModel || '') : 'Limited Knowledge Mode (Configure API Key)') +
        '</span>' +
      '</div>' +
      '<div class="nova-sa-tabs" style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:16px;padding:6px;background:#F1F5F9;border-radius:14px;">' +
        SUBPAGES.map(function (sp) {
          var act = activeSubpage === sp.id;
          return '<button type="button" class="ds-nv-subbtn" data-sub="' + sp.id + '" style="padding:7px 12px;border-radius:10px;border:none;font-size:12px;font-weight:800;cursor:pointer;background:' + (act ? '#5145E5' : 'transparent') + ';color:' + (act ? '#FFFFFF' : '#334155') + ';box-shadow:' + (act ? '0 2px 6px rgba(79,70,229,0.28)' : 'none') + ';">' + esc(sp.label) + '</button>';
        }).join('') +
      '</div>' +
      (statusBanner ? '<div style="margin-bottom:14px;padding:10px 14px;border-radius:12px;font-size:12.5px;font-weight:700;background:' + (statusBanner.ok ? '#ECFDF5' : '#FEF2F2') + ';color:' + (statusBanner.ok ? '#047857' : '#B91C1C') + ';border:1px solid ' + (statusBanner.ok ? '#A7F3D0' : '#FECACA') + ';">' + esc(statusBanner.msg) + '</div>' : '')
    );

    hostEl.innerHTML = '<div class="nova-sa-main">' + topHtml + renderSubpageHtml() + '</div>';
    wireSubpageHandlers();
  }

  global.dsMountNovaSuperAdminSection = function (el, subpage, cb, opts) {
    var options = (opts && typeof opts === 'object') ? opts : {};
    var nextSub = subpage || 'overview';
    var nextEmbedded = Boolean(options.embedded);
    var sameHost = hostEl === el && activeSubpage === nextSub && embeddedMode === nextEmbedded && el.dataset.mounted === '1';
    hostEl = el;
    activeSubpage = nextSub;
    embeddedMode = nextEmbedded;
    onSubpageCallback = typeof cb === 'function' ? cb : null;
    if (sameHost) return;
    el.dataset.mounted = '1';
    renderHost();
  };

  async function checkFloatingLauncher() {
    try {
      var p = (global.location && global.location.pathname) || '/';
      if (p.indexOf('super-admin') >= 0 || p.indexOf('/admin') >= 0) {
        if (triggerBtn) { triggerBtn.remove(); triggerBtn = null; }
        return;
      }
      var r = await fetch(API + '?action=session', { headers: authHeaders(), cache: 'no-store' });
      var d = await r.json();
      if (!d || !d.success || !d.session || !d.session.authenticated || d.session.role !== 'SUPER_ADMIN') {
        if (triggerBtn) { triggerBtn.remove(); triggerBtn = null; }
        return;
      }
      if (!doc.getElementById('novaSuperAdminLaunchBtn')) {
        triggerBtn = doc.createElement('button');
        triggerBtn.id = 'novaSuperAdminLaunchBtn';
        triggerBtn.type = 'button';
        triggerBtn.textContent = 'NOVA AI Config';
        triggerBtn.style.cssText = 'position:fixed;bottom:34px;right:112px;z-index:2147482100;background:#0F172A;color:#FFFFFF;border:1px solid #4F46E5;border-radius:9999px;padding:8px 14px;font-size:12px;font-weight:800;box-shadow:0 12px 28px rgba(15,23,42,0.28);cursor:pointer;';
        triggerBtn.onclick = function () { global.location.href = '/super-admin/nova-ai/configuration'; };
        doc.body.appendChild(triggerBtn);
      }
    } catch (_) {}
  }

  doc.addEventListener('DOMContentLoaded', checkFloatingLauncher);
  global.addEventListener('dn-nova-auth-changed', function () {
    dashboardData = null;
    setTimeout(checkFloatingLauncher, 150);
    if (hostEl && doc.body.contains(hostEl)) renderHost();
  });
})(window, document);
