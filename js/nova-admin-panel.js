/**
 * NOVA AI — Dedicated Super Admin Command Center
 * Rendered strictly after server verification of SUPER_ADMIN role (/api/nova-ai.php?action=session).
 * Modules: Overview | Knowledge Base | Conversations | AI Settings | Portal Config | Security Logs
 */
(function (global, doc) {
  'use strict';

  var API = '/api/nova-ai.php';
  var triggerBtn = null;
  var overlay = null;
  var activeTab = 'overview';
  var dashboardData = null;

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function authHeaders() {
    var h = { 'Content-Type': 'application/json' };
    try {
      var tok = localStorage.getItem('dn_nova_auth_token');
      if (tok) h.Authorization = 'Bearer ' + tok;
    } catch (_) {}
    return h;
  }

  async function checkAndMountAdminTrigger() {
    try {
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
        triggerBtn.textContent = 'NOVA AI Admin';
        triggerBtn.style.cssText = 'position:fixed;bottom:34px;right:112px;z-index:2147482100;background:#0F172A;color:#FFFFFF;border:1px solid #4F46E5;border-radius:9999px;padding:8px 15px;font-size:12px;font-weight:800;box-shadow:0 12px 28px rgba(15,23,42,0.28);cursor:pointer;';
        triggerBtn.onclick = openAdminDashboard;
        doc.body.appendChild(triggerBtn);
      }
    } catch (_) {}
  }

  async function loadDashboard() {
    var r = await fetch(API + '?action=admin_dashboard', { headers: authHeaders(), cache: 'no-store' });
    if (!r.ok) throw new Error('Forbidden or session expired.');
    dashboardData = await r.json();
  }

  function renderAdminModal() {
    if (!overlay || !dashboardData) return;
    var st = dashboardData.stats || {};
    var cfg = dashboardData.settings || {};
    var kb = dashboardData.knowledge || {};
    var convs = dashboardData.conversations || [];
    var logs = dashboardData.auditLogs || [];

    var tabs = [
      { id: 'overview', label: 'Overview' },
      { id: 'knowledge', label: 'Knowledge Base (' + (kb.docCount || 0) + ')' },
      { id: 'conversations', label: 'Conversations (' + convs.length + ')' },
      { id: 'settings', label: 'AI Settings' },
      { id: 'portals', label: 'Portal Config' },
      { id: 'security', label: 'Security & Logs (' + logs.length + ')' }
    ];

    var bodyHtml = '';
    if (activeTab === 'overview') {
      bodyHtml =
        '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:12px;">' +
          metricCard('Total Requests', st.totalRequests || 0) +
          metricCard('Website Chats', st.websiteRequests || 0) +
          metricCard('Portal Chats', st.portalRequests || 0) +
          metricCard('Qualified Leads', st.qualifiedLeads || 0) +
          metricCard('Avg Latency', (st.avgLatencyMs || 0) + ' ms') +
          metricCard('Tokens Used', ((st.totalTokensIn || 0) + (st.totalTokensOut || 0)).toLocaleString()) +
          metricCard('Est. AI Cost', '$' + Number(st.estimatedCostUsd || 0).toFixed(4)) +
          metricCard('KB Indexed Docs', kb.docCount || 0) +
        '</div>' +
        '<div style="margin-top:18px;padding:14px;border:1px solid #E2E8F0;border-radius:12px;background:#F8FAFC;font-size:12.5px;">' +
          '<strong>Configured Provider Status:</strong> ' +
          Object.keys(cfg.configuredProviders || {}).map(function (k) {
            var active = cfg.configuredProviders[k];
            return '<span style="display:inline-block;margin:4px 6px 0 0;padding:3px 9px;border-radius:9999px;font-weight:700;background:' + (active ? '#EEF2FF' : '#F1F5F9') + ';color:' + (active ? '#4F46E5' : '#64748B') + ';">' + esc(k.toUpperCase()) + ': ' + (active ? 'Key Ready' : 'Fallback RAG') + '</span>';
          }).join('') +
        '</div>';
    } else if (activeTab === 'knowledge') {
      bodyHtml =
        '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:14px;">' +
          '<div style="font-size:12px;color:#475569;">Last Auto/Manual Index: <strong>' + esc(kb.indexedAt || '') + '</strong></div>' +
          '<button type="button" id="novaAdminReindexBtn" class="nova-send-btn" style="height:36px;">Re-Index Website Pages</button>' +
        '</div>' +
        '<form id="novaAdminAddDocForm" style="background:#F8FAFC;border:1px solid #E2E8F0;border-radius:12px;padding:12px;margin-bottom:14px;display:grid;gap:8px;">' +
          '<strong>Add / Upload Custom Knowledge Document</strong>' +
          '<div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px;">' +
            '<input id="kbDocTitle" placeholder="Title *" required style="padding:8px;border:1px solid #CBD5E1;border-radius:8px;font-size:12px;">' +
            '<input id="kbDocUrl" placeholder="Route (e.g. /pricing)" value="/services" style="padding:8px;border:1px solid #CBD5E1;border-radius:8px;font-size:12px;">' +
            '<select id="kbDocScope" style="padding:8px;border:1px solid #CBD5E1;border-radius:8px;font-size:12px;"><option value="public">Public Website Scope</option><option value="portal_manual">Authenticated Portal Only</option></select>' +
          '</div>' +
          '<textarea id="kbDocText" rows="3" placeholder="Paste knowledge text or load from .txt/.md file below..." required style="padding:8px;border:1px solid #CBD5E1;border-radius:8px;font-size:12px;"></textarea>' +
          '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">' +
            '<input type="file" id="kbFileUpload" accept=".txt,.md,.json,.csv" style="font-size:11.5px;">' +
            '<button type="submit" class="nova-send-btn" style="height:34px;">Save &amp; Index Document</button>' +
          '</div>' +
        '</form>' +
        '<div style="max-height:240px;overflow-y:auto;border:1px solid #E2E8F0;border-radius:10px;">' +
          (kb.docs || []).map(function (d) {
            return '<div style="display:flex;justify-content:space-between;align-items:center;padding:8px 12px;border-bottom:1px solid #F1F5F9;font-size:12px;">' +
              '<div><strong>' + esc(d.title) + '</strong> <span style="color:#4F46E5;font-weight:700;">[' + esc(d.scope) + ']</span><div style="font-size:11px;color:#64748B;">' + esc(d.sourceUrl) + ' &bull; ' + esc(d.category) + '</div></div>' +
              (String(d.id).indexOf('custom_') === 0 ? '<button type="button" class="nova-action-pill ds-del-doc" data-id="' + esc(d.id) + '">Delete</button>' : '') +
            '</div>';
          }).join('') +
        '</div>';
    } else if (activeTab === 'conversations') {
      bodyHtml =
        '<div style="display:flex;gap:8px;margin-bottom:12px;">' +
          '<input id="novaConvSearch" placeholder="Search conversations by text or portal..." style="flex:1;padding:8px 10px;border:1px solid #CBD5E1;border-radius:8px;font-size:12px;">' +
        '</div>' +
        '<div id="novaConvListBox" style="max-height:360px;overflow-y:auto;display:flex;flex-direction:column;gap:8px;">' +
          convs.map(function (c) {
            var firstQ = (c.messages && c.messages[0] && c.messages[0].content) || '';
            return '<div style="border:1px solid #E2E8F0;border-radius:10px;padding:10px;font-size:12px;background:#FFFFFF;">' +
              '<div style="display:flex;justify-content:space-between;font-weight:700;"><span>' + esc(c.portalVertical || 'PUBLIC_WEB') + ' &bull; ' + esc(c.userRole || 'GUEST') + ' &bull; ' + esc(c.detectedLanguage || 'en') + '</span><span style="color:' + (c.status === 'escalated' ? '#EF4444' : '#4F46E5') + ';">' + esc(c.status || 'active') + '</span></div>' +
              '<div style="margin-top:4px;color:#334155;">' + esc(firstQ.slice(0, 140)) + '</div>' +
            '</div>';
          }).join('') +
        '</div>';
    } else if (activeTab === 'settings') {
      bodyHtml =
        '<form id="novaAdminSettingsForm" style="display:grid;gap:10px;font-size:12px;">' +
          '<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">' +
            '<label>Assistant Name<input id="setAstName" value="' + esc(cfg.assistantName || 'NOVA AI') + '" style="width:100%;padding:7px;border:1px solid #CBD5E1;border-radius:8px;"></label>' +
            '<label>Primary AI Provider<select id="setProvider" style="width:100%;padding:7px;border:1px solid #CBD5E1;border-radius:8px;">' +
              ['gemini', 'openai', 'anthropic', 'openrouter', 'local'].map(function (p) { return '<option value="' + p + '"' + (cfg.provider === p ? ' selected' : '') + '>' + p.toUpperCase() + '</option>'; }).join('') +
            '</select></label>' +
            '<label>Routine Model<input id="setRoutineModel" value="' + esc(cfg.routineModel || '') + '" style="width:100%;padding:7px;border:1px solid #CBD5E1;border-radius:8px;"></label>' +
            '<label>Complex Model<input id="setComplexModel" value="' + esc(cfg.complexModel || '') + '" style="width:100%;padding:7px;border:1px solid #CBD5E1;border-radius:8px;"></label>' +
            '<label>Gemini API Key (Write-Only)<input type="password" id="setKeyGemini" placeholder="' + (cfg.configuredProviders?.gemini ? 'Configured (enter to rotate)' : 'Not configured') + '" style="width:100%;padding:7px;border:1px solid #CBD5E1;border-radius:8px;"></label>' +
            '<label>OpenAI API Key (Write-Only)<input type="password" id="setKeyOpenai" placeholder="' + (cfg.configuredProviders?.openai ? 'Configured (enter to rotate)' : 'Not configured') + '" style="width:100%;padding:7px;border:1px solid #CBD5E1;border-radius:8px;"></label>' +
          '</div>' +
          '<label>System Instructions<textarea id="setSysPrompt" rows="3" style="width:100%;padding:8px;border:1px solid #CBD5E1;border-radius:8px;">' + esc(cfg.systemInstructions || '') + '</textarea></label>' +
          '<div style="display:flex;justify-content:space-between;align-items:center;">' +
            '<label style="display:flex;align-items:center;gap:6px;"><input type="checkbox" id="setVoiceEnabled"' + (cfg.voiceEnabled ? ' checked' : '') + '> Enable Voice STT/TTS Controls</label>' +
            '<button type="submit" class="nova-send-btn" style="height:36px;">Save NOVA Settings</button>' +
          '</div>' +
        '</form>';
    } else if (activeTab === 'portals') {
      var pCfg = cfg.portalConfig || {};
      bodyHtml =
        '<div style="display:grid;gap:10px;font-size:12.5px;">' +
          Object.keys(pCfg).map(function (k) {
            return '<label style="display:flex;justify-content:space-between;align-items:center;padding:10px 14px;border:1px solid #E2E8F0;border-radius:10px;background:#F8FAFC;">' +
              '<span><strong>' + esc(k) + '</strong></span>' +
              '<input type="checkbox" class="ds-portal-toggle" data-portal="' + esc(k) + '"' + (pCfg[k].enabled !== false ? ' checked' : '') + ' style="width:18px;height:18px;accent-color:#4F46E5;">' +
            '</label>';
          }).join('') +
          '<button type="button" id="novaSavePortalsBtn" class="nova-send-btn" style="height:36px;justify-self:end;">Save Portal Toggles</button>' +
        '</div>';
    } else if (activeTab === 'security') {
      bodyHtml =
        '<div style="max-height:380px;overflow-y:auto;border:1px solid #E2E8F0;border-radius:10px;">' +
          (logs.length ? logs.map(function (l) {
            var color = l.severity === 'critical' ? '#EF4444' : (l.severity === 'warning' ? '#D97706' : '#4F46E5');
            return '<div style="padding:8px 12px;border-bottom:1px solid #F1F5F9;font-size:11.5px;">' +
              '<div style="display:flex;justify-content:space-between;"><strong style="color:' + color + ';">' + esc(l.eventType) + ' (' + esc(l.severity) + ')</strong><span style="color:#64748B;">' + esc(String(l.createdAt || '').slice(0, 19)) + '</span></div>' +
              '<div style="color:#334155;margin-top:2px;">Role: ' + esc(l.role) + ' &bull; ' + esc(l.detail) + '</div>' +
            '</div>';
          }).join('') : '<p style="padding:16px;font-size:12px;color:#64748B;">No security or tool events logged yet.</p>') +
        '</div>';
    }

    overlay.innerHTML =
      '<div style="background:#FFFFFF;width:min(940px,calc(100vw - 24px));max-height:90vh;border-radius:20px;border:1px solid #E2E8F0;box-shadow:0 28px 70px rgba(15,23,42,0.35);display:flex;flex-direction:column;overflow:hidden;font-family:\'Plus Jakarta Sans\',sans-serif;">' +
        '<div style="background:#0F172A;color:#FFFFFF;padding:14px 18px;display:flex;justify-content:space-between;align-items:center;">' +
          '<div><h3 style="margin:0;font-size:16px;font-weight:800;">NOVA AI Command Center</h3><div style="font-size:11px;color:#94A3B8;">Verified Super Admin Governance &amp; RAG Management</div></div>' +
          '<button type="button" id="novaAdminCloseBtn" style="background:rgba(255,255,255,0.12);border:none;color:#FFFFFF;width:32px;height:32px;border-radius:8px;font-size:18px;cursor:pointer;">&times;</button>' +
        '</div>' +
        '<div style="display:flex;flex-wrap:wrap;gap:6px;padding:10px 18px;border-bottom:1px solid #E2E8F0;background:#F8FAFC;">' +
          tabs.map(function (t) {
            var active = activeTab === t.id;
            return '<button type="button" class="ds-na-tab" data-tab="' + t.id + '" style="padding:6px 12px;border-radius:9999px;border:1px solid ' + (active ? '#4F46E5' : '#CBD5E1') + ';background:' + (active ? '#4F46E5' : '#FFFFFF') + ';color:' + (active ? '#FFFFFF' : '#0F172A') + ';font-size:12px;font-weight:700;cursor:pointer;">' + esc(t.label) + '</button>';
          }).join('') +
        '</div>' +
        '<div style="padding:18px;overflow-y:auto;flex:1;">' + bodyHtml + '</div>' +
      '</div>';

    doc.getElementById('novaAdminCloseBtn').onclick = function () { overlay.remove(); overlay = null; };
    overlay.querySelectorAll('.ds-na-tab').forEach(function (b) {
      b.onclick = function () { activeTab = b.dataset.tab; renderAdminModal(); };
    });

    // Tab event handlers
    var reindexBtn = doc.getElementById('novaAdminReindexBtn');
    if (reindexBtn) {
      reindexBtn.onclick = async function () {
        reindexBtn.disabled = true; reindexBtn.textContent = 'Indexing...';
        await fetch(API + '?action=admin_reindex', { method: 'POST', headers: authHeaders() });
        await loadDashboard();
        renderAdminModal();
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
        await fetch(API + '?action=admin_save_doc', {
          method: 'POST',
          headers: authHeaders(),
          body: JSON.stringify({
            title: doc.getElementById('kbDocTitle').value,
            sourceUrl: doc.getElementById('kbDocUrl').value,
            scope: doc.getElementById('kbDocScope').value,
            text: doc.getElementById('kbDocText').value
          })
        });
        await loadDashboard();
        renderAdminModal();
      };
    }

    overlay.querySelectorAll('.ds-del-doc').forEach(function (b) {
      b.onclick = async function () {
        await fetch(API + '?action=admin_delete_doc&id=' + encodeURIComponent(b.dataset.id), { method: 'DELETE', headers: authHeaders() });
        await loadDashboard();
        renderAdminModal();
      };
    });

    var setForm = doc.getElementById('novaAdminSettingsForm');
    if (setForm) {
      setForm.onsubmit = async function (e) {
        e.preventDefault();
        await fetch(API + '?action=admin_settings', {
          method: 'POST',
          headers: authHeaders(),
          body: JSON.stringify({
            assistantName: doc.getElementById('setAstName').value,
            provider: doc.getElementById('setProvider').value,
            routineModel: doc.getElementById('setRoutineModel').value,
            complexModel: doc.getElementById('setComplexModel').value,
            systemInstructions: doc.getElementById('setSysPrompt').value,
            voiceEnabled: doc.getElementById('setVoiceEnabled').checked,
            apiKeys: {
              gemini: doc.getElementById('setKeyGemini').value,
              openai: doc.getElementById('setKeyOpenai').value
            }
          })
        });
        await loadDashboard();
        renderAdminModal();
      };
    }

    var savePortalsBtn = doc.getElementById('novaSavePortalsBtn');
    if (savePortalsBtn) {
      savePortalsBtn.onclick = async function () {
        var nextCfg = Object.assign({}, cfg.portalConfig || {});
        overlay.querySelectorAll('.ds-portal-toggle').forEach(function (cb) {
          var k = cb.dataset.portal;
          nextCfg[k] = Object.assign({}, nextCfg[k] || {}, { enabled: cb.checked });
        });
        await fetch(API + '?action=admin_settings', {
          method: 'POST',
          headers: authHeaders(),
          body: JSON.stringify({ portalConfig: nextCfg })
        });
        await loadDashboard();
        renderAdminModal();
      };
    }

    var convSearch = doc.getElementById('novaConvSearch');
    if (convSearch) {
      convSearch.oninput = function () {
        var q = convSearch.value.toLowerCase();
        var box = doc.getElementById('novaConvListBox');
        box.innerHTML = convs.filter(function (c) {
          return JSON.stringify(c).toLowerCase().indexOf(q) >= 0;
        }).map(function (c) {
          var firstQ = (c.messages && c.messages[0] && c.messages[0].content) || '';
          return '<div style="border:1px solid #E2E8F0;border-radius:10px;padding:10px;font-size:12px;"><strong>' + esc(c.portalVertical || 'PUBLIC_WEB') + '</strong>: ' + esc(firstQ.slice(0, 140)) + '</div>';
        }).join('');
      };
    }
  }

  function metricCard(label, value) {
    return '<div style="background:#FFFFFF;border:1px solid #E2E8F0;border-radius:12px;padding:12px;">' +
      '<div style="font-size:10.5px;font-weight:800;color:#64748B;text-transform:uppercase;">' + esc(label) + '</div>' +
      '<div style="font-size:20px;font-weight:900;color:#0F172A;margin-top:4px;">' + esc(value) + '</div>' +
    '</div>';
  }

  async function openAdminDashboard() {
    try {
      await loadDashboard();
      if (!overlay) {
        overlay = doc.createElement('div');
        overlay.style.cssText = 'position:fixed;inset:0;background:rgba(15,23,42,0.65);z-index:2147482900;display:flex;align-items:center;justify-content:center;padding:12px;';
        doc.body.appendChild(overlay);
      }
      renderAdminModal();
    } catch (err) {
      alert(err.message || 'Unable to load NOVA Admin dashboard.');
    }
  }

  doc.addEventListener('DOMContentLoaded', checkAndMountAdminTrigger);
  global.addEventListener('nova-auth-changed', function () { setTimeout(checkAndMountAdminTrigger, 200); });
  global.dsOpenNovaAdminDashboard = openAdminDashboard;
})(window, document);
