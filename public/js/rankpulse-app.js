(function () {
  'use strict';

  const $ = (id) => document.getElementById(id);
  const rootEl = $('rp-app-root');
  if (!rootEl) return;

  const API_BASE = rootEl.getAttribute('data-api-base') || '/api/rankpulse.php';
  let currentReport = null;
  let rulesCatalog = null;

  function apiUrl(route, query = '') {
    if (API_BASE.endsWith('.php')) {
      return `${API_BASE}?route=${encodeURIComponent(route)}${query ? '&' + query : ''}`;
    }
    return `${API_BASE.replace(/\/$/, '')}/${route}${query ? '?' + query : ''}`;
  }

  async function apiCall(route, opts = {}) {
    const res = await fetch(apiUrl(route, opts.query || ''), {
      method: opts.method || 'GET',
      headers: { 'Content-Type': 'application/json' },
      body: opts.body ? JSON.stringify(opts.body) : undefined
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      throw new Error(data.detail || data.error || `Request failed (${res.status})`);
    }
    return data;
  }

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function switchTab(tabId) {
    document.querySelectorAll('.rp-tab').forEach((b) => {
      const active = b.getAttribute('data-tab') === tabId;
      b.classList.toggle('active', active);
      b.setAttribute('aria-selected', active ? 'true' : 'false');
    });
    document.querySelectorAll('.rp-tab-panel').forEach((p) => {
      p.classList.toggle('active', p.getAttribute('data-panel') === tabId);
    });
  }

  document.querySelectorAll('.rp-tab').forEach((b) => {
    b.addEventListener('click', () => switchTab(b.getAttribute('data-tab')));
  });

  function formatClassBadge(cls) {
    const map = {
      official_requirement: 'Official Google Requirement',
      recommended_best_practice: 'Google Best Practice',
      industry_research: 'Industry Research',
      experimental_heuristic: 'Experimental Heuristic'
    };
    return map[cls] || cls;
  }

  function getSelectedPage() {
    if (!currentReport || !Array.isArray(currentReport.pages)) return null;
    const idx = Number($('rp-page-select')?.value || 0);
    return currentReport.pages[idx] || currentReport.pages[0] || null;
  }

  function renderFindings() {
    const page = getSelectedPage();
    const host = $('rp-findings-list');
    if (!page || !host) return;

    const catFilter = $('rp-filter-cat')?.value || 'ALL';
    const stateFilter = $('rp-filter-state')?.value || 'ALL';
    const order = { critical: 0, review: 1, manual: 2, unknown: 3, pass: 4, na: 5 };

    const list = (page.checks || [])
      .filter((c) => (catFilter === 'ALL' || c.category === catFilter))
      .filter((c) => (stateFilter === 'ALL' || c.state === stateFilter))
      .sort((a, b) => (order[a.state] ?? 9) - (order[b.state] ?? 9));

    if (!list.length) {
      host.innerHTML = '<div class="rp-card"><p class="rp-muted">No rules match the current filters.</p></div>';
      return;
    }

    host.innerHTML = list.map((c) => `
      <article class="rp-finding">
        <div class="rp-finding-head">
          <div>
            <strong>${escapeHtml(c.ruleId)} · ${escapeHtml(c.name)}</strong>
            <div class="rp-muted">${escapeHtml(c.category)} · Confidence: ${escapeHtml(c.confidenceLevel)} · Verified: ${escapeHtml(c.lastVerifiedDate)}</div>
          </div>
          <div class="rp-badges">
            <span class="rp-tag rp-state-${escapeHtml(c.state)}">${escapeHtml(c.state).toUpperCase()}</span>
            <span class="rp-tag">${escapeHtml(formatClassBadge(c.classification))}</span>
            <span class="rp-tag">${escapeHtml(c.verificationMode)}</span>
          </div>
        </div>
        <p>${escapeHtml(c.description)}</p>
        <div class="rp-evidence-box">Evidence: ${escapeHtml(c.evidence)}</div>
        <p><strong>Recommended Action:</strong> ${escapeHtml(c.fix)}</p>
        <p class="rp-muted">
          Detection: ${escapeHtml(c.detectionMethod)} ·
          <a href="${escapeHtml(c.officialSourceUrl)}" target="_blank" rel="noopener" style="color:#4F46E5;font-weight:700;">Official Documentation &rarr;</a>
        </p>
      </article>
    `).join('');
  }

  function renderOverview() {
    const page = getSelectedPage();
    if (!page) return;

    const kpiHost = $('rp-score-grid');
    const scoreEntries = [['Checklist Coverage', page.overall], ...Object.entries(page.scores || {})];
    kpiHost.innerHTML = scoreEntries.map(([name, val]) => `
      <div class="rp-card">
        <span class="rp-muted">${escapeHtml(name)}</span>
        <strong class="rp-kpi-val">${val === null || val === undefined ? 'Manual Review' : escapeHtml(val) + '/100'}</strong>
      </div>
    `).join('');

    const techBox = $('rp-tech-telemetry');
    const rs = currentReport.robotsAndSitemap || {};
    const dups = currentReport.duplicates || {};
    techBox.innerHTML = `
      <div class="rp-grid-kpi">
        <div class="rp-card"><span class="rp-muted">HTTP Status & Timing</span><strong>HTTP ${escapeHtml(page.statusCode)} · ${escapeHtml(page.fetchMs)}ms</strong><div class="rp-muted">${Math.round((page.htmlBytes || 0) / 1024)} KB HTML · ${(page.redirectHops || []).length} redirect(s)</div></div>
        <div class="rp-card"><span class="rp-muted">Detected Stack</span><strong>${escapeHtml(page.platform)}</strong><div class="rp-muted">${escapeHtml(page.wordCount)} words · ${escapeHtml(page.internalCount)} internal links</div></div>
        <div class="rp-card"><span class="rp-muted">robots.txt & XML Sitemap</span><strong>Googlebot: ${rs.googlebotAllowed === true ? 'Allowed' : rs.googlebotAllowed === false ? 'Blocked' : 'Unknown'}</strong><div class="rp-muted">Sitemap URLs found: ${escapeHtml(rs.sitemapEntryCount || 0)}</div></div>
        <div class="rp-card"><span class="rp-muted">Schema & Duplicates</span><strong>${(page.schemaTypes || []).length ? escapeHtml(page.schemaTypes.join(', ')) : 'No JSON-LD'}</strong><div class="rp-muted">Dup titles: ${(dups.duplicateTitles || []).length} · Dup desc: ${(dups.duplicateDescriptions || []).length}</div></div>
      </div>
    `;

    // Populate category filter dynamically
    const catSel = $('rp-filter-cat');
    if (catSel) {
      const cats = Array.from(new Set((page.checks || []).map((c) => c.category)));
      const cur = catSel.value;
      catSel.innerHTML = '<option value="ALL">All Categories</option>' + cats.map((c) => `<option value="${escapeHtml(c)}">${escapeHtml(c)}</option>`).join('');
      if (cats.includes(cur)) catSel.value = cur;
    }

    $('rp-post-audit-cta')?.removeAttribute('hidden');
    renderFindings();
  }

  function setStatus(msg) {
    const el = $('rp-status');
    if (el) el.textContent = msg;
  }

  $('rp-audit-form')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = $('rp-run-btn');
    const urlVal = $('rp-url').value.trim();
    const kwVal = $('rp-keyword').value.trim();
    const pagesVal = Number($('rp-pages').value || 1);
    if (!urlVal) return;

    btn.disabled = true;
    setStatus('Running live SSRF-safe crawl, robots/sitemap inspection, and 31-rule Google audit...');
    try {
      const data = await apiCall('audit', {
        method: 'POST',
        body: { url: urlVal, keyword: kwVal, pages: pagesVal }
      });
      currentReport = data;
      const sel = $('rp-page-select');
      if (sel) {
        sel.innerHTML = (data.pages || []).map((p, idx) => `<option value="${idx}">${escapeHtml(p.url)} (${p.overall ?? 'Review'}/100)</option>`).join('');
      }
      renderOverview();
      loadHistory();
      const first = (data.pages || [])[0] || {};
      setStatus(`Completed audit (${data.pages.length} page(s)) · Checklist score: ${first.overall ?? 'N/A'}/100 · Audit ID: ${data.auditId || 'session'}`);
      switchTab('overview');
    } catch (err) {
      setStatus('Audit error: ' + err.message);
    } finally {
      btn.disabled = false;
    }
  });

  $('rp-page-select')?.addEventListener('change', renderOverview);
  $('rp-filter-cat')?.addEventListener('change', renderFindings);
  $('rp-filter-state')?.addEventListener('change', renderFindings);

  $('rp-export-json')?.addEventListener('click', () => {
    if (!currentReport) return setStatus('Run an audit first before exporting JSON.');
    const blob = new Blob([JSON.stringify(currentReport, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `rankpulse-audit-${currentReport.auditId || 'report'}.json`;
    a.click();
    URL.revokeObjectURL(a.href);
  });

  $('rp-btn-responsive')?.addEventListener('click', async () => {
    const urlVal = $('rp-url').value.trim();
    const host = $('rp-responsive-out');
    if (!urlVal) return setStatus('Enter a public URL first.');
    const btn = $('rp-btn-responsive');
    btn.disabled = true;
    setStatus('Running responsive & mobile viewport inspection...');
    try {
      const res = await apiCall('responsive', { method: 'POST', body: { url: urlVal } });
      if (Array.isArray(res.results) && res.results.length) {
        host.innerHTML = `<p class="rp-muted" style="margin-bottom:12px;">${escapeHtml(res.note || '')}</p><div class="rp-grid-kpi">` +
          res.results.map((r) => `
            <div class="rp-card">
              <strong>${escapeHtml(r.viewport)}px</strong>
              <span class="rp-tag rp-state-${escapeHtml(r.state)}">${escapeHtml(r.state).toUpperCase()}</span>
              ${r.screenshot ? `<img src="data:image/png;base64,${r.screenshot}" alt="Viewport ${escapeHtml(r.viewport)}" style="width:100%;margin:10px 0;border:1px solid #E2E8F0;border-radius:8px;"><div class="rp-muted">Doc width: ${escapeHtml(r.documentWidth)}px · Small targets (&lt;24px): ${escapeHtml(r.smallButtons)}</div>` : `<p class="rp-muted">${escapeHtml(r.error || '')}</p>`}
            </div>
          `).join('') + '</div>';
      } else {
        const sig = res.responsiveSignals || {};
        host.innerHTML = `
          <div class="rp-notice">${escapeHtml(res.note || '')}</div>
          <div class="rp-grid-kpi">
            <div class="rp-card"><span class="rp-muted">Viewport Meta</span><strong>${escapeHtml(res.viewportMeta || 'Missing')}</strong></div>
            <div class="rp-card"><span class="rp-muted">Responsive width=device-width</span><strong>${sig.hasViewportWidthDevice ? 'Pass' : 'Review'}</strong></div>
            <div class="rp-card"><span class="rp-muted">Images with srcset / &lt;picture&gt;</span><strong>${escapeHtml(sig.responsiveSrcsetImages || 0)} / ${escapeHtml(sig.pictureElements || 0)} (${escapeHtml(sig.totalImages || 0)} imgs)</strong></div>
            <div class="rp-card"><span class="rp-muted">Inline CSS @media Queries</span><strong>${escapeHtml(sig.inlineCssMediaQueries || 0)}</strong></div>
          </div>`;
      }
      setStatus('Responsive audit completed.');
    } catch (err) {
      host.innerHTML = `<div class="rp-card"><p class="rp-muted">${escapeHtml(err.message)}</p></div>`;
      setStatus('Responsive error: ' + err.message);
    } finally {
      btn.disabled = false;
    }
  });

  $('rp-btn-psi')?.addEventListener('click', async () => {
    const urlVal = $('rp-url').value.trim();
    const strategy = $('rp-psi-strategy')?.value || 'mobile';
    const host = $('rp-psi-out');
    if (!urlVal) return setStatus('Enter a public URL first.');
    const btn = $('rp-btn-psi');
    btn.disabled = true;
    setStatus(`Querying Google PageSpeed Insights v5 (${strategy})...`);
    try {
      const psi = await apiCall('pagespeed', { method: 'POST', body: { url: urlVal, strategy } });
      if (!psi.available) {
        host.innerHTML = `<div class="rp-notice"><strong>Live Google PSI Status:</strong> ${escapeHtml(psi.reason)}</div>`;
      } else {
        const lh = psi.lighthouseScores || {};
        const lab = psi.labMetrics || {};
        const crux = psi.fieldCrux || {};
        host.innerHTML = `
          <div class="rp-grid-kpi">
            <div class="rp-card"><span class="rp-muted">Lighthouse Performance</span><strong class="rp-kpi-val">${lh.performance ?? '—'}/100</strong></div>
            <div class="rp-card"><span class="rp-muted">Lighthouse SEO</span><strong class="rp-kpi-val">${lh.seo ?? '—'}/100</strong></div>
            <div class="rp-card"><span class="rp-muted">Lighthouse Accessibility</span><strong class="rp-kpi-val">${lh.accessibility ?? '—'}/100</strong></div>
            <div class="rp-card"><span class="rp-muted">Lighthouse Best Practices</span><strong class="rp-kpi-val">${lh.bestPractices ?? '—'}/100</strong></div>
          </div>
          <div class="rp-card"><p><strong>Lab CWV:</strong> LCP ${escapeHtml(lab.lcp || 'n/a')} · CLS ${escapeHtml(lab.cls || 'n/a')} · TBT ${escapeHtml(lab.tbt || 'n/a')} · FCP ${escapeHtml(lab.fcp || 'n/a')}</p>
          <p class="rp-muted"><strong>CrUX p75 Field Data (${escapeHtml(crux.overallCategory || 'Unavailable')}):</strong> LCP ${escapeHtml(crux.LCP_p75_ms || '—')}ms · INP ${escapeHtml(crux.INP_p75_ms || '—')}ms · CLS ${escapeHtml(crux.CLS_p75 || '—')}</p></div>`;
      }
      setStatus('PageSpeed query finished.');
    } catch (err) {
      host.innerHTML = `<div class="rp-card"><p class="rp-muted">${escapeHtml(err.message)}</p></div>`;
    } finally {
      btn.disabled = false;
    }
  });

  $('rp-btn-ai')?.addEventListener('click', async () => {
    const urlVal = $('rp-url').value.trim();
    const host = $('rp-ai-out');
    if (!urlVal) return setStatus('Run an audit or enter a URL first.');
    const btn = $('rp-btn-ai');
    btn.disabled = true;
    setStatus('Generating SEO smart fixes & draft metadata...');
    try {
      const page = getSelectedPage();
      const res = await apiCall('ai', {
        method: 'POST',
        body: { url: urlVal, keyword: $('rp-keyword').value.trim(), auditData: page }
      });
      host.textContent = `Mode: ${res.mode}\n\n${res.text}`;
      setStatus(`AI Smart Fixer completed (${res.mode}).`);
    } catch (err) {
      host.textContent = 'AI Smart Fixer error: ' + err.message;
    } finally {
      btn.disabled = false;
    }
  });

  $('rp-copy-ai')?.addEventListener('click', () => {
    const txt = $('rp-ai-out')?.textContent || '';
    if (!txt) return;
    navigator.clipboard?.writeText(txt).then(() => setStatus('Copied AI fix draft to clipboard.')).catch(() => {});
  });

  $('rp-theme-toggle')?.addEventListener('click', () => {
    rootEl.classList.toggle('rp-dark');
  });

  async function loadRulesCatalog() {
    const host = $('rp-rules-catalog');
    if (!host) return;
    try {
      rulesCatalog = await apiCall('rules');
      renderRulesTable('');
    } catch (e) {
      host.innerHTML = '<p class="rp-muted">Unable to load Knowledge Engine catalog.</p>';
    }
  }

  function renderRulesTable(query) {
    const host = $('rp-rules-catalog');
    if (!host || !rulesCatalog) return;
    const q = query.trim().toLowerCase();
    const rows = (rulesCatalog.rules || []).filter((r) =>
      !q || `${r.ruleId} ${r.name} ${r.category} ${r.description}`.toLowerCase().includes(q)
    );
    host.innerHTML = `
      <div class="rp-table-wrap"><table class="rp-table">
        <thead><tr><th>Rule ID</th><th>Rule & Category</th><th>Type</th><th>Mode</th><th>Severity</th><th>Official Source</th></tr></thead>
        <tbody>${rows.map((r) => `
          <tr>
            <td><strong>${escapeHtml(r.ruleId)}</strong></td>
            <td><strong>${escapeHtml(r.name)}</strong><br><span class="rp-muted">${escapeHtml(r.category)} — ${escapeHtml(r.description)}</span></td>
            <td><span class="rp-tag">${escapeHtml(formatClassBadge(r.classification))}</span></td>
            <td>${escapeHtml(r.verificationMode)}</td>
            <td>${escapeHtml(r.severity)}</td>
            <td><a href="${escapeHtml(r.officialSourceUrl)}" target="_blank" rel="noopener" style="color:#4F46E5;font-weight:700;">Google Docs</a></td>
          </tr>
        `).join('')}</tbody>
      </table></div>`;
  }

  $('rp-rule-search')?.addEventListener('input', (e) => renderRulesTable(e.target.value));

  async function loadHistory() {
    const host = $('rp-history-list');
    if (!host) return;
    try {
      const h = await apiCall('history', { query: 'limit=12' });
      const items = h.items || [];
      if (!items.length) {
        host.innerHTML = '<p class="rp-muted">No persisted audits yet. Run your first free audit above.</p>';
        return;
      }
      host.innerHTML = items.map((it) => `
        <div class="rp-card" style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;margin-bottom:10px;">
          <div>
            <strong>${escapeHtml(it.url)}</strong>
            <div class="rp-muted">${escapeHtml(it.createdAt)} · ${escapeHtml(it.pagesCount)} page(s) · Platform: ${escapeHtml(it.platform)} · Checklist: ${it.overall ?? 'Review'}/100</div>
          </div>
          <button type="button" class="rp-btn-secondary rp-load-history" data-id="${escapeHtml(it.id)}">Load Report</button>
        </div>
      `).join('');
      host.querySelectorAll('.rp-load-history').forEach((btn) => {
        btn.addEventListener('click', async () => {
          const d = await apiCall('history', { query: 'id=' + encodeURIComponent(btn.getAttribute('data-id')) });
          if (d.report) {
            currentReport = d.report;
            currentReport.auditId = d.id;
            const first = (currentReport.pages || [])[0];
            if (first && $('rp-url')) $('rp-url').value = first.url;
            const sel = $('rp-page-select');
            if (sel) sel.innerHTML = (currentReport.pages || []).map((p, idx) => `<option value="${idx}">${escapeHtml(p.url)}</option>`).join('');
            renderOverview();
            switchTab('overview');
            setStatus(`Loaded saved audit ${d.id}.`);
          }
        });
      });
    } catch {
      host.innerHTML = '<p class="rp-muted">Audit history unavailable.</p>';
    }
  }

  // Contextual Post-Audit Lead CTAs -> Scroll & prefill consultation form cleanly (NEVER gating audit)
  document.querySelectorAll('.rp-cta-trigger').forEach((btn) => {
    btn.addEventListener('click', () => {
      const intent = btn.getAttribute('data-intent') || 'Professional SEO Consultation';
      const goalEl = $('rp-lead-goal');
      const notesEl = $('rp-lead-notes');
      if (goalEl) goalEl.value = intent;
      if (notesEl) {
        const pg = getSelectedPage();
        const issues = pg ? (pg.checks || []).filter((c) => c.state === 'critical' || c.state === 'review').slice(0, 6).map((c) => `${c.ruleId}: ${c.name}`).join('; ') : '';
        notesEl.value = pg
          ? `Requested: ${intent}\nAudited URL: ${pg.url}\nChecklist Score: ${pg.overall ?? 'N/A'}/100 (${pg.platform})\nTop Findings: ${issues}`
          : `Requested: ${intent}\nWebsite URL: ${$('rp-url')?.value || ''}`;
      }
      $('rp-lead-section')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  $('rp-lead-form')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const form = e.target;
    const statusBox = $('rp-lead-status');
    const fd = new FormData(form);
    const body = {
      source: 'RANKPULSE_AI_AUDITOR',
      sourcePage: '/tools/seo-auditor/',
      name: fd.get('name'),
      email: fd.get('email'),
      phone: fd.get('phone') || '',
      service: fd.get('goal') || 'SEO Consultation',
      company: fd.get('website') || ($('rp-url')?.value || ''),
      message: fd.get('message') || '',
      website_hp: fd.get('website_hp') || ''
    };
    statusBox.textContent = 'Submitting consultation request to DigitalsNova SEO team...';
    try {
      const res = await fetch('/api/sync.php?action=submit_lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
      });
      const json = await res.json();
      if (!res.ok || !json.success) throw new Error(json.error || 'Submission failed');
      statusBox.textContent = 'Thank you! Your SEO consultation request has been received by our specialists.';
      form.reset();
    } catch (err) {
      statusBox.textContent = 'Could not submit form: ' + err.message;
    }
  });

  loadRulesCatalog();
  loadHistory();
})();
