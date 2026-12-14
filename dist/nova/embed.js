/**
 * NOVA AI for Business — Universal Asynchronous Embed Loader
 * Lightweight isolated launcher + sandboxed iframe container.
 * Zero broad DOM scanning, zero main-thread blocking, zero host CSS collisions.
 */
(function () {
    'use strict';
    if (window.__NOVA_SAAS_EMBED_LOADED__) return;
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

    function createRobotSvg(primary, secondary) {
        return `<svg viewBox="0 0 64 64" width="38" height="38" fill="none" aria-hidden="true">
            <defs>
                <linearGradient id="nvEmbBody" x1="10" y1="8" x2="54" y2="56" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stop-color="#FFFFFF"/><stop offset="100%" stop-color="#E2E8F0"/>
                </linearGradient>
                <linearGradient id="nvEmbGlow" x1="0" y1="0" x2="64" y2="64">
                    <stop offset="0%" stop-color="${primary}"/><stop offset="100%" stop-color="${secondary}"/>
                </linearGradient>
            </defs>
            <circle cx="32" cy="7" r="3.5" fill="${secondary}"/>
            <rect x="30.5" y="9" width="3" height="6" rx="1.5" fill="${primary}"/>
            <rect x="11" y="14" width="42" height="32" rx="15" fill="url(#nvEmbBody)" stroke="url(#nvEmbGlow)" stroke-width="2.5"/>
            <rect x="17" y="21" width="30" height="16" rx="8" fill="#0B1221"/>
            <ellipse cx="25.5" cy="29" rx="3" ry="3.8" fill="#67E8F9"/>
            <ellipse cx="38.5" cy="29" rx="3" ry="3.8" fill="#67E8F9"/>
            <path d="M26 33.5C28.5 35.5 35.5 35.5 38 33.5" stroke="#818CF8" stroke-width="1.8" stroke-linecap="round"/>
            <rect x="21" y="48" width="22" height="8" rx="4" fill="url(#nvEmbGlow)" opacity="0.9"/>
        </svg>`;
    }

    function mountWidget(cfg) {
        if (state.mounted) return;
        state.mounted = true;
        const theme = cfg.theme || {};
        const primary = /^#[0-9a-fA-F]{3,8}$/.test(theme.primaryColor || '') ? theme.primaryColor : '#5B46F6';
        const secondary = /^#[0-9a-fA-F]{3,8}$/.test(theme.secondaryColor || '') ? theme.secondaryColor : '#14B8A6';
        const isLeft = theme.position === 'left';
        const sizeMap = { small: 54, medium: 62, large: 70 };
        const btnPx = sizeMap[theme.sizePreset] || 62;

        const host = document.createElement('div');
        host.id = 'nova-saas-widget-root';
        host.setAttribute('data-widget-id', widgetId);
        host.style.cssText = `position:fixed;bottom:20px;${isLeft ? 'left:20px' : 'right:20px'};z-index:2147483000;font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif;`;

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
            .nv-frame-box{width:min(395px,calc(100vw - 24px));height:min(620px,calc(100vh - 104px));border-radius:20px;overflow:hidden;box-shadow:0 24px 64px rgba(2,6,23,.28);border:1px solid rgba(15,23,42,.12);background:#fff;display:none}
            .nv-frame-box.open{display:block}
            .nv-frame{width:100%;height:100%;border:0;display:block}
            @media(max-width:640px){.nv-frame-box{width:calc(100vw - 20px);height:min(78vh,560px)}.nv-pill{display:none}}
            @media(prefers-reduced-motion:reduce){.nv-btn,.nv-pill{transition:none}}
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
            btn.innerHTML = createRobotSvg(primary, secondary);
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
                body: JSON.stringify({ widgetId, domain: location.hostname, platform: overridePlatform })
            }).catch(() => {});
        } catch {}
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

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', boot);
    } else {
        boot();
    }
})();
