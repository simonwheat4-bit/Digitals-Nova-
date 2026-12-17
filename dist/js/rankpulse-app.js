(function () {
  'use strict';

  const $ = (id) => document.getElementById(id);
  const rootEl = $('rp-app-root');
  if (!rootEl) return;

  const API_BASE = rootEl.getAttribute('data-api-base') || '/api/rankpulse.php';
  let currentReport = null;
  let rulesCatalog = null;
  let activeAbortCtrl = null;
  let progressTimer = null;
  let taskStateMap = {};

  function getSessionId() {
    const k = 'rp_workspace_sid';
    try {
      let v = localStorage.getItem(k);
      if (!v || v.length < 12) {
        v = 'rps_' + Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
        localStorage.setItem(k, v);
      }
      return v;
    } catch {
      return 'rps_fallback_session_01';
    }
  }

  function apiUrl(route, query = '') {
    if (API_BASE.endsWith('.php')) {
      return `${API_BASE}?route=${encodeURIComponent(route)}${query ? '&' + query : ''}`;
    }
    return `${API_BASE.replace(/\/$/, '')}/${route}${query ? '?' + query : ''}`;
  }

  async function apiCall(route, opts = {}) {
    const res = await fetch(apiUrl(route, opts.query || ''), {
      method: opts.method || 'GET',
      headers: {
        'Content-Type': 'application/json',
        'X-RankPulse-Session': getSessionId()
      },
      body: opts.body ? JSON.stringify(opts.body) : undefined,
      signal: opts.signal
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.detail || data.error || `Request failed (${res.status})`);
    return data;
  }

  function esc(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function renderDonut(pct, subtitle = '', large = false) {
    const isNum = typeof pct === 'number' && !Number.isNaN(pct);
    const val = isNum ? Math.max(0, Math.min(100, Math.round(pct))) : 100;
    const stroke = !isNum ? '#3B82F6' : val >= 80 ? '#10B981' : val >= 50 ? '#F59E0B' : '#EF4444';
    const r = large ? 48 : 28;
    const c = 2 * Math.PI * r;
    const offset = isNum ? c * (1 - val / 100) : 0;
    const box = large ? 112 : 68;
    const cx = box / 2;
    return `
      <div class="rp-donut ${large ? 'rp-donut-lg' : ''}" title="${esc(subtitle)}">
        <svg viewBox="0 0 ${box} ${box}">
          <circle cx="${cx}" cy="${cx}" r="${r}" fill="none" stroke="var(--rp-line)" stroke-width="${large ? 9 : 6}"/>
          <circle cx="${cx}" cy="${cx}" r="${r}" fill="none" stroke="${stroke}" stroke-width="${large ? 9 : 6}" stroke-dasharray="${c.toFixed(1)}" stroke-dashoffset="${offset.toFixed(1)}" stroke-linecap="round"/>
        </svg>
        <span>${isNum ? val + '%' : 'Manual'}</span>
      </div>`;
  }

  function statusBadgeHtml(state) {
    const map = {
      pass: ['rp-st-pass', '&#10003; PASS'],
      critical: ['rp-st-critical', '&#10005; CRITICAL'],
      review: ['rp-st-review', '&#9888; REVIEW'],
      manual: ['rp-st-manual', '&#8505; MANUAL'],
      unknown: ['rp-st-unknown', '? UNAVAILABLE'],
      na: ['rp-st-na', '&mdash; N/A']
    };
    const [cls, label] = map[state] || map.unknown;
    return `<span class="rp-status-badge-right ${cls}">${label}</span>`;
  }

  function classBadgeText(c) {
    const m = {
      official_requirement: 'Official Requirement',
      recommended_best_practice: 'Google Best Practice',
      industry_research: 'Industry Research',
      experimental_heuristic: 'Heuristic'
    };
    return m[c] || c;
  }

  function getSelectedPage() {
    if (!currentReport || !Array.isArray(currentReport.pages)) return null;
    const idx = Number($('rp-page-select')?.value || 0);
    return currentReport.pages[idx] || currentReport.pages[0] || null;
  }

  function renderRuleRows(checks, containerId) {
    const host = $(containerId);
    if (!host) return;
    const q = ($('rp-search-findings')?.value || '').trim().toLowerCase();
    const stFilter = $('rp-filter-state')?.value || 'ALL';
    const order = { critical: 0, review: 1, manual: 2, unknown: 3, pass: 4, na: 5 };

    const filtered = checks
      .filter((c) => stFilter === 'ALL' || (stFilter === 'na' ? (c.state === 'na' || c.state === 'unknown') : c.state === stFilter))
      .filter((c) => !q || `${c.ruleId} ${c.name} ${c.evidence} ${c.fix} ${c.category}`.toLowerCase().includes(q))
      .sort((a, b) => (order[a.state] ?? 9) - (order[b.state] ?? 9));

    if (!filtered.length) {
      host.innerHTML = `<p class="rp-muted">No rules in this section match active search/status filters.</p>`;
      return;
    }

    host.innerHTML = filtered.map((c) => {
      const uid = `${containerId}_${c.ruleId}`.replace(/[^A-Za-z0-9_]/g, '_');
      const taskKey = `${c.ruleId}|${c.affectedUrl || ''}`;
      const isFixed = taskStateMap[taskKey] === 'fixed';
      const codeSnip = c.cmsFixes?.codeSnippet || '';
      const cmsNote = c.cmsFixes?.cmsSpecific || '';
      return `
        <article class="rp-rule-row" data-rule-id="${esc(c.ruleId)}">
          <div class="rp-rule-top">
            <div>
              <h3 class="rp-rule-title">
                <span>${esc(c.name)}</span>
                <span class="rp-tag-sm">${esc(c.ruleId)}</span>
                <span class="rp-tag-sm">${esc(classBadgeText(c.classification))}</span>
                <span class="rp-tag-sm">${esc(c.verificationMode)}</span>
              </h3>
              <p class="rp-rule-desc">${esc(c.description)}</p>
              <div class="rp-evidence-pill">${esc(c.evidence)}</div>
              <div class="rp-rule-actions">
                <button type="button" class="rp-btn-secondary rp-btn-xs rp-toggle-drawer" data-target="det_${uid}">Show Details &#9662;</button>
                <button type="button" class="rp-btn-secondary rp-btn-xs rp-toggle-drawer" data-target="fix_${uid}">How to Fix &#9662;</button>
                ${currentReport?.auditId ? `<button type="button" class="rp-btn-secondary rp-btn-xs rp-mark-fixed ${isFixed ? 'rp-st-pass' : ''}" data-rule="${esc(c.ruleId)}" data-title="${esc(c.name)}" data-pri="${esc(c.severity)}" data-url="${esc(c.affectedUrl || '')}">${isFixed ? '&#10003; Fixed' : 'Mark Fixed'}</button>` : ''}
                <a href="${esc(c.officialSourceUrl)}" target="_blank" rel="noopener" class="rp-muted" style="font-size:12px;color:var(--rp-accent);font-weight:700;text-decoration:none;">Google Docs &nearr;</a>
              </div>

              <div id="det_${uid}" class="rp-drawer rp-details-drawer">
                <div><strong>Detection Method:</strong> ${esc(c.detectionMethod)}</div>
                <div><strong>Confidence:</strong> ${esc(c.confidenceLevel)} &middot; <strong>Verified Date:</strong> ${esc(c.lastVerifiedDate)} &middot; <strong>Severity:</strong> ${esc(c.severity)}</div>
                ${c.details?.selectors ? `<div><strong>Target Selectors / Headers:</strong> <code>${esc(c.details.selectors)}</code></div>` : ''}
                ${c.details?.htmlSnippet ? `<pre class="rp-code-pre">${esc(c.details.htmlSnippet)}</pre>` : ''}
              </div>

              <div id="fix_${uid}" class="rp-drawer rp-fix-drawer">
                <div><strong>Recommended Fix:</strong> ${esc(c.fix)}</div>
                ${cmsNote ? `<div style="margin-top:6px;"><strong>CMS Implementation Guide:</strong> ${esc(cmsNote)}</div>` : ''}
                ${codeSnip ? `<pre class="rp-code-pre">${esc(codeSnip)}</pre><button type="button" class="rp-btn-secondary rp-btn-xs rp-copy-code" data-code="${esc(codeSnip)}">Copy Snippet</button>` : ''}
                <button type="button" class="rp-btn-secondary rp-btn-xs rp-ask-rule" data-rule="${esc(c.ruleId)}" data-name="${esc(c.name)}">Ask Copilot About This</button>
              </div>
            </div>
            <div>${statusBadgeHtml(c.state)}</div>
          </div>
        </article>`;
    }).join('');
  }

  function renderSectionHeadRing(containerId, title, subtitle, score) {
    const el = $(containerId);
    if (!el) return;
    el.innerHTML = `${renderDonut(score, title)}<div><h2>${esc(title)}</h2><p class="rp-muted">${esc(subtitle)}</p></div>`;
  }

  function renderReport() {
    const page = getSelectedPage();
    if (!page) return;
    const cls = page.classification || {};
    const counts = page.counts || {};
    const scores = page.scores || {};

    $('rp-report-title').textContent = `Audit Results for ${page.url}`;
    $('rp-report-subtitle').textContent = `Platform: ${page.platform} · Business: ${cls.businessType || 'corporate'} · Page Type: ${cls.pageType || 'page'} · Discovered: ${(page.childPagesDiscovered || []).length} internal URLs · Audited: ${(currentReport.pages || []).length} page(s)`;

    $('toc-overall').textContent = page.overall !== null && page.overall !== undefined ? `${page.overall}%` : 'Review';
    $('toc-recs').textContent = String((page.priorityRecommendations || []).length);
    $('toc-onpage').textContent = scores['On-Page SEO'] !== undefined && scores['On-Page SEO'] !== null ? `${scores['On-Page SEO']}%` : '—';
    $('toc-tech').textContent = scores['Technical SEO'] !== undefined && scores['Technical SEO'] !== null ? `${scores['Technical SEO']}%` : '—';
    $('toc-children').textContent = String((page.childPagesDiscovered || []).length);

    // 1. Overview Body
    const keyCats = ['On-Page SEO', 'Technical SEO', 'Performance & CWV', 'Accessibility', 'Usability & Responsive', 'Structured Data', 'AEO', 'GEO', 'E-E-A-T'];
    $('rp-overview-body').innerHTML = `
      <div class="rp-overview-grid">
        <div style="display:flex;align-items:center;gap:20px;flex-wrap:wrap;">
          ${renderDonut(page.overall, 'Internal Weighted Diagnostic Score', true)}
          <div>
            <div class="rp-meta-pills">
              <span class="rp-meta-chip">Coverage: ${esc(page.coveragePct ?? '—')}%</span>
              <span class="rp-meta-chip">Confidence: ${esc(page.confidence || 'Standard')}</span>
              <span class="rp-meta-chip">HTTP ${esc(page.statusCode)} (${esc(page.fetchMs)}ms)</span>
            </div>
            <div class="rp-counts-strip">
              <span class="rp-count-pill rp-st-critical">${counts.critical || 0} Critical</span>
              <span class="rp-count-pill rp-st-review">${counts.warning || 0} Warnings</span>
              <span class="rp-count-pill rp-st-pass">${counts.pass || 0} Passed</span>
              <span class="rp-count-pill rp-st-manual">${counts.manual || 0} Manual</span>
              <span class="rp-count-pill rp-st-na">${counts.na || 0} N/A</span>
            </div>
            <p class="rp-muted" style="margin:6px 0 0;">${esc(page.note || '')}</p>
          </div>
        </div>
        <div style="border:1px solid var(--rp-line);border-radius:10px;padding:14px;background:var(--rp-bg);">
          <strong style="font-size:13px;">Page Snapshot Telemetry</strong>
          <div class="rp-muted" style="margin-top:6px;">
            <div><strong>URL:</strong> ${esc(page.url)}</div>
            <div><strong>Platform:</strong> ${esc(page.platform)} &middot; <strong>YMYL Care:</strong> ${cls.isYmylContext ? 'Yes (Extra E-E-A-T Care)' : 'Standard'}</div>
            <div><strong>robots.txt Googlebot:</strong> ${currentReport.robotsAndSitemap?.googlebotAllowed === true ? 'Allowed' : currentReport.robotsAndSitemap?.googlebotAllowed === false ? 'Blocked' : 'Unknown'} &middot; <strong>XML Sitemap URLs:</strong> ${esc(currentReport.robotsAndSitemap?.sitemapEntryCount || 0)}</div>
            <div><strong>Duplicates across crawled pages:</strong> ${(currentReport.duplicates?.duplicateTitles || []).length} titles, ${(currentReport.duplicates?.duplicateDescriptions || []).length} descriptions</div>
          </div>
        </div>
      </div>
      <div class="rp-subrings-grid">
        ${keyCats.map((cat) => `<div class="rp-subring-item">${renderDonut(scores[cat], cat)}<span>${esc(cat)}</span></div>`).join('')}
      </div>`;

    // 2. Priority Recommendations Table
    const recs = page.priorityRecommendations || [];
    $('rp-recs-body').innerHTML = recs.length
      ? `<div class="rp-table-wrap"><table class="rp-table"><thead><tr><th>Recommendation</th><th>Category</th><th>Priority</th><th>Action</th></tr></thead><tbody>
          ${recs.map((r) => `<tr>
            <td><strong>${esc(r.name)}</strong><br><span class="rp-muted">${esc(r.fix)}</span></td>
            <td><span class="rp-tag-sm">${esc(r.category)}</span></td>
            <td><span class="rp-status-badge-right ${r.state === 'critical' ? 'rp-st-critical' : 'rp-st-review'}">${esc(r.priority)}</span></td>
            <td><button type="button" class="rp-btn-secondary rp-btn-xs rp-jump-rule" data-rule="${esc(r.ruleId)}">View Rule</button></td>
          </tr>`).join('')}
        </tbody></table></div>`
      : `<p class="rp-muted">No critical or automated review recommendations for this URL!</p>`;
    $('rp-post-audit-cta')?.removeAttribute('hidden');

    // 3. On-Page SERP Preview & Headings Chart
    renderSectionHeadRing('rp-head-onpage', 'On-Page SEO Results', 'Title, meta description, SERP preview, headings H1-H6 & topic presence.', scores['On-Page SEO']);
    $('rp-serp-preview').innerHTML = `
      <div class="rp-muted" style="font-weight:700;margin-bottom:4px;">SERP Snippet Preview (Illustrative Search Listing)</div>
      <div class="rp-serp-box">
        <div class="rp-serp-url">${esc(page.url)}</div>
        <div class="rp-serp-title">${esc(page.title || 'Untitled Page')}</div>
        <div class="rp-serp-desc">${esc(page.description || 'No meta description provided — Google may extract a passage from page copy.')}</div>
      </div>`;

    const hs = page.headingsSummary || {};
    const maxH = Math.max(1, ...Object.values(hs));
    $('rp-headings-chart').innerHTML = `
      <div style="margin:14px 0 18px;padding:14px;border:1px solid var(--rp-line);border-radius:10px;">
        <strong style="font-size:13.5px;display:block;margin-bottom:10px;">HTML Headings Frequency (H1&ndash;H6)</strong>
        ${['h1', 'h2', 'h3', 'h4', 'h5', 'h6'].map((tag) => {
          const val = hs[tag] || 0;
          const pct = Math.round((val / maxH) * 100);
          return `<div class="rp-hbar-row"><strong>${tag.toUpperCase()}</strong><span>${val}</span><div class="rp-hbar-track"><div class="rp-hbar-fill" style="width:${pct}%"></div></div></div>`;
        }).join('')}
      </div>`;

    // Render Category Rule Groups
    const byCat = (cats) => (page.checks || []).filter((c) => cats.includes(c.category));
    renderRuleRows(byCat(['On-Page SEO']), 'rp-rules-onpage');

    renderSectionHeadRing('rp-head-technical', 'Technical SEO & Crawlability', 'HTTP status, HTTPS, redirects, robots.txt, sitemap & canonicals.', scores['Technical SEO']);
    renderRuleRows(byCat(['Technical SEO']), 'rp-rules-technical');

    renderRuleRows(byCat(['Content Quality', 'AEO', 'GEO', 'E-E-A-T']), 'rp-rules-aeogeo');

    // Links section
    const ls = page.linksSummary || {};
    $('rp-links-body').innerHTML = `
      <div class="rp-counts-strip" style="margin-bottom:14px;">
        <span class="rp-count-pill">Internal Links: <strong>${esc(ls.internalCount || 0)}</strong></span>
        <span class="rp-count-pill">External Links: <strong>${esc(ls.externalCount || 0)}</strong></span>
        <span class="rp-count-pill">rel="nofollow": <strong>${esc(ls.nofollowCount || 0)}</strong></span>
        <span class="rp-count-pill">Generic Anchors: <strong>${esc(ls.genericAnchorsCount || 0)}</strong></span>
      </div>` + (byCat(['Links']).length ? `<div id="rp-rules-links-inner"></div>` : '') + `
      <div class="rp-table-wrap" style="margin-top:12px;"><table class="rp-table"><thead><tr><th>Sample Outbound External URLs</th><th>Anchor Text</th><th>Rel</th></tr></thead><tbody>
        ${(ls.topExternalLinks || []).slice(0, 12).map((ex) => `<tr><td style="word-break:break-all;">${esc(ex.url)}</td><td>${esc(ex.anchor || '—')}</td><td>${esc(ex.rel || 'follow')}</td></tr>`).join('') || '<tr><td colspan="3" class="rp-muted">No external outbound links detected.</td></tr>'}
      </tbody></table></div>`;
    if (byCat(['Links']).length) renderRuleRows(byCat(['Links']), 'rp-rules-links-inner');

    renderRuleRows(byCat(['Usability & Responsive']), 'rp-rules-responsive');
    renderSectionHeadRing('rp-head-perf', 'Performance & Core Web Vitals', 'HTML payload timing, blocking scripts, plus live Google PSI v5.', scores['Performance & CWV']);
    renderRuleRows(byCat(['Performance & CWV']), 'rp-rules-performance');

    renderSectionHeadRing('rp-head-a11y', 'Accessibility (WCAG 2.2) & UX / CRO', 'Accessible labels, semantic landmarks & conversion UX hypotheses.', scores['Accessibility']);
    renderRuleRows(byCat(['Accessibility', 'UX & CRO']), 'rp-rules-a11y');

    // Technology & Public DNS Table (SEOptimer Inspired)
    const dns = page.publicDns || {};
    const techs = page.technologies || [];
    $('rp-tech-dns-body').innerHTML = `
      <div class="rp-table-wrap" style="margin-bottom:18px;">
        <table class="rp-table">
          <thead><tr><th>Technology</th><th>Category</th><th>Version</th><th>Confidence</th><th>Evidence</th></tr></thead>
          <tbody>${techs.map((t) => `<tr><td><strong>${esc(t.icon)} ${esc(t.name)}</strong></td><td>${esc(t.category)}</td><td>${esc(t.version || '—')}</td><td>${esc(t.confidence)}</td><td class="rp-muted">${esc(t.details)}</td></tr>`).join('')}</tbody>
        </table>
      </div>
      <div class="rp-table-wrap">
        <table class="rp-table">
          <tbody>
            <tr><th style="width:210px;">Public-Facing DNS IP</th><td><code>${esc(dns.publicIp || 'Resolved via worker')}</code> <span class="rp-muted">(${esc(dns.publicIpNote || '')})</span></td></tr>
            <tr><th>DNS Nameservers</th><td><code>${esc((dns.nameservers || []).join(', ') || 'Not returned in this environment')}</code></td></tr>
            <tr><th>Web Server &amp; Protocol</th><td>${esc(dns.webServer || 'Undisclosed')} &middot; ${esc(dns.protocolHint || 'HTTPS')} &middot; HSTS: ${dns.hsts ? 'Enabled' : 'Not Detected'}</td></tr>
            <tr><th>Charset Encoding</th><td>${esc(dns.charset || 'UTF-8')}</td></tr>
            <tr><th>SPF Record</th><td><code>${esc(dns.spfRecord || 'No SPF TXT record detected on apex domain')}</code></td></tr>
            <tr><th>DMARC Record</th><td><code>${esc(dns.dmarcRecord || 'No _dmarc TXT record detected')}</code></td></tr>
          </tbody>
        </table>
      </div>`;

    renderRuleRows(byCat(['Local SEO', 'Ecommerce SEO', 'International SEO', 'Image SEO', 'Video SEO', 'Social & Tracking']), 'rp-rules-specialized');
    renderRuleRows(byCat(['Structured Data', 'Security']), 'rp-rules-schema-sec');

    renderChildPages();
    renderActionPlan();
  }

  function renderChildPages() {
    const host = $('rp-children-body');
    const page = getSelectedPage();
    if (!host || !page) return;
    const q = ($('rp-child-search')?.value || '').trim().toLowerCase();
    const auditedMap = {};
    (currentReport?.pages || []).forEach((p) => {
      auditedMap[p.url] = p;
    });
    const list = (page.childPagesDiscovered || []).filter((c) => !q || c.url.toLowerCase().includes(q));
    if (!list.length) {
      host.innerHTML = `<p class="rp-muted">No matching internal child URLs discovered.</p>`;
      return;
    }
    host.innerHTML = `
      <div class="rp-table-wrap"><table class="rp-table">
        <thead><tr><th>Discovered Page URL</th><th>Page Type</th><th>Audit Status</th><th>HTTP</th><th>Checklist Score</th><th>Issues</th><th>Action</th></tr></thead>
        <tbody>${list.slice(0, 50).map((c) => {
          const ap = auditedMap[c.url];
          const st = c.excludedTrap ? 'Excluded Trap (Cart/Checkout)' : (ap ? 'Audited' : 'Discovered');
          const iss = ap ? ((ap.counts?.critical || 0) + (ap.counts?.warning || 0)) : '—';
          return `<tr>
            <td style="word-break:break-all;">${esc(c.url)}</td>
            <td><span class="rp-tag-sm">${esc(c.pageType)}</span></td>
            <td><span class="rp-tag-sm ${ap ? 'rp-st-pass' : ''}">${esc(st)}</span></td>
            <td>${ap ? esc(ap.statusCode) : '—'}</td>
            <td>${ap ? (ap.overall !== null ? esc(ap.overall) + '/100' : 'Manual') : 'Not audited'}</td>
            <td>${iss}</td>
            <td>${!c.excludedTrap ? `<button type="button" class="rp-btn-secondary rp-btn-xs rp-audit-child" data-url="${esc(c.url)}">${ap ? 'Re-Audit' : 'Audit Page'}</button>` : '<span class="rp-muted">Skipped</span>'}</td>
          </tr>`;
        }).join('')}</tbody>
      </table></div>`;
  }

  function renderActionPlan() {
    const host = $('rp-actionplan-body');
    const ap = currentReport?.actionPlan || getSelectedPage()?.actionPlan;
    if (!host || !ap) return;
    const cols = [
      ['day7', 'Days 1–7: Critical & Blockers'],
      ['day30', 'Days 8–30: High-Impact Foundation'],
      ['day60', 'Days 31–60: Schema, Perf & Accessibility'],
      ['day90', 'Days 61–90: Polish & Growth Hygiene']
    ];
    host.innerHTML = `<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:14px;">
      ${cols.map(([k, label]) => {
        const items = ap[k] || [];
        return `<div style="border:1px solid var(--rp-line);border-radius:10px;padding:14px;background:var(--rp-bg);">
          <strong style="display:block;margin-bottom:8px;">${esc(label)} (${items.length})</strong>
          ${items.length ? items.map((it) => `<div style="background:var(--rp-card);border:1px solid var(--rp-line);border-radius:8px;padding:9px;margin-bottom:8px;font-size:12.5px;">
            <strong>${esc(it.issue)}</strong> <span class="rp-tag-sm">${esc(it.ownerRole)}</span>
            <div class="rp-muted" style="margin:4px 0;">${esc(it.fix)}</div>
            <div class="rp-muted">Effort: ${esc(it.effort)} &middot; Confidence: ${esc(it.confidence)}</div>
          </div>`).join('') : '<p class="rp-muted">No items currently assigned to this sprint.</p>'}
        </div>`;
      }).join('')}
    </div>`;
  }

  function setProgress(pct, msg, showBar = true) {
    if ($('rp-status')) $('rp-status').textContent = msg;
    const trk = $('rp-progress-track');
    const fill = $('rp-progress-fill');
    if (trk) trk.classList.toggle('active', showBar);
    if (fill) fill.style.width = `${pct}%`;
  }

  async function runAuditUrl(targetUrl, pagesCount) {
    if (activeAbortCtrl) activeAbortCtrl.abort();
    activeAbortCtrl = new AbortController();
    $('rp-run-btn').disabled = true;
    $('rp-cancel-btn').hidden = false;

    setProgress(15, 'Stage 1/4: Validating SSRF rules, DNS & robots.txt...', true);
    clearInterval(progressTimer);
    let stepPct = 18;
    progressTimer = setInterval(() => {
      if (stepPct < 86) {
        stepPct += 8;
        const msg = stepPct < 45 ? 'Stage 2/4: Fetching HTML, headers & XML sitemap...' : 'Stage 3/4: Evaluating Google Knowledge Engine, Tech Stack & Public DNS...';
        setProgress(stepPct, msg, true);
      }
    }, 650);

    try {
      const data = await apiCall('audit', {
        method: 'POST',
        signal: activeAbortCtrl.signal,
        body: {
          url: targetUrl,
          keyword: $('rp-keyword')?.value.trim() || '',
          pages: pagesCount || Number($('rp-pages')?.value || 1)
        }
      });
      clearInterval(progressTimer);
      setProgress(100, `Stage 4/4: Audit completed (${(data.pages || []).length} page(s)) · Report ID: ${data.auditId || 'saved'}`, true);
      currentReport = data;
      const sel = $('rp-page-select');
      if (sel) sel.innerHTML = (data.pages || []).map((p, idx) => `<option value="${idx}">${esc(p.url)} (${p.overall ?? 'Review'}/100)</option>`).join('');
      renderReport();
      loadHistory();
      if (data.connectors) renderConnectors(data.connectors);
      setTimeout(() => $('rp-progress-track')?.classList.remove('active'), 1400);
    } catch (err) {
      clearInterval(progressTimer);
      setProgress(0, err.name === 'AbortError' ? 'Scan cancelled by user.' : `Audit error: ${err.message}`, false);
    } finally {
      $('rp-run-btn').disabled = false;
      $('rp-cancel-btn').hidden = true;
      activeAbortCtrl = null;
    }
  }

  $('rp-audit-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const u = $('rp-url')?.value.trim();
    if (u) runAuditUrl(u);
  });
  $('rp-cancel-btn')?.addEventListener('click', () => {
    if (activeAbortCtrl) activeAbortCtrl.abort();
  });
  $('rp-reaudit-btn')?.addEventListener('click', () => {
    const u = getSelectedPage()?.url || $('rp-url')?.value.trim();
    if (u) runAuditUrl(u);
  });
  $('rp-adv-btn')?.addEventListener('click', () => {
    const panel = $('rp-adv-panel');
    const open = panel.classList.toggle('open');
    $('rp-adv-btn').setAttribute('aria-expanded', open ? 'true' : 'false');
  });

  // Event Delegation for Dynamic Rule Buttons, Show Details, How to Fix, Mark Fixed, Child Audit, Ask Copilot
  document.addEventListener('click', async (e) => {
    const tog = e.target.closest('.rp-toggle-drawer');
    if (tog) {
      const box = $(tog.getAttribute('data-target'));
      if (box) box.classList.toggle('open');
      return;
    }
    const cp = e.target.closest('.rp-copy-code');
    if (cp) {
      navigator.clipboard?.writeText(cp.getAttribute('data-code') || '').then(() => setProgress(100, 'Copied replacement code to clipboard.', false));
      return;
    }
    const ask = e.target.closest('.rp-ask-rule');
    if (ask) {
      $('sec-fixer')?.scrollIntoView({ behavior: 'smooth' });
      const inp = $('rp-copilot-input');
      if (inp) {
        inp.value = `How do I fix ${ask.getAttribute('data-rule')} (${ask.getAttribute('data-name')}) on this website?`;
        inp.focus();
      }
      return;
    }
    const jmp = e.target.closest('.rp-jump-rule');
    if (jmp) {
      const row = document.querySelector(`.rp-rule-row[data-rule-id="${jmp.getAttribute('data-rule')}"]`);
      if (row) {
        row.scrollIntoView({ behavior: 'smooth', block: 'center' });
        row.querySelector('.rp-fix-drawer')?.classList.add('open');
      }
      return;
    }
    const mf = e.target.closest('.rp-mark-fixed');
    if (mf && currentReport?.auditId) {
      const rid = mf.getAttribute('data-rule');
      const purl = mf.getAttribute('data-url');
      const nextSt = mf.textContent.includes('Fixed') ? 'open' : 'fixed';
      await apiCall('task_toggle', {
        method: 'POST',
        body: { auditId: currentReport.auditId, ruleId: rid, pageUrl: purl, title: mf.getAttribute('data-title'), priority: mf.getAttribute('data-pri'), status: nextSt }
      });
      taskStateMap[`${rid}|${purl}`] = nextSt;
      renderReport();
      return;
    }
    const childBtn = e.target.closest('.rp-audit-child');
    if (childBtn) {
      const cu = childBtn.getAttribute('data-url');
      if (cu) {
        $('rp-url').value = cu;
        runAuditUrl(cu, 1);
      }
    }
  });

  $('rp-expand-all')?.addEventListener('click', () => document.querySelectorAll('.rp-drawer').forEach((d) => d.classList.add('open')));
  $('rp-collapse-all')?.addEventListener('click', () => document.querySelectorAll('.rp-drawer').forEach((d) => d.classList.remove('open')));
  $('rp-search-findings')?.addEventListener('input', renderReport);
  $('rp-filter-state')?.addEventListener('change', renderReport);
  $('rp-page-select')?.addEventListener('change', renderReport);
  $('rp-child-search')?.addEventListener('input', renderChildPages);
  $('rp-theme-toggle')?.addEventListener('click', () => rootEl.classList.toggle('rp-dark'));
  $('rp-mobile-toc')?.addEventListener('change', (e) => {
    const t = document.querySelector(e.target.value);
    if (t) t.scrollIntoView({ behavior: 'smooth' });
  });

  // Exports & Share Links
  $('rp-export-json')?.addEventListener('click', () => {
    if (!currentReport) return;
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([JSON.stringify(currentReport, null, 2)], { type: 'application/json' }));
    a.download = `rankpulse-${currentReport.auditId || 'report'}.json`;
    a.click();
  });
  $('rp-export-csv')?.addEventListener('click', () => {
    const p = getSelectedPage();
    if (!p) return;
    const rows = [['RuleID', 'Category', 'RuleName', 'Status', 'Severity', 'Classification', 'Evidence', 'Fix', 'Source']];
    (p.checks || []).forEach((c) => rows.push([c.ruleId, c.category, c.name, c.state, c.severity, c.classification, c.evidence, c.fix, c.officialSourceUrl]));
    const csv = rows.map((r) => r.map((x) => `"${String(x ?? '').replace(/"/g, '""')}"`).join(',')).join('\n');
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
    a.download = `rankpulse-findings-${currentReport.auditId || 'report'}.csv`;
    a.click();
  });
  $('rp-child-csv')?.addEventListener('click', () => {
    const p = getSelectedPage();
    if (!p) return;
    const rows = [['URL', 'PageType', 'ExcludedTrap']];
    (p.childPagesDiscovered || []).forEach((c) => rows.push([c.url, c.pageType, c.excludedTrap ? 'Yes' : 'No']));
    const csv = rows.map((r) => r.map((x) => `"${String(x ?? '').replace(/"/g, '""')}"`).join(',')).join('\n');
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
    a.download = `rankpulse-child-pages.csv`;
    a.click();
  });
  $('rp-share-btn')?.addEventListener('click', async () => {
    if (!currentReport?.auditId) return setProgress(0, 'Run or load an audit first to create an expiring share link.', false);
    try {
      const s = await apiCall('share_create', { method: 'POST', body: { auditId: currentReport.auditId, days: 7 } });
      const b = $('rp-share-banner');
      b.hidden = false;
      b.innerHTML = `<strong>7-Day Expiring Share Link Ready (noindex enforced):</strong> <a href="${esc(s.shareUrl)}" target="_blank">${esc(s.shareUrl)}</a>`;
    } catch (err) {
      setProgress(0, err.message, false);
    }
  });

  // Visual & Responsive Inspector
  $('rp-btn-responsive')?.addEventListener('click', async () => {
    const u = $('rp-url')?.value.trim();
    const out = $('rp-responsive-out');
    if (!u) return;
    $('rp-btn-responsive').disabled = true;
    out.innerHTML = '<p class="rp-muted">Inspecting responsive viewport rendering...</p>';
    try {
      const res = await apiCall('responsive', { method: 'POST', body: { url: u, fullSweep: $('rp-full-sweep')?.checked } });
      if (Array.isArray(res.results) && res.results.length) {
        out.innerHTML = `<div class="rp-tag-sm" style="margin-bottom:10px;display:inline-block;">${esc(res.emulationNotice || 'Chromium Visual Worker')}</div>
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:14px;">
            ${res.results.map((r) => `
              <div style="border:1px solid var(--rp-line);border-radius:10px;padding:12px;">
                <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
                  <strong>${esc(r.viewport)}px Viewport</strong>
                  ${statusBadgeHtml(r.state)}
                </div>
                ${r.screenshot ? `<div class="rp-shot-wrap"><img src="data:image/png;base64,${r.screenshot}" alt="Viewport ${esc(r.viewport)}px"></div>` : `<div class="rp-evidence-pill">${esc(r.error || 'Screenshot unavailable for this viewport')}</div>`}
                <div class="rp-muted" style="margin-top:8px;">
                  Doc Width: ${esc(r.documentWidth)}px &middot; Small targets (&lt;24px): ${esc(r.smallButtons)} &middot; Broken imgs: ${esc(r.brokenImages)} &middot; Console errs: ${esc(r.consoleErrorsCount)}
                </div>
                ${r.axe && typeof r.axe.violationsCount === 'number' ? `<div style="margin-top:6px;font-size:12px;"><strong>axe-core Violations:</strong> ${r.axe.violationsCount} (${(r.axe.violations || []).map((v) => v.id).slice(0, 4).join(', ') || 'None'})</div>` : ''}
              </div>
            `).join('')}
          </div>`;
      } else {
        const sig = res.responsiveSignals || {};
        out.innerHTML = `
          <div style="padding:12px;border:1px solid #C7D2FE;background:#EEF2FF;color:#1E1B4B;border-radius:10px;font-size:13px;margin-bottom:12px;">${esc(res.note || '')}</div>
          <div class="rp-counts-strip">
            <span class="rp-count-pill">Viewport Meta: <strong>${esc(res.viewportMeta || 'Missing')}</strong></span>
            <span class="rp-count-pill">srcset Images: <strong>${esc(sig.responsiveSrcsetImages || 0)} / ${esc(sig.totalImages || 0)}</strong></span>
            <span class="rp-count-pill">&lt;picture&gt; Elements: <strong>${esc(sig.pictureElements || 0)}</strong></span>
            <span class="rp-count-pill">@media Queries: <strong>${esc(sig.inlineCssMediaQueries || 0)}</strong></span>
          </div>`;
      }
    } catch (err) {
      out.innerHTML = `<p class="rp-muted">Visual Inspector error: ${esc(err.message)}</p>`;
    } finally {
      $('rp-btn-responsive').disabled = false;
    }
  });

  // Google PSI Runner
  $('rp-btn-psi')?.addEventListener('click', async () => {
    const u = $('rp-url')?.value.trim();
    const out = $('rp-psi-out');
    if (!u) return;
    $('rp-btn-psi').disabled = true;
    out.innerHTML = '<p class="rp-muted">Querying live Google PageSpeed Insights v5 API...</p>';
    try {
      const p = await apiCall('pagespeed', { method: 'POST', body: { url: u, strategy: $('rp-psi-strategy')?.value || 'mobile' } });
      if (!p.available) {
        out.innerHTML = `<div style="padding:12px;border:1px solid #FDE68A;background:#FFFBEB;color:#92400E;border-radius:10px;font-size:13px;"><strong>Google PSI Unavailable:</strong> ${esc(p.reason)}</div>`;
      } else {
        const lh = p.lighthouseScores || {};
        const lab = p.labMetrics || {};
        const crux = p.fieldCrux || {};
        out.innerHTML = `
          <div class="rp-subrings-grid" style="margin-top:0;border-top:0;padding-top:0;">
            <div class="rp-subring-item">${renderDonut(lh.performance, 'Perf')}<span>Performance</span></div>
            <div class="rp-subring-item">${renderDonut(lh.seo, 'SEO')}<span>SEO</span></div>
            <div class="rp-subring-item">${renderDonut(lh.accessibility, 'A11y')}<span>Accessibility</span></div>
            <div class="rp-subring-item">${renderDonut(lh.bestPractices, 'BP')}<span>Best Practices</span></div>
          </div>
          <p class="rp-muted" style="margin-top:12px;"><strong>Lab:</strong> LCP ${esc(lab.lcp || 'n/a')} &middot; CLS ${esc(lab.cls || 'n/a')} &middot; TBT ${esc(lab.tbt || 'n/a')} &middot; FCP ${esc(lab.fcp || 'n/a')}</p>
          <p class="rp-muted"><strong>CrUX p75 Field (${esc(crux.overallCategory || 'Unavailable')}):</strong> LCP ${esc(crux.LCP_p75_ms || '—')}ms &middot; INP ${esc(crux.INP_p75_ms || '—')}ms &middot; CLS ${esc(crux.CLS_p75 || '—')}</p>`;
      }
    } catch (err) {
      out.innerHTML = `<p class="rp-muted">PSI error: ${esc(err.message)}</p>`;
    } finally {
      $('rp-btn-psi').disabled = false;
    }
  });

  // Competitor Comparison
  $('rp-btn-compare')?.addEventListener('click', async () => {
    const u = $('rp-url')?.value.trim();
    const rawComps = `${$('rp-competitors')?.value || ''},${$('rp-comp-inline')?.value || ''}`
      .split(',').map((s) => s.trim()).filter(Boolean);
    const out = $('rp-compare-out');
    if (!u || !rawComps.length) return setProgress(0, 'Enter your target URL and at least 1 competitor URL.', false);
    $('rp-btn-compare').disabled = true;
    out.innerHTML = '<p class="rp-muted">Crawling target & competitors cleanly...</p>';
    try {
      const res = await apiCall('compare', { method: 'POST', body: { url: u, competitors: rawComps } });
      out.innerHTML = `
        <div class="rp-table-wrap"><table class="rp-table">
          <thead><tr><th>Website URL</th><th>Platform</th><th>Score</th><th>Fetch</th><th>HTML</th><th>Words</th><th>Internal Links</th><th>Missing Alt</th><th>HSTS</th><th>Schema</th></tr></thead>
          <tbody>${(res.comparison || []).map((r) => `<tr>
            <td style="word-break:break-all;"><strong>${esc(r.url)}</strong></td>
            <td>${esc(r.platform)}</td>
            <td><strong>${r.overall ?? 'Manual'}/100</strong></td>
            <td>${esc(r.fetchMs)}ms</td>
            <td>${esc(r.htmlKb)}KB</td>
            <td>${esc(r.wordCount)}</td>
            <td>${esc(r.internalLinks)}</td>
            <td>${esc(r.missingAlt)}</td>
            <td>${r.hsts ? 'Yes' : 'No'}</td>
            <td>${esc((r.schemaTypes || []).join(', ') || 'None')}</td>
          </tr>`).join('')}</tbody>
        </table></div>`;
    } catch (err) {
      out.innerHTML = `<p class="rp-muted">Comparison error: ${esc(err.message)}</p>`;
    } finally {
      $('rp-btn-compare').disabled = false;
    }
  });

  // AI Smart Fixer + Context-Aware Copilot
  $('rp-btn-ai')?.addEventListener('click', async () => {
    const u = $('rp-url')?.value.trim();
    const out = $('rp-ai-out');
    if (!u) return;
    $('rp-btn-ai').disabled = true;
    out.textContent = 'Generating grounded CMS & HTML fixes...';
    try {
      const r = await apiCall('ai', { method: 'POST', body: { url: u, auditData: getSelectedPage() } });
      out.textContent = `Mode: ${r.mode}\n\n${r.text}`;
    } catch (err) {
      out.textContent = 'Smart Fixer error: ' + err.message;
    } finally {
      $('rp-btn-ai').disabled = false;
    }
  });
  $('rp-copy-ai')?.addEventListener('click', () => {
    navigator.clipboard?.writeText($('rp-ai-out')?.textContent || '');
  });

  $('rp-copilot-form')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const inp = $('rp-copilot-input');
    const log = $('rp-copilot-log');
    const q = inp.value.trim();
    if (!q) return;
    inp.value = '';
    log.innerHTML += `<div class="rp-msg rp-msg-user">${esc(q)}</div>`;
    log.scrollTop = log.scrollHeight;
    try {
      const res = await apiCall('copilot', { method: 'POST', body: { question: q, auditData: getSelectedPage() || {} } });
      log.innerHTML += `<div class="rp-msg rp-msg-bot">${esc(res.reply)}</div>`;
    } catch (err) {
      log.innerHTML += `<div class="rp-msg rp-msg-bot">Copilot error: ${esc(err.message)}</div>`;
    }
    log.scrollTop = log.scrollHeight;
  });

  // Post-Audit Lead CTAs -> Scroll cleanly & prefill context
  document.querySelectorAll('.rp-cta-trigger').forEach((btn) => {
    btn.addEventListener('click', () => {
      const intent = btn.getAttribute('data-intent') || 'Professional SEO Consultation';
      if ($('rp-lead-goal')) $('rp-lead-goal').value = intent;
      if ($('rp-lead-notes')) {
        const pg = getSelectedPage();
        const top = pg ? (pg.priorityRecommendations || []).slice(0, 5).map((r) => `${r.ruleId}: ${r.name}`).join('; ') : '';
        $('rp-lead-notes').value = pg ? `Request: ${intent}\nURL: ${pg.url} (${pg.platform})\nChecklist Score: ${pg.overall ?? 'N/A'}/100\nPriority Findings: ${top}` : intent;
      }
      $('rp-lead-section')?.scrollIntoView({ behavior: 'smooth' });
    });
  });

  $('rp-lead-form')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const st = $('rp-lead-status');
    st.textContent = 'Submitting consultation request...';
    try {
      const r = await fetch('/api/sync.php?action=submit_lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          source: 'RANKPULSE_AI_AUDITOR',
          sourcePage: '/tools/seo-auditor/',
          name: fd.get('name'),
          email: fd.get('email'),
          company: fd.get('website') || $('rp-url')?.value || '',
          service: fd.get('goal'),
          message: fd.get('message') || '',
          website_hp: fd.get('website_hp') || ''
        })
      });
      const j = await r.json();
      if (!r.ok || !j.success) throw new Error(j.error || 'Submission failed');
      st.textContent = 'Thank you! DigitalsNova SEO experts have received your request.';
      e.target.reset();
    } catch (err) {
      st.textContent = 'Could not submit: ' + err.message;
    }
  });

  function renderConnectors(conns) {
    const host = $('rp-connectors-grid');
    if (!host || !conns) return;
    const rows = [
      ['Playwright Visual Worker', conns.chromiumVisualWorker],
      ['Google PageSpeed Insights', conns.psi],
      ['Google Search Console (OAuth)', conns.googleSearchConsole],
      ['Google Analytics 4 (OAuth)', conns.googleAnalytics4],
      ['AI Provider (Gemini/OpenAI)', conns.aiProvider],
      ['SERP / Backlink API (DataForSEO)', conns.dataForSeo]
    ];
    host.innerHTML = `<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:10px;">
      ${rows.map(([title, obj]) => {
        const ok = Boolean(obj?.configured);
        return `<div style="border:1px solid var(--rp-line);border-radius:10px;padding:10px 12px;background:var(--rp-bg);font-size:12.5px;">
          <strong>${esc(title)}</strong><br>
          <span class="rp-tag-sm ${ok ? 'rp-st-pass' : 'rp-st-review'}" style="margin-top:4px;display:inline-block;">${ok ? 'Connected' : 'Not Configured'}</span>
          <div class="rp-muted" style="margin-top:4px;">${esc(obj?.label || '')}</div>
        </div>`;
      }).join('')}
    </div>`;
  }

  async function loadRulesAndConnectors() {
    try {
      const [h, rulesData] = await Promise.all([apiCall('health'), apiCall('rules')]);
      if (h.connectors) renderConnectors(h.connectors);
      rulesCatalog = rulesData;
      if ($('rp-rules-count')) $('rp-rules-count').textContent = String((rulesData.rules || []).length);
      renderRulesCatalog('');
    } catch {}
  }

  function renderRulesCatalog(q) {
    const host = $('rp-rules-catalog');
    if (!host || !rulesCatalog) return;
    const ql = q.trim().toLowerCase();
    const list = (rulesCatalog.rules || []).filter((r) => !ql || `${r.ruleId} ${r.name} ${r.category} ${r.description}`.toLowerCase().includes(ql));
    host.innerHTML = `<div class="rp-table-wrap"><table class="rp-table"><thead><tr><th>ID</th><th>Rule &amp; Description</th><th>Class</th><th>Mode</th><th>Verified</th></tr></thead><tbody>
      ${list.map((r) => `<tr><td><strong>${esc(r.ruleId)}</strong></td><td><strong>${esc(r.name)}</strong><br><span class="rp-muted">${esc(r.category)} &middot; ${esc(r.description)}</span></td><td>${esc(classBadgeText(r.classification))}</td><td>${esc(r.verificationMode)}</td><td><a href="${esc(r.officialSourceUrl)}" target="_blank" rel="noopener">${esc(r.lastVerifiedDate)}</a></td></tr>`).join('')}
    </tbody></table></div>`;
  }
  $('rp-rule-search')?.addEventListener('input', (e) => renderRulesCatalog(e.target.value));

  async function loadHistory() {
    const host = $('rp-history-list');
    if (!host) return;
    try {
      const h = await apiCall('history', { query: 'limit=12' });
      const items = h.items || [];
      host.innerHTML = items.length ? items.map((it) => `
        <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;border:1px solid var(--rp-line);border-radius:10px;padding:10px 14px;margin-bottom:8px;flex-wrap:wrap;">
          <div><strong>${esc(it.url)}</strong><div class="rp-muted">${esc(it.createdAt)} &middot; ${esc(it.platform)} &middot; ${esc(it.pagesCount)} page(s) &middot; Score: ${it.overall ?? 'Manual'}/100</div></div>
          <button type="button" class="rp-btn-secondary rp-btn-xs rp-load-history" data-id="${esc(it.id)}">Load Report</button>
        </div>`).join('') : '<p class="rp-muted">No saved audits in your current workspace session yet.</p>';
      host.querySelectorAll('.rp-load-history').forEach((b) => {
        b.addEventListener('click', async () => {
          const d = await apiCall('history', { query: 'id=' + encodeURIComponent(b.getAttribute('data-id')) });
          if (d.report) {
            currentReport = d.report;
            currentReport.auditId = d.id;
            taskStateMap = {};
            (d.tasks || []).forEach((t) => { taskStateMap[`${t.rule_id}|${t.page_url}`] = t.status; });
            if (d.report.pages?.[0] && $('rp-url')) $('rp-url').value = d.report.pages[0].url;
            renderReport();
            $('sec-overview')?.scrollIntoView({ behavior: 'smooth' });
          }
        });
      });
    } catch {}
  }

  // Handle expiring share link if ?share=<token> is present
  async function checkSharedReport() {
    const shareTok = new URLSearchParams(window.location.search).get('share');
    if (!shareTok) return;
    try {
      const d = await apiCall('share', { query: 'token=' + encodeURIComponent(shareTok) });
      if (d.report) {
        currentReport = d.report;
        currentReport.auditId = d.id;
        const b = $('rp-share-banner');
        b.hidden = false;
        b.textContent = `Viewing read-only expiring shared report (Expires: ${d.expiresAt}) — search indexing disabled (noindex).`;
        renderReport();
      }
    } catch (err) {
      const b = $('rp-share-banner');
      b.hidden = false;
      b.textContent = 'Shared report link is invalid or expired.';
    }
  }

  loadRulesAndConnectors();
  loadHistory();
  checkSharedReport();
})();
