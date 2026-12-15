/**
 * NOVA AI for Business — Commercial SaaS Super Admin Management Workspace (15 Modules + Live Bell)
 * Mounts inside #dn-nova-saas-superadmin-mount on /super-admin/nova-saas/* and Super Admin "AI SaaS Management" tab.
 */
(function (global, doc) {
  'use strict';

  var SAAS_API = '/api/nova-saas.php';
  var hostEl = null;
  var activeModule = 'overview';
  var activeFilter = '';
  var embeddedMode = false;
  var onModuleCallback = null;
  var activeOrgDetail = null;
  var dateFilters = { from: '', to: '', q: '' };
  var noticeBanner = null;
  var cache = {
    overview: null,
    customers: null,
    subscriptions: null,
    purchases: null,
    transactions: null,
    invoices: null,
    revenue: null,
    assistants: null,
    installations: null,
    usageCosts: null,
    manualPayments: null,
    notifications: null,
    support: null,
    audit: null
  };

  var MODULES = [
    { id: 'overview', label: 'Executive Overview' },
    { id: 'customers', label: 'Customers' },
    { id: 'subscriptions', label: 'Subscriptions' },
    { id: 'purchases', label: 'Purchases' },
    { id: 'transactions', label: 'Transactions' },
    { id: 'invoices', label: 'Invoices' },
    { id: 'revenue', label: 'Revenue Reports' },
    { id: 'assistants', label: 'AI Assistants' },
    { id: 'installations', label: 'Website Installations' },
    { id: 'usage-costs', label: 'AI Usage & Costs' },
    { id: 'plans', label: 'Plan Management' },
    { id: 'manual-payments', label: 'Manual Payment Verification' },
    { id: 'notifications', label: 'Notifications' },
    { id: 'support', label: 'Support' },
    { id: 'security', label: 'Security & Audit Logs' }
  ];

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function fmtUsd(v, decimals) {
    var d = typeof decimals === 'number' ? decimals : 2;
    return '$' + Number(v || 0).toLocaleString(undefined, { minimumFractionDigits: d, maximumFractionDigits: d });
  }

  function authHeaders() {
    var h = { 'Content-Type': 'application/json' };
    try {
      var tok = localStorage.getItem('dn_nova_auth_token') || '';
      if (tok) h['Authorization'] = 'Bearer ' + tok;
      if (global.__DN_NOVA_SA_KEY) h['x-nova-sa-key'] = global.__DN_NOVA_SA_KEY;
    } catch (_) {}
    return h;
  }

  async function saGet(action, extraQuery) {
    var qs = '?action=' + encodeURIComponent(action);
    if (dateFilters.from) qs += '&from=' + encodeURIComponent(dateFilters.from);
    if (dateFilters.to) qs += '&to=' + encodeURIComponent(dateFilters.to);
    if (dateFilters.q) qs += '&q=' + encodeURIComponent(dateFilters.q);
    if (extraQuery) qs += '&' + extraQuery;
    var r = await fetch(SAAS_API + qs, { headers: authHeaders(), credentials: 'include' });
    var d = await r.json().catch(function () { return { ok: false, error: 'Invalid server response' }; });
    if (!r.ok || d.ok === false) {
      var err = new Error(d.error || 'SaaS Admin request failed');
      err.status = r.status;
      throw err;
    }
    return d;
  }

  async function saPost(action, body) {
    var r = await fetch(SAAS_API + '?action=' + encodeURIComponent(action), {
      method: 'POST',
      headers: authHeaders(),
      credentials: 'include',
      body: JSON.stringify(body || {})
    });
    var d = await r.json().catch(function () { return { ok: false, error: 'Invalid server response' }; });
    if (!r.ok || d.ok === false) {
      var err = new Error(d.error || 'SaaS Admin action failed');
      err.status = r.status;
      throw err;
    }
    return d;
  }

  function renderSaasAuthGate(container) {
    if (!container) return;
    container.innerHTML =
      '<div style="background:#FFFFFF;border:1px solid #E2E8F0;border-radius:18px;padding:28px;max-width:460px;margin:24px auto;box-shadow:0 10px 30px rgba(15,23,42,0.08);">' +
        '<div style="font-size:11px;font-weight:800;color:#4F46E5;text-transform:uppercase;letter-spacing:.06em;">Zero-Trust Server Verification</div>' +
        '<h3 style="margin:6px 0 8px;font-size:18px;font-weight:800;color:#0F172A;">Unlock AI SaaS Management</h3>' +
        '<p style="margin:0 0 16px;font-size:12.5px;color:#64748B;line-height:1.5;">Verify your Super Admin password with the server to inspect live commercial revenue, customers, subscriptions, and manual payments.</p>' +
        '<form id="dsSaasAuthForm" style="display:grid;gap:10px;">' +
          '<input type="password" id="dsSaasAuthPass" placeholder="Super Admin Password" required style="padding:10px 12px;border:1px solid #CBD5E1;border-radius:10px;font-size:13px;">' +
          '<div id="dsSaasAuthErr" style="display:none;color:#DC2626;font-size:12px;font-weight:700;"></div>' +
          '<button type="submit" style="padding:10px 16px;border-radius:10px;border:none;background:#4F46E5;color:#FFFFFF;font-weight:800;font-size:13px;cursor:pointer;">Verify &amp; Load AI SaaS Management</button>' +
        '</form>' +
      '</div>';
    var f = doc.getElementById('dsSaasAuthForm');
    if (f) {
      f.onsubmit = async function (e) {
        e.preventDefault();
        var errEl = doc.getElementById('dsSaasAuthErr');
        errEl.style.display = 'none';
        try {
          var pw = (doc.getElementById('dsSaasAuthPass') || {}).value || '';
          var rs = await fetch('/api/sync.php?action=login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ identifier: 'ubaid', password: pw })
          });
          var dt = await rs.json().catch(function () { return {}; });
          if (!rs.ok || !dt.success || !dt.novaToken) throw new Error(dt.error || 'Server rejected credentials.');
          localStorage.setItem('dn_nova_auth_token', dt.novaToken);
          global.dispatchEvent(new Event('dn-nova-auth-changed'));
          render();
          refreshBell();
          await loadModuleData(activeModule);
          render();
        } catch (ex) {
          errEl.textContent = ex.message || 'Verification failed.';
          errEl.style.display = 'block';
        }
      };
    }
  }

  function badge(text, bg, fg) {
    return '<span style="display:inline-flex;align-items:center;padding:2px 8px;border-radius:999px;font-size:10.5px;font-weight:800;background:' + bg + ';color:' + fg + ';white-space:nowrap;">' + esc(text) + '</span>';
  }

  function kpiCard(title, val, sub, accent) {
    return (
      '<div style="background:#FFFFFF;border:1px solid #E2E8F0;border-left:4px solid ' + accent + ';border-radius:14px;padding:13px 15px;display:flex;flex-direction:column;gap:4px;">' +
        '<div style="font-size:10.5px;font-weight:800;text-transform:uppercase;letter-spacing:.05em;color:#64748B;">' + esc(title) + '</div>' +
        '<div style="font-size:21px;font-weight:900;color:#0F172A;line-height:1.15;">' + esc(val) + '</div>' +
        '<div style="font-size:11px;color:#64748B;">' + esc(sub) + '</div>' +
      '</div>'
    );
  }

  function renderChartSvg(series) {
    var rows = Array.isArray(series) ? series.slice(-14) : [];
    if (!rows.length) {
      return '<div style="padding:28px;text-align:center;color:#64748B;font-size:12px;border:1px dashed #CBD5E1;border-radius:12px;">No daily revenue or token usage points recorded in this date window yet.</div>';
    }
    var maxVal = 1;
    rows.forEach(function (r) {
      maxVal = Math.max(maxVal, Number(r.revenueUsd || 0), Number(r.sandboxUsd || 0), Number(r.costUsd || 0));
    });
    var barW = 28;
    var gap = 14;
    var w = Math.max(460, rows.length * (barW + gap) + 40);
    var h = 180;
    var bars = rows.map(function (r, idx) {
      var x = 20 + idx * (barW + gap);
      var rh = Math.round((Number(r.revenueUsd || 0) / maxVal) * 120);
      var sh = Math.round((Number(r.sandboxUsd || 0) / maxVal) * 120);
      return (
        '<g>' +
          '<rect x="' + x + '" y="' + (140 - sh) + '" width="11" height="' + Math.max(sh, 2) + '" rx="3" fill="#CBD5E1"><title>Sandbox ' + esc(r.date) + ': ' + fmtUsd(r.sandboxUsd) + '</title></rect>' +
          '<rect x="' + (x + 13) + '" y="' + (140 - rh) + '" width="11" height="' + Math.max(rh, 2) + '" rx="3" fill="#4F46E5"><title>Collected ' + esc(r.date) + ': ' + fmtUsd(r.revenueUsd) + '</title></rect>' +
          '<text x="' + (x + 12) + '" y="160" text-anchor="middle" font-size="9" fill="#64748B">' + esc(String(r.date || '').slice(5)) + '</text>' +
        '</g>'
      );
    }).join('');
    return (
      '<div style="overflow-x:auto;">' +
        '<svg viewBox="0 0 ' + w + ' ' + h + '" style="width:100%;min-width:420px;max-height:190px;display:block;">' +
          '<line x1="14" y1="140" x2="' + (w - 14) + '" y2="140" stroke="#E2E8F0" stroke-width="1"/>' +
          bars +
        '</svg>' +
        '<div style="display:flex;gap:16px;font-size:11px;color:#475569;margin-top:6px;">' +
          '<span><span style="display:inline-block;width:10px;height:10px;border-radius:2px;background:#4F46E5;margin-right:5px;"></span>Collected Revenue (USD, Excludes Sandbox)</span>' +
          '<span><span style="display:inline-block;width:10px;height:10px;border-radius:2px;background:#CBD5E1;margin-right:5px;"></span>Sandbox Simulation Volume</span>' +
        '</div>' +
      '</div>'
    );
  }

  function csvLink(type) {
    return SAAS_API + '?action=sa_export_csv&type=' + encodeURIComponent(type);
  }

  async function downloadCsv(type) {
    await ensureToken();
    var r = await fetch(csvLink(type), { headers: authHeaders(), credentials: 'include' });
    var txt = await r.text();
    var blob = new Blob([txt], { type: 'text/csv;charset=utf-8' });
    var url = URL.createObjectURL(blob);
    var a = doc.createElement('a');
    a.href = url;
    a.download = 'nova_saas_' + type + '_' + new Date().toISOString().slice(0, 10) + '.csv';
    doc.body.appendChild(a);
    a.click();
    doc.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
  }

  async function loadModuleData(mod) {
    try {
      if (mod === 'overview' || mod === 'plans') {
        cache.overview = await saGet('sa_commercial_overview');
      } else if (mod === 'customers') {
        cache.customers = await saGet('sa_customers_list');
      } else if (mod === 'subscriptions') {
        cache.subscriptions = await saGet('sa_subscriptions_list');
      } else if (mod === 'purchases') {
        cache.purchases = await saGet('sa_purchases_list');
      } else if (mod === 'transactions') {
        cache.transactions = await saGet('sa_transactions_list');
      } else if (mod === 'invoices') {
        cache.invoices = await saGet('sa_invoices_list');
      } else if (mod === 'revenue') {
        cache.revenue = await saGet('sa_revenue_report');
      } else if (mod === 'assistants') {
        cache.overview = cache.overview || await saGet('sa_commercial_overview');
        cache.assistants = await saGet('sa_assistants_list');
      } else if (mod === 'installations') {
        cache.installations = await saGet('sa_installations_list');
      } else if (mod === 'usage-costs') {
        cache.usageCosts = await saGet('sa_usage_costs');
      } else if (mod === 'manual-payments') {
        cache.manualPayments = await saGet('sa_manual_payments_list');
      } else if (mod === 'notifications') {
        cache.notifications = await saGet('sa_notifications_list');
        updateBellBadges(cache.notifications.unreadCount || 0, cache.notifications.notifications || []);
      } else if (mod === 'support') {
        cache.support = await saGet('sa_support_list');
      } else if (mod === 'security') {
        cache.audit = await saGet('sa_audit_logs');
      }
    } catch (e) {
      if (e && (e.status === 401 || e.status === 403)) throw e;
      noticeBanner = { ok: false, text: e.message || 'Unable to load commercial module data.' };
    }
  }

  function renderBody() {
    var m = (cache.overview && cache.overview.commercialMetrics) || {};
    var ss = (cache.overview && cache.overview.saasSettings) || {};

    if (activeModule === 'overview') {
      return (
        '<div style="display:grid;gap:14px;">' +
          '<div style="background:#FFFBEB;border:1px solid #FDE68A;color:#92400E;border-radius:14px;padding:12px 16px;font-size:12px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">' +
            '<div><strong>Controlled Beta Billing Guardrail:</strong> Sandbox test checkouts are tracked separately (' + fmtUsd(m.sandboxVolumeUsd) + ' simulated volume / ' + (m.todaysSandboxPurchases || 0) + ' today) and are strictly <strong>excluded</strong> from Collected Revenue, MRR, and ARR.</div>' +
            '<div style="display:flex;gap:8px;"><button type="button" class="ds-saas-csv-btn" data-csv="invoices" style="padding:6px 12px;border-radius:8px;border:1px solid #CBD5E1;background:#fff;color:#0F172A;font-size:11px;font-weight:800;cursor:pointer;">Export Invoices CSV</button><button type="button" class="ds-saas-csv-btn" data-csv="customers" style="padding:6px 12px;border-radius:8px;border:1px solid #CBD5E1;background:#fff;color:#0F172A;font-size:11px;font-weight:800;cursor:pointer;">Export Customers CSV</button></div>' +
          '</div>' +
          '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(175px,1fr));gap:10px;">' +
            kpiCard('Registered Customers', m.totalCustomers || 0, 'New today: ' + (m.newCustomersToday || 0), '#4F46E5') +
            kpiCard('New Customers Today', m.newCustomersToday || 0, 'Filtered range: ' + (m.filteredCustomers || 0), '#6366F1') +
            kpiCard('Active Paid Customers', m.activePaidCustomers || 0, 'Sandbox paid testers: ' + (m.activeSandboxPaidCustomers || 0), '#10B981') +
            kpiCard('Free Trial Customers', m.freeTrialCustomers || 0, '14-Day Free Sandbox tier', '#0EA5E9') +
            kpiCard('Expired Subscriptions', m.expiredSubscriptions || 0, 'Requires renewal follow-up', '#F59E0B') +
            kpiCard('Cancelled Subscriptions', m.cancelledSubscriptions || 0, 'Downgraded / churned', '#EF4444') +
            kpiCard('Active AI Assistants', m.activeAssistants || 0, 'Total created: ' + (m.totalAssistants || 0), '#8B5CF6') +
            kpiCard('Verified Site Installs', m.verifiedInstallations || 0, 'Verified domains: ' + (m.verifiedDomainsCount || 0), '#14B8A6') +
            kpiCard("Today's Purchases", m.todaysPurchases || 0, 'Verified live/manual today', '#059669') +
            kpiCard('Monthly Purchases', m.monthlyPurchases || 0, 'Verified current month', '#0D9488') +
            kpiCard('Collected Revenue', fmtUsd(m.collectedRevenueUsd), 'Sandbox excluded (' + fmtUsd(m.sandboxVolumeUsd) + ')', '#16A34A') +
            kpiCard('MRR', fmtUsd(m.mrrUsd), 'Monthly Recurring Revenue', '#2563EB') +
            kpiCard('ARR', fmtUsd(m.arrUsd), 'Annualized (MRR × 12)', '#1D4ED8') +
            kpiCard('Pending Manual Claims', (m.pendingPaymentsCount || 0) + ' (' + fmtUsd(m.pendingPaymentsUsd) + ')', 'Excluded until verified', '#D97706') +
            kpiCard('Refunds', (m.refundsCount || 0) + ' (' + fmtUsd(m.refundsUsd) + ')', 'Refunded invoices', '#DC2626') +
            kpiCard('AI Provider Costs', fmtUsd(m.aiProviderCostUsd, 5), (m.totalMessages || 0) + ' total messages', '#F97316') +
            kpiCard('Operating Expenses', fmtUsd(m.recordedOperatingExpensesUsd), 'Recorded infra/ops costs', '#475569') +
            kpiCard('Gross Contribution', fmtUsd(m.grossContributionUsd), 'Collected − Refunds − AI − Ops', Number(m.grossContributionUsd || 0) >= 0 ? '#10B981' : '#B91C1C') +
          '</div>' +
          '<div style="background:#FFFFFF;border:1px solid #E2E8F0;border-radius:16px;padding:18px;">' +
            '<h4 style="margin:0 0 12px;font-size:15px;font-weight:800;color:#0F172A;">Revenue vs. Sandbox Simulation Activity (Last 14 Active Days)</h4>' +
            renderChartSvg(m.chartSeries || []) +
          '</div>' +
        '</div>'
      );
    }

    if (activeModule === 'customers') {
      var list = (cache.customers && cache.customers.customers) || [];
      return (
        '<div style="display:grid;gap:14px;">' +
          '<div style="background:#FFFFFF;border:1px solid #E2E8F0;border-radius:16px;padding:18px;">' +
            '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;flex-wrap:wrap;gap:8px;">' +
              '<h4 style="margin:0;font-size:15px;font-weight:800;color:#0F172A;">Commercial SaaS Customers (' + list.length + ')</h4>' +
              '<button type="button" class="ds-saas-csv-btn" data-csv="customers" style="padding:7px 12px;border-radius:8px;border:1px solid #CBD5E1;background:#F8FAFC;font-size:11.5px;font-weight:700;cursor:pointer;">Export CSV</button>' +
            '</div>' +
            '<div style="overflow-x:auto;">' +
              '<table style="width:100%;border-collapse:collapse;font-size:12px;text-align:left;">' +
                '<thead><tr style="border-bottom:2px solid #E2E8F0;color:#64748B;font-size:11px;text-transform:uppercase;"><th style="padding:8px;">Business / Org</th><th style="padding:8px;">Owner Email</th><th style="padding:8px;">Plan &amp; Status</th><th style="padding:8px;">Assistants</th><th style="padding:8px;">Verified Paid</th><th style="padding:8px;">Actions</th></tr></thead>' +
                '<tbody>' +
                  (list.length ? list.map(function (c) {
                    var susp = c.status === 'suspended';
                    return '<tr style="border-bottom:1px solid #F1F5F9;">' +
                      '<td style="padding:9px 8px;"><strong>' + esc(c.name) + '</strong><div style="font-size:10.5px;color:#64748B;">' + esc(c.primary_domain || '—') + '</div></td>' +
                      '<td style="padding:9px 8px;">' + esc(c.ownerEmail || '—') + '</td>' +
                      '<td style="padding:9px 8px;">' + badge(c.plan_id + ' • ' + c.subscriptionStatus + ' (' + c.subscriptionMode + ')', c.subscriptionStatus === 'active' ? '#ECFDF5' : '#EEF2FF', c.subscriptionStatus === 'active' ? '#047857' : '#4338CA') + '</td>' +
                      '<td style="padding:9px 8px;">' + esc(c.assistantsCount || 0) + '</td>' +
                      '<td style="padding:9px 8px;font-weight:700;">' + fmtUsd(c.verifiedPaidUsd) + '</td>' +
                      '<td style="padding:9px 8px;white-space:nowrap;display:flex;gap:6px;">' +
                        '<button type="button" class="ds-cust-inspect" data-org="' + esc(c.id) + '" style="padding:5px 9px;border-radius:7px;border:1px solid #CBD5E1;background:#fff;font-size:11px;font-weight:700;cursor:pointer;">Inspect</button>' +
                        '<button type="button" class="ds-cust-susp" data-org="' + esc(c.id) + '" data-susp="' + (susp ? '0' : '1') + '" style="padding:5px 9px;border-radius:7px;border:1px solid #CBD5E1;background:#fff;color:' + (susp ? '#047857' : '#B91C1C') + ';font-size:11px;font-weight:700;cursor:pointer;">' + (susp ? 'Activate' : 'Suspend') + '</button>' +
                      '</td>' +
                    '</tr>';
                  }).join('') : '<tr><td colspan="6" style="padding:20px;text-align:center;color:#64748B;">No customer accounts match this filter yet.</td></tr>') +
                '</tbody>' +
              '</table>' +
            '</div>' +
          '</div>' +
          (activeOrgDetail ? renderOrgInspector(activeOrgDetail) : '') +
        '</div>'
      );
    }

    if (activeModule === 'subscriptions') {
      var allSubs = (cache.subscriptions && cache.subscriptions.subscriptions) || [];
      var fLow = String(activeFilter || '').trim().toLowerCase();
      var subs = fLow ? allSubs.filter(function (s) {
        return String(s.status || '').toLowerCase() === fLow || String(s.mode || '').toLowerCase() === fLow;
      }) : allSubs;
      return (
        '<div class="dn-nsa-card" style="background:#FFFFFF;border:1px solid #E2E8F0;border-radius:12px;padding:18px;">' +
          '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:12px;"><h4 style="margin:0;font-size:15px;font-weight:800;color:#0F172A;">SaaS Subscriptions (' + subs.length + (fLow ? ' · Filter: ' + esc(fLow) : '') + ')</h4><div style="display:flex;gap:6px;align-items:center;">' + (fLow ? '<button type="button" id="dsClearSubFilter" style="padding:6px 10px;border-radius:8px;border:1px solid #CBD5E1;background:#FFFFFF;font-size:11px;font-weight:700;cursor:pointer;">Show All</button>' : '') + '<button type="button" class="ds-saas-csv-btn" data-csv="subscriptions" style="padding:7px 12px;border-radius:8px;border:1px solid #CBD5E1;background:#F8FAFC;font-size:11.5px;font-weight:700;cursor:pointer;">Export CSV</button></div></div>' +
          '<div style="overflow-x:auto;"><table style="width:100%;border-collapse:collapse;font-size:12px;text-align:left;">' +
            '<thead><tr style="border-bottom:2px solid #E2E8F0;color:#64748B;font-size:11px;text-transform:uppercase;"><th style="padding:8px;">Customer</th><th style="padding:8px;">Plan</th><th style="padding:8px;">Mode</th><th style="padding:8px;">Status</th><th style="padding:8px;">Period End</th><th style="padding:8px;">Controls</th></tr></thead>' +
            '<tbody>' +
              (subs.length ? subs.map(function (s) {
                return '<tr style="border-bottom:1px solid #F1F5F9;">' +
                  '<td style="padding:9px 8px;"><strong>' + esc(s.organizationName) + '</strong><div style="font-size:10.5px;color:#64748B;">' + esc(s.primaryDomain || s.organization_id) + '</div></td>' +
                  '<td style="padding:9px 8px;">' + esc(s.planName || s.plan_id) + ' (' + esc(s.billing_cycle || 'monthly') + ')</td>' +
                  '<td style="padding:9px 8px;">' + badge(s.mode || 'sandbox', s.mode === 'sandbox' ? '#FEF3C7' : '#ECFDF5', s.mode === 'sandbox' ? '#92400E' : '#047857') + '</td>' +
                  '<td style="padding:9px 8px;">' + badge(s.status, '#EEF2FF', '#4338CA') + '</td>' +
                  '<td style="padding:9px 8px;">' + esc(String(s.current_period_end || '').slice(0, 10)) + '</td>' +
                  '<td style="padding:9px 8px;display:flex;gap:6px;"><button type="button" class="ds-sub-extend" data-org="' + esc(s.organization_id) + '" style="padding:5px 9px;border-radius:7px;border:1px solid #CBD5E1;background:#fff;font-size:11px;font-weight:700;cursor:pointer;">+30 Days</button><button type="button" class="ds-sub-cancel" data-org="' + esc(s.organization_id) + '" style="padding:5px 9px;border-radius:7px;border:1px solid #FCA5A5;background:#FEF2F2;color:#B91C1C;font-size:11px;font-weight:700;cursor:pointer;">Cancel</button></td>' +
                '</tr>';
              }).join('') : '<tr><td colspan="6" style="padding:20px;text-align:center;color:#64748B;">No subscriptions found.</td></tr>') +
            '</tbody>' +
          '</table></div>' +
        '</div>'
      );
    }

    if (activeModule === 'purchases' || activeModule === 'invoices') {
      var rows = (activeModule === 'purchases' ? (cache.purchases && cache.purchases.purchases) : (cache.invoices && cache.invoices.invoices)) || [];
      return (
        '<div style="background:#FFFFFF;border:1px solid #E2E8F0;border-radius:16px;padding:18px;">' +
          '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;"><h4 style="margin:0;font-size:15px;font-weight:800;color:#0F172A;">' + (activeModule === 'purchases' ? 'SaaS Purchases & Upgrade Events' : 'Customer Invoices') + ' (' + rows.length + ')</h4><button type="button" class="ds-saas-csv-btn" data-csv="invoices" style="padding:7px 12px;border-radius:8px;border:1px solid #CBD5E1;background:#F8FAFC;font-size:11.5px;font-weight:700;cursor:pointer;">Export CSV</button></div>' +
          '<div style="overflow-x:auto;"><table style="width:100%;border-collapse:collapse;font-size:12px;text-align:left;">' +
            '<thead><tr style="border-bottom:2px solid #E2E8F0;color:#64748B;font-size:11px;text-transform:uppercase;"><th style="padding:8px;">Invoice ID</th><th style="padding:8px;">Customer</th><th style="padding:8px;">Plan</th><th style="padding:8px;">Amount</th><th style="padding:8px;">Mode</th><th style="padding:8px;">Status</th><th style="padding:8px;">Date</th><th style="padding:8px;">Action</th></tr></thead>' +
            '<tbody>' +
              (rows.length ? rows.map(function (r) {
                var isSbx = r.mode === 'sandbox';
                var canRefund = r.status === 'paid';
                return '<tr style="border-bottom:1px solid #F1F5F9;">' +
                  '<td style="padding:9px 8px;font-family:monospace;">' + esc(r.id) + '</td>' +
                  '<td style="padding:9px 8px;"><strong>' + esc(r.organizationName || r.organization_id) + '</strong></td>' +
                  '<td style="padding:9px 8px;">' + esc(r.plan_id) + '</td>' +
                  '<td style="padding:9px 8px;font-weight:800;">' + fmtUsd(r.amount_usd) + '</td>' +
                  '<td style="padding:9px 8px;">' + badge(isSbx ? 'Sandbox (Excluded)' : r.mode, isSbx ? '#FEF3C7' : '#ECFDF5', isSbx ? '#92400E' : '#047857') + '</td>' +
                  '<td style="padding:9px 8px;">' + badge(r.status, r.status === 'refunded' ? '#FEE2E2' : '#EEF2FF', r.status === 'refunded' ? '#B91C1C' : '#4338CA') + '</td>' +
                  '<td style="padding:9px 8px;">' + esc(String(r.created_at || '').slice(0, 10)) + '</td>' +
                  '<td style="padding:9px 8px;">' + (canRefund ? '<button type="button" class="ds-inv-refund" data-id="' + esc(r.id) + '" style="padding:4px 9px;border-radius:7px;border:1px solid #FCA5A5;background:#FEF2F2;color:#B91C1C;font-size:11px;font-weight:700;cursor:pointer;">Mark Refunded</button>' : '—') + '</td>' +
                '</tr>';
              }).join('') : '<tr><td colspan="8" style="padding:20px;text-align:center;color:#64748B;">No records match current filters.</td></tr>') +
            '</tbody>' +
          '</table></div>' +
        '</div>'
      );
    }

    if (activeModule === 'transactions') {
      var txns = (cache.transactions && cache.transactions.transactions) || [];
      return (
        '<div style="background:#FFFFFF;border:1px solid #E2E8F0;border-radius:16px;padding:18px;">' +
          '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;"><h4 style="margin:0;font-size:15px;font-weight:800;color:#0F172A;">Financial Transactions (' + txns.length + ')</h4><button type="button" class="ds-saas-csv-btn" data-csv="transactions" style="padding:7px 12px;border-radius:8px;border:1px solid #CBD5E1;background:#F8FAFC;font-size:11.5px;font-weight:700;cursor:pointer;">Export CSV</button></div>' +
          '<div style="overflow-x:auto;"><table style="width:100%;border-collapse:collapse;font-size:12px;text-align:left;">' +
            '<thead><tr style="border-bottom:2px solid #E2E8F0;color:#64748B;font-size:11px;text-transform:uppercase;"><th style="padding:8px;">Txn ID</th><th style="padding:8px;">Customer</th><th style="padding:8px;">Type</th><th style="padding:8px;">Method</th><th style="padding:8px;">Amount</th><th style="padding:8px;">Mode</th><th style="padding:8px;">Reference</th><th style="padding:8px;">Date</th></tr></thead>' +
            '<tbody>' +
              (txns.length ? txns.map(function (t) {
                return '<tr style="border-bottom:1px solid #F1F5F9;">' +
                  '<td style="padding:8px;font-family:monospace;">' + esc(t.id) + '</td>' +
                  '<td style="padding:8px;">' + esc(t.organizationName || t.organization_id) + '</td>' +
                  '<td style="padding:8px;">' + esc(t.type) + '</td>' +
                  '<td style="padding:8px;">' + esc(t.payment_method) + '</td>' +
                  '<td style="padding:8px;font-weight:800;">' + fmtUsd(t.amount_usd) + '</td>' +
                  '<td style="padding:8px;">' + badge(t.mode, t.mode === 'sandbox' ? '#FEF3C7' : '#ECFDF5', t.mode === 'sandbox' ? '#92400E' : '#047857') + '</td>' +
                  '<td style="padding:8px;font-family:monospace;">' + esc(t.reference || '—') + '</td>' +
                  '<td style="padding:8px;">' + esc(String(t.created_at || '').slice(0, 10)) + '</td>' +
                '</tr>';
              }).join('') : '<tr><td colspan="8" style="padding:20px;text-align:center;color:#64748B;">No financial transactions recorded yet.</td></tr>') +
            '</tbody>' +
          '</table></div>' +
        '</div>'
      );
    }

    if (activeModule === 'revenue') {
      var rep = (cache.revenue && cache.revenue.report) || m;
      return (
        '<div style="display:grid;gap:14px;">' +
          '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(175px,1fr));gap:10px;">' +
            kpiCard('Collected Revenue', fmtUsd(rep.collectedRevenueUsd), 'Live + verified manual only', '#16A34A') +
            kpiCard('MRR', fmtUsd(rep.mrrUsd), 'Active verified recurring', '#2563EB') +
            kpiCard('ARR', fmtUsd(rep.arrUsd), 'Annualized recurring run-rate', '#1D4ED8') +
            kpiCard('Sandbox Volume (Excluded)', fmtUsd(rep.sandboxVolumeUsd), 'Test simulations never counted', '#94A3B8') +
            kpiCard('Refunds', fmtUsd(rep.refundsUsd), 'Deducted from contribution', '#DC2626') +
            kpiCard('AI + Operating Costs', fmtUsd(Number(rep.aiProviderCostUsd || 0) + Number(rep.recordedOperatingExpensesUsd || 0)), 'AI tokens + infra/ops ledger', '#F97316') +
            kpiCard('Gross Contribution', fmtUsd(rep.grossContributionUsd), 'Net commercial margin', '#0F766E') +
          '</div>' +
          '<div style="background:#FFFFFF;border:1px solid #E2E8F0;border-radius:16px;padding:18px;">' +
            '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;"><h4 style="margin:0;font-size:15px;font-weight:800;color:#0F172A;">Commercial Revenue &amp; Cost Trend</h4><button type="button" class="ds-saas-csv-btn" data-csv="transactions" style="padding:7px 12px;border-radius:8px;border:1px solid #CBD5E1;background:#F8FAFC;font-size:11.5px;font-weight:700;cursor:pointer;">Export Transactions CSV</button></div>' +
            renderChartSvg(rep.chartSeries || []) +
          '</div>' +
        '</div>'
      );
    }

    if (activeModule === 'assistants') {
      var bots = (cache.assistants && cache.assistants.assistants) || [];
      var globalKilled = Boolean(ss.globalKillSwitch);
      return (
        '<div style="display:grid;gap:14px;">' +
          '<div style="background:#FFFFFF;border:1px solid ' + (globalKilled ? '#FCA5A5' : '#E2E8F0') + ';border-radius:16px;padding:16px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">' +
            '<div><h4 style="margin:0;font-size:15px;font-weight:800;color:#0F172A;">Emergency Commercial SaaS Kill Switch</h4><div style="font-size:12px;color:#64748B;">Immediately pause or resume all external embeddable NOVA AI client widgets without affecting internal POS/HMS Copilots.</div></div>' +
            '<button type="button" id="dsSaasKillBtn" data-killed="' + (globalKilled ? '1' : '0') + '" style="padding:9px 16px;border-radius:10px;border:none;background:' + (globalKilled ? '#10B981' : '#DC2626') + ';color:#fff;font-size:12px;font-weight:800;cursor:pointer;">' + (globalKilled ? 'Resume All Client Widgets' : 'Pause All Client Widgets') + '</button>' +
          '</div>' +
          '<div style="background:#FFFFFF;border:1px solid #E2E8F0;border-radius:16px;padding:18px;">' +
            '<h4 style="margin:0 0 12px;font-size:15px;font-weight:800;color:#0F172A;">Customer AI Assistants (' + bots.length + ')</h4>' +
            '<div style="overflow-x:auto;"><table style="width:100%;border-collapse:collapse;font-size:12px;text-align:left;">' +
              '<thead><tr style="border-bottom:2px solid #E2E8F0;color:#64748B;font-size:11px;text-transform:uppercase;"><th style="padding:8px;">Assistant</th><th style="padding:8px;">Organization</th><th style="padding:8px;">Domain</th><th style="padding:8px;">Status</th><th style="padding:8px;">Crawl &amp; Pages</th></tr></thead>' +
              '<tbody>' +
                (bots.length ? bots.map(function (b) {
                  return '<tr style="border-bottom:1px solid #F1F5F9;">' +
                    '<td style="padding:8px;"><strong>' + esc(b.name) + '</strong><div style="font-size:10.5px;color:#64748B;font-family:monospace;">' + esc(b.widget_id) + '</div></td>' +
                    '<td style="padding:8px;">' + esc(b.organizationName) + '</td>' +
                    '<td style="padding:8px;">' + esc(b.primary_domain || '—') + (Number(b.domain_verified) === 1 ? ' ' + badge('Verified', '#ECFDF5', '#047857') : '') + '</td>' +
                    '<td style="padding:8px;">' + badge(b.status, b.status === 'active' ? '#ECFDF5' : '#FEF3C7', b.status === 'active' ? '#047857' : '#92400E') + '</td>' +
                    '<td style="padding:8px;">' + esc(b.lastCrawlStatus) + ' (' + esc(b.pagesIndexed || 0) + ' pages)</td>' +
                  '</tr>';
                }).join('') : '<tr><td colspan="5" style="padding:20px;text-align:center;color:#64748B;">No AI assistants created yet.</td></tr>') +
              '</tbody>' +
            '</table></div>' +
          '</div>' +
        '</div>'
      );
    }

    if (activeModule === 'installations') {
      var insts = (cache.installations && cache.installations.installations) || [];
      var doms = (cache.installations && cache.installations.verifiedDomains) || [];
      return (
        '<div style="background:#FFFFFF;border:1px solid #E2E8F0;border-radius:16px;padding:18px;">' +
          '<h4 style="margin:0 0 12px;font-size:15px;font-weight:800;color:#0F172A;">Verified Website Installations (' + insts.length + ') &bull; Domains Checked (' + doms.length + ')</h4>' +
          '<div style="overflow-x:auto;"><table style="width:100%;border-collapse:collapse;font-size:12px;text-align:left;">' +
            '<thead><tr style="border-bottom:2px solid #E2E8F0;color:#64748B;font-size:11px;text-transform:uppercase;"><th style="padding:8px;">Installed Domain</th><th style="padding:8px;">Assistant / Widget</th><th style="padding:8px;">Organization</th><th style="padding:8px;">Platform</th><th style="padding:8px;">Last Ping</th><th style="padding:8px;">Status</th></tr></thead>' +
            '<tbody>' +
              (insts.length ? insts.map(function (i) {
                return '<tr style="border-bottom:1px solid #F1F5F9;">' +
                  '<td style="padding:8px;font-weight:700;">' + esc(i.installed_domain || '—') + '</td>' +
                  '<td style="padding:8px;">' + esc(i.assistantName) + ' <code style="font-size:10px;color:#64748B;">' + esc(i.widgetId) + '</code></td>' +
                  '<td style="padding:8px;">' + esc(i.organizationName) + '</td>' +
                  '<td style="padding:8px;">' + esc(i.platform) + '</td>' +
                  '<td style="padding:8px;">' + esc(String(i.last_ping_at || '').slice(0, 19)) + '</td>' +
                  '<td style="padding:8px;">' + badge(i.ping_status, '#ECFDF5', '#047857') + '</td>' +
                '</tr>';
              }).join('') : '<tr><td colspan="6" style="padding:20px;text-align:center;color:#64748B;">No verified external website installations yet.</td></tr>') +
            '</tbody>' +
          '</table></div>' +
        '</div>'
      );
    }

    if (activeModule === 'usage-costs') {
      var uo = (cache.usageCosts && cache.usageCosts.usageByOrg) || [];
      var exps = (cache.usageCosts && cache.usageCosts.operatingExpenses) || [];
      var sum = (cache.usageCosts && cache.usageCosts.summary) || m;
      return (
        '<div style="display:grid;gap:14px;">' +
          '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(175px,1fr));gap:10px;">' +
            kpiCard('AI Provider Costs', fmtUsd(sum.aiProviderCostUsd, 5), (sum.totalMessages || 0) + ' billed chat turns', '#F97316') +
            kpiCard('Operating Expenses', fmtUsd(sum.recordedOperatingExpensesUsd), exps.length + ' recorded entries', '#475569') +
            kpiCard('Collected Revenue', fmtUsd(sum.collectedRevenueUsd), 'Verified revenue only', '#16A34A') +
            kpiCard('Gross Contribution', fmtUsd(sum.grossContributionUsd), 'After AI & Operating Costs', '#4F46E5') +
          '</div>' +
          '<div style="background:#FFFFFF;border:1px solid #E2E8F0;border-radius:16px;padding:18px;">' +
            '<h4 style="margin:0 0 10px;font-size:15px;font-weight:800;color:#0F172A;">Add Recorded Operating Expense (Hosting / Infra / Worker / Support)</h4>' +
            '<form id="dsExpForm" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:10px;align-items:end;margin-bottom:14px;">' +
              '<label style="font-size:11.5px;font-weight:700;">Title<input id="expTitle" required placeholder="e.g. Hostinger VPS Worker" style="width:100%;margin-top:4px;padding:8px;border:1px solid #CBD5E1;border-radius:8px;"></label>' +
              '<label style="font-size:11.5px;font-weight:700;">Category<select id="expCat" style="width:100%;margin-top:4px;padding:8px;border:1px solid #CBD5E1;border-radius:8px;"><option value="infrastructure">Infrastructure</option><option value="ai_provider">AI Provider</option><option value="support">Support</option><option value="marketing">Marketing</option><option value="other">Other</option></select></label>' +
              '<label style="font-size:11.5px;font-weight:700;">Amount (USD)<input id="expAmt" type="number" step="0.01" min="0.01" required placeholder="25.00" style="width:100%;margin-top:4px;padding:8px;border:1px solid #CBD5E1;border-radius:8px;"></label>' +
              '<label style="font-size:11.5px;font-weight:700;">Notes<input id="expNotes" placeholder="Optional note" style="width:100%;margin-top:4px;padding:8px;border:1px solid #CBD5E1;border-radius:8px;"></label>' +
              '<button type="submit" style="padding:9px 14px;border-radius:8px;border:none;background:#4F46E5;color:#fff;font-size:12px;font-weight:800;cursor:pointer;">+ Record Expense</button>' +
            '</form>' +
            '<div style="max-height:210px;overflow-y:auto;border:1px solid #E2E8F0;border-radius:10px;">' +
              (exps.length ? exps.map(function (ex) {
                return '<div style="display:flex;justify-content:space-between;align-items:center;padding:8px 12px;border-bottom:1px solid #F1F5F9;font-size:12px;">' +
                  '<div><strong>' + esc(ex.title) + '</strong> <span style="color:#64748B;">(' + esc(ex.category) + ' • ' + esc(ex.month_key) + ')</span></div>' +
                  '<div style="display:flex;align-items:center;gap:10px;"><strong>' + fmtUsd(ex.amount_usd) + '</strong><button type="button" class="ds-exp-del" data-id="' + esc(ex.id) + '" style="padding:3px 8px;border-radius:6px;border:1px solid #FCA5A5;background:#FEF2F2;color:#B91C1C;font-size:10.5px;cursor:pointer;">Delete</button></div>' +
                '</div>';
              }).join('') : '<div style="padding:14px;text-align:center;color:#64748B;font-size:12px;">No operating expenses recorded yet.</div>') +
            '</div>' +
          '</div>' +
          '<div style="background:#FFFFFF;border:1px solid #E2E8F0;border-radius:16px;padding:18px;">' +
            '<h4 style="margin:0 0 10px;font-size:15px;font-weight:800;color:#0F172A;">Token Usage &amp; Provider Cost by Organization</h4>' +
            '<div style="overflow-x:auto;"><table style="width:100%;border-collapse:collapse;font-size:12px;text-align:left;">' +
              '<thead><tr style="border-bottom:2px solid #E2E8F0;color:#64748B;font-size:11px;text-transform:uppercase;"><th style="padding:8px;">Customer</th><th style="padding:8px;">Messages</th><th style="padding:8px;">Input Tokens</th><th style="padding:8px;">Output Tokens</th><th style="padding:8px;">Estimated AI Cost</th></tr></thead>' +
              '<tbody>' +
                (uo.length ? uo.map(function (u) {
                  return '<tr style="border-bottom:1px solid #F1F5F9;"><td style="padding:8px;font-weight:700;">' + esc(u.organizationName) + '</td><td style="padding:8px;">' + esc(u.messages) + '</td><td style="padding:8px;">' + esc(u.tokensIn) + '</td><td style="padding:8px;">' + esc(u.tokensOut) + '</td><td style="padding:8px;font-weight:700;">' + fmtUsd(u.costUsd, 5) + '</td></tr>';
                }).join('') : '<tr><td colspan="5" style="padding:16px;text-align:center;color:#64748B;">No widget usage recorded yet.</td></tr>') +
              '</tbody>' +
            '</table></div>' +
          '</div>' +
        '</div>'
      );
    }

    if (activeModule === 'plans') {
      var plans = ss.plans || {};
      return (
        '<div style="background:#FFFFFF;border:1px solid #E2E8F0;border-radius:16px;padding:18px;display:grid;gap:14px;">' +
          '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">' +
            '<div><h4 style="margin:0;font-size:15px;font-weight:800;color:#0F172A;">Commercial SaaS Plan Management (Proposed Controlled Beta Rates)</h4><div style="font-size:12px;color:#64748B;">Automated card billing stays disabled during Controlled Beta until eligible merchant onboarding completes.</div></div>' +
            '<button type="button" id="dsSaasSavePlansBtn" style="padding:9px 16px;border-radius:10px;border:none;background:#4F46E5;color:#fff;font-size:12px;font-weight:800;cursor:pointer;">Save Plan Limits &amp; Rates</button>' +
          '</div>' +
          '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:12px;">' +
            Object.keys(plans).map(function (pid) {
              var p = plans[pid];
              return '<div style="border:1px solid #E2E8F0;border-radius:12px;padding:14px;display:grid;gap:8px;font-size:12px;">' +
                '<strong style="font-size:14px;color:#0F172A;">' + esc(p.name) + '</strong>' +
                '<label>USD / Month<input type="number" class="ds-p-usd" data-plan="' + esc(pid) + '" value="' + esc(p.priceUsd) + '" style="width:100%;margin-top:3px;padding:6px 8px;border:1px solid #CBD5E1;border-radius:7px;"></label>' +
                '<label>Monthly Messages<input type="number" class="ds-p-msgs" data-plan="' + esc(pid) + '" value="' + esc(p.monthlyMessages) + '" style="width:100%;margin-top:3px;padding:6px 8px;border:1px solid #CBD5E1;border-radius:7px;"></label>' +
                '<label>Max Assistants<input type="number" class="ds-p-bots" data-plan="' + esc(pid) + '" value="' + esc(p.maxAssistants) + '" style="width:100%;margin-top:3px;padding:6px 8px;border:1px solid #CBD5E1;border-radius:7px;"></label>' +
                '<label>Max Crawl Pages<input type="number" class="ds-p-pages" data-plan="' + esc(pid) + '" value="' + esc(p.maxCrawlPages) + '" style="width:100%;margin-top:3px;padding:6px 8px;border:1px solid #CBD5E1;border-radius:7px;"></label>' +
              '</div>';
            }).join('') +
          '</div>' +
        '</div>'
      );
    }

    if (activeModule === 'manual-payments') {
      var claims = (cache.manualPayments && cache.manualPayments.claims) || [];
      return (
        '<div style="background:#FFFFFF;border:1px solid #E2E8F0;border-radius:16px;padding:18px;">' +
          '<h4 style="margin:0 0 6px;font-size:15px;font-weight:800;color:#0F172A;">Manual Local Payment Verification Queue (' + claims.length + ')</h4>' +
          '<p style="margin:0 0 12px;font-size:12px;color:#64748B;">Verify Bank IBFT / JazzCash / EasyPaisa transfer proofs before activating customer plans. Pending or rejected claims never count as collected revenue.</p>' +
          '<div style="overflow-x:auto;"><table style="width:100%;border-collapse:collapse;font-size:12px;text-align:left;">' +
            '<thead><tr style="border-bottom:2px solid #E2E8F0;color:#64748B;font-size:11px;text-transform:uppercase;"><th style="padding:8px;">Customer</th><th style="padding:8px;">Plan</th><th style="padding:8px;">Amount</th><th style="padding:8px;">Method &amp; Reference</th><th style="padding:8px;">Status</th><th style="padding:8px;">Verification</th></tr></thead>' +
            '<tbody>' +
              (claims.length ? claims.map(function (c) {
                var pend = c.status === 'pending';
                return '<tr style="border-bottom:1px solid #F1F5F9;">' +
                  '<td style="padding:9px 8px;"><strong>' + esc(c.organizationName || c.organization_id) + '</strong><div style="font-size:10.5px;color:#64748B;">' + esc(c.proof_note || '') + '</div></td>' +
                  '<td style="padding:9px 8px;">' + esc(c.plan_id) + ' (' + esc(c.billing_cycle) + ')</td>' +
                  '<td style="padding:9px 8px;font-weight:800;">' + fmtUsd(c.amount_usd) + (c.amount_pkr ? ' / Rs.' + Number(c.amount_pkr).toLocaleString() : '') + '</td>' +
                  '<td style="padding:9px 8px;">' + esc(c.payment_method) + '<br><code style="font-size:11px;">' + esc(c.reference_id) + '</code></td>' +
                  '<td style="padding:9px 8px;">' + badge(c.status, c.status === 'verified' ? '#ECFDF5' : (c.status === 'rejected' ? '#FEE2E2' : '#FEF3C7'), c.status === 'verified' ? '#047857' : (c.status === 'rejected' ? '#B91C1C' : '#92400E')) + '</td>' +
                  '<td style="padding:9px 8px;">' + (pend ? '<div style="display:flex;gap:6px;"><button type="button" class="ds-mpc-act" data-id="' + esc(c.id) + '" data-dec="verified" style="padding:5px 10px;border-radius:7px;border:none;background:#10B981;color:#fff;font-size:11px;font-weight:800;cursor:pointer;">Verify &amp; Activate</button><button type="button" class="ds-mpc-act" data-id="' + esc(c.id) + '" data-dec="rejected" style="padding:5px 10px;border-radius:7px;border:1px solid #FCA5A5;background:#FEF2F2;color:#B91C1C;font-size:11px;font-weight:700;cursor:pointer;">Reject</button></div>' : esc(c.reviewed_at || '').slice(0, 16)) + '</td>' +
                '</tr>';
              }).join('') : '<tr><td colspan="6" style="padding:20px;text-align:center;color:#64748B;">No manual payment proof claims submitted yet.</td></tr>') +
            '</tbody>' +
          '</table></div>' +
        '</div>'
      );
    }

    if (activeModule === 'notifications') {
      var notifs = (cache.notifications && cache.notifications.notifications) || [];
      return (
        '<div style="background:#FFFFFF;border:1px solid #E2E8F0;border-radius:16px;padding:18px;">' +
          '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;"><h4 style="margin:0;font-size:15px;font-weight:800;color:#0F172A;">Commercial SaaS Admin Notifications (' + ((cache.notifications && cache.notifications.unreadCount) || 0) + ' Unread)</h4><button type="button" id="dsSaasNotifsAllRead" style="padding:7px 12px;border-radius:8px;border:1px solid #CBD5E1;background:#F8FAFC;font-size:11.5px;font-weight:700;cursor:pointer;">Mark All Read</button></div>' +
          '<div style="display:grid;gap:8px;max-height:460px;overflow-y:auto;">' +
            (notifs.length ? notifs.map(function (n) {
              var unread = Number(n.is_read || 0) === 0;
              return '<div style="padding:11px 14px;border-radius:11px;border:1px solid ' + (unread ? '#A5B4FC' : '#E2E8F0') + ';background:' + (unread ? '#EEF2FF' : '#F8FAFC') + ';display:flex;justify-content:space-between;align-items:center;gap:12px;">' +
                '<div><div style="font-size:12.5px;font-weight:800;color:#0F172A;">' + esc(n.title) + ' ' + (unread ? badge('NEW', '#4F46E5', '#FFFFFF') : '') + '</div><div style="font-size:12px;color:#334155;margin-top:2px;">' + esc(n.message) + '</div><div style="font-size:10.5px;color:#64748B;margin-top:3px;">' + esc(n.event_type) + ' &bull; ' + esc(String(n.created_at || '').slice(0, 19)) + '</div></div>' +
                (n.target_module ? '<button type="button" class="ds-saas-nav-btn" data-mod="' + esc(n.target_module) + '" style="padding:5px 10px;border-radius:7px;border:1px solid #CBD5E1;background:#fff;font-size:11px;font-weight:700;cursor:pointer;white-space:nowrap;">Open &rarr;</button>' : '') +
              '</div>';
            }).join('') : '<div style="padding:20px;text-align:center;color:#64748B;">No commercial SaaS alerts logged yet.</div>') +
          '</div>' +
        '</div>'
      );
    }

    if (activeModule === 'support') {
      var tks = (cache.support && cache.support.tickets) || [];
      return (
        '<div style="background:#FFFFFF;border:1px solid #E2E8F0;border-radius:16px;padding:18px;">' +
          '<h4 style="margin:0 0 12px;font-size:15px;font-weight:800;color:#0F172A;">Customer Support Tickets (' + tks.length + ')</h4>' +
          '<div style="display:grid;gap:10px;">' +
            (tks.length ? tks.map(function (t) {
              return '<div style="padding:14px;border:1px solid #E2E8F0;border-radius:12px;background:#F8FAFC;display:grid;gap:8px;">' +
                '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;"><strong>' + esc(t.subject) + ' <span style="font-weight:500;color:#64748B;">(' + esc(t.organizationName) + ' • ' + esc(t.user_email) + ')</span></strong>' + badge(t.status, t.status === 'resolved' ? '#ECFDF5' : '#FEF3C7', t.status === 'resolved' ? '#047857' : '#92400E') + '</div>' +
                '<div style="font-size:12.5px;color:#334155;">' + esc(t.message) + '</div>' +
                '<div style="display:flex;gap:8px;flex-wrap:wrap;"><input type="text" class="ds-tkt-reply" data-id="' + esc(t.id) + '" value="' + esc(t.admin_reply || '') + '" placeholder="Write admin resolution note..." style="flex:1;min-width:200px;padding:7px 10px;border:1px solid #CBD5E1;border-radius:8px;font-size:12px;"><button type="button" class="ds-tkt-save" data-id="' + esc(t.id) + '" style="padding:7px 12px;border-radius:8px;border:none;background:#4F46E5;color:#fff;font-size:11.5px;font-weight:700;cursor:pointer;">Save &amp; Resolve</button></div>' +
              '</div>';
            }).join('') : '<div style="padding:20px;text-align:center;color:#64748B;">No support tickets opened by Studio customers yet.</div>') +
          '</div>' +
        '</div>'
      );
    }

    var logs = (cache.audit && cache.audit.logs) || [];
    return (
      '<div style="background:#FFFFFF;border:1px solid #E2E8F0;border-radius:16px;padding:18px;">' +
        '<h4 style="margin:0 0 12px;font-size:15px;font-weight:800;color:#0F172A;">Commercial SaaS Security &amp; Audit Logs (' + logs.length + ')</h4>' +
        '<div style="max-height:460px;overflow-y:auto;border:1px solid #E2E8F0;border-radius:10px;">' +
          (logs.length ? logs.map(function (l) {
            return '<div style="padding:9px 12px;border-bottom:1px solid #F1F5F9;font-size:12px;"><div style="display:flex;justify-content:space-between;"><strong style="color:#4F46E5;">' + esc(l.event_type) + '</strong><span style="color:#64748B;">' + esc(String(l.created_at || '').slice(0, 19)) + '</span></div><div style="color:#475569;margin-top:2px;">Org: ' + esc(l.organization_id) + ' &bull; Target: ' + esc(l.target) + ' &bull; Status: ' + esc(l.status) + ' &bull; IP: ' + esc(l.ip || '—') + '</div></div>';
          }).join('') : '<div style="padding:20px;text-align:center;color:#64748B;">No commercial SaaS audit logs recorded yet.</td>') +
        '</div>' +
      '</div>'
    );
  }

  function renderOrgInspector(d) {
    var o = d.organization || {};
    var s = d.subscription || {};
    return (
      '<div style="background:#F8FAFC;border:2px solid #4F46E5;border-radius:16px;padding:18px;display:grid;gap:10px;">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;"><h4 style="margin:0;font-size:15px;font-weight:800;color:#0F172A;">Customer Profile: ' + esc(o.name) + '</h4><button type="button" id="dsCloseOrgDetail" style="padding:5px 10px;border-radius:7px;border:1px solid #CBD5E1;background:#fff;font-size:11px;cursor:pointer;">Close</button></div>' +
        '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:10px;font-size:12px;">' +
          '<div style="background:#fff;padding:10px;border-radius:10px;border:1px solid #E2E8F0;"><strong>Subscription</strong><div>Plan: ' + esc(s.plan_id || o.plan_id) + ' (' + esc(s.status || 'trialing') + ')</div><div>Mode: ' + esc(s.mode || 'sandbox') + '</div></div>' +
          '<div style="background:#fff;padding:10px;border-radius:10px;border:1px solid #E2E8F0;"><strong>Assistants &amp; Domains</strong><div>Assistants: ' + esc((d.assistants || []).length) + '</div><div>Verified Domains: ' + esc((d.domains || []).filter(function (x) { return Number(x.verified) === 1; }).length) + '</div></div>' +
          '<div style="background:#fff;padding:10px;border-radius:10px;border:1px solid #E2E8F0;"><strong>Invoices &amp; Usage</strong><div>Invoices: ' + esc((d.invoices || []).length) + '</div><div>Messages Used: ' + esc((d.usageMonth && d.usageMonth.messages) || 0) + '</div></div>' +
        '</div>' +
      '</div>'
    );
  }

  function render() {
    if (!hostEl) return;
    var filterFormHtml =
      '<div class="dn-nsa-card" style="background:#FFFFFF;border:1px solid #E2E8F0;border-radius:12px;padding:12px 16px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">' +
        (embeddedMode ? '<div style="font-size:12px;color:#64748B;">Route: <code>/super-admin/nova-saas/' + esc(activeModule) + '</code> &bull; Live SQLite Ledger</div>' : '<div><h3 style="margin:0;font-size:17px;font-weight:900;color:#0F172A;">' + esc((MODULES.find(function (x) { return x.id === activeModule; }) || MODULES[0]).label) + '</h3><div style="font-size:11.5px;color:#64748B;">Route: <code>/super-admin/nova-saas/' + esc(activeModule) + '</code> &bull; Live SQLite Commercial Ledger</div></div>') +
        '<form id="dsSaasFilterForm" style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">' +
          '<input type="date" id="dsSaasFrom" value="' + esc(dateFilters.from) + '" title="From date" style="padding:6px 8px;border:1px solid #CBD5E1;border-radius:8px;font-size:11.5px;">' +
          '<input type="date" id="dsSaasTo" value="' + esc(dateFilters.to) + '" title="To date" style="padding:6px 8px;border:1px solid #CBD5E1;border-radius:8px;font-size:11.5px;">' +
          '<input type="search" id="dsSaasQ" value="' + esc(dateFilters.q) + '" placeholder="Search org, email, ID..." style="padding:6px 10px;border:1px solid #CBD5E1;border-radius:8px;font-size:11.5px;min-width:160px;">' +
          '<button type="submit" style="padding:7px 12px;border-radius:8px;border:none;background:#5145E5;color:#fff;font-size:11.5px;font-weight:700;cursor:pointer;">Apply</button>' +
        '</form>' +
      '</div>';

    var noticeHtml = (noticeBanner ? '<div style="padding:10px 14px;border-radius:11px;font-size:12px;font-weight:700;background:' + (noticeBanner.ok ? '#ECFDF5;border:1px solid #6EE7B7;color:#065F46' : '#FEF2F2;border:1px solid #FCA5A5;color:#991B1B') + ';">' + esc(noticeBanner.text) + '</div>' : '');

    if (embeddedMode) {
      hostEl.innerHTML =
        '<div class="dn-nsa-shell" style="font-family:Inter,system-ui,-apple-system,sans-serif;display:grid;gap:14px;">' +
          filterFormHtml +
          noticeHtml +
          renderBody() +
        '</div>';
    } else {
      hostEl.innerHTML =
        '<div class="dn-nsa-shell" style="font-family:Inter,system-ui,-apple-system,sans-serif;color:#0F172A;display:grid;grid-template-columns:230px minmax(0,1fr);gap:16px;align-items:start;">' +
          '<aside class="dn-nsa-sidebar" style="background:#101624;color:#E2E8F0;border-radius:12px;padding:12px;display:grid;gap:4px;">' +
            '<div style="padding:8px 10px;margin-bottom:4px;border-bottom:1px solid rgba(255,255,255,0.1);"><div style="font-size:12px;font-weight:900;color:#fff;">AI SaaS Management</div><div style="font-size:10px;color:#94A3B8;">NOVA AI Commercial Admin</div></div>' +
            MODULES.map(function (m) {
              var act = m.id === activeModule;
              return '<button type="button" class="ds-saas-nav-btn" data-mod="' + esc(m.id) + '" style="text-align:left;padding:8px 11px;border-radius:9px;border:none;font-size:12px;font-weight:' + (act ? '800' : '600') + ';background:' + (act ? '#5145E5' : 'transparent') + ';color:' + (act ? '#FFFFFF' : '#CBD5E1') + ';cursor:pointer;">' + esc(m.label) + '</button>';
            }).join('') +
          '</aside>' +
          '<section class="dn-nsa-main" style="min-width:0;display:grid;gap:12px;">' +
            filterFormHtml +
            noticeHtml +
            renderBody() +
          '</section>' +
        '</div>';
    }

    wireEvents();
  }

  function wireEvents() {
    if (!hostEl) return;
    hostEl.querySelectorAll('.ds-saas-nav-btn').forEach(function (btn) {
      btn.onclick = async function () {
        var mod = btn.getAttribute('data-mod');
        if (!mod) return;
        activeModule = mod;
        activeOrgDetail = null;
        noticeBanner = null;
        if (hostEl) hostEl.dataset.saasMounted = mod;
        render();
        if (onModuleCallback) onModuleCallback(mod);
        await loadModuleData(mod);
        render();
      };
    });

    var fForm = doc.getElementById('dsSaasFilterForm');
    if (fForm) {
      fForm.onsubmit = async function (e) {
        e.preventDefault();
        dateFilters.from = (doc.getElementById('dsSaasFrom') || {}).value || '';
        dateFilters.to = (doc.getElementById('dsSaasTo') || {}).value || '';
        dateFilters.q = (doc.getElementById('dsSaasQ') || {}).value || '';
        await loadModuleData(activeModule);
        render();
      };
    }

    var clrSub = doc.getElementById('dsClearSubFilter');
    if (clrSub) {
      clrSub.onclick = function () { activeFilter = ''; render(); };
    }

    hostEl.querySelectorAll('.ds-saas-csv-btn').forEach(function (b) {
      b.onclick = function () { downloadCsv(b.getAttribute('data-csv') || 'invoices'); };
    });

    hostEl.querySelectorAll('.ds-cust-inspect').forEach(function (b) {
      b.onclick = async function () {
        activeOrgDetail = await saGet('sa_customer_detail', 'organizationId=' + encodeURIComponent(b.getAttribute('data-org')));
        render();
      };
    });
    var clOrg = doc.getElementById('dsCloseOrgDetail');
    if (clOrg) clOrg.onclick = function () { activeOrgDetail = null; render(); };

    hostEl.querySelectorAll('.ds-cust-susp').forEach(function (b) {
      b.onclick = async function () {
        await saPost('sa_suspend_org', { organizationId: b.getAttribute('data-org'), suspend: b.getAttribute('data-susp') === '1' });
        noticeBanner = { ok: true, text: 'Customer organization status updated.' };
        await loadModuleData('customers');
        render();
      };
    });

    hostEl.querySelectorAll('.ds-sub-extend').forEach(function (b) {
      b.onclick = async function () {
        await saPost('sa_subscription_update', { organizationId: b.getAttribute('data-org'), extendDays: 30, status: 'active' });
        noticeBanner = { ok: true, text: 'Extended subscription period by 30 days.' };
        await loadModuleData('subscriptions');
        render();
      };
    });

    hostEl.querySelectorAll('.ds-sub-cancel').forEach(function (b) {
      b.onclick = async function () {
        await saPost('sa_subscription_update', { organizationId: b.getAttribute('data-org'), status: 'canceled' });
        noticeBanner = { ok: true, text: 'Subscription marked canceled.' };
        await loadModuleData('subscriptions');
        render();
      };
    });

    hostEl.querySelectorAll('.ds-inv-refund').forEach(function (b) {
      b.onclick = async function () {
        await saPost('sa_invoice_refund', { invoiceId: b.getAttribute('data-id') });
        noticeBanner = { ok: true, text: 'Invoice marked refunded and transaction logged.' };
        await loadModuleData(activeModule);
        render();
      };
    });

    var killBtn = doc.getElementById('dsSaasKillBtn');
    if (killBtn) {
      killBtn.onclick = async function () {
        await saPost('sa_kill_switch', { globalKillSwitch: killBtn.getAttribute('data-killed') !== '1' });
        noticeBanner = { ok: true, text: 'Updated global commercial SaaS kill switch.' };
        cache.overview = await saGet('sa_commercial_overview');
        render();
      };
    }

    var expForm = doc.getElementById('dsExpForm');
    if (expForm) {
      expForm.onsubmit = async function (e) {
        e.preventDefault();
        await saPost('sa_expense_add', {
          title: (doc.getElementById('expTitle') || {}).value,
          category: (doc.getElementById('expCat') || {}).value,
          amountUsd: Number((doc.getElementById('expAmt') || {}).value || 0),
          notes: (doc.getElementById('expNotes') || {}).value
        });
        noticeBanner = { ok: true, text: 'Operating expense recorded and Gross Contribution updated.' };
        await loadModuleData('usage-costs');
        render();
      };
    }

    hostEl.querySelectorAll('.ds-exp-del').forEach(function (b) {
      b.onclick = async function () {
        await saPost('sa_expense_delete', { expenseId: b.getAttribute('data-id') });
        await loadModuleData('usage-costs');
        render();
      };
    });

    var savePlansBtn = doc.getElementById('dsSaasSavePlansBtn');
    if (savePlansBtn) {
      savePlansBtn.onclick = async function () {
        var upd = {};
        hostEl.querySelectorAll('.ds-p-usd').forEach(function (inp) {
          var pid = inp.getAttribute('data-plan');
          upd[pid] = upd[pid] || {};
          upd[pid].priceUsd = Number(inp.value || 0);
        });
        hostEl.querySelectorAll('.ds-p-msgs').forEach(function (inp) {
          var pid = inp.getAttribute('data-plan');
          upd[pid].monthlyMessages = Number(inp.value || 50);
        });
        hostEl.querySelectorAll('.ds-p-bots').forEach(function (inp) {
          var pid = inp.getAttribute('data-plan');
          upd[pid].maxAssistants = Number(inp.value || 1);
        });
        hostEl.querySelectorAll('.ds-p-pages').forEach(function (inp) {
          var pid = inp.getAttribute('data-plan');
          upd[pid].maxCrawlPages = Number(inp.value || 10);
        });
        await saPost('sa_plans_save', { plans: upd });
        noticeBanner = { ok: true, text: 'Commercial SaaS tier limits & proposed rates saved cleanly.' };
        cache.overview = await saGet('sa_commercial_overview');
        render();
      };
    }

    hostEl.querySelectorAll('.ds-mpc-act').forEach(function (b) {
      b.onclick = async function () {
        await saPost('sa_manual_payment_verify', { claimId: b.getAttribute('data-id'), decision: b.getAttribute('data-dec') });
        noticeBanner = { ok: true, text: 'Manual payment claim processed and logged.' };
        await loadModuleData('manual-payments');
        render();
      };
    });

    var allReadBtn = doc.getElementById('dsSaasNotifsAllRead');
    if (allReadBtn) {
      allReadBtn.onclick = async function () {
        await saPost('sa_notifications_read', { all: true });
        await loadModuleData('notifications');
        render();
      };
    }

    hostEl.querySelectorAll('.ds-tkt-save').forEach(function (b) {
      b.onclick = async function () {
        var id = b.getAttribute('data-id');
        var inp = hostEl.querySelector('.ds-tkt-reply[data-id="' + id + '"]');
        await saPost('sa_support_update', { ticketId: id, status: 'resolved', adminReply: inp ? inp.value : '' });
        noticeBanner = { ok: true, text: 'Support ticket resolved.' };
        await loadModuleData('support');
        render();
      };
    });
  }

  // Live Notification Bell widget inside Super Admin Header Bar
  function updateBellBadges(unread, list) {
    var bellRoot = doc.getElementById('dn-sa-bell-mount');
    if (!bellRoot) return;
    var prevPop = doc.getElementById('dsSaasBellPop');
    var wasOpen = Boolean(prevPop && prevPop.style.display !== 'none');
    var prevLeft = prevPop ? prevPop.style.left : '';
    var prevRight = prevPop ? prevPop.style.right : '';
    var cnt = Number(unread || 0);
    bellRoot.innerHTML =
      '<div style="position:relative;display:inline-block;">' +
        '<button type="button" id="dsSaasBellBtn" title="Commercial SaaS Notifications" style="position:relative;padding:6px 11px;border-radius:10px;border:1px solid rgba(99,102,241,0.35);background:#EEF2FF;color:#4338CA;font-size:11.5px;font-weight:800;cursor:pointer;display:flex;align-items:center;gap:5px;">' +
          '<span>&#128276; SaaS Alerts</span>' +
          (cnt > 0 ? '<span id="dsSaasBellCount" style="background:#DC2626;color:#fff;border-radius:999px;padding:1px 6px;font-size:10px;font-weight:900;">' + cnt + '</span>' : '<span id="dsSaasBellCount" style="background:#CBD5E1;color:#334155;border-radius:999px;padding:1px 6px;font-size:10px;font-weight:800;">0</span>') +
        '</button>' +
        '<div id="dsSaasBellPop" style="display:' + (wasOpen ? 'block' : 'none') + ';position:absolute;' + (prevLeft ? 'left:' + prevLeft + ';' : '') + 'right:' + (prevRight || '0') + ';top:115%;width:330px;max-height:360px;overflow-y:auto;background:#fff;border:1px solid #CBD5E1;border-radius:14px;box-shadow:0 20px 45px rgba(15,23,42,.18);padding:10px;z-index:999;">' +
          '<div style="display:flex;justify-content:space-between;align-items:center;padding:4px 6px 8px;border-bottom:1px solid #E2E8F0;font-size:12px;font-weight:800;"><span>SaaS Events (' + cnt + ' unread)</span><button type="button" id="dsSaasBellOpenAll" style="border:none;background:none;color:#4F46E5;font-size:11px;font-weight:800;cursor:pointer;">Open All &rarr;</button></div>' +
          (Array.isArray(list) && list.length ? list.slice(0, 8).map(function (n) {
            return '<div style="padding:8px 6px;border-bottom:1px solid #F1F5F9;font-size:11.5px;"><strong style="color:#0F172A;">' + esc(n.title) + '</strong><div style="color:#475569;">' + esc(n.message) + '</div></div>';
          }).join('') : '<div style="padding:16px;text-align:center;font-size:11.5px;color:#64748B;">No unread commercial SaaS alerts.</div>') +
        '</div>' +
      '</div>';
    var btn = doc.getElementById('dsSaasBellBtn');
    var pop = doc.getElementById('dsSaasBellPop');
    var openAll = doc.getElementById('dsSaasBellOpenAll');
    if (btn && pop) {
      btn.onclick = function (e) {
        e.stopPropagation();
        var opening = pop.style.display === 'none';
        if (opening) {
          var rect = btn.getBoundingClientRect();
          if (rect.left < 360) { pop.style.left = '0'; pop.style.right = 'auto'; }
          else { pop.style.left = 'auto'; pop.style.right = '0'; }
          pop.style.display = 'block';
        } else {
          pop.style.display = 'none';
        }
      };
    }
    if (openAll) {
      openAll.onclick = function () {
        if (pop) pop.style.display = 'none';
        global.dispatchEvent(new CustomEvent('dn-saas-navigate', { detail: { subpage: 'notifications' } }));
      };
    }
  }

  async function refreshBell() {
    try {
      var u = JSON.parse(localStorage.getItem('digitalsnova_auth_user') || 'null');
      if (!u || String(u.role || '').toUpperCase() !== 'SUPER_ADMIN') return;
      if (!doc.getElementById('dn-sa-bell-mount')) return;
      var d = await saGet('sa_notifications_list');
      updateBellBadges(d.unreadCount || 0, d.notifications || []);
    } catch (_) {}
  }

  global.dsRefreshSaasBell = refreshBell;

  global.dsMountNovaSaasSuperAdmin = async function (el, subModule, onNav, opts) {
    if (!el) return;
    var options = (opts && typeof opts === 'object') ? opts : {};
    var nextMod = (subModule && MODULES.some(function (m) { return m.id === subModule; })) ? subModule : (activeModule || 'overview');
    var nextFilter = options.filter !== undefined ? String(options.filter || '') : '';
    var nextEmbedded = Boolean(options.embedded);
    var same = hostEl === el && activeModule === nextMod && activeFilter === nextFilter && embeddedMode === nextEmbedded && el.dataset.saasMounted === nextMod;
    hostEl = el;
    activeModule = nextMod;
    activeFilter = nextFilter;
    embeddedMode = nextEmbedded;
    onModuleCallback = typeof onNav === 'function' ? onNav : null;
    if (same) return;
    el.dataset.saasMounted = nextMod;
    try {
      render();
      refreshBell();
      await loadModuleData(activeModule);
      render();
    } catch (err) {
      if (err && (err.status === 401 || err.status === 403)) {
        renderSaasAuthGate(hostEl);
        return;
      }
      noticeBanner = { ok: false, text: (err && err.message) || 'Failed to load commercial data.' };
      render();
    }
  };

  doc.addEventListener('click', function (ev) {
    var pop = doc.getElementById('dsSaasBellPop');
    var root = doc.getElementById('dn-sa-bell-mount');
    if (pop && pop.style.display !== 'none' && root && !root.contains(ev.target)) {
      pop.style.display = 'none';
    }
  });

  setInterval(refreshBell, 25000);
  global.addEventListener('dn-nova-auth-changed', function () { setTimeout(refreshBell, 400); });
  if (doc.readyState !== 'loading') setTimeout(refreshBell, 800);
  else doc.addEventListener('DOMContentLoaded', function () { setTimeout(refreshBell, 800); });
})(window, document);
