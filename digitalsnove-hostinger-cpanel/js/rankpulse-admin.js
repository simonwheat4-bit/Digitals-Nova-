/* RankPulse AI — Private Super Admin & Agency Control Center */
(function () {
  'use strict';

  const API = '/api/rankpulse.php';
  const state = {
    actor: null,
    workspaces: [],
    users: [],
    payments: [],
    cronJobs: [],
    connectors: {},
    activeReport: null,
    activeWorkspace: null,
    activeTab: 'clients',
    inspFilter: 'all',
    inspQuery: '',
    inspGroupByType: true,
    expandedIssues: new Set(),
    activeFixTab: {},
  };

  function esc(v) {
    return String(v ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function statusDotClass(val) {
    const n = Number(val);
    if (Number.isNaN(n)) return 'rp-dot-warn';
    if (n >= 80) return 'rp-dot-pass';
    if (n >= 50) return 'rp-dot-warn';
    return 'rp-dot-fail';
  }

  function sanitizeAdminError(msg) {
    const s = String(msg || '').trim();
    if (!s || /post request required/i.test(s) || /\bhttp\s*405\b/i.test(s)) {
      return 'Could not load this audit cleanly. Use Retry Audit below.';
    }
    return s;
  }

  function buildUrl(route, params) {
    const q = new URLSearchParams({ route, ...(params || {}) });
    return `${API}?${q.toString()}`;
  }

  async function req(route, method, body, params) {
    const hdrs = { 'Content-Type': 'application/json' };
    try {
      const t = localStorage.getItem('dnNovaToken') || '';
      if (t) hdrs['Authorization'] = `Bearer ${t}`;
    } catch {}
    const res = await fetch(buildUrl(route, params), {
      method: method || 'GET',
      credentials: 'include',
      headers: hdrs,
      body: body ? JSON.stringify(body) : undefined,
    });
    const txt = await res.text();
    let j = {};
    try { j = JSON.parse(txt); } catch { j = { ok: false, error: 'Invalid server response' }; }
    if (!res.ok || j.ok === false) throw new Error(j.error || j.detail || `HTTP ${res.status}`);
    return j;
  }

  function showStatus(msg) {
    const el = document.getElementById('rpa-status-bar');
    if (!el) return;
    const clean = sanitizeAdminError(msg);
    if (!msg) { el.hidden = true; return; }
    // Never flash raw "POST request required." as a confusing global error banner
    if (/post request required/i.test(String(msg))) { el.hidden = true; return; }
    el.hidden = false;
    el.textContent = clean;
  }

  function renderInspectorRetryState(title, detail) {
    const out = document.getElementById('rpa-inspector-out');
    if (!out) return;
    out.innerHTML = `<div class="rp-section-card" style="text-align:center;padding:32px 20px;">
      <h2>${esc(title || 'Audit Inspector Ready')}</h2>
      <p class="rp-muted" style="margin:6px auto 14px;">${esc(sanitizeAdminError(detail || 'Unable to load the saved audit dossier. Run a fresh audit to refresh.'))}</p>
      <div style="display:flex;justify-content:center;gap:8px;flex-wrap:wrap;">
        <button type="button" id="rpa-retry-audit-btn" class="rp-btn-primary">Retry Audit</button>
        <button type="button" class="rp-btn-sm rpa-jump-tab" data-tab="clients">Back to Workspaces</button>
      </div>
    </div>`;
  }

  function switchTab(tab) {
    state.activeTab = tab;
    document.querySelectorAll('#rpa-tabs .rp-top-tab').forEach((b) => b.classList.toggle('active', b.dataset.tab === tab));
    ['overview', 'clients', 'inspector', 'saas', 'cron'].forEach((t) => {
      const sec = document.getElementById(`rpa-tab-${t}`);
      if (sec) sec.hidden = t !== tab;
    });
    const sb = document.getElementById('rpa-sidebar');
    const bd = document.getElementById('rpa-sidebar-backdrop');
    if (sb) sb.classList.remove('rp-mobile-open');
    if (bd) bd.hidden = true;
  }

  function syncClientSwitcher() {
    const sel = document.getElementById('rpa-client-switcher');
    if (!sel) return;
    const prevId = state.activeWorkspace?.id || sel.value || '';
    if (!state.workspaces.length) {
      sel.innerHTML = '<option value="">No client workspaces yet</option>';
      return;
    }
    sel.innerHTML = state.workspaces.map((w) =>
      `<option value="${esc(w.id)}">${esc(w.client_name)} (${esc((w.website_url || '').replace(/^https?:\/\//, '').replace(/\/$/, ''))})</option>`
    ).join('');
    const chosen = state.workspaces.find((w) => w.id === prevId) || state.workspaces[0];
    if (chosen) {
      sel.value = chosen.id;
      state.activeWorkspace = chosen;
      const nm = document.getElementById('rpa-sb-client-name');
      const sc = document.getElementById('rpa-sb-score');
      if (nm) nm.textContent = chosen.client_name;
      if (sc) sc.textContent = chosen.last_score !== null && chosen.last_score !== undefined ? `${chosen.last_score}` : '—';
    }
  }

  async function bootDashboard() {
    document.getElementById('rpa-login-screen').hidden = true;
    document.getElementById('rpa-dashboard-screen').hidden = false;
    const idEl = document.getElementById('rpa-admin-identity');
    if (idEl && state.actor) idEl.textContent = `${state.actor.name || 'Super Admin'} · Unlimited`;
    await Promise.all([loadStatsAndCron(), loadWorkspaces(), loadSaasTables()]);
  }

  async function loadStatsAndCron() {
    try {
      const [st, cr] = await Promise.all([req('admin_status', 'GET'), req('admin_cron_jobs', 'GET')]);
      const s = st.stats || {};
      document.getElementById('kpi-ws').textContent = String(s.workspacesTotal ?? 0);
      document.getElementById('kpi-audits').textContent = String(s.auditsTotal ?? 0);
      document.getElementById('kpi-users').textContent = `${s.paidUsers ?? 0} / ${s.usersTotal ?? 0}`;
      document.getElementById('kpi-pay').textContent = String(s.pendingPayments ?? 0);
      const nw = document.getElementById('nm-rpa-ws');
      const np = document.getElementById('nm-rpa-pay');
      if (nw) nw.textContent = String(s.workspacesTotal ?? '');
      if (np) np.textContent = (s.pendingPayments || 0) > 0 ? String(s.pendingPayments) : '';
      state.connectors = st.connectors || {};
      state.cronJobs = cr.jobs || [];
      renderCronAndConnectors();
    } catch (e) { showStatus('Status load warning: ' + e.message); }
  }

  async function loadWorkspaces() {
    const out = document.getElementById('rpa-ws-table');
    if (!out) return;
    try {
      const res = await req('workspace_list', 'GET');
      state.workspaces = res.workspaces || [];
      syncClientSwitcher();
      if (!state.workspaces.length) {
        out.innerHTML = '<p class="rp-muted">No client workspaces created yet. Add your first client above.</p>';
        return;
      }
      out.innerHTML = `<div class="rp-table-wrap"><table class="rp-table">
        <thead><tr><th>Client</th><th>Website &amp; Keyword</th><th>Location</th><th>Schedule</th><th>Score</th><th>Actions</th></tr></thead>
        <tbody>${state.workspaces.map((w) => `<tr>
          <td><strong>${esc(w.client_name)}</strong><div class="rp-muted" style="font-size:11.5px;">${esc(w.business_category || 'General')}</div></td>
          <td><code>${esc(w.website_url)}</code><div class="rp-muted" style="font-size:11.5px;">KW: ${esc(w.target_keyword || '—')} &middot; ${(w.competitors || []).length} comps</div></td>
          <td>${esc(w.target_city || '—')}, ${esc(w.target_country || 'PK')}</td>
          <td>${esc(w.schedule_freq || 'none')}${w.next_run_at ? `<div class="rp-muted" style="font-size:11px;">Next: ${esc(w.next_run_at.slice(0, 10))}</div>` : ''}</td>
          <td class="rp-num"><strong>${w.last_score !== null && w.last_score !== undefined ? w.last_score + '/100' : '—'}</strong></td>
          <td>
            <div style="display:flex;gap:6px;flex-wrap:wrap;">
              <button type="button" class="rp-btn-primary rpa-ws-run" data-id="${esc(w.id)}" style="height:30px;padding:0 10px;font-size:12px;">Analyze Now</button>
              ${w.last_audit_id ? `<button type="button" class="rp-btn-sm rpa-ws-open" data-audit="${esc(w.last_audit_id)}" data-ws="${esc(w.id)}">Last Audit</button>` : ''}
              <button type="button" class="rp-btn-sm rpa-ws-edit" data-id="${esc(w.id)}">Edit</button>
              <button type="button" class="rp-btn-sm rpa-ws-del" data-id="${esc(w.id)}">Delete</button>
            </div>
          </td>
        </tr>`).join('')}</tbody>
      </table></div>`;
    } catch (e) { out.innerHTML = `<p class="rp-muted">${esc(sanitizeAdminError(e.message))}</p>`; }
  }

  async function loadSaasTables() {
    try {
      const [uRes, pRes] = await Promise.all([req('admin_users', 'GET'), req('admin_payments', 'GET')]);
      state.users = uRes.users || [];
      state.payments = pRes.payments || [];
      renderPaymentsAndUsers();
    } catch {}
  }

  function renderPaymentsAndUsers() {
    const pEl = document.getElementById('rpa-payments-table');
    if (pEl) {
      pEl.innerHTML = state.payments.length
        ? `<div class="rp-table-wrap"><table class="rp-table"><thead><tr><th>User</th><th>Plan &amp; Amount</th><th>Reference &amp; Notes</th><th>Status</th><th>Decision</th></tr></thead><tbody>${state.payments.map((p) => `<tr>
          <td><strong>${esc(p.user_name || p.user_id)}</strong><br><small>${esc(p.user_email || '')}</small></td>
          <td class="rp-num">${esc(p.plan.toUpperCase())} ($${p.amount_usd})</td>
          <td><code>${esc(p.reference)}</code><div class="rp-muted" style="font-size:11.5px;">${esc(p.notes || '')}</div></td>
          <td><span class="rp-badge ${p.status === 'approved' ? 'rp-st-pass' : (p.status === 'rejected' ? 'rp-st-critical' : 'rp-st-review')}">${esc(p.status)}</span></td>
          <td>${p.status === 'pending' ? `<button type="button" class="rp-btn-primary rpa-pay-dec" data-id="${esc(p.id)}" data-dec="approve" style="height:28px;padding:0 10px;font-size:11.5px;">Approve</button> <button type="button" class="rp-btn-sm rpa-pay-dec" data-id="${esc(p.id)}" data-dec="reject">Reject</button>` : 'Reviewed'}</td>
        </tr>`).join('')}</tbody></table></div>`
        : '<p class="rp-muted">No manual payment claims yet.</p>';
    }

    const uEl = document.getElementById('rpa-users-table');
    if (uEl) {
      uEl.innerHTML = state.users.length
        ? `<div class="rp-table-wrap"><table class="rp-table"><thead><tr><th>User</th><th>Plan</th><th>Credits Used / Cap</th><th>Status</th><th>Quick Admin Control</th></tr></thead><tbody>${state.users.map((u) => `<tr>
          <td><strong>${esc(u.name)}</strong><br><small>${esc(u.email)}</small></td>
          <td><select class="rp-select rpa-user-plan" data-id="${esc(u.id)}">${['free', 'starter', 'pro', 'agency'].map((pl) => `<option value="${pl}" ${u.plan === pl ? 'selected' : ''}>${pl.toUpperCase()}</option>`).join('')}</select></td>
          <td class="rp-num">${u.credits_used} / ${u.credits_monthly}</td>
          <td><select class="rp-select rpa-user-status" data-id="${esc(u.id)}">${['active', 'pending_manual', 'past_due', 'cancelled'].map((st) => `<option value="${st}" ${u.subscription_status === st ? 'selected' : ''}>${st}</option>`).join('')}</select></td>
          <td><div style="display:flex;gap:6px;"><button type="button" class="rp-btn-sm rpa-user-save" data-id="${esc(u.id)}">Save</button><button type="button" class="rp-btn-sm rpa-user-reset" data-id="${esc(u.id)}">Reset Credits</button></div></td>
        </tr>`).join('')}</tbody></table></div>`
        : '<p class="rp-muted">No SaaS users registered yet.</p>';
    }
  }

  function renderCronAndConnectors() {
    const cEl = document.getElementById('rpa-cron-table');
    if (cEl) {
      cEl.innerHTML = state.cronJobs.length
        ? `<div class="rp-table-wrap"><table class="rp-table"><thead><tr><th>Client</th><th>Website</th><th>Freq</th><th>Status</th><th>Last Run</th><th>Next Run</th></tr></thead><tbody>${state.cronJobs.map((j) => `<tr>
          <td><strong>${esc(j.client_name || j.workspace_id)}</strong></td><td><code>${esc(j.website_url || '')}</code></td><td>${esc(j.frequency)}</td><td>${esc(j.status)}</td><td>${esc(j.last_run_at || 'Pending')}</td><td>${esc(j.next_run_at || '')}</td>
        </tr>`).join('')}</tbody></table></div>`
        : '<p class="rp-muted">No recurring client schedules configured yet.</p>';
    }
    const gEl = document.getElementById('rpa-connectors-grid');
    if (gEl) {
      gEl.innerHTML = Object.entries(state.connectors).map(([k, v]) => `<div class="rp-kpi-box">
        <div class="rp-kpi-lbl">${esc(k)}</div>
        <div style="margin-top:6px;"><span class="rp-badge ${v.configured ? 'rp-st-pass' : 'rp-st-unknown'}">${v.configured ? 'Connected' : 'Not Connected'}</span></div>
        <p class="rp-muted" style="font-size:12px;margin-top:6px;">${esc(v.label)}</p>
      </div>`).join('');
    }
  }

  /* ---- Deduplication + Issue Filtering & Grouping Helpers ---- */
  function detectRepeatedTemplateNote(allItems) {
    const draftCounts = new Map();
    for (const it of allItems) {
      const d = (it.contentFix?.readyDraft || '').trim();
      if (d) draftCounts.set(d, (draftCounts.get(d) || 0) + 1);
    }
    for (const [d, count] of draftCounts.entries()) {
      if (count >= 2) return d;
    }
    return '';
  }

  function matchesIssueFilter(it, f) {
    if (!f || f === 'all') return true;
    if (f === 'high' || f === 'medium' || f === 'growth') return it.impactKey === f;
    const hay = `${it.ruleId || ''} ${it.category || ''} ${it.title || ''}`.toUpperCase();
    if (f === 'seo') return /ONPAGE|TECHNICAL|SCHEMA|LINKS|HTTP|CANONICAL|SITEMAP|CANNIB|SEO/.test(hay) && !/AEO|GEO/.test(it.category?.toUpperCase() || '');
    if (f === 'aeo') return /AEO|FAQ|BLUF|ANSWER/.test(hay);
    if (f === 'geo') return /GEO|EEAT|E-E-A-T|AUTHOR|TRUST|SCHEMA/.test(hay);
    return true;
  }

  function buildHowToSteps(it, p) {
    if (Array.isArray(it.howToFixSteps) && it.howToFixSteps.length) return it.howToFixSteps;
    const matchedCheck = (p?.checks || []).find((c) => c.ruleId && c.ruleId === it.ruleId);
    const steps = [];
    if (matchedCheck?.fix) steps.push(matchedCheck.fix);
    if (matchedCheck?.cmsFixes?.cmsSpecific) steps.push(matchedCheck.cmsFixes.cmsSpecific);
    if (it.contentFix?.heading) steps.push(`Update section: ${it.contentFix.heading}`);
    if (it.linkingFix?.anchorText && it.linkingFix?.targetUrl) steps.push(`Add internal link "${it.linkingFix.anchorText}" pointing to ${it.linkingFix.targetUrl}`);
    if (it.technicalFix?.titleDraft) steps.push(`Update <title> to: ${it.technicalFix.titleDraft}`);
    if (it.technicalFix?.codeSnippet) steps.push('Apply the generated snippet in Technical & Schema.');
    return steps.length ? steps : ['Inspect the target element shown above and apply the recommended patch in the workspace below.'];
  }

  function buildNormalizedIssues(pc) {
    const raw = [];
    (pc.highImpact || []).forEach((it) => raw.push({ ...it, impactKey: 'high', impactLabel: 'High Impact', badgeClass: 'rp-st-critical' }));
    (pc.mediumImpact || []).forEach((it) => raw.push({ ...it, impactKey: 'medium', impactLabel: 'Medium Impact', badgeClass: 'rp-st-review' }));
    (pc.growthTasks || []).forEach((it) => raw.push({ ...it, impactKey: 'growth', impactLabel: 'Growth', badgeClass: 'rp-st-pass' }));

    const repeatedDraft = detectRepeatedTemplateNote(raw);
    const filtered = raw.filter((it) => {
      if (!matchesIssueFilter(it, state.inspFilter)) return false;
      if (state.inspQuery) {
        const q = state.inspQuery.toLowerCase();
        const hay = `${it.title} ${it.ruleId} ${it.location} ${it.diagnosis}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (!state.inspGroupByType) {
      return {
        repeatedDraft,
        rows: filtered.map((it, idx) => ({
          key: `${it.impactKey}_${it.ruleId || 'rule'}_${idx}`,
          primary: it,
          urls: [it.location].filter(Boolean),
          diagnoses: [it.diagnosis].filter(Boolean),
          count: 1,
        })),
      };
    }

    const groups = new Map();
    filtered.forEach((it, idx) => {
      const baseTitle = String(it.title || it.ruleId || idx).replace(/\s*\(\d+%\s*Overlap\)/i, '').trim();
      const gKey = `${it.impactKey}::${it.ruleId || baseTitle}::${baseTitle}`;
      if (!groups.has(gKey)) {
        groups.set(gKey, { key: gKey, primary: { ...it, title: baseTitle }, urls: [], diagnoses: [], count: 0 });
      }
      const g = groups.get(gKey);
      g.count += 1;
      if (it.location && !g.urls.includes(it.location)) g.urls.push(it.location);
      if (it.diagnosis && !g.diagnoses.includes(it.diagnosis)) g.diagnoses.push(it.diagnosis);
    });
    return { repeatedDraft, rows: Array.from(groups.values()) };
  }

  function renderIssueInspectorHtml(pc, page) {
    const { repeatedDraft, rows } = buildNormalizedIssues(pc);
    const allCount = (pc.highImpact?.length || 0) + (pc.mediumImpact?.length || 0) + (pc.growthTasks?.length || 0);
    const allExpanded = rows.length > 0 && rows.every((g) => state.expandedIssues.has(g.key));

    const templateBanner = repeatedDraft ? `<div class="rp-template-banner">
      <div class="rp-template-banner-body">
        <strong>Site-wide Template Note:</strong> Multiple checks reuse this shared BLUF summary baseline &mdash; <span>${esc(repeatedDraft)}</span>
      </div>
      <button type="button" class="rp-btn-sm rpa-copy-text" data-copy="${esc(repeatedDraft)}">Copy Template</button>
    </div>` : '';

    const filterBar = `<div class="rp-filter-bar">
      <div class="rp-filter-pills">
        ${[
          ['all', `All (${allCount})`],
          ['high', `High Impact (${pc.highImpact?.length || 0})`],
          ['medium', `Medium Impact (${pc.mediumImpact?.length || 0})`],
          ['growth', `Growth (${pc.growthTasks?.length || 0})`],
          ['seo', 'SEO'],
          ['aeo', 'AEO'],
          ['geo', 'GEO'],
        ].map(([k, lbl]) => `<button type="button" class="rp-filter-pill rpa-filter-pill ${state.inspFilter === k ? 'active' : ''}" data-filter="${k}">${lbl}</button>`).join('')}
      </div>
      <div class="rp-filter-controls">
        <input type="search" id="rpa-insp-search" class="rp-input-sm" value="${esc(state.inspQuery)}" placeholder="Filter issue, rule, or URL..." style="width:185px;">
        <label class="rp-toggle-lbl"><input type="checkbox" id="rpa-insp-group" ${state.inspGroupByType ? 'checked' : ''}> Group by Issue Type</label>
        <button type="button" id="rpa-expand-all-btn" class="rp-btn-sm">${allExpanded ? 'Collapse All' : 'Expand All'}</button>
      </div>
    </div>`;

    const listHtml = rows.length ? `<div class="rp-acc-list">${rows.map((g) => {
      const it = g.primary;
      const isOpen = state.expandedIssues.has(g.key);
      const tab = state.activeFixTab[g.key] || 'content';
      const cf = it.contentFix || {};
      const lf = it.linkingFix || {};
      const tf = it.technicalFix || {};
      const steps = buildHowToSteps(it, page);
      const isTemplateDraft = repeatedDraft && (cf.readyDraft || '').trim() === repeatedDraft;
      const contentCopy = [cf.heading, isTemplateDraft ? repeatedDraft : cf.readyDraft].filter(Boolean).join('\n\n');
      const linkCopy = [lf.anchorText ? `Anchor: ${lf.anchorText}` : '', lf.targetUrl ? `Target: ${lf.targetUrl}` : '', lf.placementSentence].filter(Boolean).join('\n');
      const techCopy = [tf.titleDraft ? `<title>${tf.titleDraft}</title>` : '', tf.metaDescriptionDraft ? `<meta name="description" content="${tf.metaDescriptionDraft}">` : '', tf.redirectRule301, tf.codeSnippet].filter(Boolean).join('\n\n');
      const fullFixCopy = `Issue: ${it.title}\nLocation: ${g.urls[0] || it.location || ''}\nSummary: ${g.diagnoses[0] || ''}\nHow to Fix:\n${steps.map((s, idx) => `${idx + 1}. ${s}`).join('\n')}${techCopy ? '\n\nCode:\n' + techCopy : ''}`;

      return `<article class="rp-acc-row ${isOpen ? 'is-open' : ''}" data-issue-key="${esc(g.key)}">
        <div class="rp-acc-summary">
          <div class="rp-acc-summary-left rpa-acc-toggle" data-key="${esc(g.key)}" role="button" tabindex="0" aria-expanded="${isOpen ? 'true' : 'false'}">
            <span class="rp-badge ${it.badgeClass}">${esc(it.impactLabel)}</span>
            <span class="rp-acc-title">${esc(it.title)}</span>
            ${g.count > 1 ? `<span class="rp-acc-count-pill">${g.count} URLs grouped</span>` : (g.urls[0] ? `<span class="rp-acc-count-pill">${esc(g.urls[0].replace(/^https?:\/\/[^/]+/, '').slice(0, 32) || '/')}</span>` : '')}
          </div>
          <div class="rp-acc-summary-right">
            <button type="button" class="rp-btn-sm rpa-copy-text" data-copy="${esc(fullFixCopy)}">Copy</button>
            <button type="button" class="rp-btn-sm rpa-verify-rule" data-rule="${esc(it.ruleId || '')}">Verify</button>
            <button type="button" class="rp-btn-sm rpa-acc-toggle" data-key="${esc(g.key)}">${isOpen ? 'Hide' : 'Fix'} &#9662;</button>
          </div>
        </div>
        <div class="rp-acc-panel">
          <div class="rp-issue-meta-box">
            <div class="rp-issue-meta-row"><strong>Exact URL / Location:</strong> <code>${esc(g.urls[0] || it.location || page?.url || '')}</code></div>
            ${g.urls.length > 1 ? `<div class="rp-url-chips" style="margin:0;">${g.urls.slice(0, 12).map((u) => `<span class="rp-url-chip" title="${esc(u)}">${esc(u)}</span>`).join('')}${g.urls.length > 12 ? `<span class="rp-acc-count-pill">+${g.urls.length - 12} more</span>` : ''}</div>` : ''}
            <div class="rp-issue-meta-row"><strong>Issue Summary:</strong> ${esc(g.diagnoses[0] || 'Issue detected during automated audit.')}</div>
            <div class="rp-issue-meta-row">
              <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
                <strong>How-to-Fix Steps:</strong>
                <button type="button" class="rp-btn-sm rpa-copy-text" data-copy="${esc(fullFixCopy)}" style="height:26px;font-size:11px;padding:0 9px;">Copy Steps &amp; Fix</button>
              </div>
              <ol class="rp-howto-list">${steps.map((s) => `<li>${esc(s)}</li>`).join('')}</ol>
            </div>
          </div>
          <div class="rp-fix-ws">
            <div class="rp-fix-ws-head">
              <div class="rp-fix-ws-tabs">
                <button type="button" class="rp-fix-ws-tab rpa-fix-tab ${tab === 'content' ? 'active' : ''}" data-key="${esc(g.key)}" data-ftab="content">Content</button>
                <button type="button" class="rp-fix-ws-tab rpa-fix-tab ${tab === 'links' ? 'active' : ''}" data-key="${esc(g.key)}" data-ftab="links">Links</button>
                <button type="button" class="rp-fix-ws-tab rpa-fix-tab ${tab === 'tech' ? 'active' : ''}" data-key="${esc(g.key)}" data-ftab="tech">Technical &amp; Schema</button>
              </div>
              <button type="button" class="rp-btn-sm rpa-copy-text" data-copy="${esc(tab === 'content' ? contentCopy : (tab === 'links' ? linkCopy : (techCopy || contentCopy)))}">Copy ${tab === 'content' ? 'Content' : (tab === 'links' ? 'Link' : 'Code')}</button>
            </div>
            <div class="rp-fix-ws-body">
              <div class="rp-fix-ws-pane ${tab === 'content' ? 'active' : ''}">
                <strong>${esc(cf.heading || 'Recommended Content Update')}</strong>
                <p>${isTemplateDraft ? '<span class="rp-muted">Uses the Site-wide BLUF Template above — adapt with specifics for this URL.</span>' : esc(cf.readyDraft || 'No additional draft needed for this rule.')}</p>
              </div>
              <div class="rp-fix-ws-pane ${tab === 'links' ? 'active' : ''}">
                <div><strong>Anchor:</strong> ${esc(lf.anchorText || '—')} &rarr; <code>${esc(lf.targetUrl || '—')}</code></div>
                <p>${esc(lf.placementSentence || '')}</p>
                ${lf.externalAuthoritySource ? `<div style="margin-top:6px;"><a href="${esc(lf.externalAuthoritySource)}" target="_blank" rel="noopener" style="font-size:12px;color:var(--rp-accent);font-weight:600;">Official Reference &rarr;</a></div>` : ''}
              </div>
              <div class="rp-fix-ws-pane ${tab === 'tech' ? 'active' : ''}">
                ${tf.titleDraft ? `<div><strong>Title Draft:</strong> <code>${esc(tf.titleDraft)}</code></div>` : ''}
                ${tf.metaDescriptionDraft ? `<div style="margin-top:4px;"><strong>Meta Draft:</strong> <code>${esc(tf.metaDescriptionDraft)}</code></div>` : ''}
                ${tf.redirectRule301 ? `<pre class="rp-code">${esc(tf.redirectRule301)}</pre>` : ''}
                ${tf.codeSnippet ? `<pre class="rp-code">${esc(tf.codeSnippet)}</pre>` : (!tf.titleDraft && !tf.metaDescriptionDraft && !tf.redirectRule301 ? '<p class="rp-muted">No code snippet required for this check.</p>' : '')}
              </div>
            </div>
          </div>
        </div>
      </article>`;
    }).join('')}</div>` : '<p class="rp-muted">No issues match your current filter. <button type="button" class="rp-gap-fix-link rpa-filter-pill" data-filter="all">Show All Issues</button></p>';

    return `<div class="rp-section-card" id="rpa-issue-inspector-card">
      <div class="rp-section-head">
        <div>
          <h2>Issue Inspector &amp; Fix Workspace</h2>
          <p class="rp-muted">Grouped by issue type and collapsed by default. Expand any row or click Expand All for exact URLs, summary, and How-to-Fix steps.</p>
        </div>
      </div>
      ${templateBanner}
      ${filterBar}
      ${listHtml}
    </div>`;
  }

  function renderInspector(report) {
    state.activeReport = report;
    const out = document.getElementById('rpa-inspector-out');
    if (!out || !report) return;
    const p = report.pages?.[0] || {};
    const cop = report.copilot || {};
    const sc = cop.scores || {};
    const pc = cop.priorityChecklist || {};
    const gaps = report.serpAndCompetitors?.gaps || {};
    const ac = report.antiCannibalization || {};
    const topics = cop.freshTopics || [];
    const loc = cop.localSeo || {};
    const vDelta = report.verificationDelta;

    const overallVal = sc.overall ?? p.overall ?? '—';
    const seoVal = sc.seo ?? '—';
    const aeoVal = sc.aeo ?? '—';
    const geoVal = sc.geo ?? '—';

    const techStack = (p.technologies || []).slice(0, 3).map((t) => t.name).filter(Boolean).join(', ') || p.platform || 'Custom Web';
    const psiMob = report.psiData?.mobile?.available ? `${report.psiData.mobile.lighthouseScores?.performance ?? '—'}% Mobile Perf` : `Static Fetch ${p.fetchMs || 0}ms · PSI Optional`;
    const vpOk = (p.checks || []).find((c) => c.ruleId === 'ONPAGE-VIEWPORT')?.state === 'pass';
    const respSummary = report.responsiveData?.chromiumEnabled
      ? `${(report.responsiveData.results || []).length} viewports checked`
      : (vpOk ? 'Viewport Meta Ready · Chromium Worker Offline' : 'Needs Viewport Check');

    out.innerHTML = `
      <!-- Executive Audit Summary Card -->
      <div class="rp-exec-card">
        <div class="rp-exec-top">
          <div class="rp-exec-site">
            <div>
              <h2 class="rp-exec-url">${esc(p.url || '')}</h2>
              <div class="rp-exec-meta">
                <span class="rp-badge rp-st-unknown">${esc(p.platform || 'Web')}</span>
                <span>Audit ID: <code>${esc(report.auditId || '')}</code></span>
                <span>Snapshots: <strong class="rp-num">${ac.indexedCount || 1}</strong></span>
                <span>Cannibalization: <strong class="rp-num">${(ac.cannibalizationAlerts || []).length}</strong></span>
              </div>
            </div>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
            ${vDelta ? `<span class="rp-delta-pill">Before ${vDelta.beforeScore}% &rarr; After ${vDelta.afterScore}% (${vDelta.delta >= 0 ? '+' : ''}${vDelta.delta}%)</span>` : ''}
            <button type="button" class="rp-btn-sm rpa-verify-rule" data-rule="">&#8635; Re-Analyze</button>
            <button type="button" id="rpa-export-pdf" class="rp-btn-primary" style="height:34px;padding:0 14px;font-size:12.5px;">Export PDF</button>
          </div>
        </div>

        <!-- 4 Clickable Score Cards in One Row -->
        <div class="rp-score-pills-row">
          <button type="button" class="rp-score-pill rpa-score-jump ${state.inspFilter === 'all' ? 'is-active' : ''}" data-filter="all"><span class="rp-score-pill-left"><span class="rp-status-dot ${statusDotClass(overallVal)}"></span><span class="rp-score-pill-lbl">Overall (All)</span></span><span class="rp-score-pill-val">${esc(overallVal)}/100</span></button>
          <button type="button" class="rp-score-pill rpa-score-jump ${state.inspFilter === 'seo' ? 'is-active' : ''}" data-filter="seo"><span class="rp-score-pill-left"><span class="rp-status-dot ${statusDotClass(seoVal)}"></span><span class="rp-score-pill-lbl">SEO</span></span><span class="rp-score-pill-val">${esc(seoVal)}/100</span></button>
          <button type="button" class="rp-score-pill rpa-score-jump ${state.inspFilter === 'aeo' ? 'is-active' : ''}" data-filter="aeo"><span class="rp-score-pill-left"><span class="rp-status-dot ${statusDotClass(aeoVal)}"></span><span class="rp-score-pill-lbl">AEO</span></span><span class="rp-score-pill-val">${esc(aeoVal)}/100</span></button>
          <button type="button" class="rp-score-pill rpa-score-jump ${state.inspFilter === 'geo' ? 'is-active' : ''}" data-filter="geo"><span class="rp-score-pill-left"><span class="rp-status-dot ${statusDotClass(geoVal)}"></span><span class="rp-score-pill-lbl">GEO</span></span><span class="rp-score-pill-val">${esc(geoVal)}/100</span></button>
        </div>

        <!-- 4 Clickable Compact Gap Cards -->
        <div class="rp-gap-pills-grid">
          <button type="button" class="rp-gap-pill rpa-gap-jump" data-filter="growth">
            <div class="rp-gap-head"><strong>Competitor Gap</strong><span class="rp-gap-fix-link">Fix &rarr;</span></div>
            <div class="rp-gap-line">${esc(gaps.contentGap?.summary || 'No competitor URLs supplied.')}</div>
          </button>
          <button type="button" class="rp-gap-pill rpa-gap-jump" data-filter="medium">
            <div class="rp-gap-head"><strong>Depth Gap</strong><span class="rp-gap-fix-link">Fix &rarr;</span></div>
            <div class="rp-gap-line">${esc(gaps.depthStructureGap?.summary || 'Compare H2/H3 structure vs top results.')}</div>
          </button>
          <button type="button" class="rp-gap-pill rpa-gap-jump" data-filter="high">
            <div class="rp-gap-head"><strong>E-E-A-T Gap</strong><span class="rp-gap-fix-link">Fix &rarr;</span></div>
            <div class="rp-gap-line">${esc(gaps.eeatTrustGap?.summary || 'Verify authorship, policies & citations.')}</div>
          </button>
          <button type="button" class="rp-gap-pill rpa-open-schema-modal">
            <div class="rp-gap-head"><strong>Local SEO (${esc(loc.targetCity || 'General')})</strong><span class="rp-gap-fix-link">Schema &rarr;</span></div>
            <div class="rp-gap-line">${esc(loc.napStatus || 'LocalBusiness schema & NAP check ready.')}</div>
          </button>
        </div>

        <!-- Executive Snapshot Row -->
        <div class="rp-exec-snapshot">
          <div class="rp-snap-tile">
            <span class="rp-snap-lbl">Platform &amp; Tech Stack</span>
            <strong class="rp-snap-val">${esc(p.platform || 'Custom Web')}</strong>
            <span class="rp-snap-sub">${esc(techStack)} &middot; HTTP ${p.statusCode || 200} (${p.fetchMs || 0}ms)</span>
          </div>
          <div class="rp-snap-tile">
            <span class="rp-snap-lbl">Page Speed / CWV</span>
            <strong class="rp-snap-val">${esc(psiMob)}</strong>
            <span class="rp-snap-sub">Words: ${p.wordCount || 0} &middot; H1s: ${p.headingsSummary?.h1 ?? '—'}</span>
          </div>
          <div class="rp-snap-tile">
            <span class="rp-snap-lbl">Responsive / Viewport</span>
            <strong class="rp-snap-val">${esc(respSummary)}</strong>
            <span class="rp-snap-sub">Target City: ${esc(loc.targetCity || 'Global')}</span>
          </div>
        </div>
      </div>

      <!-- Collapsible Issue Inspector -->
      <div id="rpa-inspector-list-wrap">${renderIssueInspectorHtml(pc, p)}</div>

      <!-- Content Opportunities (Compact 3-Col Grid) -->
      <div class="rp-section-card" id="rpa-content-opportunities">
        <div class="rp-section-head">
          <div>
            <h2>Content Opportunities &amp; Fresh Topics</h2>
            <p class="rp-muted">Low-overlap briefs checked against ${ac.discoveredCount || ac.indexedCount || 1} discovered/audited URLs (connect GSC for live index count).</p>
          </div>
        </div>
        <div class="rp-topics-grid">
          ${topics.length ? topics.map((t, idx) => {
            const brief = `Title: ${t.title}\nIntent: ${t.intent || 'Informational'}\nKeywords: ${(t.targetKeywords || []).join(', ')}\nOutline:\n${(t.outlineH2H3 || []).map((o) => `- ${o}`).join('\n')}\nImage Prompt: ${t.featuredImagePrompt || ''}`;
            return `<article class="rp-topic-card">
              <div>
                <div class="rp-topic-top">
                  <span class="rp-badge rp-st-pass">${esc(t.intent || 'Informational')}</span>
                  <button type="button" class="rp-btn-sm rpa-copy-text" data-copy="${esc(brief)}" style="height:26px;font-size:11px;padding:0 9px;">Copy Brief</button>
                </div>
                <h3 class="rp-topic-title">${esc(t.title)}</h3>
                <div class="rp-kw-chips">${(t.targetKeywords || []).slice(0, 4).map((kw) => `<span class="rp-kw-chip">${esc(kw)}</span>`).join('')}</div>
              </div>
              ${t.featuredImagePrompt ? `<div class="rp-prompt-box">
                <div class="rp-line-clamp-2 rpa-prompt-txt" id="rpa-pr-${idx}">${esc(t.featuredImagePrompt)}</div>
                <button type="button" class="rp-gap-fix-link rpa-expand-prompt" data-target="rpa-pr-${idx}" style="margin-top:4px;">Expand</button>
              </div>` : ''}
            </article>`;
          }).join('') : '<p class="rp-muted">Run an audit to generate non-duplicate content briefs.</p>'}
        </div>
      </div>
    `;
  }

  function refreshInspectorListOnly() {
    const wrap = document.getElementById('rpa-inspector-list-wrap');
    const pc = state.activeReport?.copilot?.priorityChecklist;
    const p = state.activeReport?.pages?.[0];
    if (wrap && pc) wrap.innerHTML = renderIssueInspectorHtml(pc, p);
    document.querySelectorAll('.rpa-score-jump').forEach((b) => {
      b.classList.toggle('is-active', (b.dataset.filter || 'all') === state.inspFilter);
    });
  }

  async function runWorkspaceAudit(w) {
    if (!w) return;
    state.activeWorkspace = w;
    syncClientSwitcher();
    showStatus(`Running unlimited Agency SEO/AEO/GEO + SERP X-Ray audit for ${w.client_name}...`);
    switchTab('inspector');
    try {
      const rep = await req('copilot_audit', 'POST', {
        url: w.website_url, keyword: w.target_keyword, country: w.target_country, city: w.target_city,
        clientName: w.client_name, workspaceId: w.id, businessCategory: w.business_category,
        brandTone: w.brand_tone, competitors: w.competitors || [], pages: 5,
      });
      showStatus(`Agency Audit complete (${rep.copilot?.scores?.overall ?? '—'}/100) for ${w.client_name}.`);
      state.expandedIssues.clear();
      renderInspector(rep);
      await Promise.all([loadWorkspaces(), loadStatsAndCron()]);
    } catch (err) {
      showStatus('Audit failed: ' + err.message);
      renderInspectorRetryState(`Audit Could Not Complete (${w.client_name})`, err.message);
    }
  }

  document.addEventListener('DOMContentLoaded', async () => {
    try {
      const me = await req('auth_me', 'GET');
      if (me.actor?.isSuperAdmin) {
        state.actor = me.actor;
        await bootDashboard();
      }
    } catch {}

    document.getElementById('rpa-login-form')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const errEl = document.getElementById('rpa-login-err');
      try {
        const res = await req('admin_login', 'POST', {
          username: document.getElementById('rpa-user').value.trim(),
          password: document.getElementById('rpa-pass').value,
        });
        if (res.token) try { localStorage.setItem('dnNovaToken', res.token); } catch {}
        state.actor = res.user;
        await bootDashboard();
      } catch (err) {
        if (errEl) errEl.textContent = err.message;
      }
    });

    document.getElementById('rpa-logout-btn')?.addEventListener('click', async () => {
      try { localStorage.removeItem('dnNovaToken'); } catch {}
      await req('auth_logout', 'POST', {});
      location.reload();
    });
    document.getElementById('rpa-theme-btn')?.addEventListener('click', () => document.body.classList.toggle('rp-dark'));
    document.getElementById('rpa-mobile-sb-open')?.addEventListener('click', () => {
      document.getElementById('rpa-sidebar')?.classList.add('rp-mobile-open');
      const bd = document.getElementById('rpa-sidebar-backdrop');
      if (bd) bd.hidden = false;
    });
    document.getElementById('rpa-sidebar-backdrop')?.addEventListener('click', () => {
      document.getElementById('rpa-sidebar')?.classList.remove('rp-mobile-open');
      document.getElementById('rpa-sidebar-backdrop').hidden = true;
    });

    document.getElementById('rpa-tabs')?.addEventListener('click', (e) => {
      const b = e.target.closest('.rp-top-tab');
      if (b?.dataset.tab) switchTab(b.dataset.tab);
    });

    document.getElementById('rpa-client-switcher')?.addEventListener('change', (e) => {
      const w = state.workspaces.find((x) => x.id === e.target.value);
      if (w) {
        state.activeWorkspace = w;
        const nm = document.getElementById('rpa-sb-client-name');
        const sc = document.getElementById('rpa-sb-score');
        if (nm) nm.textContent = w.client_name;
        if (sc) sc.textContent = w.last_score !== null && w.last_score !== undefined ? `${w.last_score}` : '—';
      }
    });

    document.getElementById('rpa-top-run-audit')?.addEventListener('click', async () => {
      const selId = document.getElementById('rpa-client-switcher')?.value;
      const w = state.workspaces.find((x) => x.id === selId) || state.activeWorkspace || state.workspaces[0];
      if (!w) { switchTab('clients'); return showStatus('Create or select a client workspace first.'); }
      await runWorkspaceAudit(w);
    });

    document.getElementById('rpa-ws-reset')?.addEventListener('click', () => {
      document.getElementById('rpa-ws-form')?.reset();
      document.getElementById('rpa-ws-id').value = '';
    });

    document.getElementById('rpa-ws-form')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      try {
        const comps = (document.getElementById('rpa-ws-comps').value || '').split(',').map((s) => s.trim()).filter(Boolean);
        await req('workspace_save', 'POST', {
          id: document.getElementById('rpa-ws-id').value,
          clientName: document.getElementById('rpa-ws-name').value.trim(),
          websiteUrl: document.getElementById('rpa-ws-url').value.trim(),
          targetKeyword: document.getElementById('rpa-ws-kw').value.trim(),
          targetCountry: document.getElementById('rpa-ws-country').value.trim() || 'PK',
          targetCity: document.getElementById('rpa-ws-city').value.trim(),
          businessCategory: document.getElementById('rpa-ws-cat').value.trim(),
          brandTone: document.getElementById('rpa-ws-tone').value.trim(),
          gscGa4Notes: document.getElementById('rpa-ws-notes').value.trim(),
          scheduleFreq: document.getElementById('rpa-ws-sched').value,
          competitors: comps,
        });
        showStatus('Client workspace saved.');
        document.getElementById('rpa-ws-form').reset();
        document.getElementById('rpa-ws-id').value = '';
        await Promise.all([loadWorkspaces(), loadStatsAndCron()]);
      } catch (err) { showStatus('Save failed: ' + err.message); }
    });

    document.getElementById('rpa-refresh-ws')?.addEventListener('click', loadWorkspaces);
    document.getElementById('rpa-refresh-saas')?.addEventListener('click', loadSaasTables);
    document.getElementById('rpa-run-cron-now')?.addEventListener('click', async () => {
      showStatus('Running due scheduled audits...');
      try {
        const res = await req('cron_run', 'POST', {});
        showStatus(`Cron finished: ${res.dueCount || 0} due, ${(res.executed || []).length} executed.`);
        await Promise.all([loadStatsAndCron(), loadWorkspaces()]);
      } catch (err) { showStatus('Cron error: ' + err.message); }
    });

    document.getElementById('rpa-schema-close')?.addEventListener('click', () => {
      document.getElementById('rpa-schema-modal').hidden = true;
    });
    document.getElementById('rpa-schema-copy')?.addEventListener('click', async (e) => {
      const code = document.getElementById('rpa-schema-code')?.textContent || '';
      try { await navigator.clipboard.writeText(code); e.target.textContent = 'Copied!'; setTimeout(() => { e.target.textContent = 'Copy Schema'; }, 1200); } catch {}
    });

    document.body.addEventListener('input', (e) => {
      if (e.target.id === 'rpa-insp-search') {
        const pos = e.target.selectionStart || 0;
        state.inspQuery = e.target.value || '';
        refreshInspectorListOnly();
        const fresh = document.getElementById('rpa-insp-search');
        if (fresh) { fresh.focus(); try { fresh.setSelectionRange(pos, pos); } catch {} }
      }
    });
    document.body.addEventListener('change', (e) => {
      if (e.target.id === 'rpa-insp-group') {
        state.inspGroupByType = e.target.checked;
        refreshInspectorListOnly();
      }
    });

    document.body.addEventListener('click', async (e) => {
      if (e.target.closest('#rpa-retry-audit-btn')) {
        const w = state.activeWorkspace || state.workspaces[0];
        if (w) await runWorkspaceAudit(w);
        return;
      }

      const jumpTab = e.target.closest('.rpa-jump-tab');
      if (jumpTab?.dataset.tab) { switchTab(jumpTab.dataset.tab); return; }

      const fPill = e.target.closest('.rpa-filter-pill');
      if (fPill) { state.inspFilter = fPill.dataset.filter || 'all'; refreshInspectorListOnly(); return; }

      const jumpCard = e.target.closest('.rpa-score-jump, .rpa-gap-jump');
      if (jumpCard?.dataset.filter) {
        state.inspFilter = jumpCard.dataset.filter;
        refreshInspectorListOnly();
        document.getElementById('rpa-issue-inspector-card')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }

      if (e.target.closest('#rpa-expand-all-btn')) {
        const pc = state.activeReport?.copilot?.priorityChecklist;
        if (pc) {
          const { rows } = buildNormalizedIssues(pc);
          const allOpen = rows.length > 0 && rows.every((g) => state.expandedIssues.has(g.key));
          if (allOpen) state.expandedIssues.clear();
          else rows.forEach((g) => state.expandedIssues.add(g.key));
          refreshInspectorListOnly();
        }
        return;
      }

      if (e.target.closest('.rpa-open-schema-modal')) {
        const loc = state.activeReport?.copilot?.localSeo || {};
        document.getElementById('rpa-schema-title').textContent = `LocalBusiness Schema (${loc.targetCity || 'General'})`;
        document.getElementById('rpa-schema-code').textContent = loc.jsonLdSnippet || 'No LocalBusiness schema snippet generated yet.';
        document.getElementById('rpa-schema-modal').hidden = false;
        return;
      }

      const accBtn = e.target.closest('.rpa-acc-toggle');
      if (accBtn) {
        const k = accBtn.dataset.key;
        if (state.expandedIssues.has(k)) state.expandedIssues.delete(k);
        else state.expandedIssues.add(k);
        refreshInspectorListOnly();
        return;
      }

      const fTab = e.target.closest('.rpa-fix-tab');
      if (fTab) {
        state.activeFixTab[fTab.dataset.key] = fTab.dataset.ftab;
        refreshInspectorListOnly();
        return;
      }

      const expPr = e.target.closest('.rpa-expand-prompt');
      if (expPr) {
        const target = document.getElementById(expPr.dataset.target);
        if (target) {
          const clamped = target.classList.toggle('rp-line-clamp-2');
          expPr.textContent = clamped ? 'Expand' : 'Show less';
        }
        return;
      }

      const copyBtn = e.target.closest('.rpa-copy-text');
      if (copyBtn) {
        const old = copyBtn.textContent;
        try { await navigator.clipboard.writeText(copyBtn.dataset.copy || ''); copyBtn.textContent = 'Copied!'; setTimeout(() => { copyBtn.textContent = old; }, 1200); } catch {}
        return;
      }

      const runBtn = e.target.closest('.rpa-ws-run');
      if (runBtn) {
        const w = state.workspaces.find((x) => x.id === runBtn.dataset.id);
        await runWorkspaceAudit(w);
        return;
      }

      const openBtn = e.target.closest('.rpa-ws-open');
      if (openBtn) {
        state.activeWorkspace = state.workspaces.find((x) => x.id === openBtn.dataset.ws) || null;
        syncClientSwitcher();
        switchTab('inspector');
        try {
          const res = await req('history', 'GET', null, { id: openBtn.dataset.audit });
          state.expandedIssues.clear();
          renderInspector(res.report);
        } catch (err) {
          renderInspectorRetryState('Saved Audit Unavailable', err.message);
        }
        return;
      }

      const editBtn = e.target.closest('.rpa-ws-edit');
      if (editBtn) {
        const w = state.workspaces.find((x) => x.id === editBtn.dataset.id);
        if (!w) return;
        document.getElementById('rpa-ws-id').value = w.id;
        document.getElementById('rpa-ws-name').value = w.client_name || '';
        document.getElementById('rpa-ws-url').value = w.website_url || '';
        document.getElementById('rpa-ws-kw').value = w.target_keyword || '';
        document.getElementById('rpa-ws-country').value = w.target_country || 'PK';
        document.getElementById('rpa-ws-city').value = w.target_city || '';
        document.getElementById('rpa-ws-cat').value = w.business_category || '';
        document.getElementById('rpa-ws-tone').value = w.brand_tone || '';
        document.getElementById('rpa-ws-notes').value = w.gsc_ga4_notes || '';
        document.getElementById('rpa-ws-sched').value = w.schedule_freq || 'none';
        document.getElementById('rpa-ws-comps').value = (w.competitors || []).join(', ');
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      const delBtn = e.target.closest('.rpa-ws-del');
      if (delBtn) {
        await req('workspace_delete', 'POST', { id: delBtn.dataset.id });
        await Promise.all([loadWorkspaces(), loadStatsAndCron()]);
        return;
      }

      const verBtn = e.target.closest('.rpa-verify-rule');
      if (verBtn && state.activeReport) {
        const prev = state.activeReport.copilot?.scores?.overall ?? state.activeReport.pages?.[0]?.overall ?? 0;
        const w = state.activeWorkspace || {};
        showStatus('Re-crawling target URL to verify fix...');
        try {
          const rep = await req('verify_fix', 'POST', {
            url: state.activeReport.pages?.[0]?.url || w.website_url,
            keyword: w.target_keyword || '',
            country: w.target_country || 'PK',
            city: w.target_city || '',
            workspaceId: w.id || '',
            ruleId: verBtn.dataset.rule || '',
            previousAuditId: state.activeReport.auditId || '',
            beforeScore: prev,
          });
          showStatus('Re-verification completed!');
          renderInspector(rep);
        } catch (err) {
          showStatus('Verification failed: ' + err.message);
        }
        return;
      }

      if (e.target.closest('#rpa-export-pdf') && state.activeReport) {
        const r = state.activeReport;
        const p = r.pages?.[0] || {};
        const sc = r.copilot?.scores || {};
        const dEl = document.getElementById('rpa-print-dossier');
        if (dEl) {
          dEl.innerHTML = `<div class="rp-print-block"><h1>RankPulse AI &mdash; Client SEO/AEO/GEO Executive Report</h1><p><strong>Client URL:</strong> ${esc(p.url)} &middot; <strong>Overall:</strong> ${sc.overall ?? p.overall ?? '—'}/100 &middot; <strong>SEO:</strong> ${sc.seo ?? '—'}/100 &middot; <strong>AEO:</strong> ${sc.aeo ?? '—'}/100 &middot; <strong>GEO:</strong> ${sc.geo ?? '—'}/100</p></div>
          <div class="rp-print-block"><h2>High-Impact Fixes</h2><ul>${(r.copilot?.priorityChecklist?.highImpact || []).map((f) => `<li><strong>${esc(f.title)}</strong> (${esc(f.location)}): ${esc(f.diagnosis)}</li>`).join('')}</ul></div>`;
          window.print();
        }
        return;
      }

      const payDec = e.target.closest('.rpa-pay-dec');
      if (payDec) {
        await req('admin_payment_review', 'POST', { requestId: payDec.dataset.id, decision: payDec.dataset.dec });
        showStatus(`Payment ${payDec.dataset.dec}d.`);
        await Promise.all([loadSaasTables(), loadStatsAndCron()]);
        return;
      }

      const uSave = e.target.closest('.rpa-user-save');
      if (uSave) {
        const uid = uSave.dataset.id;
        const plan = document.querySelector(`.rpa-user-plan[data-id="${uid}"]`)?.value;
        const status = document.querySelector(`.rpa-user-status[data-id="${uid}"]`)?.value;
        await req('admin_user_update', 'POST', { userId: uid, plan, subscriptionStatus: status });
        showStatus('User subscription updated.');
        await Promise.all([loadSaasTables(), loadStatsAndCron()]);
        return;
      }

      const uReset = e.target.closest('.rpa-user-reset');
      if (uReset) {
        await req('admin_user_update', 'POST', { userId: uReset.dataset.id, resetCredits: true });
        showStatus('User monthly credits reset to 0.');
        await loadSaasTables();
      }
    });
  });
})();
