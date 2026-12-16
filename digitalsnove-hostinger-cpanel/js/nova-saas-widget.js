(function () {
    'use strict';
    const qs = new URLSearchParams(location.search);
    const widgetId = qs.get('widgetId') || '';
    const previewToken = qs.get('previewToken') || '';
    const apiBase = qs.get('apiBase') || (location.origin + '/api/nova-saas.php');
    const parentOrigin = qs.get('parentOrigin') || '*';

    const state = {
        visitorToken: '',
        conversationId: '',
        config: null,
        pageContext: { url: '', title: '', domain: '' },
        sending: false
    };

    const $ = id => document.getElementById(id);

    let hydratedFromParent = false;
    function isTrustedParent(ev) {
        if (!parentOrigin || parentOrigin === '*') return true;
        return ev.origin === parentOrigin || ev.origin === location.origin;
    }

    window.addEventListener('message', (ev) => {
        if (!isTrustedParent(ev)) return;
        if (ev.data && ev.data.type === 'nova_page_context') {
            if (ev.data.payload) state.pageContext = ev.data.payload;
            if (ev.data.initialConfig && ev.data.initialConfig.ok && !state.config && !hydratedFromParent) {
                hydratedFromParent = true;
                try {
                    const cfg = ev.data.initialConfig;
                    applyTheme(cfg);
                    state.config = cfg;
                    state.visitorToken = cfg.visitorToken || '';
                    state.conversationId = cfg.conversationId || '';
                    $('nv-messages').innerHTML = '';
                    appendMessage('bot', cfg.behavior?.welcomeMessage || `Hi! Welcome to **${cfg.assistantName}**.`);
                } catch (err) {
                    hydratedFromParent = false;
                    console.warn('[NOVA] initMsg error:', err && err.message ? err.message : err);
                }
            }
            if (ev.data.previewTheme && state.config) {
                applyTheme({ ...state.config, theme: ev.data.previewTheme });
            }
        }
        if (ev.data && ev.data.type === 'nova_preview_theme' && ev.data.theme) {
            const baseCfg = state.config || { assistantName: 'AI Assistant', theme: {}, behavior: {} };
            baseCfg.theme = { ...(baseCfg.theme || {}), ...ev.data.theme };
            state.config = baseCfg;
            applyTheme(baseCfg);
        }
    });

    function escHtml(s) {
        return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    }

    function formatMarkdownSafe(text) {
        let h = escHtml(text);
        h = h.replace(/^\s*[\*-]\s+/gm, '• ');
        h = h.replace(/\*\*([^*\n]+)\*\*/g, '<strong>$1</strong>');
        h = h.replace(/\*([^*\n]+)\*/g, '<em>$1</em>');
        h = h.replace(/`([^`\n]+)`/g, '<code>$1</code>');
        h = h.replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>');
        h = h.replace(/\n/g, '<br>');
        return h;
    }

    function appendMessage(role, content, opts = {}) {
        const box = $('nv-messages');
        const el = document.createElement('div');
        el.className = `nv-msg ${role === 'user' ? 'user' : 'bot'}`;
        if (opts.rtl) el.dir = 'rtl';
        el.innerHTML = role === 'user' ? escHtml(content) : formatMarkdownSafe(content);
        if (opts.sources && opts.sources.length && state.config?.theme?.showSourcesFooter !== false) {
            const srcWrap = document.createElement('div');
            srcWrap.className = 'nv-sources';
            srcWrap.textContent = 'Verified sources: ';
            opts.sources.slice(0, 3).forEach(s => {
                if (s.url) {
                    const a = document.createElement('a');
                    a.href = s.url;
                    a.target = '_blank';
                    a.rel = 'noopener noreferrer';
                    a.textContent = s.title || s.url;
                    srcWrap.appendChild(a);
                } else {
                    const sp = document.createElement('span');
                    sp.textContent = s.title || 'KB';
                    srcWrap.appendChild(sp);
                }
            });
            el.appendChild(srcWrap);
        }
        box.appendChild(el);
        box.scrollTop = box.scrollHeight;
        return el;
    }

    function safeHex(v, fb) {
        return /^#[0-9a-fA-F]{3,8}$/.test(String(v || '').trim()) ? String(v).trim() : fb;
    }

    function normalizeAssetUrl(rawUrl) {
        const s = String(rawUrl || '').trim();
        if (!s || /^javascript:|^vbscript:|^data:image\/svg\+xml/i.test(s)) return '';
        if (s.startsWith('//')) return 'https:' + s;
        if (s.startsWith('/')) return '';
        try {
            const p = new URL(s);
            if (!['http:', 'https:'].includes(p.protocol)) return '';
            const isLocal = /^(localhost|127\.0\.0\.1|0\.0\.0\.0|\[::1\])$/i.test(p.hostname);
            if (p.protocol === 'http:' && !isLocal) p.protocol = 'https:';
            return p.href;
        } catch {
            return '';
        }
    }

    function robotAvatarSvg(theme) {
        const body = safeHex(theme.robotBodyColor, '#FFFFFF');
        const visor = safeHex(theme.visorColor, '#0B1328');
        const eye = safeHex(theme.eyeGlowColor, '#60A5FA');
        const glow = safeHex(theme.accentGlowColor, safeHex(theme.primaryColor, '#5B46F6'));
        return `<svg viewBox="0 0 120 120" width="32" height="32" fill="none" aria-hidden="true">
            <rect x="57" y="8" width="6" height="12" rx="3" fill="#CBD5E1"/>
            <circle cx="60" cy="7" r="5" fill="${eye}"/>
            <rect x="20" y="20" width="80" height="58" rx="26" fill="${body}" stroke="${glow}" stroke-width="3"/>
            <rect x="14" y="40" width="7" height="16" rx="3.5" fill="${glow}"/>
            <rect x="99" y="40" width="7" height="16" rx="3.5" fill="${glow}"/>
            <rect x="29" y="28" width="62" height="40" rx="17" fill="${visor}"/>
            <rect x="40" y="39" width="11" height="14" rx="5.5" fill="${eye}"/>
            <rect x="69" y="39" width="11" height="14" rx="5.5" fill="${eye}"/>
            <circle cx="43.5" cy="43" r="2" fill="#fff"/>
            <circle cx="72.5" cy="43" r="2" fill="#fff"/>
            <path d="M36 82 C36 76, 84 76, 84 82 L88 100 C88 110, 32 110, 32 100 Z" fill="${body}" stroke="${glow}" stroke-width="2.4"/>
            <circle cx="60" cy="94" r="5" fill="${eye}"/>
        </svg>`;
    }

    function applyTheme(cfg) {
        const theme = cfg.theme || {};
        const beh = cfg.behavior || {};
        const root = document.documentElement;
        if (theme.primaryColor) root.style.setProperty('--nv-primary', theme.primaryColor);
        if (theme.secondaryColor) root.style.setProperty('--nv-secondary', theme.secondaryColor);
        if (theme.fontFamily) root.style.fontFamily = `'${theme.fontFamily.replace(/['"]/g, '')}', system-ui, sans-serif`;
        const appEl = $('nova-frame-app') || $('nv-frame-app');
        if (appEl) {
            appEl.classList.toggle('dark', theme.surfaceTheme === 'dark');
            if (theme.fontFamily) appEl.style.fontFamily = `'${theme.fontFamily.replace(/['"]/g, '')}', system-ui, sans-serif`;
        }
        const hdrEl = $('nv-header');
        if (hdrEl && theme.headerTheme === 'solid') {
            hdrEl.style.background = safeHex(theme.primaryColor, '#5B46F6');
        } else if (hdrEl && theme.headerTheme === 'dark') {
            hdrEl.style.background = '#0F172A';
        }
        if ($('nv-title')) $('nv-title').textContent = cfg.assistantName || 'AI Assistant';
        const avatarEl = $('nv-avatar');
        const safeLogoUrl = normalizeAssetUrl(theme.customLogoUrl);
        if (theme.avatarMode === 'custom_logo' && safeLogoUrl) {
            avatarEl.innerHTML = '';
            const img = document.createElement('img');
            img.src = safeLogoUrl;
            img.alt = '';
            img.referrerPolicy = 'no-referrer';
            img.addEventListener('error', () => { avatarEl.innerHTML = robotAvatarSvg(theme); }, { once: true });
            avatarEl.appendChild(img);
        } else if (theme.avatarMode === 'geometric') {
            avatarEl.textContent = (cfg.assistantName || 'N').charAt(0).toUpperCase();
        } else {
            avatarEl.innerHTML = robotAvatarSvg(theme);
        }
        if (theme.showBrandingBadge === false) $('nv-powered').style.display = 'none';
        if (beh.enableVoiceInput === false) $('nv-voice-btn').style.display = 'none';
        if (beh.enableHumanHandoff === false) $('nv-human-btn').style.display = 'none';

        const chipsEl = $('nv-chips');
        chipsEl.innerHTML = '';
        (beh.suggestedQuestions || []).slice(0, 4).forEach(q => {
            const b = document.createElement('button');
            b.type = 'button';
            b.className = 'nv-chip';
            b.textContent = q;
            b.addEventListener('click', () => sendMessage(q));
            chipsEl.appendChild(b);
        });
    }

    async function sendMessage(text) {
        const msg = String(text || '').trim();
        if (!msg || state.sending || !widgetId) return;
        state.sending = true;
        $('nv-send-btn').disabled = true;
        $('nv-status-text').textContent = 'Thinking...';
        appendMessage('user', msg);
        const typingEl = appendMessage('bot', '...');

        try {
            const r = await fetch(`${apiBase}?action=widget_chat`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    widgetId,
                    visitorToken: state.visitorToken,
                    conversationId: state.conversationId,
                    studioPreview: Boolean(previewToken),
                    previewToken: previewToken || undefined,
                    message: msg,
                    pageContext: state.pageContext
                })
            });
            const data = await r.json();
            typingEl.remove();
            if (!data.ok) {
                appendMessage('bot', data.error || 'Temporary delay answering right now. Please try again.');
            } else {
                appendMessage('bot', data.reply, { rtl: !!(data.language && data.language.rtl), sources: data.sources || [] });
                if (data.leadCapturePrompt) $('nv-lead-box').hidden = false;
                if (data.handoffRequested && data.handoffNotice) {
                    $('nv-status-text').textContent = 'Human support notified';
                }
            }
        } catch {
            typingEl.remove();
            appendMessage('bot', 'Unable to reach assistant right now. Please try again.');
        } finally {
            state.sending = false;
            $('nv-send-btn').disabled = false;
            if ($('nv-status-text').textContent === 'Thinking...') $('nv-status-text').textContent = 'Online';
        }
    }

    $('nv-chat-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const val = $('nv-input').value.trim();
        if (!val) return;
        $('nv-input').value = '';
        sendMessage(val);
    });

    $('nv-close-btn').addEventListener('click', () => {
        if (window.parent && window.parent !== window) {
            window.parent.postMessage({ type: 'nova_widget_close' }, parentOrigin || '*');
            if (ev.data.previewTheme && state.config) {
                applyTheme({ ...state.config, theme: ev.data.previewTheme });
            }
        }
        if (ev.data && ev.data.type === 'nova_preview_theme' && ev.data.theme) {
            const baseCfg = state.config || { assistantName: 'AI Assistant', theme: {}, behavior: {} };
            baseCfg.theme = { ...(baseCfg.theme || {}), ...ev.data.theme };
            state.config = baseCfg;
            applyTheme(baseCfg);
        }
    });

    $('nv-human-btn').addEventListener('click', () => {
        $('nv-lead-box').hidden = false;
        sendMessage('Please connect me to a human agent');
    });

    $('nv-lead-skip').addEventListener('click', () => { $('nv-lead-box').hidden = true; });
    $('nv-lead-box').addEventListener('submit', async (e) => {
        e.preventDefault();
        const res = await fetch(`${apiBase}?action=widget_lead_submit`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                widgetId,
                conversationId: state.conversationId,
                name: $('nv-lead-name').value.trim(),
                email: $('nv-lead-email').value.trim(),
                phone: $('nv-lead-phone').value.trim(),
                consent: $('nv-lead-consent').checked,
                pageUrl: state.pageContext.url || ''
            })
        }).then(r => r.json()).catch(() => ({ ok: false }));
        if (res.ok) {
            $('nv-lead-box').hidden = true;
            appendMessage('bot', 'Thank you! Your request has been sent securely to our team.');
        } else {
            alert(res.error || 'Please enter a valid email or phone and confirm consent.');
            if (ev.data.previewTheme && state.config) {
                applyTheme({ ...state.config, theme: ev.data.previewTheme });
            }
        }
        if (ev.data && ev.data.type === 'nova_preview_theme' && ev.data.theme) {
            const baseCfg = state.config || { assistantName: 'AI Assistant', theme: {}, behavior: {} };
            baseCfg.theme = { ...(baseCfg.theme || {}), ...ev.data.theme };
            state.config = baseCfg;
            applyTheme(baseCfg);
        }
    });

    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRec) {
        const rec = new SpeechRec();
        $('nv-voice-btn').addEventListener('click', () => { rec.start(); });
        rec.onresult = (ev) => {
            const spoken = ev.results?.[0]?.[0]?.transcript || '';
            if (spoken) $('nv-input').value = spoken;
        };
    } else {
        $('nv-voice-btn').style.display = 'none';
    }

    async function init() {
        if (window.parent && window.parent !== window) {
            try {
                window.parent.postMessage({ type: 'nova_widget_ready', widgetId }, parentOrigin || '*');
            } catch { /* ignore */ }
        }
        if (!widgetId) {
            appendMessage('bot', 'Preview ready: pass a valid widgetId to connect live data.');
            return;
        }
        try {
            const pvQs = previewToken ? `&previewToken=${encodeURIComponent(previewToken)}&previewDraft=1` : '';
            const cfg = await fetch(`${apiBase}?action=widget_config&widgetId=${encodeURIComponent(widgetId)}${pvQs}&_=${Date.now()}`, { cache: 'no-store' }).then(r => r.json());
            if (!cfg.ok) {
                if (!state.config) appendMessage('bot', cfg.error || 'Assistant unavailable.');
                return;
            }
            if (state.config) return;
            applyTheme(cfg);
            state.config = cfg;
            state.visitorToken = cfg.visitorToken || '';
            state.conversationId = cfg.conversationId || '';
            appendMessage('bot', cfg.behavior?.welcomeMessage || `Hi! Welcome to **${cfg.assistantName}**.`);
        } catch (err) {
            if (!state.config) {
                console.warn('[NOVA] init error:', err && err.message ? err.message : err);
                appendMessage('bot', 'Unable to load assistant configuration.');
            }
        }
    }

    init();
})();
