(function () {
    'use strict';
    const qs = new URLSearchParams(location.search);
    const API_BASE = window.NOVA_SAAS_API_BASE || qs.get('apiBase') || '../../api/nova-saas.php';
    const STORAGE_TOKEN_KEY = 'nova_saas_studio_token';

    const state = {
        token: localStorage.getItem(STORAGE_TOKEN_KEY) || '',
        me: null,
        assistants: [],
        activeAssistantId: localStorage.getItem('nova_saas_active_asst') || '',
        activeDetail: null,
        pgToken: '',
        pgConvId: ''
    };

    const $ = id => document.getElementById(id);

    function toast(msg) {
        const el = $('studio-toast');
        el.textContent = msg;
        el.hidden = false;
        clearTimeout(el._t);
        el._t = setTimeout(() => { el.hidden = true; }, 3400);
    }

    async function api(action, opts = {}) {
        const isGet = !opts.method || opts.method === 'GET';
        const url = `${API_BASE}?action=${encodeURIComponent(action)}${opts.qs ? '&' + opts.qs : ''}`;
        const headers = { ...(opts.headers || {}) };
        if (state.token) headers['Authorization'] = `Bearer ${state.token}`;
        if (!isGet && !headers['Content-Type']) headers['Content-Type'] = 'application/json';
        const res = await fetch(url, {
            method: opts.method || 'GET',
            headers,
            body: isGet ? undefined : JSON.stringify(opts.body || {})
        });
        const data = await res.json().catch(() => ({ ok: false, error: 'Invalid response' }));
        if (res.status === 401 && !opts.noLogout) {
            localStorage.removeItem(STORAGE_TOKEN_KEY);
            state.token = '';
            showAuth();
        }
        return data;
    }

    function showAuth() {
        $('studio-auth-view').hidden = false;
        $('studio-app-view').hidden = true;
    }

    function showApp() {
        $('studio-auth-view').hidden = true;
        $('studio-app-view').hidden = false;
    }

    function switchSection(sec) {
        document.querySelectorAll('.st-nav-item').forEach(b => b.classList.toggle('active', b.dataset.section === sec));
        document.querySelectorAll('.st-panel').forEach(p => p.classList.toggle('active', p.dataset.panel === sec));
        $('st-sidebar').classList.remove('open');
        if (sec === 'conversations') loadConversations();
        if (sec === 'leads') loadLeads();
        if (sec === 'analytics') loadAnalytics();
        if (sec === 'billing' || sec === 'usage') loadBillingAndUsage();
        if (sec === 'appearance') refreshPreviewIframe();
    }

    document.querySelectorAll('[data-auth-tab]').forEach(btn => {
        btn.addEventListener('click', () => {
            const tab = btn.dataset.authTab;
            document.querySelectorAll('[data-auth-tab]').forEach(b => b.classList.toggle('active', b === btn));
            $('auth-register-form').hidden = tab !== 'register';
            $('auth-login-form').hidden = tab !== 'login';
            $('auth-error').hidden = true;
        });
    });

    $('auth-register-form').addEventListener('submit', async (e) => {
        e.preventDefault();
        $('auth-error').hidden = true;
        const r = await api('register', {
            method: 'POST', noLogout: true,
            body: {
                name: $('reg-name').value.trim(),
                companyName: $('reg-company').value.trim(),
                websiteUrl: $('reg-website').value.trim(),
                email: $('reg-email').value.trim(),
                password: $('reg-password').value
            }
        });
        if (!r.ok) { $('auth-error').textContent = r.error || 'Registration failed'; $('auth-error').hidden = false; return; }
        state.token = r.token;
        localStorage.setItem(STORAGE_TOKEN_KEY, r.token);
        await bootstrapStudio();
    });

    $('auth-login-form').addEventListener('submit', async (e) => {
        e.preventDefault();
        $('auth-error').hidden = true;
        const r = await api('login', {
            method: 'POST', noLogout: true,
            body: { identifier: $('login-email').value.trim(), password: $('login-password').value }
        });
        if (!r.ok) { $('auth-error').textContent = r.error || 'Login failed'; $('auth-error').hidden = false; return; }
        state.token = r.token;
        localStorage.setItem(STORAGE_TOKEN_KEY, r.token);
        await bootstrapStudio();
    });

    const inviteTokParam = qs.get('invite') || '';
    const supportTokParam = qs.get('supportToken') || '';
    if (supportTokParam) {
        state.token = supportTokParam;
    }

    $('auth-invite-form')?.addEventListener('submit', async (e) => {
        e.preventDefault();
        $('auth-error').hidden = true;
        const r = await api('account_invite_accept', {
            method: 'POST', noLogout: true,
            body: { token: inviteTokParam, name: $('inv-name').value.trim(), password: $('inv-password').value }
        });
        if (!r.ok) { $('auth-error').textContent = r.error || 'Could not claim invitation'; $('auth-error').hidden = false; return; }
        state.token = r.token;
        localStorage.setItem(STORAGE_TOKEN_KEY, r.token);
        history.replaceState({}, '', location.pathname);
        await bootstrapStudio();
    });

    $('force-pw-form')?.addEventListener('submit', async (e) => {
        e.preventDefault();
        const r = await api('account_change_password', { method: 'POST', body: { newPassword: $('force-new-pw').value } });
        if (!r.ok) return toast(r.error || 'Could not update password');
        state.token = r.token;
        localStorage.setItem(STORAGE_TOKEN_KEY, r.token);
        $('studio-force-pw-box').hidden = true;
        toast('Password updated cleanly!');
    });

    $('btn-exit-support')?.addEventListener('click', () => {
        state.token = localStorage.getItem(STORAGE_TOKEN_KEY) || '';
        history.replaceState({}, '', '/super-admin/platform/support-access');
        location.href = '/portal/';
    });

    $('st-logout-btn').addEventListener('click', () => {
        localStorage.removeItem(STORAGE_TOKEN_KEY);
        state.token = '';
        showAuth();
    });
    $('st-sb-open').addEventListener('click', () => $('st-sidebar').classList.add('open'));
    $('st-sb-close').addEventListener('click', () => $('st-sidebar').classList.remove('open'));
    $('st-adv-toggle')?.addEventListener('click', () => $('st-adv-group')?.classList.toggle('open'));
    document.querySelectorAll('.st-nav-item').forEach(b => b.addEventListener('click', () => switchSection(b.dataset.section)));
    document.querySelectorAll('[data-goto]').forEach(b => b.addEventListener('click', () => switchSection(b.dataset.goto)));

    let selectedInstallPlatform = '';

    function renderOverview() {
        const sub = state.me?.subscription || {};
        const usage = state.me?.usage || {};
        const d = state.activeDetail;
        const a = d?.assistant;
        const r = d?.readiness;
        $('sb-org-name').textContent = state.me?.organization?.name || 'Workspace';
        $('sb-plan-pill').textContent = (sub.plan_id || 'trial').toUpperCase();
        $('top-quota-pill').textContent = `${usage.messages || 0} / ${sub.msg_limit || 50} msgs`;

        const crawled = r ? r.pagesCrawled : (d?.sources || []).length;
        const docsCnt = r ? r.documentsCount : (d?.documents || []).length;
        const prodsCnt = r ? r.productsCount : (d?.structuredProducts || []).length;

        $('overview-kpis').innerHTML = `
            <div class="st-kpi"><div class="st-kpi-label">Assistants Active</div><div class="st-kpi-val">${state.assistants.length} / ${sub.bot_limit || 1}</div></div>
            <div class="st-kpi"><div class="st-kpi-label">Pages Crawled</div><div class="st-kpi-val">${crawled}</div></div>
            <div class="st-kpi"><div class="st-kpi-label">Products / Services Discovered</div><div class="st-kpi-val">${prodsCnt}</div></div>
            <div class="st-kpi"><div class="st-kpi-label">Knowledge Docs &amp; Usage</div><div class="st-kpi-val">${docsCnt} <small style="font-size:13px;font-weight:600;color:#64748B;">(${usage.messages || 0} msgs)</small></div></div>
        `;

        if ($('quick-site-url') && a?.website_url) {
            $('quick-site-url').value = a.website_url;
        }
        if ($('quick-asst-name') && a?.name) {
            $('quick-asst-name').value = a.name;
        }
        if ($('btn-one-click-setup')) {
            $('btn-one-click-setup').textContent = state.activeAssistantId ? 'Run Website Research' : 'Create My AI Assistant';
        }

        // Strict backend-verified 3-stage readiness & primary next action (never fake completion on 0 docs/pages!)
        const stages = r?.stages || [
            { key: 'researched', title: '1. Business Researched', done: false, detail: 'Waiting for website research' },
            { key: 'trained', title: '2. AI Trained & Validated', done: false, detail: 'Not enough indexed knowledge' },
            { key: 'live', title: '3. Live on Website', done: false, detail: 'Not installed yet' }
        ];
        if ($('ov-stages-grid')) {
            $('ov-stages-grid').innerHTML = stages.map(st => `
                <div class="st-stage-card ${st.done ? 'done' : ''}">
                    <strong>${st.done ? '✓ ' : ''}${st.title}</strong>
                    <div class="st-muted" style="margin:4px 0 0;">${st.detail}</div>
                </div>
            `).join('');
        }
        if ($('ov-ready-badge')) {
            $('ov-ready-badge').textContent = r?.readyLive ? 'Live on Website' : (r?.readyForInstall ? 'Ready to Install' : 'Research Needed');
            $('ov-ready-badge').className = `st-badge ${r?.readyLive || r?.readyForInstall ? 'st-badge-ok' : 'st-badge-warn'}`;
        }
        if ($('ov-validation-tests') && r?.validationTests) {
            const tests = Object.values(r.validationTests);
            $('ov-validation-tests').innerHTML = tests.map(t => `<span class="st-step-chip ${t.passed ? 'done' : ''}">${t.passed ? '✓' : '○'} ${t.label} (${t.hits})</span>`).join('');
        }
        if ($('ov-issues-box')) {
            const iss = r?.issues || [];
            $('ov-issues-box').hidden = iss.length === 0;
            $('ov-issues-box').innerHTML = iss.map(i => `• ${String(i).replace(/</g, '&lt;')}`).join('<br>');
        }
        if ($('ov-next-title') && r?.primaryNextAction) {
            $('ov-next-title').textContent = r.primaryNextAction.label;
            $('ov-next-sub').textContent = r.readyLive
                ? 'Your branded AI robot is live and verified on your website.'
                : (r.readyForInstall ? 'Business knowledge validated. Select your website platform and install.' : (a?.website_url ? `Click "Run Website Research" to automatically scan ${a.website_url}, discover products/policies & train your assistant.` : 'Enter your website URL below to automatically research and train your AI.'));
            $('ov-next-btn').textContent = r.primaryNextAction.label;
            $('ov-next-btn').onclick = () => {
                if (r.primaryNextAction.id === 'run_research') {
                    runOverviewResearch();
                } else if (r.primaryNextAction.id === 'create') {
                    $('quick-site-url')?.focus();
                } else {
                    switchSection(r.primaryNextAction.section || 'installation');
                }
            };
        }

        // Honest technical 12-step diagnostics (capped strictly when 0 pages & 0 docs)
        const realDone = (crawled === 0 && docsCnt === 0) ? (a ? 2 : 1) : Math.min(12, Number(a?.onboarding_step || 2));
        $('ov-progress-fill').style.width = `${Math.min(100, Math.round((realDone / 12) * 100))}%`;
        const labels = ['Account', 'URL Added', 'Domain Verified', 'Site Crawled', 'Industry Mapped', 'KB Built', 'Behavior Set', 'Theme Styled', 'Playground Tested', 'Plan Chosen', 'Embed Generated', 'Live Active'];
        $('ov-step-summary').innerHTML = labels.map((lbl, idx) => `<span class="st-step-chip ${idx + 1 <= realDone ? 'done' : ''}">${idx + 1}. ${lbl}</span>`).join('');
    }

    function renderAssistantControls() {
        const sel = $('active-assistant-select');
        sel.innerHTML = state.assistants.length
            ? state.assistants.map(a => `<option value="${a.id}">${a.name} (${a.primary_domain || 'No Domain'})</option>`).join('')
            : '<option value="">No assistant yet</option>';
        if (state.activeAssistantId) sel.value = state.activeAssistantId;

        $('assistants-grid').innerHTML = state.assistants.map(a => `
            <div class="st-card">
                <div class="st-panel-head" style="margin-bottom:8px;">
                    <h3>${a.name}</h3>
                    <span class="st-badge ${a.status === 'active' ? 'st-badge-ok' : ''}">${a.status}</span>
                </div>
                <p class="st-muted">Domain: <strong>${a.primary_domain || 'Not configured'}</strong> &bull; Widget ID: <code>${a.widget_id}</code></p>
                <div class="st-row">
                    <button type="button" class="st-btn st-btn-primary st-btn-sm" data-select-asst="${a.id}">Manage Assistant</button>
                    <button type="button" class="st-btn st-btn-ghost st-btn-sm" data-goto-install="${a.id}">Get Embed</button>
                </div>
            </div>
        `).join('') || '<div class="st-card"><p class="st-muted">Create your first AI assistant in Guided Setup.</p></div>';

        document.querySelectorAll('[data-select-asst]').forEach(b => b.addEventListener('click', async () => {
            await loadAssistantDetail(b.dataset.selectAsst);
            switchSection('onboarding');
        }));
        document.querySelectorAll('[data-goto-install]').forEach(b => b.addEventListener('click', async () => {
            await loadAssistantDetail(b.dataset.gotoInstall);
            switchSection('installation');
        }));
    }

    function hydrateDetailForms() {
        const d = state.activeDetail;
        if (!d || !d.assistant) return;
        const a = d.assistant;
        $('asst-status-badge').textContent = (a.status || 'sandbox').toUpperCase();
        $('asst-status-badge').className = `st-badge ${a.status === 'active' ? 'st-badge-ok' : ''}`;
        $('asst-domain-badge').textContent = Number(a.domain_verified) === 1 ? `Verified: ${a.primary_domain}` : 'Domain Unverified';
        $('asst-domain-badge').className = `st-badge ${Number(a.domain_verified) === 1 ? 'st-badge-ok' : 'st-badge-warn'}`;

        $('wiz-name').value = a.name || '';
        $('wiz-url').value = a.website_url || '';

        const prof = JSON.parse(a.business_profile_json || '{}');
        $('prof-biz-name').value = prof.businessName || a.name || '';
        $('prof-industry').value = prof.industry || '';
        $('prof-emails').value = (prof.publicEmails || []).join(', ');
        $('prof-phones').value = (prof.publicPhones || []).join(', ');

        const cfg = d.configuration || {};
        const theme = JSON.parse(cfg.theme_json || '{}');
        const beh = JSON.parse(cfg.behavior_json || '{}');
        $('app-primary').value = theme.primaryColor || '#5B46F6';
        $('app-secondary').value = theme.secondaryColor || '#14B8A6';
        if ($('app-robot-body')) $('app-robot-body').value = theme.robotBodyColor || '#FFFFFF';
        if ($('app-robot-visor')) $('app-robot-visor').value = theme.visorColor || '#0B1328';
        if ($('app-robot-eye')) $('app-robot-eye').value = theme.eyeGlowColor || '#60A5FA';
        if ($('app-robot-glow')) $('app-robot-glow').value = theme.accentGlowColor || theme.primaryColor || '#5B46F6';
        if ($('app-header-theme')) $('app-header-theme').value = theme.headerTheme || 'gradient';
        if ($('app-font')) $('app-font').value = theme.fontFamily || 'Plus Jakarta Sans';
        if ($('app-animations')) $('app-animations').checked = theme.animationEnabled !== false;
        $('app-surface').value = theme.surfaceTheme || 'light';
        $('app-avatar').value = theme.avatarMode || 'nova_robot';
        $('app-logo-url').value = theme.customLogoUrl || '';
        $('app-position').value = theme.position || 'right';
        $('app-size').value = theme.sizePreset || 'medium';
        const pxMap = { small: 68, medium: 87, large: 108 };
        const curPx = Number(theme.robotSizePx) >= 48 ? Number(theme.robotSizePx) : (pxMap[theme.sizePreset] || 87);
        if ($('app-robot-size-px')) $('app-robot-size-px').value = String(curPx);
        if ($('app-size-px-val')) $('app-size-px-val').textContent = String(curPx);
        if ($('app-bottom-offset')) $('app-bottom-offset').value = String(theme.bottomOffset ?? 20);
        if ($('app-side-offset')) $('app-side-offset').value = String(theme.sideOffset ?? 20);
        if ($('app-show-greeting')) $('app-show-greeting').checked = theme.showLauncherGreeting === true;
        $('app-greeting').value = theme.launcherGreeting || 'Hi! Questions? Ask our AI assistant.';
        $('app-branding').checked = theme.showBrandingBadge !== false;
        if ($('studio-preview-domain')) $('studio-preview-domain').textContent = a.primary_domain || a.website_url || 'yourwebsite.com';
        renderStandalonePreview();

        $('beh-name').value = beh.assistantName || a.name || '';
        $('beh-industry').value = beh.industryTemplate || 'general';
        $('beh-welcome').value = beh.welcomeMessage || '';
        $('beh-chips').value = (beh.suggestedQuestions || []).join('\n');
        $('beh-handoff-email').value = beh.handoffEmail || '';
        $('beh-handoff-notice').value = beh.handoffNotice || '';
        $('beh-leads').checked = beh.enableLeadCapture !== false;
        $('beh-handoff').checked = beh.enableHumanHandoff !== false;
        $('train-instructions').value = cfg.system_instructions || '';

        // Sources & KB tables
        $('sources-table-wrap').innerHTML = (d.sources || []).length
            ? `<table class="st-table"><thead><tr><th>Page Title</th><th>URL</th><th>Status</th><th>Last Crawled</th></tr></thead><tbody>${d.sources.map(s => `<tr><td>${s.page_title}</td><td>${s.canonical_url}</td><td><span class="st-badge">${s.status}</span></td><td>${(s.last_crawled_at || '').slice(0, 16)}</td></tr>`).join('')}</tbody></table>`
            : '<p class="st-muted">No pages crawled yet.</p>';

        if ($('kb-discovered-summary')) {
            const prodsCnt = (d.structuredProducts || []).length;
            const srcCnt = (d.sources || []).length;
            const docsCnt = (d.documents || []).length;
            const esc = (s) => String(s || '').replace(/</g, '&lt;');
            if ($('kb-profile-badge')) {
                $('kb-profile-badge').textContent = (srcCnt > 0 || prodsCnt > 0 || docsCnt > 0) ? `${prof.platform || 'Web'} • ${prodsCnt} Items` : 'Not Researched';
                $('kb-profile-badge').className = `st-badge ${(srcCnt > 0 || prodsCnt > 0 || docsCnt > 0) ? 'st-badge-ok' : 'st-badge-warn'}`;
            }
            $('kb-discovered-summary').innerHTML = (srcCnt > 0 || prodsCnt > 0 || docsCnt > 0)
                ? `<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:10px;color:#0F172A;">
                    <div><small class="st-muted">Business Name</small><br><strong>${esc(prof.businessName || a.name)}</strong></div>
                    <div><small class="st-muted">Platform &amp; Industry</small><br><strong>${esc(prof.platform || 'Web')} &bull; ${esc(prof.industry || 'General')}</strong></div>
                    <div><small class="st-muted">Discovered Coverage</small><br><strong>${srcCnt} Page(s) &bull; ${prodsCnt} Item(s) &bull; ${docsCnt} Doc(s)</strong></div>
                    <div><small class="st-muted">Public Contacts</small><br><strong>${esc((prof.publicEmails || []).concat(prof.publicPhones || []).slice(0, 2).join(' · ') || 'See indexed pages')}</strong></div>
                  </div>`
                : `<p class="st-muted">Zero website pages indexed yet for <strong>${esc(a.website_url || a.name)}</strong>. Click <strong>Re-Run Website Research</strong> above to scan products, services, and policies automatically.</p>`;
        }

        if ($('kb-catalog-wrap')) {
            const prods = d.structuredProducts || [];
            $('kb-catalog-wrap').innerHTML = prods.length
                ? `<table class="st-table"><thead><tr><th>Name</th><th>Category</th><th>Price</th><th>Status</th><th>Link</th></tr></thead><tbody>${prods.slice(0, 50).map(p => `<tr><td><strong>${String(p.name || '').replace(/</g, '&lt;')}</strong></td><td>${String(p.category || '').replace(/</g, '&lt;')}</td><td>${String((p.currency || '') + ' ' + (p.price || '-')).trim()}</td><td><span class="st-badge ${p.in_stock ? 'st-badge-ok' : ''}">${p.in_stock ? 'Available' : 'Listed'}</span></td><td>${p.source_url ? `<a href="${p.source_url}" target="_blank" rel="noopener">Open</a>` : '-'}</td></tr>`).join('')}</tbody></table>`
                : '<p class="st-muted">No structured catalog items discovered yet. Enter your website URL on My AI Assistant or upload a CSV.</p>';
        }

        $('kb-docs-wrap').innerHTML = (d.documents || []).length
            ? `<table class="st-table"><thead><tr><th>Title</th><th>Type</th><th>Version</th><th>Action</th></tr></thead><tbody>${d.documents.map(doc => `<tr><td>${doc.title}</td><td>${doc.source_type}</td><td>v${doc.version || 1}</td><td><button type="button" class="st-btn st-btn-ghost st-btn-sm" data-del-doc="${doc.id}">Delete</button></td></tr>`).join('')}</tbody></table>`
            : '<p class="st-muted">No documents indexed yet.</p>';

        document.querySelectorAll('[data-del-doc]').forEach(btn => btn.addEventListener('click', async () => {
            await api('kb_delete', { method: 'POST', body: { assistantId: a.id, documentId: btn.dataset.delDoc } });
            await loadAssistantDetail(a.id);
            toast('Document removed');
        }));

        renderInstallationCenter(d);
    }

    function renderInstallationCenter(d) {
        if (!d || !d.assistant) return;
        const a = d.assistant;
        const r = d.readiness || {};
        const cat = d.installCatalog || {};
        const wid = a.widget_id;
        const embedHost = qs.get('embedOrigin') || 'https://digitalsnova.com';
        const sub = state.me?.subscription || {};
        const inst = (d.installations || [])[0];
        if ($('install-script-code')) $('install-script-code').textContent = cat.universalScript || `<script src="${embedHost}/nova/embed.js" data-widget-id="${wid}" async></script>`;
        if ($('install-wp-shortcode')) $('install-wp-shortcode').textContent = `[nova_ai id="${wid}"]`;

        const stateLabels = {
            live_verified: ['Live & Render Verified', 'st-badge-ok'],
            render_blocked: ['Hidden / Blocked by Site CSS', 'st-badge-err'],
            heartbeat_only: ['Ping Only — Awaiting Render Proof', 'st-badge-warn'],
            installed_not_activated: ['Rendered (Activate to Go Live)', 'st-badge-warn'],
            code_generated: ['Ready to Install', 'st-badge'],
            not_installed: ['Domain Verification Needed', 'st-badge-warn'],
            domain_mismatch: ['Domain Mismatch', 'st-badge-err'],
            suspended: ['Subscription Suspended', 'st-badge-err'],
            training_incomplete: ['Training Incomplete', 'st-badge-warn']
        };
        const diag = r.installDiagnostics || {};
        const stInfo = stateLabels[r.installationState || 'not_installed'] || ['Pending', 'st-badge'];
        const diagSteps = [
            ['Script loaded', diag.scriptLoaded],
            ['Config retrieved', diag.configRetrieved],
            ['Container mounted', diag.containerMounted],
            ['Robot rendered', diag.robotRendered],
            ['Launcher visible', diag.launcherVisible],
            ['Chat functional', diag.chatFunctional],
            ['AI response verified', diag.aiResponseSuccessful]
        ];
        if ($('inst-status-summary')) {
            $('inst-status-summary').innerHTML = `
                <div class="st-kpi"><div class="st-kpi-label">Assistant &amp; Website</div><div style="font-weight:700;margin-top:6px;">${a.name}</div><div class="st-muted" style="margin:2px 0 0;">${a.primary_domain || 'No domain'}</div></div>
                <div class="st-kpi"><div class="st-kpi-label">Detected Platform</div><div style="font-weight:700;margin-top:6px;">${r.platform || 'Custom HTML'}</div><div class="st-muted" style="margin:2px 0 0;">Knowledge: ${r.readyForInstall ? `${r.pagesCrawled} pages · Ready` : 'Incomplete'}</div></div>
                <div class="st-kpi"><div class="st-kpi-label">Ownership &amp; Plan</div><div style="font-weight:700;margin-top:6px;">${r.domainVerified ? '✓ Domain Verified' : 'Pending Verification'}</div><div class="st-muted" style="margin:2px 0 0;">Plan: ${(sub.plan_id || 'trial').toUpperCase()} (${sub.status || 'active'})</div></div>
                <div class="st-kpi"><div class="st-kpi-label">Installation Status</div><div style="margin-top:6px;"><span class="st-badge ${stInfo[1]}">${stInfo[0]}</span></div><div class="st-muted" style="margin:4px 0 0;">${inst ? `${inst.installed_domain || '-'} · ${diag.boundingBox ? `${diag.boundingBox.width}×${diag.boundingBox.height}px` : 'no box'} (${(inst.last_ping_at || '').slice(0, 16)})` : 'Awaiting browser render verification'}</div></div>
                <div class="st-kpi" style="grid-column:1 / -1;"><div class="st-kpi-label">Live Rendering &amp; AI Verification Diagnostics</div><div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:8px;">${diagSteps.map(([lbl, ok]) => `<span class="st-badge ${ok ? 'st-badge-ok' : 'st-badge'}">${ok ? '✓' : '○'} ${lbl}</span>`).join('')}</div>${diag.reason ? `<div style="margin-top:6px;font-size:12px;color:#B91C1C;">Block diagnostic: ${String(diag.reason).replace(/</g, '&lt;')}</div>` : ''}</div>
            `;
        }
        if ($('inst-troubleshoot-box')) {
            const msgs = r.issues || [];
            $('inst-troubleshoot-box').hidden = msgs.length === 0;
            $('inst-troubleshoot-box').innerHTML = msgs.map(m => `• ${String(m).replace(/</g, '&lt;')}`).join('<br>');
        }
        if ($('inst-domain-verify-card')) {
            $('inst-domain-verify-card').hidden = Boolean(r.domainVerified);
            if ($('inst-domain-label')) $('inst-domain-label').textContent = a.primary_domain || a.website_url || 'your website';
        }
        if ($('btn-go-live-now')) {
            $('btn-go-live-now').hidden = !r.readyForInstall || !r.domainVerified || a.status === 'active';
        }
        if ($('inst-detected-plat-badge')) {
            $('inst-detected-plat-badge').textContent = `Recommended: ${(cat.platforms?.[d.recommendedPlatform]?.name) || r.platform || 'HTML / PHP'}`;
        }

        const plats = cat.platforms || {};
        if (!selectedInstallPlatform || !plats[selectedInstallPlatform]) {
            selectedInstallPlatform = plats[d.recommendedPlatform] ? d.recommendedPlatform : 'html';
        }
        const orderKeys = ['shopify', 'wordpress', 'woocommerce', 'html', 'react', 'nextjs', 'wix', 'webflow', 'other'];
        if ($('inst-platforms-grid')) {
            $('inst-platforms-grid').innerHTML = orderKeys.filter(k => plats[k]).map(k => {
                const p = plats[k];
                const isRec = k === d.recommendedPlatform;
                const isSel = k === selectedInstallPlatform;
                return `<button type="button" class="st-platform-card ${isSel ? 'active' : ''}" data-inst-plat="${k}">
                    <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
                        <strong style="font-size:13.5px;">${p.name}</strong>
                        ${isRec ? '<span class="st-badge st-badge-ok" style="font-size:10px;padding:2px 6px;">Recommended</span>' : ''}
                    </div>
                    <span style="font-size:11.5px;color:#64748B;">${p.badge}</span>
                </button>`;
            }).join('');
            document.querySelectorAll('[data-inst-plat]').forEach(btn => btn.addEventListener('click', () => {
                selectedInstallPlatform = btn.dataset.instPlat;
                renderInstallationCenter(state.activeDetail);
            }));
        }

        const selPlat = plats[selectedInstallPlatform] || plats.html;
        if (selPlat) {
            if ($('inst-active-title')) $('inst-active-title').textContent = `2. ${selPlat.name} Installation Code & Package`;
            if ($('inst-active-badge')) $('inst-active-badge').textContent = selPlat.badge;
            if ($('inst-active-disclosure')) $('inst-active-disclosure').textContent = selPlat.disclosure || '';
            if ($('inst-active-code')) $('inst-active-code').textContent = selPlat.code || '';
            if ($('btn-dl-pkg')) $('btn-dl-pkg').textContent = selPlat.packageLabel || 'Download Package';
            if ($('btn-dl-kit')) $('btn-dl-kit').textContent = selPlat.kitLabel || 'Download Complete Kit (.zip)';
            if ($('inst-active-steps')) {
                $('inst-active-steps').innerHTML = (selPlat.steps || []).map(s => `<li>${String(s).replace(/</g, '&lt;')}</li>`).join('');
            }
        }
        if ($('inst-robot-summary')) $('inst-robot-summary').textContent = `${a.name} · Branded NOVA Robot`;
        if ($('inst-config-ver-badge')) $('inst-config-ver-badge').textContent = r.readyLive ? 'Live Synced' : 'Sandbox Preview';
        if ($('install-ping-status')) {
            const dg = r.installDiagnostics || {};
            if (inst && dg.launcherVisible) {
                $('install-ping-status').textContent = `Visibly rendered (${dg.boundingBox?.width || 64}×${dg.boundingBox?.height || 64}px) on ${inst.installed_domain || 'website'} (${(inst.last_ping_at || '').slice(0, 19)})`;
            } else if (inst && inst.ping_status === 'render_blocked') {
                $('install-ping-status').textContent = `Warning: Script loaded on ${inst.installed_domain || 'website'}, but launcher was hidden (${dg.reason || 'CSS rule'}).`;
            } else if (inst) {
                $('install-ping-status').textContent = `Heartbeat only from ${inst.installed_domain || 'website'} — reload site in browser to confirm visible rendering.`;
            } else {
                $('install-ping-status').textContent = 'Awaiting live browser render verification. After installing code, open a public page and click Verify Installation.';
            }
        }
    }

    async function loadAssistantDetail(assistantId) {
        if (!assistantId) return;
        if (state.activeAssistantId !== assistantId) {
            state.pgToken = ''; state.pgConvId = '';
        }
        state.activeAssistantId = assistantId;
        localStorage.setItem('nova_saas_active_asst', assistantId);
        const r = await api('assistant_get', { qs: `assistantId=${encodeURIComponent(assistantId)}` });
        if (r.ok) {
            state.activeDetail = r;
            renderOverview();
            hydrateDetailForms();
        }
    }

    async function bootstrapStudio() {
        showApp();
        const me = await api('me');
        if (!me.ok) return;
        state.me = me;
        if ($('studio-force-pw-box')) $('studio-force-pw-box').hidden = !me.user?.mustChangePassword;
        if ($('studio-support-banner')) {
            if (me.supportMode?.active) {
                $('studio-support-banner').hidden = false;
                $('support-banner-detail').textContent = `Admin: ${me.supportMode.adminName} · Org: ${me.organization?.name || ''} · ${me.supportMode.readOnly ? 'Read-Only' : 'Confirmed Write'} (expires ${(me.supportMode.expiresAt || '').slice(11, 19)} UTC)`;
            } else {
                $('studio-support-banner').hidden = true;
            }
        }
        const listRes = await api('assistants_list');
        state.assistants = listRes.assistants || me.assistants || [];
        if (state.assistants.length) {
            const targetId = state.assistants.some(a => a.id === state.activeAssistantId) ? state.activeAssistantId : state.assistants[0].id;
            await loadAssistantDetail(targetId);
        }
        renderOverview();
        renderAssistantControls();
        renderTeamList();
    }

    $('active-assistant-select').addEventListener('change', (e) => loadAssistantDetail(e.target.value));

    $('wiz-create-form').addEventListener('submit', async (e) => {
        e.preventDefault();
        const name = $('wiz-name').value.trim();
        const websiteUrl = $('wiz-url').value.trim();
        let res;
        if (state.activeAssistantId && state.assistants.some(a => a.id === state.activeAssistantId)) {
            res = await api('assistant_save_config', { method: 'POST', body: { assistantId: state.activeAssistantId, name, websiteUrl, onboardingStep: 2 } });
        } else {
            res = await api('assistant_create', { method: 'POST', body: { name, websiteUrl } });
            if (res.ok) state.activeAssistantId = res.assistant.id;
        }
        if (!res.ok) return toast(res.error || 'Failed');
        await bootstrapStudio();
        toast('Assistant saved');
    });

    let lastChallengeId = '';
    $('btn-gen-challenge').addEventListener('click', async () => {
        if (!state.activeAssistantId) return toast('Create an assistant first');
        const r = await api('domain_challenge', { method: 'POST', body: { assistantId: state.activeAssistantId, domain: $('wiz-url').value.trim(), method: $('verify-method').value } });
        if (!r.ok) return toast(r.error);
        lastChallengeId = r.challenge.id;
        $('verify-instructions').textContent = r.instructions || `Token: ${r.challenge.token}`;
        $('verify-instructions').hidden = false;
    });

    $('btn-check-domain').addEventListener('click', async () => {
        if (!lastChallengeId) return toast('Generate verification token first');
        const r = await api('domain_verify', { method: 'POST', body: { assistantId: state.activeAssistantId, challengeId: lastChallengeId } });
        toast(r.verified ? 'Domain ownership verified!' : (r.error || 'Verification failed'));
        await loadAssistantDetail(state.activeAssistantId);
    });

    async function runCrawl(sandboxPreview = true) {
        if (!state.activeAssistantId) return toast('Create an assistant first');
        toast('Crawling public website...');
        const r = await api('crawl_start', {
            method: 'POST',
            body: {
                assistantId: state.activeAssistantId,
                url: ($('wiz-url')?.value.trim() || $('quick-site-url')?.value.trim() || state.activeDetail?.assistant?.website_url || ''),
                sandboxPreview: sandboxPreview !== false,
                embedOrigin: qs.get('embedOrigin') || 'https://digitalsnova.com'
            }
        });
        const prodsN = r.productsDiscovered ?? (r.structuredProducts || []).length;
        let statusText = r.ok
            ? `Indexed ${r.pagesIndexed} page(s), discovered ${prodsN} product(s)/offering(s). Detected platform: ${r.businessProfile?.platform || 'Web'}.`
            : (r.error || 'Website research failed');
        if (Array.isArray(r.failedUrls) && r.failedUrls.length) {
            statusText += ` Notices (${r.failedUrls.length}): ${r.failedUrls.slice(0, 2).map(f => `${f.url} (${f.error})`).join('; ')}`;
        }
        if (r.jsWorkerNotice) statusText += ` Note: ${r.jsWorkerNotice}`;
        if ($('wiz-crawl-result')) $('wiz-crawl-result').textContent = statusText;
        if (r.jsWorkerNotice) toast('SPA detected — JS headless worker not configured; upload Docs/FAQ for full coverage.');
        await loadAssistantDetail(state.activeAssistantId);
        renderAssistantControls();
        renderOverview();
        toast(r.ok ? `Researched ${r.pagesIndexed} page(s) & ${prodsN} item(s)!` : (r.error || 'Crawl failed'));
    }
    $('btn-wiz-crawl').addEventListener('click', () => runCrawl(true));
    $('btn-run-sync').addEventListener('click', () => runCrawl(true));
    $('btn-kb-research')?.addEventListener('click', () => runOverviewResearch(false));

    $('btn-activate-prod').addEventListener('click', async () => {
        const r = await api('assistant_save_config', { method: 'POST', body: { assistantId: state.activeAssistantId, status: 'active', onboardingStep: 12 } });
        toast(r.ok ? 'Assistant is now Active for production embed!' : (r.error || 'Cannot activate'));
        await loadAssistantDetail(state.activeAssistantId);
    });

    $('profile-review-form').addEventListener('submit', async (e) => {
        e.preventDefault();
        const r = await api('assistant_save_config', {
            method: 'POST',
            body: {
                assistantId: state.activeAssistantId,
                onboardingStep: 6,
                businessProfile: {
                    businessName: $('prof-biz-name').value.trim(),
                    industry: $('prof-industry').value.trim(),
                    publicEmails: $('prof-emails').value.split(',').map(s => s.trim()).filter(Boolean),
                    publicPhones: $('prof-phones').value.split(',').map(s => s.trim()).filter(Boolean),
                    reviewRequired: false
                }
            }
        });
        toast(r.ok ? 'Business profile saved!' : r.error);
        await loadAssistantDetail(state.activeAssistantId);
    });

    $('kb-upload-form').addEventListener('submit', async (e) => {
        e.preventDefault();
        const fileEl = $('kb-file');
        let content = $('kb-text').value;
        let contentBase64 = '';
        if (fileEl.files && fileEl.files[0]) {
            const f = fileEl.files[0];
            if ($('kb-type').value === 'docx' || $('kb-type').value === 'pdf') {
                const buf = await f.arrayBuffer();
                contentBase64 = btoa(String.fromCharCode(...new Uint8Array(buf)));
            } else {
                content = await f.text();
            }
        }
        const r = await api('kb_upload', { method: 'POST', body: { assistantId: state.activeAssistantId, sourceType: $('kb-type').value, title: $('kb-title').value.trim(), content, contentBase64 } });
        toast(r.ok ? 'Document indexed!' : (r.error || 'Upload error'));
        $('kb-text').value = '';
        fileEl.value = '';
        await loadAssistantDetail(state.activeAssistantId);
    });

    $('kb-faq-form').addEventListener('submit', async (e) => {
        e.preventDefault();
        const r = await api('kb_add_faq', { method: 'POST', body: { assistantId: state.activeAssistantId, question: $('faq-q').value.trim(), answer: $('faq-a').value.trim() } });
        toast(r.ok ? 'FAQ added!' : r.error);
        $('faq-q').value = ''; $('faq-a').value = '';
        await loadAssistantDetail(state.activeAssistantId);
    });

    $('training-form').addEventListener('submit', async (e) => {
        e.preventDefault();
        const r = await api('assistant_save_config', { method: 'POST', body: { assistantId: state.activeAssistantId, systemInstructions: $('train-instructions').value } });
        toast(r.ok ? 'Training instructions updated!' : r.error);
        await loadAssistantDetail(state.activeAssistantId);
    });

    async function ensurePlaygroundSession() {
        const wid = state.activeDetail?.assistant?.widget_id;
        if (!wid) return false;
        if (state.pgToken) return true;
        const cfg = await api('widget_config', { qs: `widgetId=${encodeURIComponent(wid)}` });
        if (cfg.ok) {
            state.pgToken = cfg.visitorToken;
            state.pgConvId = cfg.conversationId;
            return true;
        }
        return false;
    }

    $('pg-reset-btn').addEventListener('click', () => {
        state.pgToken = ''; state.pgConvId = '';
        $('pg-messages').innerHTML = '';
        toast('New playground conversation started');
    });

    $('pg-form').addEventListener('submit', async (e) => {
        e.preventDefault();
        const msg = $('pg-input').value.trim();
        if (!msg) return;
        const ready = await ensurePlaygroundSession();
        if (!ready) return toast('Create an assistant first');
        $('pg-input').value = '';
        const box = $('pg-messages');
        box.innerHTML += `<div class="st-pg-msg user">${msg.replace(/</g, '&lt;')}</div>`;
        const r = await api('widget_chat', {
            method: 'POST',
            body: { widgetId: state.activeDetail.assistant.widget_id, visitorToken: state.pgToken, conversationId: state.pgConvId, message: msg, studioPreview: true }
        });
        box.innerHTML += `<div class="st-pg-msg bot">${(r.reply || r.error || '').replace(/</g, '&lt;').replace(/\n/g, '<br>')}</div>`;
        box.scrollTop = box.scrollHeight;
    });

    function readFormThemeSnapshot() {
        const sizePreset = $('app-size')?.value || 'medium';
        const pxSlider = Number($('app-robot-size-px')?.value || 87);
        return {
            primaryColor: $('app-primary')?.value || '#5B46F6',
            secondaryColor: $('app-secondary')?.value || '#14B8A6',
            robotBodyColor: $('app-robot-body')?.value || '#FFFFFF',
            visorColor: $('app-robot-visor')?.value || '#0B1328',
            eyeGlowColor: $('app-robot-eye')?.value || '#60A5FA',
            accentGlowColor: $('app-robot-glow')?.value || $('app-primary')?.value || '#5B46F6',
            headerTheme: $('app-header-theme')?.value || 'gradient',
            fontFamily: $('app-font')?.value || 'Plus Jakarta Sans',
            animationEnabled: $('app-animations') ? $('app-animations').checked : true,
            surfaceTheme: $('app-surface')?.value || 'light',
            avatarMode: $('app-avatar')?.value || 'nova_robot',
            customLogoUrl: $('app-logo-url')?.value.trim() || '',
            position: $('app-position')?.value || 'right',
            sizePreset,
            robotSizePx: Math.max(48, Math.min(140, Math.round(pxSlider || 87))),
            bottomOffset: Math.max(0, Math.min(180, Math.round(Number($('app-bottom-offset')?.value ?? 20)))),
            sideOffset: Math.max(0, Math.min(180, Math.round(Number($('app-side-offset')?.value ?? 20)))),
            showLauncherGreeting: Boolean($('app-show-greeting')?.checked),
            launcherGreeting: $('app-greeting')?.value.trim() || 'Hi! Questions? Ask our AI assistant.',
            showBrandingBadge: $('app-branding') ? $('app-branding').checked : true
        };
    }

    function studioRobot3dMarkup(t, wPx, hPx) {
        const body = /^#[0-9a-f]{3,8}$/i.test(t.robotBodyColor) ? t.robotBodyColor : '#FFFFFF';
        const visor = /^#[0-9a-f]{3,8}$/i.test(t.visorColor) ? t.visorColor : '#0B1328';
        const eye = /^#[0-9a-f]{3,8}$/i.test(t.eyeGlowColor) ? t.eyeGlowColor : '#60A5FA';
        const glow = /^#[0-9a-f]{3,8}$/i.test(t.accentGlowColor) ? t.accentGlowColor : '#5B46F6';
        return `<svg viewBox="0 0 120 132" width="${wPx}" height="${hPx}" fill="none" style="display:block;overflow:visible;">
            <defs>
                <radialGradient id="stNvGlow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stop-color="${glow}" stop-opacity="0.48"/>
                    <stop offset="50%" stop-color="${eye}" stop-opacity="0.22"/>
                    <stop offset="100%" stop-color="${glow}" stop-opacity="0"/>
                </radialGradient>
                <linearGradient id="stNvShell" x1="20" y1="16" x2="100" y2="112" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stop-color="#FFFFFF" stop-opacity="${body.toUpperCase() === '#FFFFFF' ? 1 : 0.2}"/>
                    <stop offset="45%" stop-color="${body}"/>
                    <stop offset="100%" stop-color="${body.toUpperCase() === '#FFFFFF' ? '#CBD5E1' : body}"/>
                </linearGradient>
                <linearGradient id="stNvVisor" x1="32" y1="28" x2="88" y2="68" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stop-color="${visor}"/>
                    <stop offset="100%" stop-color="#050914"/>
                </linearGradient>
            </defs>
            <ellipse cx="60" cy="122" rx="28" ry="6" fill="#0F172A" opacity="0.24"/>
            <circle cx="60" cy="64" r="56" fill="url(#stNvGlow)"/>
            <g class="st-nv-float">
                <rect x="57.5" y="10" width="5" height="12" rx="2.5" fill="#94A3B8"/>
                <circle cx="60" cy="9" r="5.3" fill="${eye}"/>
                <path d="M35 79 C35 72, 85 72, 85 79 L89 96 C89 109, 31 109, 31 96 Z" fill="url(#stNvShell)" stroke="#94A3B8" stroke-width="1.5"/>
                <circle cx="60" cy="91" r="7.8" fill="${visor}" stroke="#94A3B8" stroke-width="1.3"/>
                <circle cx="60" cy="91" r="4.5" fill="${eye}"/>
                <ellipse cx="26" cy="90" rx="6" ry="10" transform="rotate(14 26 90)" fill="url(#stNvShell)" stroke="#94A3B8" stroke-width="1.35"/>
                <ellipse cx="94" cy="90" rx="6" ry="10" transform="rotate(-14 94 90)" fill="url(#stNvShell)" stroke="#94A3B8" stroke-width="1.35"/>
                <rect x="22" y="21" width="76" height="54" rx="26" fill="url(#stNvShell)" stroke="#94A3B8" stroke-width="1.65"/>
                <rect x="16.5" y="40" width="7.5" height="16" rx="3.75" fill="${glow}"/>
                <rect x="96" y="40" width="7.5" height="16" rx="3.75" fill="${glow}"/>
                <rect x="30" y="29" width="60" height="38" rx="17" fill="url(#stNvVisor)" stroke="#475569" stroke-width="1.4"/>
                <path d="M38 33 C48 30, 70 30, 82 34 C72 35, 50 35, 38 33 Z" fill="#FFFFFF" opacity="0.26"/>
                <rect x="39.5" y="39.5" width="11.5" height="14.5" rx="5.75" fill="${eye}" class="st-nv-eye"/>
                <rect x="69" y="39.5" width="11.5" height="14.5" rx="5.75" fill="${eye}" class="st-nv-eye"/>
                <circle cx="43.5" cy="43.8" r="2.1" fill="#FFFFFF" opacity="0.95"/>
                <circle cx="73" cy="43.8" r="2.1" fill="#FFFFFF" opacity="0.95"/>
            </g>
        </svg>`;
    }

    function renderStandalonePreview() {
        const wrap = $('studio-preview-launcher-wrap');
        const btn = $('studio-preview-launcher');
        const pill = $('studio-preview-pill');
        const chatBox = $('studio-preview-chat-box');
        if (!wrap || !btn) return;
        const t = readFormThemeSnapshot();
        const isMob = $('appearance-preview-frame')?.classList.contains('mobile');
        const wPx = isMob ? Math.min(t.robotSizePx, 74) : t.robotSizePx;
        const hPx = Math.round(wPx * 1.08);
        const isLeft = t.position === 'left';

        wrap.style.bottom = `${isMob ? Math.min(t.bottomOffset, 120) : t.bottomOffset}px`;
        wrap.style.left = isLeft ? `${isMob ? Math.min(t.sideOffset, 60) : t.sideOffset}px` : 'auto';
        wrap.style.right = isLeft ? 'auto' : `${isMob ? Math.min(t.sideOffset, 60) : t.sideOffset}px`;
        wrap.style.flexDirection = isLeft ? 'row-reverse' : 'row';

        btn.className = `st-preview-robot-btn ${t.animationEnabled ? 'animated' : ''}`;
        btn.style.filter = `drop-shadow(0 12px 20px ${t.accentGlowColor}55)`;
        if (t.avatarMode === 'custom_logo' && t.customLogoUrl) {
            btn.innerHTML = `<img src="${t.customLogoUrl.replace(/"/g, '')}" alt="" style="width:62px;height:62px;object-fit:cover;border-radius:999px;box-shadow:0 10px 24px ${t.accentGlowColor}55;">`;
        } else if (t.avatarMode === 'geometric') {
            btn.innerHTML = `<span style="width:60px;height:60px;border-radius:18px;background:linear-gradient(135deg,${t.primaryColor},${t.eyeGlowColor});display:flex;align-items:center;justify-content:center;color:#fff;font-weight:800;font-size:24px;">${(state.activeDetail?.assistant?.name || 'N').charAt(0).toUpperCase()}</span>`;
        } else {
            btn.innerHTML = studioRobot3dMarkup(t, wPx, hPx);
        }

        if (pill) {
            pill.hidden = !t.showLauncherGreeting || !t.launcherGreeting;
            pill.textContent = t.launcherGreeting;
            pill.style.borderColor = t.accentGlowColor;
        }
        if (chatBox) {
            chatBox.style.left = isLeft ? `${Math.min(t.sideOffset, 24)}px` : 'auto';
            chatBox.style.right = isLeft ? 'auto' : `${Math.min(t.sideOffset, 24)}px`;
            chatBox.style.bottom = `${Math.min(180, t.bottomOffset + hPx + 8)}px`;
        }
    }

    function refreshPreviewIframe() {
        const wid = state.activeDetail?.assistant?.widget_id || '';
        const frame = $('studio-preview-iframe');
        frame.src = `../../nova/frame.html?widgetId=${encodeURIComponent(wid)}&apiBase=${encodeURIComponent(API_BASE)}`;
    }

    $('app-size')?.addEventListener('change', () => {
        const pxMap = { small: 68, medium: 87, large: 108 };
        const px = pxMap[$('app-size').value] || 87;
        if ($('app-robot-size-px')) $('app-robot-size-px').value = String(px);
        if ($('app-size-px-val')) $('app-size-px-val').textContent = String(px);
        renderStandalonePreview();
    });
    $('app-robot-size-px')?.addEventListener('input', () => {
        if ($('app-size-px-val')) $('app-size-px-val').textContent = $('app-robot-size-px').value;
        renderStandalonePreview();
    });
    $('appearance-form')?.addEventListener('input', renderStandalonePreview);
    $('appearance-form')?.addEventListener('change', renderStandalonePreview);

    const togglePreviewChat = () => {
        const box = $('studio-preview-chat-box');
        const btn = $('studio-preview-toggle-chat');
        if (!box) return;
        const willOpen = !box.classList.contains('open');
        box.classList.toggle('open', willOpen);
        if (btn) btn.textContent = willOpen ? 'Close Chat' : 'Open Chat';
        if (willOpen && !$('studio-preview-iframe')?.src) refreshPreviewIframe();
    };
    $('studio-preview-launcher')?.addEventListener('click', togglePreviewChat);
    $('studio-preview-toggle-chat')?.addEventListener('click', togglePreviewChat);

    $('prev-mode-desktop').addEventListener('click', () => {
        $('appearance-preview-frame').className = 'st-preview-shell desktop';
        $('prev-mode-desktop').className = 'st-btn st-btn-sm st-btn-primary';
        $('prev-mode-mobile').className = 'st-btn st-btn-sm st-btn-ghost';
        renderStandalonePreview();
    });
    $('prev-mode-mobile').addEventListener('click', () => {
        $('appearance-preview-frame').className = 'st-preview-shell mobile';
        $('prev-mode-mobile').className = 'st-btn st-btn-sm st-btn-primary';
        $('prev-mode-desktop').className = 'st-btn st-btn-sm st-btn-ghost';
        renderStandalonePreview();
    });
    $('btn-auto-theme').addEventListener('click', () => {
        const prof = JSON.parse(state.activeDetail?.assistant?.business_profile_json || '{}');
        if (prof.detectedThemeColor) {
            $('app-primary').value = prof.detectedThemeColor;
            renderStandalonePreview();
            toast(`Imported brand color ${prof.detectedThemeColor}`);
        } else {
            toast('Crawl website first to detect brand theme colors.');
        }
    });

    $('appearance-form').addEventListener('submit', async (e) => {
        e.preventDefault();
        const r = await api('assistant_save_config', {
            method: 'POST',
            body: {
                assistantId: state.activeAssistantId,
                onboardingStep: 8,
                theme: readFormThemeSnapshot()
            }
        });
        toast(r.ok ? 'Theme saved & applied!' : r.error);
        await loadAssistantDetail(state.activeAssistantId);
        refreshPreviewIframe();
        renderStandalonePreview();
    });

    $('behavior-form').addEventListener('submit', async (e) => {
        e.preventDefault();
        const r = await api('assistant_save_config', {
            method: 'POST',
            body: {
                assistantId: state.activeAssistantId,
                onboardingStep: 7,
                behavior: {
                    assistantName: $('beh-name').value.trim(),
                    industryTemplate: $('beh-industry').value,
                    welcomeMessage: $('beh-welcome').value.trim(),
                    suggestedQuestions: $('beh-chips').value.split('\n').map(s => s.trim()).filter(Boolean),
                    handoffEmail: $('beh-handoff-email').value.trim(),
                    handoffNotice: $('beh-handoff-notice').value.trim(),
                    enableLeadCapture: $('beh-leads').checked,
                    enableHumanHandoff: $('beh-handoff').checked
                }
            }
        });
        toast(r.ok ? 'Behavior settings updated!' : r.error);
        await loadAssistantDetail(state.activeAssistantId);
    });

    async function loadConversations() {
        if (!state.activeAssistantId) return;
        const r = await api('convs_list', { qs: `assistantId=${encodeURIComponent(state.activeAssistantId)}` });
        const list = r.conversations || [];
        $('conversations-wrap').innerHTML = list.length ? list.map(c => `
            <div class="st-card">
                <div class="st-panel-head" style="margin-bottom:8px;">
                    <h3>Thread ${c.id} &bull; <small>${c.lang || 'en'}</small></h3>
                    <span class="st-badge">${c.status}</span>
                </div>
                <div class="st-stack" style="margin-bottom:10px;">
                    ${(c.messages || []).map(m => `<div><strong>${m.role}:</strong> ${String(m.content || '').replace(/</g, '&lt;')}</div>`).join('')}
                </div>
                <div class="st-row">
                    <input type="text" class="st-input" id="reply-${c.id}" placeholder="Type human takeover reply...">
                    <button type="button" class="st-btn st-btn-primary st-btn-sm" data-human-reply="${c.id}">Send Human Reply</button>
                </div>
            </div>
        `).join('') : '<div class="st-card"><p class="st-muted">No visitor conversations recorded yet.</p></div>';

        document.querySelectorAll('[data-human-reply]').forEach(btn => btn.addEventListener('click', async () => {
            const cid = btn.dataset.humanReply;
            const msg = $(`reply-${cid}`).value.trim();
            if (!msg) return;
            await api('convs_reply_human', { method: 'POST', body: { assistantId: state.activeAssistantId, conversationId: cid, message: msg } });
            toast('Human reply sent');
            loadConversations();
        }));
    }
    $('btn-refresh-convs').addEventListener('click', loadConversations);

    async function loadLeads() {
        const r = await api('leads_list', { qs: `assistantId=${encodeURIComponent(state.activeAssistantId || '')}` });
        const leads = r.leads || [];
        $('leads-table-wrap').innerHTML = leads.length
            ? `<table class="st-table"><thead><tr><th>Name</th><th>Email</th><th>Phone</th><th>Intent</th><th>Date</th></tr></thead><tbody>${leads.map(l => `<tr><td>${l.name || '-'}</td><td>${l.email}</td><td>${l.phone || '-'}</td><td>${l.intent_summary}</td><td>${(l.created_at || '').slice(0, 16)}</td></tr>`).join('')}</tbody></table>`
            : '<p class="st-muted">No consented leads captured yet.</p>';
    }
    $('btn-export-leads').addEventListener('click', () => {
        window.open(`${API_BASE}?action=leads_export_csv`, '_blank');
    });

    async function loadAnalytics() {
        const r = await api('analytics_summary');
        if (!r.ok) return;
        $('analytics-grid').innerHTML = `
            <div class="st-kpi"><div class="st-kpi-label">Total Conversations</div><div class="st-kpi-val">${r.totalConversations || 0}</div></div>
            <div class="st-kpi"><div class="st-kpi-label">Captured Leads</div><div class="st-kpi-val">${r.totalLeads || 0}</div></div>
            <div class="st-kpi"><div class="st-kpi-label">Human Escalations</div><div class="st-kpi-val">${r.handoffCount || 0}</div></div>
            <div class="st-kpi"><div class="st-kpi-label">Avg Response Latency</div><div class="st-kpi-val">${r.avgLatencyMs || 0} ms</div></div>
        `;
    }

    document.querySelectorAll('.int-form').forEach(form => form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const fd = new FormData(form);
        const cfg = Object.fromEntries(fd.entries());
        const enabled = Boolean(form.querySelector('[name="enabled"]')?.checked);
        const r = await api('integrations_save', { method: 'POST', body: { assistantId: state.activeAssistantId, provider: form.dataset.provider, enabled, config: cfg } });
        toast(r.ok ? `${form.dataset.provider} saved!` : r.error);
    }));

    $('btn-copy-embed').addEventListener('click', () => {
        const codeTxt = $('inst-active-code')?.textContent || $('install-script-code')?.textContent || '';
        navigator.clipboard?.writeText(codeTxt);
        toast('Installation code copied to clipboard');
    });
    $('btn-verify-install').addEventListener('click', async () => {
        await loadAssistantDetail(state.activeAssistantId);
        const st = state.activeDetail?.readiness?.installationState;
        toast(st === 'live_verified' ? 'Installation verified & live!' : (st === 'installed_not_activated' ? 'Widget detected! Click Go Live Now to activate.' : 'Installation ping not detected yet on your domain.'));
    });

    async function downloadInstallArtifact(mode) {
        if (!state.activeAssistantId) return toast('Create an assistant first');
        const plat = selectedInstallPlatform || 'html';
        const embedOrigin = qs.get('embedOrigin') || 'https://digitalsnova.com';
        const url = `${API_BASE}?action=install_kit_download&assistantId=${encodeURIComponent(state.activeAssistantId)}&platform=${encodeURIComponent(plat)}&mode=${encodeURIComponent(mode)}&embedOrigin=${encodeURIComponent(embedOrigin)}`;
        const res = await fetch(url, { headers: state.token ? { Authorization: `Bearer ${state.token}` } : {} });
        if (!res.ok) return toast('Download failed');
        const disp = res.headers.get('Content-Disposition') || '';
        const fnM = disp.match(/filename="([^"]+)"/i);
        const filename = fnM ? fnM[1] : `nova-ai-${plat}-${mode}.zip`;
        const blob = await res.blob();
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = filename;
        a.click();
        toast(`Downloaded ${filename}`);
    }
    $('btn-dl-pkg')?.addEventListener('click', () => downloadInstallArtifact('package'));
    $('btn-dl-kit')?.addEventListener('click', () => downloadInstallArtifact('kit'));

    $('btn-go-live-now')?.addEventListener('click', async () => {
        const r = await api('assistant_save_config', { method: 'POST', body: { assistantId: state.activeAssistantId, status: 'active', onboardingStep: 12 } });
        toast(r.ok ? 'Your AI Assistant is now Live on Website!' : (r.error || 'Could not activate'));
        await loadAssistantDetail(state.activeAssistantId);
    });

    let instChallengeId = '';
    $('inst-btn-gen-token')?.addEventListener('click', async () => {
        if (!state.activeAssistantId) return;
        const r = await api('domain_challenge', { method: 'POST', body: { assistantId: state.activeAssistantId, domain: state.activeDetail?.assistant?.website_url || '', method: $('inst-verify-method').value } });
        if (!r.ok) return toast(r.error);
        instChallengeId = r.challenge.id;
        $('inst-verify-token-box').textContent = r.instructions || `Token: ${r.challenge.token}`;
        $('inst-verify-token-box').hidden = false;
    });
    $('inst-btn-check-domain')?.addEventListener('click', async () => {
        if (!instChallengeId) return toast('Click Generate Verification Token first');
        const r = await api('domain_verify', { method: 'POST', body: { assistantId: state.activeAssistantId, challengeId: instChallengeId } });
        toast(r.verified ? 'Website ownership verified!' : (r.error || 'Token not detected yet'));
        await loadAssistantDetail(state.activeAssistantId);
    });

    $('btn-dev-handoff-open')?.addEventListener('click', async () => {
        if (!state.activeAssistantId) return toast('Create an assistant first');
        const plat = selectedInstallPlatform || 'html';
        const r = await api('install_developer_handoff', { method: 'POST', body: { assistantId: state.activeAssistantId, platform: plat, embedOrigin: qs.get('embedOrigin') || 'https://digitalsnova.com' } });
        if (!r.ok) return toast(r.error || 'Failed to build brief');
        $('dev-handoff-text').value = r.handoff.body;
        if ($('btn-email-handoff')) $('btn-email-handoff').href = r.handoff.mailto;
        $('dev-handoff-box').hidden = false;
    });
    $('btn-close-handoff')?.addEventListener('click', () => { $('dev-handoff-box').hidden = true; });
    $('btn-copy-handoff')?.addEventListener('click', () => { navigator.clipboard?.writeText($('dev-handoff-text').value); toast('Developer brief copied'); });
    $('btn-dl-handoff')?.addEventListener('click', () => {
        const blob = new Blob([$('dev-handoff-text').value], { type: 'text/plain;charset=utf-8' });
        const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'nova-ai-developer-install-guide.txt'; a.click();
    });

    async function runOverviewResearch(forceCreateNew = false) {
        const urlInput = $('quick-site-url');
        const url = (urlInput?.value.trim() || state.activeDetail?.assistant?.website_url || '').trim();
        if (!url) {
            urlInput?.focus();
            return toast('Enter your website URL');
        }
        const prog = $('quick-setup-progress');
        const btn = $('btn-one-click-setup');
        const nextBtn = $('ov-next-btn');
        const kbBtn = $('btn-kb-research');
        [btn, nextBtn, kbBtn].forEach(b => { if (b) b.disabled = true; });
        if (prog) {
            prog.hidden = false;
            prog.textContent = `1/3 Researching ${url}, reading sitemaps & discovering products/services...`;
        }
        const r = await api('assistant_one_click_setup', {
            method: 'POST',
            body: {
                assistantId: forceCreateNew ? '' : (state.activeAssistantId || ''),
                createNew: forceCreateNew,
                websiteUrl: url,
                assistantName: $('quick-asst-name')?.value.trim() || '',
                extraNotes: $('quick-extra-notes')?.value.trim() || '',
                extraSourceUrl: $('quick-extra-url')?.value.trim() || '',
                embedOrigin: qs.get('embedOrigin') || 'https://digitalsnova.com'
            }
        });
        [btn, nextBtn, kbBtn].forEach(b => { if (b) b.disabled = false; });
        if (!r.ok) {
            if (prog) prog.textContent = `Research failed: ${r.error || 'Request error'}`;
            return toast(r.error || 'Research failed');
        }
        state.activeAssistantId = r.assistant.id;
        state.pgToken = ''; state.pgConvId = '';
        if (prog) {
            const cr = r.crawlResult || {};
            const failedNote = Array.isArray(cr.failedUrls) && cr.failedUrls.length
                ? ` | Notices: ${cr.failedUrls.slice(0, 2).map(f => f.error).join('; ')}`
                : '';
            prog.textContent = r.readiness?.readyForInstall
                ? `Completed! Indexed ${r.readiness.pagesCrawled} page(s), ${r.readiness.productsCount} product(s)/offering(s), ${r.readiness.documentsCount} doc(s) (${r.businessProfile?.platform || 'Web'}). Install kit prepared.${failedNote}`
                : `Completed partial scan (${r.readiness?.pagesCrawled || 0} pages, ${r.readiness?.productsCount || 0} products) — ${cr.error || r.readiness?.issues?.[0] || 'Check notices below.'}${failedNote}`;
        }
        await loadAssistantDetail(state.activeAssistantId);
        renderAssistantControls();
        renderOverview();
        toast(r.readiness?.readyForInstall ? 'Website research & knowledge indexing complete!' : (r.crawlResult?.error || 'Research finished — inspect notices below.'));
    }

    $('quick-setup-form')?.addEventListener('submit', async (e) => {
        e.preventDefault();
        await runOverviewResearch(false);
    });

    async function loadBillingAndUsage() {
        const [plansRes, invRes] = await Promise.all([api('billing_plans'), api('billing_invoices')]);
        const sub = state.me?.subscription || {};
        const usage = state.me?.usage || {};
        $('usage-card').innerHTML = `
            <h3>Current Period (${usage.month || 'Current'})</h3>
            <p class="st-muted">Messages: <strong>${usage.messages || 0} / ${sub.msg_limit || 50}</strong> &bull; Assistants: <strong>${state.assistants.length} / ${sub.bot_limit || 1}</strong> &bull; Crawled Page Cap: <strong>${sub.page_limit || 10}</strong> &bull; Mode: <strong>${sub.mode || 'sandbox'}</strong></p>
        `;
        $('billing-plans-grid').innerHTML = (plansRes.plans || []).map(p => `
            <div class="st-card">
                <h3>${p.name}</h3>
                <div class="st-kpi-val">$${p.priceUsd} <small style="font-size:13px;font-weight:500;">${p.billingLabel}</small></div>
                <ul style="padding-left:18px;font-size:12.5px;color:#475569;">${(p.features || []).map(f => `<li>${f}</li>`).join('')}</ul>
                <button type="button" class="st-btn ${sub.plan_id === p.id ? 'st-btn-ghost' : 'st-btn-primary'} st-btn-full" data-choose-plan="${p.id}">
                    ${sub.plan_id === p.id ? 'Current Plan' : 'Activate (Sandbox)'}
                </button>
            </div>
        `).join('');
        document.querySelectorAll('[data-choose-plan]').forEach(b => b.addEventListener('click', async () => {
            const r = await api('billing_checkout', { method: 'POST', body: { planId: b.dataset.choosePlan, billingCycle: 'monthly' } });
            toast(r.ok ? `Sandbox switched to ${b.dataset.choosePlan}` : r.error);
            await bootstrapStudio();
            loadBillingAndUsage();
        }));
        const invs = invRes.invoices || [];
        $('invoices-wrap').innerHTML = invs.length
            ? `<table class="st-table"><thead><tr><th>ID</th><th>Plan</th><th>Amount</th><th>Mode</th><th>Date</th></tr></thead><tbody>${invs.map(i => `<tr><td>${i.id}</td><td>${i.plan_id}</td><td>$${i.amount_usd}</td><td>${i.mode}</td><td>${(i.created_at || '').slice(0, 16)}</td></tr>`).join('')}</tbody></table>`
            : '<p class="st-muted">No billing invoices yet.</p>';
    }

    function renderTeamList() {
        const list = state.me?.team || [];
        $('team-list-wrap').innerHTML = `<table class="st-table"><thead><tr><th>Email</th><th>Role</th><th>Status</th></tr></thead><tbody>${list.map(m => `<tr><td>${m.email}</td><td>${m.role}</td><td><span class="st-badge">${m.status}</span></td></tr>`).join('')}</tbody></table>`;
    }

    $('team-invite-form').addEventListener('submit', async (e) => {
        e.preventDefault();
        const r = await api('team_invite', { method: 'POST', body: { email: $('tm-email').value.trim(), role: $('tm-role').value } });
        toast(r.ok ? 'Team member invited' : r.error);
        $('tm-email').value = '';
        await bootstrapStudio();
    });

    $('btn-export-gdpr').addEventListener('click', async () => {
        const r = await api('account_export');
        if (!r.ok) return;
        const blob = new Blob([JSON.stringify(r.export, null, 2)], { type: 'application/json' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = `nova-ai-export-${Date.now()}.json`;
        a.click();
    });

    $('btn-delete-org').addEventListener('click', async () => {
        const r = await api('account_delete', { method: 'POST', body: { confirmEmail: $('del-confirm-email').value.trim() } });
        if (!r.ok) return toast(r.error);
        localStorage.removeItem(STORAGE_TOKEN_KEY);
        state.token = '';
        showAuth();
    });

    $('redeem-code-form')?.addEventListener('submit', async (e) => {
        e.preventDefault();
        const code = ($('redeem-code-input')?.value || '').trim().toUpperCase();
        if (!code) return;
        const r = await api('billing_redeem_code', { method: 'POST', body: { code } });
        const out = $('redeem-code-result');
        if (!r.ok) {
            if (out) out.innerHTML = `<span style="color:#B91C1C;font-weight:700;">${r.error || 'Could not redeem code'}</span>`;
            return toast(r.error || 'Redemption failed');
        }
        if (out) out.innerHTML = `<span style="color:#047857;font-weight:700;">Activated ${r.redeemedType} (${(r.planId || '').toUpperCase()}) successfully!</span>`;
        $('redeem-code-input').value = '';
        toast('Activation code redeemed!');
        await bootstrapStudio();
        loadBillingAndUsage();
    });

    if (inviteTokParam) {
        api('account_invite_preview', { noLogout: true, qs: `token=${encodeURIComponent(inviteTokParam)}` }).then(inv => {
            showAuth();
            if (inv.ok) {
                $('auth-register-form').hidden = true;
                $('auth-login-form').hidden = true;
                if ($('auth-invite-form')) $('auth-invite-form').hidden = false;
                if ($('invite-summary')) $('invite-summary').innerHTML = `<strong>Accept Invitation:</strong> ${inv.businessName} (<code>${inv.email}</code> · Username: <code>${inv.username}</code>)`;
                if ($('inv-name')) $('inv-name').value = inv.name || '';
            } else {
                $('auth-error').textContent = inv.error || 'Invitation expired';
                $('auth-error').hidden = false;
            }
        });
    } else if (state.token) bootstrapStudio();
    else showAuth();
})();
