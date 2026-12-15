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
    document.querySelectorAll('.st-nav-item').forEach(b => b.addEventListener('click', () => switchSection(b.dataset.section)));
    document.querySelectorAll('[data-goto]').forEach(b => b.addEventListener('click', () => switchSection(b.dataset.goto)));

    function renderOverview() {
        const sub = state.me?.subscription || {};
        const usage = state.me?.usage || {};
        const a = state.activeDetail?.assistant;
        $('sb-org-name').textContent = state.me?.organization?.name || 'Workspace';
        $('sb-plan-pill').textContent = (sub.plan_id || 'trial').toUpperCase();
        $('top-quota-pill').textContent = `${usage.messages || 0} / ${sub.msg_limit || 50} msgs`;

        $('overview-kpis').innerHTML = `
            <div class="st-kpi"><div class="st-kpi-label">Assistants Deployed</div><div class="st-kpi-val">${state.assistants.length} / ${sub.bot_limit || 1}</div></div>
            <div class="st-kpi"><div class="st-kpi-label">Monthly Messages Used</div><div class="st-kpi-val">${usage.messages || 0}</div></div>
            <div class="st-kpi"><div class="st-kpi-label">Crawled Pages (Active Bot)</div><div class="st-kpi-val">${(state.activeDetail?.sources || []).length}</div></div>
            <div class="st-kpi"><div class="st-kpi-label">KB Documents</div><div class="st-kpi-val">${(state.activeDetail?.documents || []).length}</div></div>
        `;

        const stepsDone = a ? Number(a.onboarding_step || 1) : 1;
        $('ov-progress-fill').style.width = `${Math.min(100, Math.round((stepsDone / 12) * 100))}%`;
        const labels = ['Account', 'URL Added', 'Domain Verified', 'Site Crawled', 'Industry Mapped', 'KB Built', 'Behavior Set', 'Theme Styled', 'Playground Tested', 'Plan Chosen', 'Embed Generated', 'Live Active'];
        $('ov-step-summary').innerHTML = labels.map((lbl, idx) => `<span class="st-step-chip ${idx + 1 <= stepsDone ? 'done' : ''}">${idx + 1}. ${lbl}</span>`).join('');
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
        $('app-greeting').value = theme.launcherGreeting || 'Hi! Questions? Ask our AI assistant.';
        $('app-branding').checked = theme.showBrandingBadge !== false;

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

        $('kb-docs-wrap').innerHTML = (d.documents || []).length
            ? `<table class="st-table"><thead><tr><th>Title</th><th>Type</th><th>Version</th><th>Action</th></tr></thead><tbody>${d.documents.map(doc => `<tr><td>${doc.title}</td><td>${doc.source_type}</td><td>v${doc.version || 1}</td><td><button type="button" class="st-btn st-btn-ghost st-btn-sm" data-del-doc="${doc.id}">Delete</button></td></tr>`).join('')}</tbody></table>`
            : '<p class="st-muted">No documents indexed yet.</p>';

        document.querySelectorAll('[data-del-doc]').forEach(btn => btn.addEventListener('click', async () => {
            await api('kb_delete', { method: 'POST', body: { assistantId: a.id, documentId: btn.dataset.delDoc } });
            await loadAssistantDetail(a.id);
            toast('Document removed');
        }));

        const wid = a.widget_id;
        const embedHost = qs.get('embedOrigin') || 'https://digitalsnova.com';
        $('install-script-code').textContent = `<script src="${embedHost}/nova/embed.js" data-widget-id="${wid}" async></script>`;
        $('install-wp-shortcode').textContent = `[nova_ai id="${wid}"]`;
        const inst = (d.installations || [])[0];
        $('install-ping-status').textContent = inst ? `Verified active on ${inst.installed_domain || 'website'} (${inst.last_ping_at})` : 'Awaiting first live page ping.';
    }

    async function loadAssistantDetail(assistantId) {
        if (!assistantId) return;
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
        const r = await api('crawl_start', { method: 'POST', body: { assistantId: state.activeAssistantId, url: $('wiz-url').value.trim(), sandboxPreview } });
        let statusText = r.ok ? `Indexed ${r.pagesIndexed} page(s). Detected industry: ${r.businessProfile?.industry || 'General'}.` : (r.error || 'Crawl failed');
        if (r.jsWorkerNotice) statusText += ` Note: ${r.jsWorkerNotice}`;
        $('wiz-crawl-result').textContent = statusText;
        if (r.jsWorkerNotice) toast('SPA detected — JS headless worker not configured; upload Docs/FAQ for full coverage.');
        await loadAssistantDetail(state.activeAssistantId);
        renderAssistantControls();
    }
    $('btn-wiz-crawl').addEventListener('click', () => runCrawl(true));
    $('btn-run-sync').addEventListener('click', () => runCrawl(false));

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

    function refreshPreviewIframe() {
        const wid = state.activeDetail?.assistant?.widget_id || '';
        const frame = $('studio-preview-iframe');
        frame.src = `../../nova/frame.html?widgetId=${encodeURIComponent(wid)}&apiBase=${encodeURIComponent(API_BASE)}`;
    }

    $('prev-mode-desktop').addEventListener('click', () => { $('appearance-preview-frame').className = 'st-preview-shell desktop'; });
    $('prev-mode-mobile').addEventListener('click', () => { $('appearance-preview-frame').className = 'st-preview-shell mobile'; });
    $('btn-auto-theme').addEventListener('click', () => {
        const prof = JSON.parse(state.activeDetail?.assistant?.business_profile_json || '{}');
        if (prof.detectedThemeColor) {
            $('app-primary').value = prof.detectedThemeColor;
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
                theme: {
                    primaryColor: $('app-primary').value,
                    secondaryColor: $('app-secondary').value,
                    robotBodyColor: $('app-robot-body')?.value || '#FFFFFF',
                    visorColor: $('app-robot-visor')?.value || '#0B1328',
                    eyeGlowColor: $('app-robot-eye')?.value || '#60A5FA',
                    accentGlowColor: $('app-robot-glow')?.value || $('app-primary').value,
                    headerTheme: $('app-header-theme')?.value || 'gradient',
                    fontFamily: $('app-font')?.value || 'Plus Jakarta Sans',
                    animationEnabled: $('app-animations') ? $('app-animations').checked : true,
                    surfaceTheme: $('app-surface').value,
                    avatarMode: $('app-avatar').value,
                    customLogoUrl: $('app-logo-url').value.trim(),
                    position: $('app-position').value,
                    sizePreset: $('app-size').value,
                    launcherGreeting: $('app-greeting').value.trim(),
                    showBrandingBadge: $('app-branding').checked
                }
            }
        });
        toast(r.ok ? 'Theme saved & applied!' : r.error);
        await loadAssistantDetail(state.activeAssistantId);
        refreshPreviewIframe();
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
        navigator.clipboard?.writeText($('install-script-code').textContent);
        toast('Embed snippet copied to clipboard');
    });
    $('btn-verify-install').addEventListener('click', () => loadAssistantDetail(state.activeAssistantId));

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
