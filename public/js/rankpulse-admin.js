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
  };

  function esc(v) {
    return String(v ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  async function req(route, method, body) {
    const hdrs = { 'Content-Type': 'application/json' };
    try {
      const t = localStorage.getItem('dnNovaToken') || '';
      if (t) hdrs['Authorization'] = `Bearer ${t}`;
    } catch {}
    const res = await fetch(`${API}?route=${encodeURIComponent(route)}`, {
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
    if (!msg) { el.hidden = true; return; }
    el.hidden = false;
    el.textContent = msg;
  }

  function switchTab(tab) {
    document.querySelectorAll('#rpa-tabs .rp-top-tab').forEach((b) => b.classList.toggle('active', b.dataset.tab === tab));
    ['clients', 'inspector', 'saas', 'cron'].forEach((t) => {
      const sec = document.getElementById(`rpa-tab-${t}`);
      if (sec) sec.hidden = t !== tab;
    });
  }

  async function bootDashboard() {
    document.getElementById('rpa-login-screen').hidden = true;
    document.getElementById('rpa-dashboard-screen').hidden = false;
    const idEl = document.getElementById('rpa-admin-identity');
    if (idEl && state.actor) idEl.textContent = `${state.actor.name} (${state.actor.role}) · Unlimited Scans & Full SaaS Control`;
    await Promise.all([loadStatsAndCron(), loadWorkspaces(), loadSaasTables()]);
  }

  async function loadStatsAndCron() {
    try {
      const [st, cr] = await Promise.all([req('admin_status', 'GET'), req('admin_cron_jobs', 'GET')]);
      const s = st.stats || {};
      document.getElementById('kpi-ws').textContent = String(s.workspacesTotal ?? 0);
      document.getElementById('kpi-audits').textContent = String(s.auditsTotal ?? 0);
      document.getElementById('kpi-users').textContent = `${s.usersTotal ?? 0} (${s.paidUsers ?? 0} Paid)`;
      document.getElementById('kpi-pay').textContent = String(s.pendingPayments ?? 0);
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
      if (!state.workspaces.length) {
        out.innerHTML = '<p class="rp-muted">No client workspaces created yet. Add your first client above.</p>';
        return;
      }
      out.innerHTML = `<div class="rp-table-wrap"><table class="rp-table">
        <thead><tr><th>Client</th><th>Website &amp; Keyword</th><th>City / Country</th><th>Schedule</th><th>Last Score</th><th>Actions</th></tr></thead>
        <tbody>${state.workspaces.map((w) => `<tr>
          <td><strong>${esc(w.client_name)}</strong><div class="rp-muted" style="font-size:11.5px;">${esc(w.business_category || '')}</div></td>
          <td><code>${esc(w.website_url)}</code><div class="rp-muted" style="font-size:11.5px;">KW: ${esc(w.target_keyword || '—')} · Comps: ${(w.competitors || []).length}</div></td>
          <td>${esc(w.target_city || '—')}, ${esc(w.target_country || 'PK')}</td>
          <td>${esc(w.schedule_freq || 'none')}${w.next_run_at ? `<div class="rp-muted" style="font-size:11px;">Next: ${esc(w.next_run_at.slice(0, 10))}</div>` : ''}</td>
          <td><strong>${w.last_score !== null && w.last_score !== undefined ? w.last_score + '/100' : '—'}</strong></td>
          <td style="display:flex;gap:6px;flex-wrap:wrap;">
            <button type="button" class="rp-btn-primary rpa-ws-run" data-id="${esc(w.id)}" style="height:30px;padding:0 10px;font-size:12px;">Analyze Now</button>
            ${w.last_audit_id ? `<button type="button" class="rp-btn-sm rpa-ws-open" data-audit="${esc(w.last_audit_id)}" data-ws="${esc(w.id)}">Last Audit</button>` : ''}
            <button type="button" class="rp-btn-sm rpa-ws-edit" data-id="${esc(w.id)}">Edit</button>
            <button type="button" class="rp-btn-sm rpa-ws-del" data-id="${esc(w.id)}">Delete</button>
          </td>
        </tr>`).join('')}</tbody>
      </table></div>`;
    } catch (e) { out.innerHTML = `<p class="rp-muted">${esc(e.message)}</p>`; }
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
          <td>${esc(p.plan.toUpperCase())} ($${p.amount_usd})</td>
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
          <td>${u.credits_used} / ${u.credits_monthly}</td>
          <td><select class="rp-select rpa-user-status" data-id="${esc(u.id)}">${['active', 'pending_manual', 'past_due', 'cancelled'].map((st) => `<option value="${st}" ${u.subscription_status === st ? 'selected' : ''}>${st}</option>`).join('')}</select></td>
          <td style="display:flex;gap:6px;"><button type="button" class="rp-btn-sm rpa-user-save" data-id="${esc(u.id)}">Save</button><button type="button" class="rp-btn-sm rpa-user-reset" data-id="${esc(u.id)}">Reset Credits</button></td>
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

    const renderList = (arr, label, cls) => (arr || []).map((it) => `<div class="rp-fix-card">
      <div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;">
        <div><span class="rp-badge ${cls}">${esc(label)}</span> <strong style="font-size:15px;">${esc(it.title)}</strong><div class="rp-muted" style="font-size:12px;">Location: <code>${esc(it.location)}</code></div></div>
        <button type="button" class="rp-btn-sm rpa-verify-rule" data-rule="${esc(it.ruleId)}">&#8635; Re-Analyze &amp; Verify</button>
      </div>
      <p class="rp-muted" style="margin-top:4px;font-size:12.5px;">${esc(it.diagnosis)}</p>
      <div class="rp-fix-grid">
        <div class="rp-fix-box"><h4>Content Fix</h4><strong>${esc(it.contentFix?.heading || '')}</strong><p>${esc(it.contentFix?.readyDraft || '')}</p></div>
        <div class="rp-fix-box"><h4>Linking Fix</h4><div>Anchor: <strong>${esc(it.linkingFix?.anchorText || '')}</strong> &rarr; <code>${esc(it.linkingFix?.targetUrl || '')}</code></div><p>${esc(it.linkingFix?.placementSentence || '')}</p></div>
        <div class="rp-fix-box"><h4>Technical / Meta / Schema / 301</h4>${it.technicalFix?.titleDraft ? `<div>Title: <code>${esc(it.technicalFix.titleDraft)}</code></div>` : ''}${it.technicalFix?.metaDescriptionDraft ? `<div>Meta: <code>${esc(it.technicalFix.metaDescriptionDraft)}</code></div>` : ''}${it.technicalFix?.redirectRule301 ? `<pre class="rp-code">${esc(it.technicalFix.redirectRule301)}</pre>` : ''}${it.technicalFix?.codeSnippet ? `<pre class="rp-code">${esc(it.technicalFix.codeSnippet)}</pre>` : ''}</div>
      </div>
    </div>`).join('');

    out.innerHTML = `<div class="rp-section-head">
      <div><h2>${esc(p.url)} (${esc(p.platform)})</h2><p class="rp-muted">Audit ID: <code>${esc(report.auditId || '')}</code> &middot; Indexed Snapshots: ${ac.indexedCount || 1} &middot; Cannibalization Alerts: ${(ac.cannibalizationAlerts || []).length}</p></div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
        ${vDelta ? `<span class="rp-delta-pill">Before: ${vDelta.beforeScore}% &rarr; After: ${vDelta.afterScore}% (${vDelta.delta >= 0 ? '+' : ''}${vDelta.delta}%)</span>` : ''}
        <button type="button" class="rp-btn-sm rpa-verify-rule" data-rule="">&#8635; Re-Analyze &amp; Verify</button>
        <button type="button" id="rpa-export-pdf" class="rp-btn-primary" style="height:36px;font-size:12.5px;">White-Label PDF Report</button>
      </div>
    </div>
    <div class="rp-scores-4">
      <div class="rp-score-tile"><div><div class="rp-kpi-lbl">Overall</div><div class="rp-score-num" style="color:var(--rp-accent);">${sc.overall ?? p.overall ?? '—'}/100</div></div></div>
      <div class="rp-score-tile"><div><div class="rp-kpi-lbl">SEO Score</div><div class="rp-score-num">${sc.seo ?? '—'}/100</div></div></div>
      <div class="rp-score-tile"><div><div class="rp-kpi-lbl">AEO Score</div><div class="rp-score-num">${sc.aeo ?? '—'}/100</div></div></div>
      <div class="rp-score-tile"><div><div class="rp-kpi-lbl">GEO Score</div><div class="rp-score-num">${sc.geo ?? '—'}/100</div></div></div>
    </div>
    <div class="rp-grid-2" style="margin-bottom:16px;">
      <div class="rp-fix-box"><h4>Competitor Content Gap</h4><p>${esc(gaps.contentGap?.summary || '')}</p></div>
      <div class="rp-fix-box"><h4>Depth &amp; Structure Gap</h4><p>${esc(gaps.depthStructureGap?.summary || '')}</p></div>
      <div class="rp-fix-box"><h4>E-E-A-T &amp; Trust Gap</h4><p>${esc(gaps.eeatTrustGap?.summary || '')}</p></div>
      <div class="rp-fix-box"><h4>Local SEO (${esc(loc.targetCity || 'General')})</h4><p>${esc(loc.napStatus || '')}</p><pre class="rp-code">${esc(loc.jsonLdSnippet || '')}</pre></div>
    </div>
    <h3 style="margin:12px 0 8px;color:var(--rp-fail);">High Impact (Fix Now)</h3>
    ${renderList(pc.highImpact, 'High Impact', 'rp-st-critical')}
    <h3 style="margin:16px 0 8px;color:#B45309;">Medium Impact (Next Step)</h3>
    ${renderList(pc.mediumImpact, 'Medium Impact', 'rp-st-review')}
    <h3 style="margin:16px 0 8px;color:var(--rp-accent);">Growth Tasks (New Content &amp; AEO)</h3>
    ${renderList(pc.growthTasks, 'Growth Task', 'rp-st-pass')}
    <h3 style="margin:16px 0 8px;">Fresh Non-Duplicate Topics (Zero Cannibalization)</h3>
    <div class="rp-grid-2">${topics.map((t) => `<div class="rp-fix-card"><span class="rp-badge rp-st-pass">${esc(t.intent)}</span><h4 style="margin:6px 0;">${esc(t.title)}</h4><div class="rp-muted" style="font-size:12px;">Keywords: ${esc((t.targetKeywords || []).join(', '))}</div><div class="rp-fix-box" style="margin-top:6px;">Image Prompt: ${esc(t.featuredImagePrompt || '')}</div></div>`).join('')}</div>`;
  }

  document.addEventListener('DOMContentLoaded', async () => {
    // Check existing SUPER_ADMIN session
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
    document.getElementById('rpa-tabs')?.addEventListener('click', (e) => {
      const b = e.target.closest('.rp-top-tab');
      if (b?.dataset.tab) switchTab(b.dataset.tab);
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

    document.body.addEventListener('click', async (e) => {
      const runBtn = e.target.closest('.rpa-ws-run');
      if (runBtn) {
        const w = state.workspaces.find((x) => x.id === runBtn.dataset.id);
        if (!w) return;
        state.activeWorkspace = w;
        showStatus(`Running unlimited Agency SEO/AEO/GEO + SERP X-Ray audit for ${w.client_name}...`);
        switchTab('inspector');
        try {
          const rep = await req('copilot_audit', 'POST', {
            url: w.website_url, keyword: w.target_keyword, country: w.target_country, city: w.target_city,
            clientName: w.client_name, workspaceId: w.id, businessCategory: w.business_category,
            brandTone: w.brand_tone, competitors: w.competitors || [], pages: 5,
          });
          showStatus(`Agency Audit complete (${rep.copilot?.scores?.overall ?? '—'}/100) for ${w.client_name}.`);
          renderInspector(rep);
          await Promise.all([loadWorkspaces(), loadStatsAndCron()]);
        } catch (err) { showStatus('Audit failed: ' + err.message); }
        return;
      }

      const openBtn = e.target.closest('.rpa-ws-open');
      if (openBtn) {
        state.activeWorkspace = state.workspaces.find((x) => x.id === openBtn.dataset.ws) || null;
        try {
          const res = await req(`history&id=${encodeURIComponent(openBtn.dataset.audit)}`, 'GET');
          switchTab('inspector');
          renderInspector(res.report);
        } catch (err) { showStatus(err.message); }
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
        } catch (err) { showStatus(err.message); }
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
