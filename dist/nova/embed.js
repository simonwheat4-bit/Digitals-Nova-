/**
 * NOVA AI for Business — Universal Asynchronous Embed Loader
 * Lightweight isolated launcher + sandboxed iframe container.
 * Zero broad DOM scanning, zero main-thread blocking, zero host CSS collisions.
 */
(function () {
    'use strict';
    if (window.__NOVA_SAAS_EMBED_LOADED__) {
        if (window.DigitalsNovaEmbed && typeof window.DigitalsNovaEmbed.mount === 'function') {
            window.DigitalsNovaEmbed.mount();
        }
        return;
    }
    window.__NOVA_SAAS_EMBED_LOADED__ = true;

    const scriptEl = document.currentScript || document.querySelector('script[data-widget-id]');
    if (!scriptEl) return;

    const widgetId = (scriptEl.getAttribute('data-widget-id') || '').trim();
    if (!widgetId) return;

    let originBase = 'https://digitalsnova.com';
    try {
        originBase = new URL(scriptEl.src, location.href).origin;
    } catch {}
    const apiBase = (scriptEl.getAttribute('data-api-base') || (originBase + '/api/nova-saas.php')).replace(/\/+$/, '');
    const frameBase = originBase + '/nova/frame.html';
    const overridePlatform = scriptEl.getAttribute('data-platform') || 'html';

    const state = {
        open: false,
        config: null,
        mounted: false
    };

    const safeHex = (v, fb) => /^#[0-9a-fA-F]{3,8}$/.test(String(v || '').trim()) ? String(v).trim() : fb;

    function createRobotSvg(theme) {
        const primary = safeHex(theme.primaryColor, '#5B46F6');
        const secondary = safeHex(theme.secondaryColor, '#14B8A6');
        const bodyCol = safeHex(theme.robotBodyColor, '#FFFFFF');
        const visorCol = safeHex(theme.visorColor, '#0B1328');
        const eyeCol = safeHex(theme.eyeGlowColor, '#60A5FA');
        const accentGlow = safeHex(theme.accentGlowColor, primary);
        return `<svg viewBox="0 0 120 124" width="44" height="44" fill="none" aria-hidden="true" class="nv-robot-svg">
            <defs>
                <linearGradient id="nvEmbBody" x1="20" y1="16" x2="100" y2="110" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stop-color="${bodyCol}"/><stop offset="100%" stop-color="#CBD5E1"/>
                </linearGradient>
                <linearGradient id="nvEmbGlow" x1="0" y1="0" x2="120" y2="120">
                    <stop offset="0%" stop-color="${primary}"/><stop offset="100%" stop-color="${accentGlow}"/>
                </linearGradient>
            </defs>
            <g class="nv-bot-float">
                <rect x="57.5" y="6" width="5" height="12" rx="2.5" fill="${secondary}"/>
                <circle cx="60" cy="6" r="5" fill="${accentGlow}" stroke="#FFFFFF" stroke-width="1.2"/>
                <path d="M35 79 C35 72, 85 72, 85 79 L89 96 C89 109, 31 109, 31 96 Z" fill="url(#nvEmbBody)" stroke="${accentGlow}" stroke-width="2"/>
                <circle cx="60" cy="91" r="7.5" fill="${visorCol}"/>
                <circle cx="60" cy="91" r="4" fill="${eyeCol}"/>
                <ellipse cx="26" cy="90" rx="6" ry="10" transform="rotate(14 26 90)" fill="url(#nvEmbBody)" stroke="#94A3B8" stroke-width="1.5"/>
                <ellipse cx="94" cy="90" rx="6" ry="10" transform="rotate(-14 94 90)" fill="url(#nvEmbBody)" stroke="#94A3B8" stroke-width="1.5" class="nv-bot-arm-r"/>
                <rect x="22" y="20" width="76" height="54" rx="26" fill="url(#nvEmbBody)" stroke="url(#nvEmbGlow)" stroke-width="2.6"/>
                <rect x="30" y="28" width="60" height="38" rx="17" fill="${visorCol}" stroke="#475569" stroke-width="1.4"/>
                <g class="nv-bot-eyes">
                    <rect x="40" y="39" width="11" height="14" rx="5.5" fill="${eyeCol}"/>
                    <rect x="69" y="39" width="11" height="14" rx="5.5" fill="${eyeCol}"/>
                    <circle cx="43.5" cy="43" r="2" fill="#FFFFFF"/>
                    <circle cx="72.5" cy="43" r="2" fill="#FFFFFF"/>
                </g>
            </g>
        </svg>`;
    }

    function mountWidget(cfg) {
        if (state.mounted) return;
        state.mounted = true;
        const theme = cfg.theme || {};
        const primary = safeHex(theme.primaryColor, '#5B46F6');
        const secondary = safeHex(theme.secondaryColor, '#14B8A6');
        const animOn = theme.animationEnabled !== false;
        const isLeft = theme.position === 'left';
        const sizeMap = { small: 54, medium: 64, large: 72 };
        const btnPx = sizeMap[theme.sizePreset] || 64;

        const host = document.createElement('div');
        host.id = 'nova-saas-widget-root';
        host.setAttribute('data-widget-id', widgetId);
        if (cfg.configVersion) host.setAttribute('data-config-version', cfg.configVersion);
        host.style.cssText = `position:fixed;bottom:20px;${isLeft ? 'left:20px' : 'right:20px'};z-index:2147483000;font-family:${theme.fontFamily || 'system-ui,-apple-system,Segoe UI,Roboto,sans-serif'};`;

        const shadow = host.attachShadow ? host.attachShadow({ mode: 'open' }) : host;
        const style = document.createElement('style');
        style.textContent = `
            .nv-wrap{display:flex;flex-direction:column;align-items:${isLeft ? 'flex-start' : 'flex-end'};gap:10px}
            .nv-pill{background:#0F172A;color:#F8FAFC;font-size:12.5px;font-weight:500;padding:8px 13px;border-radius:999px;box-shadow:0 10px 26px rgba(15,23,42,.22);border:1px solid rgba(255,255,255,.12);max-width:250px;cursor:pointer;transition:opacity .2s,transform .2s;display:flex;align-items:center;gap:8px}
            .nv-pill-dot{width:8px;height:8px;border-radius:50%;background:${secondary};flex-shrink:0}
            .nv-btn{width:${btnPx}px;height:${btnPx}px;border-radius:50%;border:2px solid rgba(255,255,255,.85);background:linear-gradient(145deg,${primary},${secondary});box-shadow:0 12px 30px rgba(15,23,42,.28),0 0 0 4px rgba(91,70,246,.15);cursor:pointer;display:flex;align-items:center;justify-content:center;padding:0;transition:transform .2s ease,box-shadow .2s ease}
            .nv-btn:hover{transform:translateY(-2px) scale(1.04)}
            .nv-btn:focus-visible{outline:3px solid ${primary};outline-offset:3px}
            .nv-btn img{width:72%;height:72%;border-radius:50%;object-fit:cover}
            ${animOn ? `
            @keyframes nvFloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-3px)}}
            @keyframes nvBlink{0%,92%,100%{transform:scaleY(1)}96%{transform:scaleY(0.15)}}
            .nv-bot-float{animation:nvFloat 3.4s ease-in-out infinite;transform-origin:60px 64px}
            .nv-bot-eyes{animation:nvBlink 4.6s ease-in-out infinite;transform-origin:60px 46px}
            .nv-btn:hover .nv-bot-arm-r{transform:rotate(-28deg);transform-origin:94px 86px}
            ` : ''}
            .nv-frame-box{width:min(395px,calc(100vw - 24px));height:min(620px,calc(100vh - 104px));border-radius:20px;overflow:hidden;box-shadow:0 24px 64px rgba(2,6,23,.28);border:1px solid rgba(15,23,42,.12);background:#fff;display:none}
            .nv-frame-box.open{display:block}
            .nv-frame{width:100%;height:100%;border:0;display:block}
            @media(max-width:640px){.nv-frame-box{width:calc(100vw - 20px);height:min(78vh,560px)}.nv-pill{display:none}}
            @media(prefers-reduced-motion:reduce){.nv-btn,.nv-pill,.nv-bot-float,.nv-bot-eyes{animation:none !important;transition:none}}
        `;
        shadow.appendChild(style);

        const wrap = document.createElement('div');
        wrap.className = 'nv-wrap';

        const frameBox = document.createElement('div');
        frameBox.className = 'nv-frame-box';
        const iframe = document.createElement('iframe');
        iframe.className = 'nv-frame';
        iframe.title = (cfg.assistantName || 'NOVA AI Assistant');
        iframe.setAttribute('allow', 'microphone');
        iframe.src = `${frameBase}?widgetId=${encodeURIComponent(widgetId)}&apiBase=${encodeURIComponent(apiBase)}&parentOrigin=${encodeURIComponent(location.origin)}`;
        frameBox.appendChild(iframe);

        const pill = document.createElement('button');
        pill.type = 'button';
        pill.className = 'nv-pill';
        pill.innerHTML = `<span class="nv-pill-dot"></span><span></span>`;
        pill.querySelector('span:last-child').textContent = theme.launcherGreeting || 'Hi! Questions? Ask our AI assistant.';

        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'nv-btn';
        btn.setAttribute('aria-label', `Open ${cfg.assistantName || 'AI Assistant'}`);
        btn.setAttribute('aria-expanded', 'false');

        if (theme.avatarMode === 'custom_logo' && theme.customLogoUrl) {
            const img = document.createElement('img');
            img.src = theme.customLogoUrl;
            img.alt = cfg.assistantName || 'Assistant';
            btn.appendChild(img);
        } else if (theme.avatarMode === 'geometric') {
            btn.innerHTML = `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>`;
        } else {
            btn.innerHTML = createRobotSvg(theme);
        }

        let frameLoaded = false;
        function sendPageContext() {
            if (!frameLoaded || !iframe.contentWindow) return;
            try {
                iframe.contentWindow.postMessage({
                    type: 'nova_page_context',
                    payload: {
                        url: location.href,
                        title: document.title || '',
                        domain: location.hostname,
                        platform: overridePlatform
                    },
                    initialConfig: cfg
                }, originBase);
            } catch {}
        }

        function toggleChat(forceState) {
            state.open = typeof forceState === 'boolean' ? forceState : !state.open;
            frameBox.classList.toggle('open', state.open);
            pill.style.display = state.open ? 'none' : '';
            btn.setAttribute('aria-expanded', state.open ? 'true' : 'false');
            if (state.open) sendPageContext();
        }

        btn.addEventListener('click', () => toggleChat());
        pill.addEventListener('click', () => toggleChat(true));
        iframe.addEventListener('load', () => { frameLoaded = true; sendPageContext(); });

        window.addEventListener('message', (ev) => {
            if (ev.origin !== originBase) return;
            if (ev.data && ev.data.type === 'nova_widget_close') toggleChat(false);
        });

        wrap.appendChild(frameBox);
        if (theme.launcherGreeting !== '') wrap.appendChild(pill);
        wrap.appendChild(btn);
        shadow.appendChild(wrap);
        document.body.appendChild(host);

        // Verification ping for Studio installation check
        try {
            fetch(`${apiBase}?action=widget_verify_install`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    widgetId,
                    domain: location.hostname,
                    platform: overridePlatform,
                    configVersion: cfg.configVersion || '',
                    pageUrl: location.href
                })
            }).catch(() => {});
        } catch {}
    }

    function destroyWidget() {
        const existing = document.getElementById('nova-saas-widget-root');
        if (existing && existing.parentNode) existing.parentNode.removeChild(existing);
        state.mounted = false;
        state.open = false;
    }

    function boot() {
        fetch(`${apiBase}?action=widget_config&widgetId=${encodeURIComponent(widgetId)}`)
            .then(r => r.json())
            .then(cfg => {
                if (!cfg || !cfg.ok) return;
                state.config = cfg;
                mountWidget(cfg);
            })
            .catch(() => {});
    }

    window.DigitalsNovaEmbed = {
        widgetId,
        mount: () => { if (state.config && !document.getElementById('nova-saas-widget-root')) { state.mounted = false; mountWidget(state.config); } },
        destroy: destroyWidget,
        reload: () => { destroyWidget(); boot(); }
    };

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', boot);
    } else {
        boot();
    }
})();
