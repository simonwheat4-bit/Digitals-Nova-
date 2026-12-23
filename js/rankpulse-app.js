/* RankPulse AI V4.0 — Enterprise SaaS Dashboard Controller (Powered by DigitalsNova) */
(function () {
  'use strict';

  const API_ENDPOINT = '/api/rankpulse.php';
  const STD_VIEWPORTS = [320, 360, 375, 390, 414, 430, 768, 1024, 1280, 1366, 1440, 1920, 2560];
  const state = {
    report: null,
    rulesCatalog: [],
    connectors: null,
    pageIndex: 0,
    activeModule: 'overview',
    beginnerMode: true,
    fixedTasks: {},
    fixerDecisions: {},
    selectedFixRuleId: '',
    fixerText: '',
    fixerMode: '',
    responsiveData: null,
    psiMobile: null,
    psiDesktop: null,
    compareData: null,
    pagesFilter: 'all',
    pagesSearch: '',
    pagesPage: 1,
    selectedUrls: new Set(),
    copilotMsgs: [
      { role: 'bot', text: 'Ask any question in English or Roman Urdu about your audited website (e.g., "Sab se pehle kya fix karein?", "Explain E-commerce or AEO findings", or "Is SEO schema valid?").' }
    ],
    controller: null,
    progressTimer: null,
    activeJobId: '',
    cancelRequested: false,
  };

  function getSessionId() {
    try {
      let sid = localStorage.getItem('rpSessionId');
      if (!sid) {
        sid = (crypto.randomUUID ? crypto.randomUUID() : 'rp_' + Math.random().toString(36).slice(2) + Date.now());
        localStorage.setItem('rpSessionId', sid);
      }
      return sid;
    } catch { return 'rp_anon'; }
  }

  function esc(v) {
    return String(v ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function rpUrl(route, params) {
    const q = new URLSearchParams({ route, ...(params || {}) });
    return `${API_ENDPOINT}?${q.toString()}`;
  }

  async function apiReq(route, method, body, signal) {
    const res = await fetch(rpUrl(route), {
      method: method || 'GET',
      headers: { 'Content-Type': 'application/json', 'X-RankPulse-Session': getSessionId() },
      body: body ? JSON.stringify(body) : undefined,
      signal,
    });
    const text = await res.text();
    let data = {};
    try { data = JSON.parse(text); } catch { data = { ok: false, error: 'Non-JSON server response' }; }
    if (!res.ok || data.ok === false) throw new Error(data.detail || data.error || `Request failed (${res.status})`);
    return data;
  }

  function activePage() {
    if (!state.report || !Array.isArray(state.report.pages) || !state.report.pages.length) return null;
    return state.report.pages[state.pageIndex] || state.report.pages[0];
  }

  function setStatus(msg, pct) {
    const sEl = document.getElementById('rp-status');
    const bar = document.getElementById('rp-progress-fill');
    if (sEl) sEl.textContent = msg;
    if (bar && typeof pct === 'number') bar.style.width = `${Math.max(0, Math.min(100, pct))}%`;
  }

  function statusLabel(st) {
    if (st === 'pass') return ['Passed', 'rp-st-pass', '&#10003;'];
    if (st === 'critical') return ['Critical', 'rp-st-critical', '!'];
    if (st === 'review') return ['Warning', 'rp-st-review', '&#9888;'];
    if (st === 'manual') return ['Human Review', 'rp-st-manual', 'i'];
    if (st === 'na') return ['N/A', 'rp-st-na', '&mdash;'];
    return ['Not Tested', 'rp-st-unknown', '?'];
  }

  function gaugeSvg(scoreNum, statusBadgeText) {
    const hasNum = typeof scoreNum === 'number' && !isNaN(scoreNum);
    const val = hasNum ? Math.max(0, Math.min(100, scoreNum)) : 0;
    const col = !hasNum ? '#64748B' : (val >= 80 ? '#16A34A' : (val >= 60 ? '#EAB308' : '#DC2626'));
    const r = 46;
    const circ = 2 * Math.PI * r;
    const offset = circ - (val / 100) * circ;
    const inner = hasNum
      ? `${val}%<small>${esc(statusBadgeText || 'Tested')}</small>`
      : `<span style="font-size:12px;">${esc(statusBadgeText || 'Not Tested')}</span>`;
    return `<div class="rp-gauge-wrap"><svg viewBox="0 0 112 112" width="112" height="112">
      <circle cx="56" cy="56" r="${r}" fill="none" stroke="var(--rp-line)" stroke-width="10"/>
      <circle cx="56" cy="56" r="${r}" fill="none" stroke="${col}" stroke-width="10" stroke-linecap="round"
        stroke-dasharray="${circ}" stroke-dashoffset="${hasNum ? offset : circ}" transform="rotate(-90 56 56)"/>
    </svg><div class="rp-gauge-val">${inner}</div></div>`;
  }

  function buildFindingCard(c, idx, pUrl) {
    const [lbl, cls, ico] = statusLabel(c.state);
    const isActionable = c.state === 'critical' || c.state === 'review';
    const taskKey = `${c.ruleId}|${pUrl}`;
    const isFixed = Boolean(state.fixedTasks[taskKey]);
    const sevFilter = document.getElementById('rp-sev-filter')?.value || 'all';
    const searchQ = (document.getElementById('rp-search-findings')?.value || '').trim().toLowerCase();

    if (sevFilter === 'actionable' && !isActionable) return '';
    if (['critical', 'review', 'pass', 'unknown'].includes(sevFilter) && c.state !== sevFilter) return '';
    if (searchQ && !(`${c.ruleId} ${c.name} ${c.evidence} ${c.category} ${c.details?.htmlSnippet || ''}`).toLowerCase().includes(searchQ)) return '';

    const det = c.details || {};
    const cf = c.cmsFixes || {};
    return `<div class="rp-finding">
      <div class="rp-finding-row">
        <div>
          <div class="rp-finding-title">${esc(c.name)}
            <span class="rp-badge ${cls}">${lbl}</span>
            ${isActionable ? `<span class="rp-badge rp-st-unknown" style="text-transform:capitalize;">${esc(c.severity || 'medium')} Priority</span>` : ''}
            ${isFixed ? `<span class="rp-badge rp-st-pass">Task Completed (Re-Audit to Confirm)</span>` : ''}
          </div>
          <div class="rp-finding-ev">${esc(c.evidence)}</div>
          <div class="rp-finding-ev rp-adv-only" style="margin-top:4px;font-size:11.5px;">Rule: <code>${esc(c.ruleId)}</code> &middot; URL: ${esc(c.affectedUrl || pUrl)}${det.selectors ? ` &middot; Selector: <code>${esc(det.selectors)}</code>` : ''}</div>
          <div class="rp-finding-actions">
            <button type="button" class="rp-btn-sm rp-toggle-det" data-det="det-${esc(c.ruleId)}-${idx}">Show Details</button>
            ${isActionable ? `<button type="button" class="rp-btn-sm rp-open-fixer" data-rule="${esc(c.ruleId)}" style="border-color:var(--rp-accent);color:var(--rp-accent);">How to Fix</button>
              <button type="button" class="rp-btn-sm rp-mark-fixed" data-rule="${esc(c.ruleId)}" data-title="${esc(c.name)}" data-pri="${esc(c.severity || 'medium')}">${isFixed ? '&#10003; Task Marked Fixed' : 'Mark Fixed'}</button>` : ''}
          </div>
          <div id="det-${esc(c.ruleId)}-${idx}" class="rp-drawer">
            <p><strong>What this checks:</strong> ${esc(det.whatIsWrong || c.description)}</p>
            <p style="margin-top:4px;"><strong>Guidance:</strong> ${esc(c.fix)}</p>
            ${cf.cmsSpecific && isActionable ? `<p style="margin-top:4px;"><strong>Platform Steps:</strong> ${esc(cf.cmsSpecific)}</p>` : ''}
            ${cf.codeSnippet && isActionable ? `<pre class="rp-code">${esc(cf.codeSnippet)}</pre>` : ''}
            <div class="rp-adv-only">
              <p style="margin-top:6px;"><strong>Detection Method:</strong> ${esc(det.methodology || c.detectionMethod || '')}</p>
              ${det.htmlSnippet ? `<p style="margin-top:4px;"><strong>Detected Evidence Snippet:</strong></p><pre class="rp-code">${esc(det.htmlSnippet)}</pre>` : ''}
              ${c.officialSourceUrl ? `<p style="margin-top:4px;"><a href="${esc(c.officialSourceUrl)}" target="_blank" rel="noopener">Official Documentation &rarr;</a></p>` : ''}
            </div>
          </div>
        </div>
        <div class="rp-status-icon ${cls}" title="${lbl}">${ico}</div>
      </div>
    </div>`;
  }

  function renderCategoryCard(p, cats, title, desc) {
    const checks = (p.checks || []).filter((c) => cats.includes(c.category));
    const htmlList = checks.map((c, i) => buildFindingCard(c, i, p.url)).join('');
    return `<div class="rp-section-card">
      <div class="rp-section-head"><div><h2>${esc(title)}</h2><p class="rp-muted">${esc(desc)}</p></div></div>
      ${htmlList || '<p class="rp-muted">No findings match the current filter.</p>'}
    </div>`;
  }

  function renderOverview(p) {
    const r = state.report;
    const cls = p.classification || {};
    const sm = p.sectionMeta || {};
    const cnt = p.counts || {};
    const catsOrder = [
      ['On-Page SEO', 'onpage'], ['Technical SEO', 'technical'], ['Content Quality', 'content'],
      ['AEO', 'aeo'], ['GEO', 'geo'], ['E-E-A-T', 'eeat'],
      ['Links', 'links'], ['Structured Data', 'schema'], ['Usability & Responsive', 'responsive'],
      ['Performance & CWV', 'performance'], ['Accessibility', 'accessibility'], ['Security', 'security'],
    ];

    const catCards = catsOrder.map(([cat, mod]) => {
      const m = sm[cat] || { score: p.scores?.[cat] ?? null, status: 'Not Tested' };
      return `<div class="rp-kpi-box" style="display:flex;align-items:center;justify-content:space-between;gap:10px;cursor:pointer;" data-jump-mod="${mod}">
        <div>
          <div class="rp-kpi-lbl">${esc(cat)}</div>
          <div class="rp-kpi-val" style="font-size:18px;">${typeof m.score === 'number' ? m.score + '%' : esc(m.status)}</div>
          <div class="rp-muted" style="font-size:11.5px;">${esc(m.status)}</div>
        </div>
        <span style="color:var(--rp-accent);font-weight:700;font-size:13px;">Open &rarr;</span>
      </div>`;
    }).join('');

    const recs = (p.priorityRecommendations || []).slice(0, 6).map((rc) => `<tr>
      <td><strong>${esc(rc.name)}</strong><div class="rp-muted" style="font-size:12px;">${esc(rc.category)} &middot; ${esc(rc.fix)}</div></td>
      <td><span class="rp-badge ${rc.state === 'critical' ? 'rp-st-critical' : 'rp-st-review'}">${esc(rc.priority)}</span></td>
      <td><button type="button" class="rp-btn-sm rp-open-fixer" data-rule="${esc(rc.ruleId)}">How to Fix</button></td>
    </tr>`).join('');

    const psiMob = state.psiMobile?.available ? `${state.psiMobile.lighthouseScores?.performance ?? '—'}% Perf` : 'Not Tested';
    const psiDsk = state.psiDesktop?.available ? `${state.psiDesktop.lighthouseScores?.performance ?? '—'}% Perf` : 'Not Tested';
    const respTxt = state.responsiveData?.chromiumEnabled ? `${(state.responsiveData.results || []).length} viewports tested` : 'Not Tested (Worker Disconnected)';
    const sw = r.sitewideSummary || {};
    const pipBadges = r.pipelineStages ? Object.values(r.pipelineStages).map((st) =>
      `<span class="rp-badge ${st.status === 'completed' ? 'rp-st-pass' : (st.status === 'not_tested' ? 'rp-st-review' : 'rp-st-unknown')}" title="${esc(st.detail)}">${esc(st.label)}: ${esc(st.status.replace('_', ' '))}</span>`
    ).join('') : '';

    return `<div class="rp-section-card">
      <div class="rp-section-head">
        <div style="display:flex;align-items:center;gap:12px;">
          <img src="${esc(p.faviconUrl || '/assets/logo.svg')}" alt="" width="34" height="34" style="border-radius:8px;border:1px solid var(--rp-line);background:#FFF;" onerror="this.src='/assets/logo.svg'">
          <div>
            <h2>${esc(p.url)}</h2>
            <p class="rp-muted">CMS/Stack: <strong>${esc(p.platform)}</strong> &middot; Business: <strong>${esc(cls.businessType)}${cls.secondaryIndustry ? ' / ' + esc(cls.secondaryIndustry) : ''}</strong> &middot; Page Type: <strong>${esc(cls.pageType)}</strong> &middot; Discovered URLs: <strong>${r.pages?.[0]?.childPagesDiscovered?.length || p.internalCount || 0}</strong> &middot; Audited: <strong>${r.pages.length}</strong>${typeof sw.sitewideScore === 'number' ? ` &middot; Site-Wide Avg: <strong>${sw.sitewideScore}%</strong>` : ''}</p>
          </div>
        </div>
        <span class="rp-badge rp-st-unknown">Diagnostic Score (Not Official Google Rank)</span>
      </div>

      ${pipBadges ? `<div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:14px;">${pipBadges}</div>` : ''}

      <div style="display:flex;flex-wrap:wrap;gap:20px;align-items:center;margin-bottom:16px;">
        ${gaugeSvg(p.overall, p.overall !== null ? 'Page Score' : 'Partial')}
        <div class="rp-grid-4" style="flex:1;min-width:280px;">
          <div class="rp-kpi-box"><div class="rp-kpi-lbl">Site-Wide Score (${r.pages.length} Pages)</div><div class="rp-kpi-val" style="color:var(--rp-accent);">${typeof sw.sitewideScore === 'number' ? sw.sitewideScore + '%' : (typeof p.overall === 'number' ? p.overall + '%' : 'Partial')}</div></div>
          <div class="rp-kpi-box"><div class="rp-kpi-lbl">Critical / Warnings</div><div class="rp-kpi-val" style="color:var(--rp-fail);">${sw.totalCritical ?? cnt.critical ?? 0} <span style="font-size:15px;color:#CA8A04;">/ ${sw.totalWarnings ?? cnt.warning ?? 0}</span></div></div>
          <div class="rp-kpi-box"><div class="rp-kpi-lbl">Passed Checks (Total)</div><div class="rp-kpi-val" style="color:var(--rp-pass);">${sw.totalPassed ?? cnt.pass ?? 0}</div></div>
          <div class="rp-kpi-box"><div class="rp-kpi-lbl">Not Tested / Manual</div><div class="rp-kpi-val">${(cnt.unavailable || 0) + (cnt.manual || 0)}</div></div>
        </div>
      </div>

      <div class="rp-grid-3" style="margin-bottom:14px;">
        <div class="rp-kpi-box"><div class="rp-kpi-lbl">Coverage &amp; Confidence</div><div style="font-weight:700;margin-top:4px;">${p.coveragePct || 0}% Automated &middot; Confidence: ${esc(p.confidence)}</div><div class="rp-muted" style="font-size:12px;">HTTP ${p.statusCode} (${p.fetchMs}ms) &middot; Duplicates: ${esc(r.duplicates?.status || 'Single-page')}</div></div>
        <div class="rp-kpi-box"><div class="rp-kpi-lbl">Responsive Browser Test</div><div style="font-weight:700;margin-top:4px;">${esc(respTxt)}</div><button type="button" class="rp-btn-sm" style="margin-top:6px;" data-jump-mod="responsive">Open Responsive Checker</button></div>
        <div class="rp-kpi-box"><div class="rp-kpi-lbl">Performance (Mobile / Desktop)</div><div style="font-weight:700;margin-top:4px;">Mobile: ${esc(psiMob)} &middot; Desktop: ${esc(psiDsk)}</div><button type="button" class="rp-btn-sm" style="margin-top:6px;" data-jump-mod="performance">Open Performance</button></div>
      </div>

      <h3 style="font-size:15px;margin:14px 0 10px;">Category Scores &amp; Coverage Status</h3>
      <div class="rp-grid-3">${catCards}</div>
    </div>

    <div class="rp-section-card">
      <div class="rp-section-head"><h2>Top Priority Recommendations</h2><button type="button" class="rp-btn-sm" data-jump-mod="recommendations">View All &rarr;</button></div>
      <div class="rp-table-wrap"><table class="rp-table"><thead><tr><th>Actionable Issue</th><th>Priority</th><th>Action</th></tr></thead><tbody>${recs || '<tr><td colspan="3">No critical or warning issues detected.</td></tr>'}</tbody></table></div>
    </div>`;
  }

  function renderEditorialModule(p, key, title, desc) {
    const ei = p.editorialIntelligence || {};
    const d = ei[key] || { status: 'Not Tested', confidence: 'Partial', severity: 'review', summary: 'Run assessment to evaluate.', evidence: [], missingOpportunities: [], recommendations: [], readyDraft: '' };
    return `<div class="rp-section-card">
      <div class="rp-section-head">
        <div><h2>${esc(title)}</h2><p class="rp-muted">${esc(desc)}</p></div>
        <div style="display:flex;gap:8px;align-items:center;">
          <span class="rp-badge ${ei.aiActive ? 'rp-st-pass' : 'rp-st-manual'}">${esc(ei.modeLabel || d.status)}</span>
          <button type="button" class="rp-btn-sm rp-refresh-editorial">Refresh Analysis</button>
        </div>
      </div>
      ${d.humanReviewRequired ? `<div class="rp-banner-info">Human Review Notice: Automated/AI analysis cannot certify practitioner credentials, medical accuracy, or real-world reputation. Always verify claims before publishing.</div>` : ''}
      <div class="rp-grid-3" style="margin-bottom:14px;">
        <div class="rp-kpi-box"><div class="rp-kpi-lbl">Assessment Status</div><div style="font-weight:700;margin-top:4px;">${esc(d.status)}</div></div>
        <div class="rp-kpi-box"><div class="rp-kpi-lbl">Confidence Level</div><div style="font-weight:700;margin-top:4px;">${esc(d.confidence)}</div></div>
        <div class="rp-kpi-box"><div class="rp-kpi-lbl">Severity</div><div style="font-weight:700;margin-top:4px;text-transform:capitalize;">${esc(d.severity)}</div></div>
      </div>
      <div class="rp-kpi-box" style="margin-bottom:12px;">
        <div class="rp-kpi-lbl">Executive Assessment (Clean Main Content Only — Banners &amp; Menus Excluded)</div>
        <p style="margin-top:6px;font-size:13.5px;">${esc(d.summary)}</p>
      </div>
      <div class="rp-grid-2" style="margin-bottom:12px;">
        <div class="rp-kpi-box"><div class="rp-kpi-lbl">Detected Evidence</div><ul style="margin:6px 0 0 18px;font-size:13px;">${(d.evidence || []).map((x) => `<li>${esc(x)}</li>`).join('') || '<li>None</li>'}</ul></div>
        <div class="rp-kpi-box"><div class="rp-kpi-lbl">Missing Opportunities &amp; Recommendations</div><ul style="margin:6px 0 0 18px;font-size:13px;">${[...(d.missingOpportunities || []), ...(d.recommendations || [])].map((x) => `<li>${esc(x)}</li>`).join('') || '<li>Maintain current clarity</li>'}</ul></div>
      </div>
      <div class="rp-kpi-box">
        <div style="display:flex;justify-content:space-between;align-items:center;"><span class="rp-kpi-lbl">Ready-to-Use Content Draft</span><button type="button" class="rp-btn-sm rp-copy-text" data-copy="${esc(d.readyDraft || '')}">Copy Draft</button></div>
        <pre class="rp-code">${esc(d.readyDraft || '')}</pre>
      </div>
    </div>`;
  }

  function renderPagesModule(p) {
    const all = (p.childPagesDiscovered || []).filter((item) => {
      if (state.pagesFilter !== 'all') {
        if (state.pagesFilter === 'other') {
          if (['home', 'product', 'collection', 'service', 'article'].includes(item.pageType)) return false;
        } else if (item.pageType !== state.pagesFilter) return false;
      }
      if (state.pagesSearch && !item.url.toLowerCase().includes(state.pagesSearch.toLowerCase())) return false;
      return true;
    });
    const perPage = 15;
    const totalPages = Math.max(1, Math.ceil(all.length / perPage));
    state.pagesPage = Math.min(state.pagesPage, totalPages);
    const slice = all.slice((state.pagesPage - 1) * perPage, state.pagesPage * perPage);
    const auditedMap = {};
    (state.report?.pages || []).forEach((ap) => { auditedMap[ap.url] = ap; });

    const rows = slice.map((c) => {
      const aud = auditedMap[c.url];
      const chk = state.selectedUrls.has(c.url) ? 'checked' : '';
      const issCnt = aud ? (aud.counts?.critical || 0) + (aud.counts?.warning || 0) : null;
      return `<tr>
        <td><input type="checkbox" class="rp-page-cb" value="${esc(c.url)}" ${chk} ${c.excludedTrap ? 'disabled' : ''}></td>
        <td style="max-width:340px;word-break:break-all;">${esc(c.url)} <span class="rp-muted" style="font-size:11px;">(${esc(c.source || 'link')})</span></td>
        <td><span class="rp-badge rp-st-unknown">${esc(c.pageType)}</span></td>
        <td>${aud ? `HTTP ${aud.statusCode}` : (c.excludedTrap ? 'Crawl Trap Filtered' : 'Discovered')}</td>
        <td>${aud ? `<span class="rp-badge rp-st-pass">Audited (${aud.overall ?? 'Partial'}%)</span>` : '<span class="rp-badge rp-st-na">Not Audited</span>'}</td>
        <td>${issCnt !== null ? `${issCnt} issues` : '&mdash;'}</td>
        <td>${!c.excludedTrap ? `<button type="button" class="rp-btn-sm rp-audit-one-page" data-url="${esc(c.url)}">${aud ? 'View Page' : 'Audit URL'}</button>` : 'Excluded'}</td>
      </tr>`;
    }).join('');

    return `<div class="rp-section-card">
      <div class="rp-section-head">
        <div><h2>Website Pages Discovery &amp; Bulk Audit</h2><p class="rp-muted">Searchable, paginated index of DOM links + expanded XML Sitemaps (${(p.childPagesDiscovered || []).length} discovered).</p></div>
        <button type="button" id="rp-audit-selected-btn" class="rp-btn-primary" style="height:36px;font-size:12.5px;">Audit Selected Pages (${state.selectedUrls.size})</button>
      </div>
      <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:12px;align-items:center;">
        <input id="rp-pages-search-inp" type="search" class="rp-input-sm" value="${esc(state.pagesSearch)}" placeholder="Search discovered URLs...">
        ${['all', 'home', 'product', 'collection', 'service', 'article', 'other'].map((ft) =>
          `<button type="button" class="rp-btn-sm rp-pages-ft" data-ft="${ft}" style="${state.pagesFilter === ft ? 'background:var(--rp-accent);color:#FFF;border-color:var(--rp-accent);' : ''}">${ft.toUpperCase()}</button>`
        ).join('')}
      </div>
      <div class="rp-table-wrap"><table class="rp-table">
        <thead><tr><th>Sel</th><th>URL</th><th>Type</th><th>Status</th><th>Audit State</th><th>Issues</th><th>Action</th></tr></thead>
        <tbody>${rows || '<tr><td colspan="7">No matching URLs discovered.</td></tr>'}</tbody>
      </table></div>
      <div style="display:flex;justify-content:space-between;align-items:center;margin-top:12px;">
        <span class="rp-muted">Page ${state.pagesPage} of ${totalPages} (${all.length} filtered URLs)</span>
        <div style="display:flex;gap:6px;">
          <button type="button" class="rp-btn-sm rp-pages-pg" data-pg="${Math.max(1, state.pagesPage - 1)}">&larr; Prev</button>
          <button type="button" class="rp-btn-sm rp-pages-pg" data-pg="${Math.min(totalPages, state.pagesPage + 1)}">Next &rarr;</button>
        </div>
      </div>
    </div>`;
  }

  function renderResponsiveModule(p) {
    const d = state.responsiveData;
    const workerConn = Boolean(state.connectors?.chromiumVisualWorker?.configured);
    let resultsHtml = '';
    if (!d) {
      resultsHtml = `<div class="rp-kpi-box"><strong>Status: Not Tested</strong><p class="rp-muted" style="margin-top:4px;">${workerConn ? 'Isolated Playwright worker is connected. Select Core or All 13 Viewports below to capture real rendered screenshots, overflow boxes, tap target checks & axe-core contrast.' : 'Isolated Playwright worker is currently disconnected (RANKPULSE_PY_BACKEND_URL unset). Viewport meta tags never replace real browser testing.'}</p></div>`;
    } else if (!d.chromiumEnabled) {
      resultsHtml = `<div class="rp-banner-info">Responsive Visual Worker Status: <strong>Not Tested (Disconnected)</strong> &mdash; ${esc(d.note || '')}</div>
        <div class="rp-grid-3" style="margin-top:10px;">
          <div class="rp-kpi-box"><div class="rp-kpi-lbl">Viewport Meta Tag</div><div style="font-weight:700;margin-top:4px;">${esc(d.viewportMeta)}</div></div>
          <div class="rp-kpi-box"><div class="rp-kpi-lbl">Responsive Srcset Images</div><div style="font-weight:700;margin-top:4px;">${d.responsiveSignals?.responsiveSrcsetImages ?? 0} / ${d.responsiveSignals?.totalImages ?? 0}</div></div>
          <div class="rp-kpi-box"><div class="rp-kpi-lbl">Inline CSS Media Queries</div><div style="font-weight:700;margin-top:4px;">${d.responsiveSignals?.inlineCssMediaQueries ?? 0}</div></div>
        </div>`;
    } else {
      const cards = (d.results || []).map((r, i) => {
        if (r.error) return `<div class="rp-kpi-box"><strong>${r.viewport}px Viewport</strong><p class="rp-muted">${esc(r.error)}</p></div>`;
        const boxes = [...(r.overflow || []), ...(r.distortedImages || [])].map((b) => {
          const leftPct = Math.max(0, Math.min(95, (b.rect.x / r.width) * 100));
          const wPct = Math.max(4, Math.min(100 - leftPct, (b.rect.width / r.width) * 100));
          const topPct = Math.max(0, Math.min(90, (b.rect.y / 900) * 100));
          const hPct = Math.max(4, Math.min(95 - topPct, (b.rect.height / 900) * 100));
          return `<div class="rp-issue-box" style="left:${leftPct}%;top:${topPct}%;width:${wPct}%;height:${hPct}%;" title="${esc(b.selector)}: ${esc(b.detail)}"></div>`;
        }).join('');
        return `<div class="rp-kpi-box">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
            <strong>${r.viewport}px Viewport</strong>
            <span class="rp-badge ${r.state === 'pass' ? 'rp-st-pass' : 'rp-st-review'}">${r.documentWidth > r.width + 2 ? `Overflow (${r.documentWidth}px)` : 'Fits Cleanly'}</span>
          </div>
          <div class="rp-shot-wrap rp-zoom-trigger" data-shot-idx="${i}">
            <img src="data:image/png;base64,${r.screenshot}" alt="${r.viewport}px screenshot">${boxes}
          </div>
          <p class="rp-muted" style="margin-top:6px;font-size:12px;">Tap targets &lt;24px: ${r.smallButtons || 0} &middot; Distorted imgs: ${(r.distortedImages || []).length} &middot; Broken imgs: ${r.brokenImages || 0} &middot; Console errs: ${r.consoleErrorsCount || 0} &middot; ${r.popupObstruction ? 'Large Overlay Detected' : 'No Blocking Popup'}</p>
          ${r.axe ? `<p class="rp-muted" style="font-size:12px;"><strong>axe-core Violations:</strong> ${r.axe.violationsCount ?? 'n/a'}</p>` : ''}
        </div>`;
      }).join('');
      resultsHtml = `<p class="rp-muted" style="margin-bottom:10px;">${esc(d.emulationNotice)}</p><div class="rp-grid-2">${cards}</div>`;
    }

    return `<div class="rp-section-card">
      <div class="rp-section-head">
        <div><h2>Responsive Checker (320px &ndash; 2560px)</h2><p class="rp-muted">Audits ${STD_VIEWPORTS.join('px, ')}px + custom widths in isolated Chromium.</p></div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
          <input id="rp-custom-vw" type="number" min="280" max="3840" class="rp-input-sm" placeholder="Custom width (px)" style="width:140px;">
          <button type="button" id="rp-run-resp-core" class="rp-btn-primary" style="height:36px;font-size:12.5px;">Run Core (375/768/1280)</button>
          <button type="button" id="rp-run-resp-all" class="rp-btn-sm">Sweep All 13 Viewports</button>
        </div>
      </div>
      ${resultsHtml}
    </div>`;
  }

  function renderPsiPane(label, res) {
    if (!res) return `<div class="rp-kpi-box"><strong>${label}: Not Tested</strong><p class="rp-muted" style="margin-top:4px;">Click Run Mobile &amp; Desktop PageSpeed to query live Lighthouse Lab &amp; CrUX Field metrics.</p></div>`;
    if (!res.available) return `<div class="rp-kpi-box"><strong>${label}: Unavailable</strong><p class="rp-muted" style="margin-top:4px;">${esc(res.reason || 'Quota or network unavailable.')}</p></div>`;
    const lh = res.lighthouseScores || {};
    const lab = res.labMetrics || {};
    const fx = res.fieldCrux || {};
    return `<div class="rp-kpi-box">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;"><strong>${label} Results</strong><span class="rp-badge rp-st-pass">${lh.performance ?? '—'}% Performance</span></div>
      <p style="font-size:12.5px;"><strong>Lab Metrics (Lighthouse):</strong> LCP ${esc(lab.lcp || 'n/a')} &middot; FCP ${esc(lab.fcp || 'n/a')} &middot; TBT ${esc(lab.tbt || 'n/a')} &middot; CLS ${esc(lab.cls || 'n/a')} &middot; TTFB ${esc(lab.ttfb || 'n/a')}</p>
      <p style="font-size:12.5px;margin-top:4px;"><strong>Real-User Field Data (CrUX p75):</strong> Status ${esc(fx.overallCategory || 'Insufficient Field Traffic')} &middot; LCP ${esc(fx.LCP_p75_ms ?? 'n/a')}ms &middot; INP ${esc(fx.INP_p75_ms ?? 'n/a')}ms &middot; CLS ${esc(fx.CLS_p75 ?? 'n/a')}</p>
      ${(res.opportunities || []).length ? `<ul style="margin:6px 0 0 18px;font-size:12px;">${res.opportunities.map((o) => `<li>${esc(o.title)} (${esc(o.displayValue)})</li>`).join('')}</ul>` : ''}
    </div>`;
  }

  function renderFixerModule(p) {
    const issues = (p.checks || []).filter((c) => c.state === 'critical' || c.state === 'review');
    if (!issues.length) return `<div class="rp-section-card"><h2>AI Smart Fixer</h2><p class="rp-muted">Zero actionable issues detected on ${esc(p.url)}! Review Content Quality, AEO, GEO, or E-E-A-T sections for editorial enhancements.</p></div>`;
    const activeRule = state.selectedFixRuleId && issues.some((x) => x.ruleId === state.selectedFixRuleId) ? state.selectedFixRuleId : issues[0].ruleId;
    const issue = issues.find((x) => x.ruleId === activeRule) || issues[0];
    const det = issue.details || {};
    const cf = issue.cmsFixes || {};
    const dec = state.fixerDecisions[issue.ruleId] || '';

    return `<div class="rp-section-card">
      <div class="rp-section-head">
        <div><h2>AI Smart Fixer (9-Part Guided Patch Studio)</h2><p class="rp-muted">Grounded in live audited code; zero unverified fabrication and zero automated external site writes.</p></div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
          <select id="rp-fixer-select" class="rp-select" style="max-width:260px;">${issues.map((x) => `<option value="${esc(x.ruleId)}" ${x.ruleId === issue.ruleId ? 'selected' : ''}>${esc(x.name)} (${esc(x.severity)})</option>`).join('')}</select>
          <button type="button" id="rp-regen-fix-btn" class="rp-btn-primary" style="height:36px;font-size:12.5px;">Regenerate Patch</button>
        </div>
      </div>

      <div class="rp-grid-2" style="margin-bottom:12px;">
        <div class="rp-kpi-box"><div class="rp-kpi-lbl">1. What Is Wrong</div><p style="margin-top:4px;font-size:13px;">${esc(det.whatIsWrong || issue.description)}</p></div>
        <div class="rp-kpi-box"><div class="rp-kpi-lbl">2. Where Is the Problem</div><p style="margin-top:4px;font-size:13px;">${esc(issue.affectedUrl || p.url)}${det.selectors ? ` &middot; Selector: <code>${esc(det.selectors)}</code>` : ''}</p></div>
        <div class="rp-kpi-box"><div class="rp-kpi-lbl">3. Why It Matters</div><p style="margin-top:4px;font-size:13px;">${esc(det.whyItMatters || issue.fix)}</p></div>
        <div class="rp-kpi-box"><div class="rp-kpi-lbl">4. Recommended Solution</div><p style="margin-top:4px;font-size:13px;">${esc(issue.fix)}</p></div>
      </div>

      <div class="rp-grid-2" style="margin-bottom:12px;">
        <div class="rp-kpi-box"><div class="rp-kpi-lbl">5. Current Code / Evidence</div><pre class="rp-code">${esc(cf.currentCode || det.htmlSnippet || issue.evidence)}</pre></div>
        <div class="rp-kpi-box"><div style="display:flex;justify-content:space-between;align-items:center;"><span class="rp-kpi-lbl">6. Proposed Replacement</span><button type="button" class="rp-btn-sm rp-copy-text" data-copy="${esc(cf.proposedReplacement || cf.codeSnippet || issue.fix)}">Copy Fix</button></div><pre class="rp-code">${esc(cf.proposedReplacement || cf.codeSnippet || cf.cmsSpecific || issue.fix)}</pre></div>
      </div>

      <div class="rp-grid-3" style="margin-bottom:14px;">
        <div class="rp-kpi-box"><div class="rp-kpi-lbl">7. Platform Instructions (${esc(p.platform)})</div><p style="margin-top:4px;font-size:12.5px;">${esc(cf.cmsSpecific || 'Apply template patch cleanly')}</p></div>
        <div class="rp-kpi-box"><div class="rp-kpi-lbl">8. Official Documentation</div><p style="margin-top:4px;font-size:12.5px;"><a href="${esc(issue.officialSourceUrl || 'https://developers.google.com/search/docs')}" target="_blank" rel="noopener">Open Official Reference &rarr;</a></p></div>
        <div class="rp-kpi-box"><div class="rp-kpi-lbl">9. Verification Method</div><p style="margin-top:4px;font-size:12.5px;">${esc(cf.verificationStep || 'Re-Audit URL to confirm resolution.')}</p></div>
      </div>

      <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;">
        <button type="button" class="rp-btn-sm rp-fix-decision" data-rule="${esc(issue.ruleId)}" data-dec="accepted" style="${dec === 'accepted' ? 'background:var(--rp-pass-bg);color:var(--rp-pass);border-color:var(--rp-pass);' : ''}">Accept Patch</button>
        <button type="button" class="rp-btn-sm rp-fix-decision" data-rule="${esc(issue.ruleId)}" data-dec="rejected" style="${dec === 'rejected' ? 'background:var(--rp-fail-bg);color:var(--rp-fail);border-color:var(--rp-fail);' : ''}">Reject</button>
        <button type="button" class="rp-btn-sm" id="rp-fixer-reaudit">Re-Audit Website</button>
        ${dec ? `<span class="rp-badge rp-st-info">Status: ${esc(dec)}</span>` : ''}
      </div>
      ${state.fixerText ? `<div style="margin-top:14px;"><div class="rp-kpi-lbl">${esc(state.fixerMode || 'Generated Full Fix Draft')}</div><pre class="rp-code">${esc(state.fixerText)}</pre></div>` : ''}
    </div>`;
  }

  function renderActionPlanModule() {
    const ap = state.report?.actionPlan || {};
    const rows = [];
    [['7-Day Quick Wins', ap.day7], ['30-Day Core Optimization', ap.day30], ['60-Day Structural Growth', ap.day60], ['90-Day Authority Roadmap', ap.day90]].forEach(([sp, list]) => {
      (list || []).forEach((it) => {
        const k = `${it.ruleId}|${it.page}`;
        const done = Boolean(state.fixedTasks[k]);
        rows.push(`<tr>
          <td><strong>${esc(sp)}</strong><div><span class="rp-badge ${it.priority === 'Critical' ? 'rp-st-critical' : 'rp-st-review'}">${esc(it.priority)}</span></div></td>
          <td><strong>${esc(it.issue)}</strong><div class="rp-muted" style="font-size:12px;">${esc(it.fix)}</div><div class="rp-muted" style="font-size:11px;">URL: ${esc(it.page)}</div></td>
          <td>${esc(it.effort)}<div class="rp-muted" style="font-size:11px;">Role: ${esc(it.ownerRole)}</div></td>
          <td style="font-size:12px;">${esc(it.dependencies || 'Crawl access')}<div class="rp-muted" style="font-size:11px;">Verify: ${esc(it.verificationMethod)}</div></td>
          <td><button type="button" class="rp-btn-sm rp-mark-fixed" data-rule="${esc(it.ruleId)}" data-title="${esc(it.issue)}" data-pri="${esc(it.priority)}">${done ? '&#10003; Fixed' : 'Mark Fixed'}</button></td>
        </tr>`);
      });
    });
    return `<div class="rp-section-card">
      <div class="rp-section-head"><div><h2>SEO Action Plan &amp; Task Management</h2><p class="rp-muted">Full-width 7/30/60/90-day implementation roadmap without unrealistic ranking timelines. Marking fixed tracks task progress until verified via Re-Audit.</p></div></div>
      <div class="rp-table-wrap"><table class="rp-table"><thead><tr><th>Sprint &amp; Priority</th><th>Task &amp; Exact Fix</th><th>Effort &amp; Role</th><th>Dependencies &amp; Verification</th><th>Status</th></tr></thead><tbody>${rows.join('') || '<tr><td colspan="5">No pending tasks generated.</td></tr>'}</tbody></table></div>
    </div>`;
  }

  function renderActiveModule() {
    const p = activePage();
    const emptyEl = document.getElementById('rp-empty-state');
    document.querySelectorAll('.rp-mod-pane').forEach((s) => { s.hidden = true; });
    document.querySelectorAll('.rp-nav-item').forEach((b) => b.classList.toggle('active', b.dataset.module === state.activeModule));

    // Workspace modules accessible even before auditing a URL:
    if (['history', 'integrations', 'settings'].includes(state.activeModule)) {
      if (emptyEl) emptyEl.hidden = true;
      const sec = document.getElementById(`mod-${state.activeModule}`);
      if (!sec) return;
      sec.hidden = false;
      if (state.activeModule === 'history') {
        sec.innerHTML = `<div class="rp-section-card"><div class="rp-section-head"><h2>Audit History</h2><button type="button" class="rp-btn-sm" id="rp-reload-hist-btn">Refresh</button></div><div id="rp-history-list"><p class="rp-muted">Loading workspace history...</p></div></div>`;
        loadHistory();
      } else if (state.activeModule === 'integrations') {
        const c = state.connectors || {};
        const cards = Object.entries(c).map(([k, v]) => `<div class="rp-kpi-box">
          <div class="rp-kpi-lbl">${esc(k)}</div>
          <div style="margin-top:6px;"><span class="rp-badge ${v.configured ? 'rp-st-pass' : 'rp-st-unknown'}">${v.configured ? 'Connected' : 'Not Connected'}</span></div>
          <p class="rp-muted" style="margin-top:6px;font-size:12px;">${esc(v.label)}</p>
        </div>`).join('');
        sec.innerHTML = `<div class="rp-section-card"><div class="rp-section-head"><div><h2>System Integrations &amp; Connector Status</h2><p class="rp-muted">Real server-side capability availability. Credentials remain strictly server-side and access-controlled.</p></div></div><div class="rp-grid-3">${cards || '<p class="rp-muted">Loading connector status...</p>'}</div></div>`;
      } else {
        const rows = (state.rulesCatalog || []).map((r) => `<tr><td><code>${esc(r.ruleId)}</code></td><td>${esc(r.name)}</td><td>${esc(r.category)}</td><td>${esc(r.classification)}</td><td>${r.officialSourceUrl ? `<a href="${esc(r.officialSourceUrl)}" target="_blank" rel="noopener">Docs</a>` : ''}</td></tr>`).join('');
        sec.innerHTML = `<div class="rp-section-card">
          <div class="rp-section-head"><div><h2>Settings &amp; Official Google Knowledge Engine</h2><p class="rp-muted">Switch Beginner/Advanced visibility modes and inspect version-controlled SEO rules.</p></div></div>
          <div class="rp-table-wrap"><table class="rp-table"><thead><tr><th>Rule ID</th><th>Name</th><th>Category</th><th>Classification</th><th>Source</th></tr></thead><tbody>${rows}</tbody></table></div>
        </div>`;
      }
      return;
    }

    if (!p) {
      if (emptyEl) emptyEl.hidden = false;
      return;
    }
    if (emptyEl) emptyEl.hidden = true;
    const sec = document.getElementById(`mod-${state.activeModule}`);
    if (!sec) return;
    sec.hidden = false;

    const m = state.activeModule;
    if (m === 'overview') sec.innerHTML = renderOverview(p);
    else if (m === 'recommendations') {
      const list = (p.checks || []).filter((c) => c.state === 'critical' || c.state === 'review').map((c, i) => buildFindingCard(c, i, p.url)).join('');
      sec.innerHTML = `<div class="rp-section-card"><div class="rp-section-head"><div><h2>Prioritized Recommendations</h2><p class="rp-muted">Actionable Critical &amp; Warning findings sorted by SEO impact.</p></div></div>${list || '<p class="rp-muted">No actionable recommendations found.</p>'}</div>`;
    } else if (m === 'pages') sec.innerHTML = renderPagesModule(p);
    else if (m === 'onpage') {
      const h = p.headingsSummary || {};
      const maxH = Math.max(1, h.h1 || 0, h.h2 || 0, h.h3 || 0, h.h4 || 0, h.h5 || 0, h.h6 || 0);
      const bars = ['h1', 'h2', 'h3', 'h4', 'h5', 'h6'].map((tag) => `<div class="rp-hbar-row"><strong>${tag.toUpperCase()}</strong><span>${h[tag] || 0}</span><div class="rp-hbar-track"><div class="rp-hbar-fill" style="width:${Math.round(((h[tag] || 0) / maxH) * 100)}%"></div></div></div>`).join('');
      sec.innerHTML = `<div class="rp-section-card">
        <div class="rp-section-head"><h2>SERP Snippet Preview &amp; Heading Outline</h2></div>
        <div class="rp-grid-2">
          <div class="rp-serp-box"><div class="rp-serp-url">${esc(p.url)}</div><div class="rp-serp-title">${esc(p.title || 'Missing Title Tag')}</div><div class="rp-serp-desc">${esc(p.description || 'No meta description declared; Google builds snippets dynamically from page content.')}</div></div>
          <div>${bars}</div>
        </div>
      </div>` + renderCategoryCard(p, ['On-Page SEO'], 'On-Page SEO Findings', 'Title readability, meta descriptions, topic headings, and keyword alignment.');
    } else if (m === 'technical') sec.innerHTML = renderCategoryCard(p, ['Technical SEO'], 'Technical SEO & Indexing Eligibility', 'HTTP status, TLS, robots rules, Search Console live index note, XML sitemap indexes, canonicals, and redirects.');
    else if (m === 'content') sec.innerHTML = renderEditorialModule(p, 'contentQuality', 'Content Quality Intelligence', 'People-first clarity, topical depth, and clean main-body extraction.') + renderCategoryCard(p, ['Content Quality'], 'Content Quality Rules', '');
    else if (m === 'aeo') sec.innerHTML = renderEditorialModule(p, 'aeo', 'Answer Engine Optimization (AEO)', 'Direct-answer openings, customer question clarity, and AI Features readiness.') + renderCategoryCard(p, ['AEO'], 'AEO Rules', '');
    else if (m === 'geo') sec.innerHTML = renderEditorialModule(p, 'geo', 'Generative Engine Optimization (GEO)', 'Entity clarity, authoritative main-content sourcing, and Google-Extended vs Search separation.') + renderCategoryCard(p, ['GEO'], 'GEO Rules & Crawl Policies', '');
    else if (m === 'eeat') sec.innerHTML = renderEditorialModule(p, 'eeat', 'E-E-A-T & YMYL Trust Signals', 'Observable ownership, authorship, policy transparency, and mandatory YMYL human validation.') + renderCategoryCard(p, ['E-E-A-T'], 'E-E-A-T Rules', '');
    else if (m === 'links') {
      const ls = p.linksSummary || {};
      const dfs = state.connectors?.dataForSeo?.configured ? 'Configured' : 'Not Connected (Requires Paid Backlink API)';
      sec.innerHTML = `<div class="rp-section-card">
        <div class="rp-section-head"><h2>Links &amp; Backlink Intelligence</h2></div>
        <div class="rp-grid-4" style="margin-bottom:12px;">
          <div class="rp-kpi-box"><div class="rp-kpi-lbl">Internal Links</div><div class="rp-kpi-val">${ls.internalCount || 0}</div></div>
          <div class="rp-kpi-box"><div class="rp-kpi-lbl">Outbound Links</div><div class="rp-kpi-val">${ls.externalCount || 0}</div></div>
          <div class="rp-kpi-box"><div class="rp-kpi-lbl">Generic Anchors</div><div class="rp-kpi-val">${ls.genericAnchorsCount || 0}</div></div>
          <div class="rp-kpi-box"><div class="rp-kpi-lbl">Backlinks Provider</div><div style="font-weight:700;font-size:13px;margin-top:6px;">${esc(dfs)}</div></div>
        </div>
      </div>` + renderCategoryCard(p, ['Links'], 'Crawlable Link & Anchor Findings', '');
    } else if (m === 'schema') sec.innerHTML = `<div class="rp-section-card"><div class="rp-section-head"><h2>Structured Data Inventory</h2></div><p class="rp-muted">Detected JSON-LD @types: <strong>${(p.schemaTypes || []).length ? esc(p.schemaTypes.join(', ')) : 'None'}</strong></p></div>` + renderCategoryCard(p, ['Structured Data'], 'Structured Data Findings', '');
    else if (m === 'responsive') sec.innerHTML = renderResponsiveModule(p) + renderCategoryCard(p, ['Usability & Responsive'], 'Responsive Checks', '');
    else if (m === 'performance') {
      sec.innerHTML = `<div class="rp-section-card">
        <div class="rp-section-head"><div><h2>Performance &amp; Core Web Vitals (Mobile &amp; Desktop)</h2><p class="rp-muted">Separates Lighthouse Lab Data from CrUX Real-User Field Data.</p></div>
        <button type="button" id="rp-run-psi-both" class="rp-btn-primary" style="height:36px;font-size:12.5px;">Run Mobile &amp; Desktop PageSpeed</button></div>
        <div class="rp-grid-2">${renderPsiPane('Mobile PSI v5', state.psiMobile)}${renderPsiPane('Desktop PSI v5', state.psiDesktop)}</div>
      </div>` + renderCategoryCard(p, ['Performance & CWV'], 'Server Timing & Render-Blocking Rules', '');
    } else if (m === 'accessibility') sec.innerHTML = renderCategoryCard(p, ['Accessibility'], 'WCAG 2.2 Accessibility Audit', 'Split semantic DOM checks + headless Chromium axe-core inspection when connected.');
    else if (m === 'ux-cro') sec.innerHTML = renderCategoryCard(p, ['UX & CRO'], 'UX/UI & Conversion Signals', 'Separates observable CTAs/contact links/forms from CRO test hypotheses.');
    else if (m === 'technology') {
      const dns = p.publicDns || {};
      const techRows = (p.technologies || []).map((t) => `<tr><td>${esc(t.icon || '')} <strong>${esc(t.name)}</strong></td><td>${esc(t.category)}</td><td>${esc(t.confidence)}</td><td class="rp-muted">${esc(t.details)}</td></tr>`).join('');
      sec.innerHTML = `<div class="rp-section-card">
        <div class="rp-section-head"><h2>Detected Technology Stack &amp; Public DNS</h2></div>
        <div class="rp-table-wrap"><table class="rp-table"><thead><tr><th>Technology</th><th>Category</th><th>Confidence</th><th>Evidence</th></tr></thead><tbody>${techRows}</tbody></table></div>
        <div class="rp-grid-3" style="margin-top:14px;">
          <div class="rp-kpi-box"><div class="rp-kpi-lbl">Public DNS IP</div><div style="font-weight:700;margin-top:4px;">${esc(dns.publicIp || 'Undisclosed')}</div><div class="rp-muted" style="font-size:11.5px;">${esc(dns.publicIpNote || '')}</div></div>
          <div class="rp-kpi-box"><div class="rp-kpi-lbl">Nameservers &amp; Server</div><div style="font-weight:700;margin-top:4px;">${esc((dns.nameservers || []).join(', ') || 'Not resolved')}</div><div class="rp-muted" style="font-size:12px;">Web Server: ${esc(dns.webServer || 'Undisclosed')} &middot; ${esc(dns.protocolHint || '')}</div></div>
          <div class="rp-kpi-box"><div class="rp-kpi-lbl">SPF &amp; DMARC Email Auth</div><div style="font-size:12px;margin-top:4px;"><strong>SPF:</strong> ${esc(dns.spfRecord || 'Not Detected')}<br><strong>DMARC:</strong> ${esc(dns.dmarcRecord || 'Not Detected')}</div></div>
        </div>
      </div>`;
    } else if (m === 'local') sec.innerHTML = renderCategoryCard(p, ['Local SEO'], 'Local SEO & NAP Consistency', '');
    else if (m === 'ecommerce') sec.innerHTML = renderCategoryCard(p, ['Ecommerce SEO'], 'E-Commerce Schema & Merchant Identity', 'Evaluates Organization/WebSite & policies on homepages; Product & Offer strictly on product pages.');
    else if (m === 'international') sec.innerHTML = renderCategoryCard(p, ['International SEO'], 'International SEO & Hreflang', '');
    else if (m === 'social') sec.innerHTML = renderCategoryCard(p, ['Social & Tracking'], 'Open Graph, Social & Analytics Tags', '');
    else if (m === 'security') sec.innerHTML = renderCategoryCard(p, ['Security'], 'Transport Security Headers & DNS Protection', '');
    else if (m === 'competitors') {
      const cRows = (state.compareData?.comparison || []).map((x) => `<tr><td>${esc(x.url)}</td><td>${esc(x.platform)}</td><td>${x.overall ?? '—'}%</td><td>${x.fetchMs}ms</td><td>${x.wordCount}</td><td>${x.internalLinks}</td><td>${x.hsts ? 'Yes' : 'No'}</td></tr>`).join('');
      sec.innerHTML = `<div class="rp-section-card">
        <div class="rp-section-head"><div><h2>Competitor Comparison</h2><p class="rp-muted">Side-by-side live measurable metrics (never fabricated rankings/search volumes).</p></div></div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px;">
          <input id="rp-comp-inline" type="text" class="rp-input-sm" style="flex:1;min-width:240px;" value="${esc(document.getElementById('rp-competitors')?.value || '')}" placeholder="https://competitor1.com, https://competitor2.com">
          <button type="button" id="rp-btn-compare" class="rp-btn-primary" style="height:34px;font-size:12.5px;">Compare Competitors</button>
        </div>
        <div id="rp-compare-out" class="rp-table-wrap">${cRows ? `<table class="rp-table"><thead><tr><th>Website</th><th>Platform</th><th>Score</th><th>Fetch</th><th>Words</th><th>Internal Links</th><th>HSTS</th></tr></thead><tbody>${cRows}</tbody></table>` : '<p class="rp-muted">Enter up to 3 competitor URLs above to run side-by-side measurements.</p>'}</div>
      </div>`;
    } else if (m === 'fixer') sec.innerHTML = renderFixerModule(p);
    else if (m === 'copilot') {
      const msgs = state.copilotMsgs.map((mg) => `<div class="rp-msg ${mg.role === 'user' ? 'rp-msg-user' : 'rp-msg-bot'}">${esc(mg.text)}</div>`).join('');
      sec.innerHTML = `<div class="rp-section-card">
        <div class="rp-section-head"><div><h2>RankPulse SEO Copilot (English &amp; Roman Urdu)</h2><p class="rp-muted">Grounded strictly in your current audit evidence.</p></div></div>
        <div id="rp-copilot-log" class="rp-copilot-log">${msgs}</div>
        <form id="rp-copilot-form" style="display:flex;gap:8px;">
          <input id="rp-copilot-input" type="text" class="rp-input-sm" style="flex:1;" placeholder="Ask in English or Roman Urdu (e.g. Is page pe sab se pehle kya fix karein?)">
          <button type="submit" class="rp-btn-primary" style="height:36px;">Ask Copilot</button>
        </form>
      </div>`;
    } else if (m === 'actionplan') sec.innerHTML = renderActionPlanModule();
  }

  function switchModule(modId, pushHist) {
    if (!document.getElementById(`mod-${modId}`)) modId = 'overview';
    state.activeModule = modId;
    if (pushHist) {
      try { history.pushState({ module: modId }, '', `#mod-${modId}`); } catch {}
    }
    const sb = document.getElementById('rp-sidebar');
    const bd = document.getElementById('rp-sidebar-backdrop');
    if (sb) sb.classList.remove('rp-mobile-open');
    if (bd) bd.hidden = true;
    renderActiveModule();
  }

  function updateSidebarMeta() {
    const p = activePage();
    if (!p) return;
    let host = p.url;
    try { host = new URL(p.url).hostname; } catch {}
    document.getElementById('rp-sb-domain').textContent = host;
    document.getElementById('rp-sb-status-text').textContent = `${p.platform} · HTTP ${p.statusCode}`;
    document.getElementById('rp-sb-score-badge').textContent = typeof p.overall === 'number' ? `${p.overall}%` : 'Partial';
    const fav = document.getElementById('rp-sb-favicon');
    if (fav && p.faviconUrl) fav.src = p.faviconUrl;
    const cnt = (p.counts?.critical || 0) + (p.counts?.warning || 0);
    const nr = document.getElementById('nm-recommendations');
    if (nr) nr.textContent = cnt ? String(cnt) : '';
    const np = document.getElementById('nm-pages');
    if (np) np.textContent = String(p.childPagesDiscovered?.length || 0);
    const sel = document.getElementById('rp-page-select');
    if (sel) {
      sel.innerHTML = (state.report.pages || []).map((pg, i) => `<option value="${i}" ${i === state.pageIndex ? 'selected' : ''}>${esc(pg.url)} (${pg.overall ?? 'Partial'}%)</option>`).join('');
    }
    const leadUrl = document.getElementById('rp-lead-url');
    if (leadUrl && !leadUrl.value) leadUrl.value = p.url;
  }

  function applyAuditResponse(data, isShared) {
    state.report = data;
    state.pageIndex = 0;
    state.responsiveData = data.responsiveData || null;
    state.psiMobile = data.psiData ? (data.psiData.mobile || (data.psiData.strategy === 'mobile' ? data.psiData : null)) : null;
    state.psiDesktop = data.psiData?.desktop || null;
    state.compareData = data.compareData || null;
    state.fixerMode = data.smartFixerPlan?.mode || '';
    state.fixerText = data.smartFixerPlan?.text || '';
    if (data.connectors) state.connectors = data.connectors;
    document.getElementById('rp-hero-section')?.classList.add('rp-hero-compact');
    updateSidebarMeta();
    const sbBanner = document.getElementById('rp-share-banner');
    if (sbBanner && !isShared) sbBanner.hidden = true;
    renderActiveModule();
  }

  function renderPipelineLive(stages) {
    const box = document.getElementById('rp-pipeline-live');
    if (!box) return;
    if (!stages || !Object.keys(stages).length) {
      box.hidden = true;
      return;
    }
    box.hidden = false;
    box.innerHTML = Object.entries(stages).map(([k, s]) => `<div class="rp-pip-item rp-pip-${esc(s.status)}" data-stage="${esc(k)}">
      <div class="rp-pip-head"><span>${esc(s.label)}</span><span>${esc(s.status.toUpperCase().replace('_', ' '))}</span></div>
      <div class="rp-muted" style="font-size:11px;">${esc(s.detail || '')}</div>
    </div>`).join('');
  }

  async function runAudit(extraBody) {
    const urlInput = document.getElementById('rp-url');
    const targetUrl = (urlInput?.value || '').trim();
    if (!targetUrl) return setStatus('Please enter a valid public HTTP(S) URL.', 0);

    if (state.controller) state.controller.abort();
    state.controller = new AbortController();
    state.cancelRequested = false;
    const runBtn = document.getElementById('rp-run-btn');
    const cancelBtn = document.getElementById('rp-cancel-btn');
    if (runBtn) runBtn.disabled = true;
    if (cancelBtn) cancelBtn.hidden = false;

    const compRaw = document.getElementById('rp-competitors')?.value || '';
    const competitors = compRaw.split(',').map((s) => s.trim()).filter(Boolean).slice(0, 3);
    const pagesLimit = Number(document.getElementById('rp-pages')?.value || 3);
    const keyword = document.getElementById('rp-keyword')?.value?.trim() || '';

    // Targeted selected-URL crawl falls back cleanly to direct multi-URL endpoint
    if (extraBody?.selectedUrls?.length) {
      setStatus(`Auditing ${extraBody.selectedUrls.length} selected URL(s)...`, 45);
      try {
        const data = await apiReq('audit', 'POST', { url: targetUrl, keyword, pages: pagesLimit, selectedUrls: extraBody.selectedUrls }, state.controller.signal);
        setStatus(`Selected URLs audit completed (${data.pages.length} page(s)) · Report ID: ${data.auditId || 'saved'}`, 100);
        applyAuditResponse(data, false);
      } catch (err) {
        setStatus(err.name === 'AbortError' ? 'Audit cancelled by user.' : `Audit error: ${err.message}`, 0);
      } finally {
        if (runBtn) runBtn.disabled = false;
        if (cancelBtn) cancelBtn.hidden = true;
      }
      return;
    }

    // Unified 1-Click Centralized Audit Orchestration Job
    setStatus('Orchestrating complete website audit job (Discovery -> Multi-Page -> AI -> Browser -> CWV)...', 8);
    try {
      const startRes = await apiReq('job_start', 'POST', { url: targetUrl, keyword, pages: pagesLimit, competitors }, state.controller.signal);
      state.activeJobId = startRes.jobId;
      renderPipelineLive(startRes.stages);
      setStatus(`Job ${startRes.jobId}: ${startRes.stages?.[startRes.currentStage]?.detail || 'Running modules...'}`, startRes.progressPct || 15);

      let finished = false;
      for (let poll = 0; poll < 180; poll++) {
        if (state.cancelRequested || state.controller.signal.aborted) break;
        await new Promise((r) => setTimeout(r, 750));
        if (state.cancelRequested || state.controller.signal.aborted) break;

        const stRes = await fetch(rpUrl('job_status', { jobId: state.activeJobId }), {
          headers: { 'X-RankPulse-Session': getSessionId() },
          signal: state.controller.signal,
        }).then((r) => r.json());

        if (!stRes.ok) throw new Error(stRes.detail || stRes.error || 'Job status error');
        renderPipelineLive(stRes.stages);
        const curLbl = stRes.stages?.[stRes.currentStage]?.label || stRes.currentStage;
        const curDet = stRes.stages?.[stRes.currentStage]?.detail || '';
        setStatus(`[${stRes.progressPct || 0}%] ${curLbl}${curDet ? ' — ' + curDet : ''}`, stRes.progressPct || 20);

        if (stRes.status === 'completed' && stRes.report) {
          setStatus(`Complete Website Audit Finished (${stRes.report.pages?.length || 1} page(s)) · Report ID: ${stRes.auditId || stRes.report.auditId || 'saved'}`, 100);
          applyAuditResponse(stRes.report, false);
          finished = true;
          break;
        }
        if (stRes.status === 'cancelled') {
          setStatus('Unified audit job cancelled by user.', 0);
          finished = true;
          break;
        }
        if (stRes.status === 'failed') {
          throw new Error(stRes.error || 'Audit job failed');
        }
      }
      if (!finished && !state.cancelRequested) {
        throw new Error('Audit job polling timed out before completion.');
      }
    } catch (err) {
      setStatus(err.name === 'AbortError' || state.cancelRequested ? 'Audit cancelled by user.' : `Audit error: ${err.message}`, 0);
    } finally {
      state.activeJobId = '';
      if (runBtn) runBtn.disabled = false;
      if (cancelBtn) cancelBtn.hidden = true;
    }
  }

  async function loadHistory() {
    const out = document.getElementById('rp-history-list');
    if (!out) return;
    try {
      const res = await apiReq('history', 'GET');
      const items = res.items || [];
      if (!items.length) { out.innerHTML = '<p class="rp-muted">No saved audits in this workspace yet.</p>'; return; }
      out.innerHTML = `<div class="rp-table-wrap"><table class="rp-table"><thead><tr><th>URL</th><th>Score</th><th>Pages</th><th>When</th><th>Load</th></tr></thead><tbody>${items.map((it) => `<tr>
        <td>${esc(it.url)}</td><td>${it.overallScore ?? 'Partial'}%</td><td>${it.pagesCount}</td><td>${esc(it.createdAt)}</td>
        <td><button type="button" class="rp-btn-sm rp-load-history" data-id="${esc(it.auditId)}">Open Audit</button></td>
      </tr>`).join('')}</tbody></table></div>`;
    } catch (e) {
      out.innerHTML = `<p class="rp-muted">Unable to load history: ${esc(e.message)}</p>`;
    }
  }

  function printFullReport() {
    const p = activePage();
    if (!p) return setStatus('Run an audit first before exporting PDF.', 0);
    const dEl = document.getElementById('rp-print-dossier');
    if (!dEl) return;
    const r = state.report || {};
    const sw = r.sitewideSummary || {};
    const ei = p.editorialIntelligence || {};
    const dns = p.publicDns || {};
    const actionable = (p.checks || []).filter((c) => c.state === 'critical' || c.state === 'review');
    const pagesRows = (r.pages || []).map((pg) => `<li>${esc(pg.url)} &mdash; HTTP ${pg.statusCode}, Score ${pg.overall ?? 'Partial'}%</li>`).join('');
    const respTxt = state.responsiveData?.chromiumEnabled
      ? (state.responsiveData.results || []).map((vr) => `${vr.viewport}px: docWidth=${vr.documentWidth}px, tapTargets<24px=${vr.smallButtons || 0}`).join(' | ')
      : 'Not Tested (Chromium worker disconnected)';
    const psiTxt = state.psiMobile?.available
      ? `Mobile Perf=${state.psiMobile.lighthouseScores?.performance ?? 'n/a'}% (LCP ${state.psiMobile.labMetrics?.lcp ?? 'n/a'}) · Desktop Perf=${state.psiDesktop?.lighthouseScores?.performance ?? 'n/a'}%`
      : `Not Tested (${state.psiMobile?.reason || 'API quota/key unavailable'})`;
    dEl.innerHTML = `
      <div class="rp-print-block"><h1>RankPulse AI &mdash; Complete Website Intelligence Dossier</h1><p><strong>URL:</strong> ${esc(p.url)} &middot; <strong>CMS:</strong> ${esc(p.platform)} &middot; <strong>Page Score:</strong> ${p.overall ?? 'Partial'}% &middot; <strong>Site-Wide Avg:</strong> ${sw.sitewideScore ?? p.overall ?? 'Partial'}% &middot; <strong>Coverage:</strong> ${p.coveragePct}% (${esc(p.confidence)})</p><p><small>${esc(p.note || '')}</small></p></div>
      <div class="rp-print-block"><h2>Audited Website Pages (${(r.pages || []).length})</h2><ul>${pagesRows}</ul><p>Duplicates: ${esc(r.duplicates?.status || 'Single-page')}</p></div>
      <div class="rp-print-block"><h2>Prioritized Actionable Issues (${actionable.length})</h2><ul>${actionable.map((c) => `<li><strong>[${esc(c.severity)}] ${esc(c.name)}</strong>: ${esc(c.evidence)} &rarr; <em>Fix:</em> ${esc(c.fix)}</li>`).join('')}</ul></div>
      <div class="rp-print-block"><h2>Content, AEO, GEO &amp; E-E-A-T Assessment (${esc(ei.modeLabel || '')})</h2><p><strong>Content:</strong> ${esc(ei.contentQuality?.summary || '')}</p><p><strong>AEO:</strong> ${esc(ei.aeo?.summary || '')}</p><p><strong>GEO:</strong> ${esc(ei.geo?.summary || '')}</p><p><strong>E-E-A-T:</strong> ${esc(ei.eeat?.summary || '')}</p></div>
      <div class="rp-print-block"><h2>Responsive Browser &amp; Core Web Vitals</h2><p><strong>Responsive Rendering:</strong> ${esc(respTxt)}</p><p><strong>Performance / CWV:</strong> ${esc(psiTxt)}</p></div>
      <div class="rp-print-block"><h2>Technology &amp; Public DNS</h2><p>Public IP: ${esc(dns.publicIp || 'n/a')} &middot; Nameservers: ${esc((dns.nameservers || []).join(', '))} &middot; SPF: ${esc(dns.spfRecord || 'Missing')} &middot; DMARC: ${esc(dns.dmarcRecord || 'Missing')}</p></div>
    `;
    window.print();
  }

  function exportFile(fmt) {
    const p = activePage();
    if (!p) return setStatus('Run an audit first before exporting.', 0);
    let content = '', mime = 'application/json', name = 'rankpulse-audit.json';
    if (fmt === 'csv') {
      const rows = [['Rule ID', 'Category', 'Name', 'Status', 'Severity', 'Evidence', 'Recommendation']];
      (p.checks || []).forEach((c) => rows.push([c.ruleId, c.category, c.name, c.state, c.severity, c.evidence, c.fix]));
      content = rows.map((r) => r.map((v) => '"' + String(v ?? '').replace(/"/g, '""') + '"').join(',')).join('\n');
      mime = 'text/csv;charset=utf-8'; name = 'rankpulse-audit.csv';
    } else {
      content = JSON.stringify(state.report, null, 2);
    }
    const blob = new Blob([content], { type: mime });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = name;
    a.click();
  }

  // Event Wiring
  document.addEventListener('DOMContentLoaded', async () => {
    document.getElementById('rp-adv-btn')?.addEventListener('click', () => {
      const pan = document.getElementById('rp-adv-panel');
      const btn = document.getElementById('rp-adv-btn');
      if (pan) {
        const open = pan.classList.toggle('open');
        btn?.setAttribute('aria-expanded', open ? 'true' : 'false');
      }
    });

    document.getElementById('rp-audit-form')?.addEventListener('submit', (e) => { e.preventDefault(); runAudit(); });
    document.getElementById('rp-cancel-btn')?.addEventListener('click', async () => {
      state.cancelRequested = true;
      const jid = state.activeJobId;
      state.controller?.abort();
      if (jid) {
        try { await fetch(rpUrl('job_cancel'), { method: 'POST', headers: { 'Content-Type': 'application/json', 'X-RankPulse-Session': getSessionId() }, body: JSON.stringify({ jobId: jid }) }); } catch {}
      }
    });
    document.getElementById('rp-reaudit-btn')?.addEventListener('click', () => runAudit());

    document.getElementById('rp-sb-collapse')?.addEventListener('click', () => {
      document.getElementById('rp-app-root')?.classList.toggle('rp-sb-collapsed');
    });
    document.getElementById('rp-mobile-sb-open')?.addEventListener('click', () => {
      document.getElementById('rp-sidebar')?.classList.add('rp-mobile-open');
      const bd = document.getElementById('rp-sidebar-backdrop');
      if (bd) bd.hidden = false;
    });
    document.getElementById('rp-sidebar-backdrop')?.addEventListener('click', () => {
      document.getElementById('rp-sidebar')?.classList.remove('rp-mobile-open');
      const bd = document.getElementById('rp-sidebar-backdrop');
      if (bd) bd.hidden = true;
    });

    document.getElementById('rp-sb-nav')?.addEventListener('click', (e) => {
      const btn = e.target.closest('.rp-nav-item');
      if (btn?.dataset.module) switchModule(btn.dataset.module, true);
    });

    document.getElementById('rp-page-select')?.addEventListener('change', (e) => {
      state.pageIndex = Number(e.target.value || 0);
      updateSidebarMeta();
      renderActiveModule();
    });
    document.getElementById('rp-search-findings')?.addEventListener('input', () => renderActiveModule());
    document.getElementById('rp-sev-filter')?.addEventListener('change', () => renderActiveModule());

    document.getElementById('rp-mode-beginner')?.addEventListener('click', () => {
      state.beginnerMode = true;
      document.getElementById('rp-mode-beginner')?.classList.add('active');
      document.getElementById('rp-mode-advanced')?.classList.remove('active');
      document.getElementById('rp-app-root')?.classList.remove('rp-mode-advanced');
    });
    document.getElementById('rp-mode-advanced')?.addEventListener('click', () => {
      state.beginnerMode = false;
      document.getElementById('rp-mode-advanced')?.classList.add('active');
      document.getElementById('rp-mode-beginner')?.classList.remove('active');
      document.getElementById('rp-app-root')?.classList.add('rp-mode-advanced');
    });

    document.getElementById('rp-theme-btn')?.addEventListener('click', () => {
      document.body.classList.toggle('rp-dark');
    });
    document.getElementById('rp-csv-btn')?.addEventListener('click', () => exportFile('csv'));
    document.getElementById('rp-json-btn')?.addEventListener('click', () => exportFile('json'));
    document.getElementById('rp-print-btn')?.addEventListener('click', () => {
      const p = activePage();
      if (!p) return setStatus('Run an audit first before exporting PDF.', 0);
      let unlocked = '';
      try { unlocked = sessionStorage.getItem('rp_pdf_unlocked') || ''; } catch (_) {}
      if (unlocked) {
        printFullReport();
        return;
      }
      const gateModal = document.getElementById('rp-pdf-gate-modal');
      if (gateModal) {
        const urlInput = document.getElementById('rp-pdf-url');
        if (urlInput && !urlInput.value) urlInput.value = p.url || '';
        gateModal.hidden = false;
      } else {
        printFullReport();
      }
    });
    document.getElementById('rp-pdf-gate-close')?.addEventListener('click', () => {
      const gm = document.getElementById('rp-pdf-gate-modal');
      if (gm) gm.hidden = true;
    });
    document.getElementById('rp-pdf-gate-form')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const name = (document.getElementById('rp-pdf-name')?.value || '').trim();
      const email = (document.getElementById('rp-pdf-email')?.value || '').trim();
      const phone = (document.getElementById('rp-pdf-phone')?.value || '').trim();
      const siteUrl = (document.getElementById('rp-pdf-url')?.value || activePage()?.url || '').trim();
      const st = document.getElementById('rp-pdf-gate-status');
      if (!name || !email || !email.includes('@')) {
        if (st) st.textContent = 'Please enter your name and valid work email.';
        return;
      }
      if (st) st.textContent = 'Unlocking executive PDF dossier...';
      try {
        await fetch('/api/sync.php?action=submit_lead', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name,
            email,
            phone: phone || 'Not Provided',
            service: 'RankPulse AI Full PDF Dossier',
            website: siteUrl,
            notes: `Unlocked full PDF audit export for ${siteUrl}`,
            source: 'rankpulse_pdf_gate'
          })
        });
      } catch (_) {}
      try { sessionStorage.setItem('rp_pdf_unlocked', email); } catch (_) {}
      const btn = document.getElementById('rp-print-btn');
      if (btn) btn.textContent = 'PDF Unlocked ✓';
      const gm = document.getElementById('rp-pdf-gate-modal');
      if (gm) gm.hidden = true;
      if (st) st.textContent = '';
      printFullReport();
    });
    document.getElementById('rp-zoom-close')?.addEventListener('click', () => { document.getElementById('rp-zoom-modal').hidden = true; });

    document.getElementById('rp-share-btn')?.addEventListener('click', async () => {
      if (!state.report?.auditId) return setStatus('Run an audit first before creating a share link.', 0);
      try {
        const res = await apiReq('share_create', 'POST', { auditId: state.report.auditId, days: 7 });
        const link = `${location.origin}/tools/rankpulse-ai/?share=${res.token}`;
        const sb = document.getElementById('rp-share-banner');
        if (sb) {
          sb.hidden = false;
          sb.innerHTML = `7-Day Expiring Share Link Ready (noindex enforced): <a href="${esc(link)}">${esc(link)}</a>`;
        }
      } catch (e) { setStatus(`Share error: ${e.message}`, 0); }
    });

    // Delegated workspace events
    document.getElementById('rp-module-viewport')?.addEventListener('click', async (e) => {
      const jump = e.target.closest('[data-jump-mod]');
      if (jump) return switchModule(jump.dataset.jumpMod, true);

      const detBtn = e.target.closest('.rp-toggle-det');
      if (detBtn) {
        document.getElementById(detBtn.dataset.det)?.classList.toggle('open');
        return;
      }

      const fixerBtn = e.target.closest('.rp-open-fixer');
      if (fixerBtn) {
        state.selectedFixRuleId = fixerBtn.dataset.rule || '';
        state.fixerText = '';
        return switchModule('fixer', true);
      }

      const markBtn = e.target.closest('.rp-mark-fixed');
      if (markBtn && state.report?.auditId && activePage()) {
        const rid = markBtn.dataset.rule;
        const pUrl = activePage().url;
        const k = `${rid}|${pUrl}`;
        const next = state.fixedTasks[k] ? 'open' : 'fixed';
        try {
          await apiReq('task_toggle', 'POST', { auditId: state.report.auditId, ruleId: rid, pageUrl: pUrl, title: markBtn.dataset.title || rid, priority: markBtn.dataset.pri || 'medium', status: next });
          if (next === 'fixed') state.fixedTasks[k] = true; else delete state.fixedTasks[k];
          renderActiveModule();
        } catch (err) { setStatus(`Task update error: ${err.message}`, 0); }
        return;
      }

      const cpBtn = e.target.closest('.rp-copy-text');
      if (cpBtn) {
        try { await navigator.clipboard.writeText(cpBtn.dataset.copy || ''); cpBtn.textContent = 'Copied!'; } catch {}
        return;
      }

      const decBtn = e.target.closest('.rp-fix-decision');
      if (decBtn) {
        state.fixerDecisions[decBtn.dataset.rule] = decBtn.dataset.dec;
        return renderActiveModule();
      }

      if (e.target.closest('#rp-fixer-reaudit')) return runAudit();

      if (e.target.closest('#rp-regen-fix-btn') && activePage()) {
        const btn = e.target.closest('#rp-regen-fix-btn');
        btn.disabled = true; btn.textContent = 'Generating...';
        try {
          const rid = document.getElementById('rp-fixer-select')?.value || '';
          const res = await apiReq('ai', 'POST', { url: activePage().url, ruleId: rid, auditData: activePage() });
          state.fixerMode = res.mode || 'Fix Draft';
          state.fixerText = res.text || JSON.stringify(res.plan, null, 2);
          renderActiveModule();
        } catch (err) { setStatus(`Fixer error: ${err.message}`, 0); }
        return;
      }

      if (e.target.closest('.rp-refresh-editorial') && activePage()) {
        const btn = e.target.closest('.rp-refresh-editorial');
        btn.disabled = true; btn.textContent = 'Assessing...';
        try {
          const res = await apiReq('editorial_assess', 'POST', { url: activePage().url, auditData: activePage() });
          activePage().editorialIntelligence = res.editorialIntelligence;
          renderActiveModule();
        } catch (err) { setStatus(`Assessment error: ${err.message}`, 0); }
        return;
      }

      const ftBtn = e.target.closest('.rp-pages-ft');
      if (ftBtn) { state.pagesFilter = ftBtn.dataset.ft; state.pagesPage = 1; return renderActiveModule(); }
      const pgBtn = e.target.closest('.rp-pages-pg');
      if (pgBtn) { state.pagesPage = Number(pgBtn.dataset.pg || 1); return renderActiveModule(); }
      const cb = e.target.closest('.rp-page-cb');
      if (cb) { if (cb.checked) state.selectedUrls.add(cb.value); else state.selectedUrls.delete(cb.value); return renderActiveModule(); }
      if (e.target.closest('#rp-audit-selected-btn') && state.selectedUrls.size) {
        return runAudit({ selectedUrls: Array.from(state.selectedUrls) });
      }
      const onePageBtn = e.target.closest('.rp-audit-one-page');
      if (onePageBtn) {
        const target = onePageBtn.dataset.url;
        const idx = (state.report?.pages || []).findIndex((x) => x.url === target);
        if (idx >= 0) { state.pageIndex = idx; updateSidebarMeta(); return switchModule('overview', true); }
        return runAudit({ selectedUrls: [target] });
      }

      if (e.target.closest('#rp-run-resp-core') || e.target.closest('#rp-run-resp-all')) {
        if (!activePage()) return;
        const sweep = Boolean(e.target.closest('#rp-run-resp-all'));
        const cw = Number(document.getElementById('rp-custom-vw')?.value || 0);
        const body = { url: activePage().url, fullSweep: sweep };
        if (cw >= 280 && cw <= 3840) body.viewports = [cw, 768, 1280];
        setStatus('Running responsive browser check...', 75);
        try {
          state.responsiveData = await apiReq('responsive', 'POST', body);
          setStatus('Responsive check completed.', 100);
          renderActiveModule();
        } catch (err) { setStatus(`Responsive check error: ${err.message}`, 100); }
        return;
      }

      const zoom = e.target.closest('.rp-zoom-trigger');
      if (zoom && state.responsiveData?.results?.[Number(zoom.dataset.shotIdx)]) {
        const r = state.responsiveData.results[Number(zoom.dataset.shotIdx)];
        document.getElementById('rp-zoom-title').textContent = `${r.viewport}px Viewport Inspection (${r.width}x900)`;
        document.getElementById('rp-zoom-body').innerHTML = `<img src="data:image/png;base64,${r.screenshot}" style="width:100%;border:1px solid var(--rp-line);border-radius:8px;">`;
        document.getElementById('rp-zoom-modal').hidden = false;
        return;
      }

      if (e.target.closest('#rp-run-psi-both') && activePage()) {
        setStatus('Querying Google PageSpeed Insights (Mobile & Desktop)...', 65);
        try {
          const res = await apiReq('pagespeed', 'POST', { url: activePage().url, strategy: 'both' });
          state.psiMobile = res.mobile || res;
          state.psiDesktop = res.desktop || null;
          setStatus('PageSpeed Insights query completed.', 100);
          renderActiveModule();
        } catch (err) { setStatus(`PSI error: ${err.message}`, 100); }
        return;
      }

      if (e.target.closest('#rp-btn-compare') && activePage()) {
        const raw = document.getElementById('rp-comp-inline')?.value || '';
        const competitors = raw.split(',').map((s) => s.trim()).filter(Boolean);
        if (!competitors.length) return;
        try {
          state.compareData = await apiReq('compare', 'POST', { url: activePage().url, competitors });
          renderActiveModule();
        } catch (err) { setStatus(`Comparison error: ${err.message}`, 0); }
        return;
      }

      if (e.target.closest('#rp-reload-hist-btn')) return loadHistory();
      const loadHist = e.target.closest('.rp-load-history');
      if (loadHist) {
        try {
          const r = await fetch(rpUrl('history', { id: loadHist.dataset.id }), { headers: { 'X-RankPulse-Session': getSessionId() } });
          const res = await r.json();
          if (res.report) {
            applyAuditResponse({ ...res.report, auditId: res.auditId }, false);
            switchModule('overview', true);
          }
        } catch (err) { setStatus(`Load failed: ${err.message}`, 0); }
      }
    });

    document.getElementById('rp-module-viewport')?.addEventListener('change', (e) => {
      if (e.target.id === 'rp-fixer-select') { state.selectedFixRuleId = e.target.value; state.fixerText = ''; renderActiveModule(); }
    });
    document.getElementById('rp-module-viewport')?.addEventListener('input', (e) => {
      if (e.target.id === 'rp-pages-search-inp') { state.pagesSearch = e.target.value; state.pagesPage = 1; renderActiveModule(); }
    });
    document.getElementById('rp-module-viewport')?.addEventListener('submit', async (e) => {
      if (e.target.id === 'rp-copilot-form') {
        e.preventDefault();
        const inp = document.getElementById('rp-copilot-input');
        const q = (inp?.value || '').trim();
        if (!q || !activePage()) return;
        state.copilotMsgs.push({ role: 'user', text: q });
        inp.value = '';
        renderActiveModule();
        try {
          const res = await apiReq('copilot', 'POST', { question: q, auditData: activePage() });
          state.copilotMsgs.push({ role: 'bot', text: res.reply });
        } catch (err) {
          state.copilotMsgs.push({ role: 'bot', text: `Error: ${err.message}` });
        }
        renderActiveModule();
      }
    });

    document.getElementById('rp-lead-form')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const st = document.getElementById('rp-lead-status');
      const name = (document.getElementById('rp-lead-name')?.value || '').trim();
      const email = (document.getElementById('rp-lead-email')?.value || '').trim();
      const phone = (document.getElementById('rp-lead-phone')?.value || '').trim();
      if (!name || !email || !phone) { if (st) st.textContent = 'Please complete Name, Email, and Phone.'; return; }
      try {
        const res = await fetch('/api/sync.php?action=submit_lead', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name, email, phone, service: 'SEO Strategy (RankPulse AI V4)',
            website: document.getElementById('rp-lead-url')?.value || activePage()?.url || '',
            notes: document.getElementById('rp-lead-notes')?.value || '', source: 'rankpulse_v4',
          }),
        }).then((r) => r.json());
        if (st) st.textContent = res.success ? 'Request sent! DigitalsNova SEO engineers will follow up shortly.' : (res.error || 'Submission failed.');
      } catch { if (st) st.textContent = 'Network error submitting inquiry.'; }
    });

    window.addEventListener('hashchange', () => {
      const m = location.hash.match(/^#mod-([a-z0-9-]+)$/i);
      if (m) switchModule(m[1], false);
    });

    // Bootstrap catalog, connectors & shared link
    try {
      const [rulesRes, connRes] = await Promise.all([apiReq('rules', 'GET'), apiReq('connectors', 'GET')]);
      state.rulesCatalog = rulesRes.rules || [];
      state.connectors = connRes.connectors || {};
    } catch {}

    const shareTok = new URLSearchParams(location.search).get('share');
    if (shareTok) {
      try {
        const sRes = await fetch(rpUrl('share', { token: shareTok })).then((r) => r.json());
        if (sRes.ok && sRes.report) {
          const sb = document.getElementById('rp-share-banner');
          if (sb) { sb.hidden = false; sb.textContent = `Viewing Expiring Shared Report (noindex enforced · Expires ${sRes.expiresAt})`; }
          applyAuditResponse(sRes.report, true);
          return;
        }
      } catch {}
    }

    const hm = location.hash.match(/^#mod-([a-z0-9-]+)$/i);
    if (hm) switchModule(hm[1], false);
    else renderActiveModule();
  });
})();
