(function () {
    'use strict';
    const currentScript = document.currentScript || document.querySelector('script[data-widget-id][src*="embed"]') || document.querySelector('script[data-widget-id]');
    const scriptSrc = currentScript && currentScript.src ? currentScript.src : 'https://digitalsnova.com/nova/embed.js';
    const baseOrigin = new URL(scriptSrc, location.href).origin;
    const qs = new URL(scriptSrc, location.href).searchParams;

    const widgetId = (currentScript && currentScript.getAttribute('data-widget-id'))
        || qs.get('id')
        || qs.get('widgetId')
        || window.NOVA_WIDGET_ID
        || '';

    if (!widgetId) return;
    if (window.__NOVA_SAAS_INIT__ === widgetId && document.getElementById('nova-saas-widget-root')) return;
    window.__NOVA_SAAS_INIT__ = widgetId;

    const apiBase = (currentScript && currentScript.getAttribute('data-api-base')) || `${baseOrigin}/api/nova-saas.php`;
    const frameBase = (currentScript && currentScript.getAttribute('data-frame-url')) || `${baseOrigin}/nova/frame.html`;
    const frameOrigin = new URL(frameBase, baseOrigin).origin;
    const platformHint = (currentScript && currentScript.getAttribute('data-platform')) || detectPlatform();

    function detectPlatform() {
        try {
            if (window.Shopify) return 'shopify';
            if (document.querySelector('meta[name="generator"][content*="WordPress"]')) return 'wordpress';
            if (window.__NEXT_DATA__) return 'nextjs';
            if (document.querySelector('[data-reactroot], #__next, #root')) return 'react';
        } catch { /* ignore */ }
        return 'html';
    }

    function safeHex(val, fallback) {
        const s = String(val || '').trim();
        return /^#[0-9a-fA-F]{3,8}$/.test(s) ? s : fallback;
    }

    function normalizeAssetUrl(rawUrl) {
        const s = String(rawUrl || '').trim();
        if (!s || /^javascript:|^vbscript:|^data:image\/svg\+xml/i.test(s)) return '';
        if (s.startsWith('//')) return 'https:' + s;
        if (s.startsWith('/')) return '';
        try {
            const parsed = new URL(s);
            if (!['http:', 'https:'].includes(parsed.protocol)) return '';
            const isLocal = /^(localhost|127\.0\.0\.1|0\.0\.0\.0|\[::1\])$/i.test(parsed.hostname)
                || /^192\.168\.|^10\.|^172\.(1[6-9]|2\d|3[01])\./.test(parsed.hostname);
            if (parsed.protocol === 'http:' && !isLocal) {
                parsed.protocol = 'https:';
            }
            return parsed.href;
        } catch {
            return '';
        }
    }

    function createRobotSvg(theme, sizePx) {
        const body = safeHex(theme.robotBodyColor, '#FFFFFF');
        const visor = safeHex(theme.visorColor, '#0B1328');
        const eye = safeHex(theme.eyeGlowColor, '#60A5FA');
        const glow = safeHex(theme.accentGlowColor, safeHex(theme.primaryColor, '#5B46F6'));
        const stroke = safeHex(theme.primaryColor, '#5B46F6');
        const s = Math.max(24, Math.round(sizePx * 0.64));
        return `<svg class="nv-rsvg" viewBox="0 0 120 124" width="${s}" height="${s}" fill="none" aria-hidden="true" style="display:block;width:${s}px;height:${s}px;flex-shrink:0;">
            <defs>
                <radialGradient id="nvHalo" cx="50%" cy="45%" r="55%">
                    <stop offset="0%" stop-color="${glow}" stop-opacity="0.34"/>
                    <stop offset="100%" stop-color="${glow}" stop-opacity="0"/>
                </radialGradient>
            </defs>
            <circle cx="60" cy="56" r="46" fill="url(#nvHalo)"/>
            <rect x="57.5" y="7" width="5" height="12" rx="2.5" fill="${stroke}"/>
            <circle class="nv-ant" cx="60" cy="6" r="5" fill="${eye}"/>
            <rect x="20" y="18" width="80" height="58" rx="26" fill="${body}" stroke="${stroke}" stroke-width="3.5"/>
            <rect x="29" y="27" width="62" height="40" rx="18" fill="${visor}"/>
            <rect class="nv-eye" x="40" y="40" width="11" height="14" rx="5.5" fill="${eye}"/>
            <rect class="nv-eye" x="69" y="40" width="11" height="14" rx="5.5" fill="${eye}"/>
            <path d="M46 58c4.5 4.2 23.5 4.2 28 0" stroke="${eye}" stroke-width="3" stroke-linecap="round"/>
            <rect x="36" y="80" width="48" height="30" rx="14" fill="${body}" stroke="${stroke}" stroke-width="3"/>
            <circle cx="60" cy="95" r="5.5" fill="${glow}"/>
        </svg>`;
    }

    function detectBottomOffset() {
        let base = window.innerWidth <= 520 ? 14 : 20;
        try {
            if (window.innerWidth <= 900 && typeof document.elementFromPoint === 'function') {
                const probe = document.elementFromPoint(Math.round(window.innerWidth * 0.5), window.innerHeight - 16);
                let cur = probe;
                let steps = 0;
                while (cur && cur !== document.body && cur !== document.documentElement && steps < 6) {
                    if (cur.id === 'nova-saas-widget-root') break;
                    const cs = getComputedStyle(cur);
                    const r = cur.getBoundingClientRect();
                    if ((cs.position === 'fixed' || cs.position === 'sticky') && r.width > window.innerWidth * 0.55 && r.height >= 36 && r.height <= 96 && r.bottom >= window.innerHeight - 8) {
                        base = Math.max(base, Math.round(r.height) + 14);
                        break;
                    }
                    cur = cur.parentElement;
                    steps++;
                }
            }
        } catch { /* ignore */ }
        return base;
    }

    function applyHostIsolationStyles(host, isLeft) {
        const bottomPx = detectBottomOffset();
        const sidePx = window.innerWidth <= 520 ? 12 : 20;
        const rules = [
            ['all', 'initial'],
            ['position', 'fixed'],
            ['bottom', `${bottomPx}px`],
            ['top', 'auto'],
            ['left', isLeft ? `${sidePx}px` : 'auto'],
            ['right', isLeft ? 'auto' : `${sidePx}px`],
            ['display', 'block'],
            ['visibility', 'visible'],
            ['opacity', '1'],
            ['width', 'auto'],
            ['height', 'auto'],
            ['min-width', '0'],
            ['min-height', '0'],
            ['max-width', 'none'],
            ['max-height', 'none'],
            ['margin', '0'],
            ['padding', '0'],
            ['border', '0'],
            ['background', 'transparent'],
            ['overflow', 'visible'],
            ['transform', 'none'],
            ['filter', 'none'],
            ['clip', 'auto'],
            ['clip-path', 'none'],
            ['pointer-events', 'auto'],
            ['z-index', '2147483647'],
            ['box-sizing', 'border-box'],
            ['color-scheme', 'normal']
        ];
        for (let i = 0; i < rules.length; i++) {
            host.style.setProperty(rules[i][0], rules[i][1], 'important');
        }
    }

    function mount(cfg) {
        if (!document.body) {
            setTimeout(() => mount(cfg), 40);
            return;
        }
        const existingHost = document.getElementById('nova-saas-widget-root');
        if (existingHost) {
            try { existingHost.remove(); } catch { /* ignore */ }
        }

        const theme = cfg.theme || {};
        const primary = safeHex(theme.primaryColor, '#5B46F6');
        const secondary = safeHex(theme.secondaryColor, '#14B8A6');
        const glowColor = safeHex(theme.accentGlowColor, primary);
        const isLeft = theme.position === 'left';
        const sizeMap = { compact: 54, small: 54, medium: 64, large: 74 };
        const btnPx = sizeMap[theme.sizePreset] || 64;
        const animEnabled = theme.animationEnabled !== false;
        const greeting = String(theme.launcherGreeting || cfg.behavior?.welcomeMessage || `Hi! Need help from ${cfg.assistantName || 'us'}?`).replace(/\*\*/g, '').slice(0, 56);
        const safeLogoUrl = normalizeAssetUrl(theme.customLogoUrl);

        const host = document.createElement('div');
        host.id = 'nova-saas-widget-root';
        host.className = 'nova-saas-widget-host';
        host.setAttribute('data-widget-id', widgetId);
        if (cfg.configVersion) host.setAttribute('data-config-version', cfg.configVersion);
        applyHostIsolationStyles(host, isLeft);
        host.style.setProperty(
            'font-family',
            theme.fontFamily || 'system-ui,-apple-system,Segoe UI,Roboto,sans-serif',
            'important'
        );

        // Defeat host CSS rules such as Shopify Halo `div:empty { display: none }` while keeping Shadow DOM clean (no <slot> projects this span).
        const emptyGuard = document.createElement('span');
        emptyGuard.setAttribute('aria-hidden', 'true');
        emptyGuard.style.cssText = 'display:none !important;width:0 !important;height:0 !important;overflow:hidden !important;position:absolute !important;';
        host.appendChild(emptyGuard);

        const shadow = host.attachShadow ? host.attachShadow({ mode: 'open' }) : host;

        const style = document.createElement('style');
        style.textContent = `
            :host {
                all: initial !important;
                position: fixed !important;
                bottom: 20px !important;
                ${isLeft ? 'left: 20px !important; right: auto !important;' : 'right: 20px !important; left: auto !important;'}
                z-index: 2147483647 !important;
                display: block !important;
                visibility: visible !important;
                opacity: 1 !important;
                width: auto !important;
                height: auto !important;
                pointer-events: auto !important;
                overflow: visible !important;
                font-family: ${theme.fontFamily ? `'${String(theme.fontFamily).replace(/['"]/g, '')}', ` : ''}system-ui, -apple-system, Segoe UI, Roboto, sans-serif !important;
                line-height: 1.4 !important;
                box-sizing: border-box !important;
            }
            *, *::before, *::after { box-sizing: border-box; }
            .nv-wrap {
                position: relative !important;
                display: flex !important;
                flex-direction: column !important;
                align-items: ${isLeft ? 'flex-start' : 'flex-end'} !important;
                gap: 10px !important;
                visibility: visible !important;
                opacity: 1 !important;
            }
            @keyframes nvFloat { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-4px); } }
            @keyframes nvEyeBlink { 0%,92%,100% { transform: scaleY(1); } 96% { transform: scaleY(0.15); } }
            @keyframes nvPulse { 0%,100% { opacity: 1; } 50% { opacity: 0.55; } }
            .nv-row {
                display: flex !important;
                align-items: center !important;
                gap: 10px !important;
                flex-direction: ${isLeft ? 'row-reverse' : 'row'} !important;
                visibility: visible !important;
                opacity: 1 !important;
            }
            .nv-pill {
                background: #FFFFFF !important;
                color: #0F172A !important;
                border: 1px solid #E2E8F0 !important;
                border-radius: 999px !important;
                padding: 8px 14px !important;
                font-size: 13px !important;
                font-weight: 600 !important;
                line-height: 1.3 !important;
                box-shadow: 0 10px 26px rgba(15,23,42,.14) !important;
                cursor: pointer !important;
                max-width: min(260px, calc(100vw - 110px)) !important;
                white-space: nowrap !important;
                overflow: hidden !important;
                text-overflow: ellipsis !important;
                transition: opacity .2s ease, transform .2s ease !important;
                display: block !important;
                visibility: visible !important;
            }
            .nv-pill.dark { background: #111827 !important; color: #F8FAFC !important; border-color: #334155 !important; }
            .nv-pill.hidden { display: none !important; }
            .nv-btn {
                width: ${btnPx}px !important;
                height: ${btnPx}px !important;
                min-width: ${btnPx}px !important;
                min-height: ${btnPx}px !important;
                max-width: none !important;
                max-height: none !important;
                border-radius: 999px !important;
                border: 2px solid rgba(255,255,255,.34) !important;
                padding: 0 !important;
                margin: 0 !important;
                background: linear-gradient(135deg, ${primary}, ${secondary}) !important;
                color: #fff !important;
                box-shadow: 0 12px 30px ${glowColor}55 !important;
                cursor: pointer !important;
                display: flex !important;
                align-items: center !important;
                justify-content: center !important;
                position: relative !important;
                overflow: hidden !important;
                visibility: visible !important;
                opacity: 1 !important;
                pointer-events: auto !important;
                transition: transform .18s ease, box-shadow .18s ease !important;
                ${animEnabled ? 'animation: nvFloat 3.6s ease-in-out infinite;' : ''}
            }
            .nv-btn:hover { transform: scale(1.06) !important; box-shadow: 0 16px 36px ${glowColor}70 !important; }
            .nv-robot {
                display: flex !important;
                align-items: center !important;
                justify-content: center !important;
                width: 100% !important;
                height: 100% !important;
                pointer-events: none !important;
            }
            .nv-robot svg { display: block !important; visibility: visible !important; opacity: 1 !important; }
            .nv-robot img { width: 100% !important; height: 100% !important; object-fit: cover !important; border-radius: 999px !important; display: block !important; }
            .nv-eye { transform-origin: center; ${animEnabled ? 'animation: nvEyeBlink 4.6s infinite;' : ''} }
            .nv-ant { ${animEnabled ? 'animation: nvPulse 2.2s ease-in-out infinite;' : ''} }
            .nv-frame-box {
                width: min(392px, calc(100vw - 28px)) !important;
                height: min(600px, calc(100vh - 108px)) !important;
                background: #FFFFFF !important;
                border-radius: 18px !important;
                overflow: hidden !important;
                box-shadow: 0 24px 64px rgba(15,23,42,.26) !important;
                border: 1px solid rgba(15,23,42,.10) !important;
                display: none !important;
                position: relative !important;
                z-index: 2147483647 !important;
            }
            .nv-frame-box.open { display: block !important; visibility: visible !important; opacity: 1 !important; }
            .nv-frame-box iframe {
                width: 100% !important;
                height: 100% !important;
                min-width: 100% !important;
                min-height: 100% !important;
                border: 0 !important;
                margin: 0 !important;
                padding: 0 !important;
                display: block !important;
                background: #FFFFFF !important;
            }
            @media (max-width: 520px) {
                :host {
                    bottom: 14px !important;
                    ${isLeft ? 'left: 12px !important; right: auto !important;' : 'right: 12px !important; left: auto !important;'}
                }
                .nv-frame-box {
                    width: calc(100vw - 24px) !important;
                    height: min(72vh, calc(100vh - 150px)) !important;
                }
                .nv-pill { display: none !important; }
            }
        `;
        shadow.appendChild(style);

        const wrap = document.createElement('div');
        wrap.className = 'nv-wrap';

        const frameBox = document.createElement('div');
        frameBox.className = 'nv-frame-box';
        const frame = document.createElement('iframe');
        frame.src = `${frameBase}?widgetId=${encodeURIComponent(widgetId)}&apiBase=${encodeURIComponent(apiBase)}&parentOrigin=${encodeURIComponent(location.origin)}`;
        frame.title = cfg.assistantName || 'NOVA AI Assistant';
        frame.setAttribute('allow', 'microphone');
        frameBox.appendChild(frame);

        const row = document.createElement('div');
        row.className = 'nv-row';

        const pill = document.createElement('button');
        pill.type = 'button';
        pill.className = `nv-pill ${theme.surfaceTheme === 'dark' ? 'dark' : ''}`;
        pill.textContent = greeting;

        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'nv-btn';
        btn.setAttribute('aria-label', `Open ${cfg.assistantName || 'AI Assistant'}`);

        const avatarWrap = document.createElement('div');
        avatarWrap.className = 'nv-robot';

        function renderFallbackRobot() {
            avatarWrap.innerHTML = createRobotSvg(theme, btnPx);
        }

        if (theme.avatarMode === 'custom_logo' && safeLogoUrl) {
            const img = document.createElement('img');
            img.src = safeLogoUrl;
            img.alt = cfg.assistantName || 'Assistant Logo';
            img.referrerPolicy = 'no-referrer';
            img.addEventListener('error', renderFallbackRobot, { once: true });
            avatarWrap.appendChild(img);
        } else if (theme.avatarMode === 'geometric') {
            avatarWrap.innerHTML = `<span style="font-weight:800;font-size:${Math.round(btnPx * 0.38)}px;color:#fff;">${(cfg.assistantName || 'N').charAt(0).toUpperCase()}</span>`;
        } else {
            renderFallbackRobot();
        }
        btn.appendChild(avatarWrap);

        row.appendChild(pill);
        row.appendChild(btn);
        wrap.appendChild(frameBox);
        wrap.appendChild(row);
        shadow.appendChild(wrap);
        document.body.appendChild(host);

        let open = false;
        let frameReady = false;
        let renderPingSent = false;

        function pushContextToFrame() {
            try {
                if (!frame.contentWindow) return;
                frame.contentWindow.postMessage({
                    type: 'nova_page_context',
                    payload: {
                        url: location.href,
                        title: document.title,
                        domain: location.hostname
                    },
                    initialConfig: cfg
                }, frameOrigin);
            } catch { /* ignore */ }
        }

        function setOpen(next) {
            open = next;
            frameBox.classList.toggle('open', open);
            pill.classList.toggle('hidden', open);
            if (open) {
                pushContextToFrame();
                setTimeout(pushContextToFrame, 120);
            }
        }

        btn.addEventListener('click', () => setOpen(!open));
        pill.addEventListener('click', () => setOpen(true));
        frame.addEventListener('load', () => {
            frameReady = true;
            pushContextToFrame();
        });

        window.addEventListener('message', (ev) => {
            if (ev.origin !== frameOrigin && ev.source !== frame.contentWindow) return;
            if (!ev.data || typeof ev.data !== 'object') return;
            if (ev.data.type === 'nova_widget_close') setOpen(false);
            if (ev.data.type === 'nova_widget_ready') {
                frameReady = true;
                pushContextToFrame();
                if (!renderPingSent) reportRenderDiagnostics(true);
            }
        });

        function measureRenderDiagnostics() {
            const hostRect = host.getBoundingClientRect();
            const btnRect = btn.getBoundingClientRect();
            const svgOrImg = avatarWrap.querySelector('svg, img, span');
            const avatarRect = svgOrImg ? svgOrImg.getBoundingClientRect() : { width: 0, height: 0 };
            const hs = window.getComputedStyle(host);
            const bs = window.getComputedStyle(btn);
            const hostVisible = hs.display !== 'none' && hs.visibility !== 'hidden' && parseFloat(hs.opacity || '1') > 0;
            const btnVisible = bs.display !== 'none' && bs.visibility !== 'hidden' && parseFloat(bs.opacity || '1') > 0;
            const hasBox = btnRect.width >= 24 && btnRect.height >= 24;
            const inViewport = btnRect.right > 0 && btnRect.bottom > 0 && btnRect.left < window.innerWidth && btnRect.top < window.innerHeight;
            let hitVisible = true;
            let occludedBy = '';
            if (hasBox && inViewport && typeof document.elementFromPoint === 'function') {
                const cx = Math.max(1, Math.min(window.innerWidth - 2, btnRect.left + btnRect.width / 2));
                const cy = Math.max(1, Math.min(window.innerHeight - 2, btnRect.top + btnRect.height / 2));
                const hit = document.elementFromPoint(cx, cy);
                if (hit && hit !== host && !host.contains(hit)) {
                    hitVisible = false;
                    occludedBy = `${String(hit.tagName || '').toLowerCase()}${hit.id ? '#' + hit.id : ''}`;
                }
            }
            const reasons = [];
            if (hs.display === 'none') reasons.push('host display:none');
            if (!hasBox) reasons.push(`zero button box ${Math.round(btnRect.width)}x${Math.round(btnRect.height)}`);
            if (!btnVisible) reasons.push('launcher CSS hidden');
            if (!hitVisible && occludedBy) reasons.push(`occluded by ${occludedBy}`);
            return {
                scriptLoaded: true,
                configRetrieved: Boolean(cfg && cfg.ok),
                containerMounted: Boolean(host.isConnected && document.body.contains(host)),
                robotRendered: Boolean(svgOrImg && (avatarRect.width >= 12 || theme.avatarMode === 'geometric')),
                launcherVisible: Boolean(hostVisible && btnVisible && hasBox && inViewport && hitVisible),
                chatFunctional: Boolean(frame.isConnected && (frameReady || frameBox.contains(frame))),
                boundingBox: {
                    width: Math.round(btnRect.width),
                    height: Math.round(btnRect.height),
                    hostDisplay: hs.display,
                    hostWidth: Math.round(hostRect.width),
                    hostHeight: Math.round(hostRect.height)
                },
                viewport: { width: window.innerWidth, height: window.innerHeight },
                occludedBy,
                reason: reasons.join('; ')
            };
        }

        function reportRenderDiagnostics(forceUpdate) {
            if (renderPingSent && !forceUpdate) return;
            renderPingSent = true;
            try {
                const diag = measureRenderDiagnostics();
                fetch(`${apiBase}?action=widget_verify_install`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        widgetId,
                        domain: location.hostname,
                        platform: platformHint,
                        renderDiagnostics: diag
                    }),
                    keepalive: true
                }).catch(() => {});
            } catch { /* ignore */ }
        }

        window.addEventListener('resize', () => applyHostIsolationStyles(host, isLeft));
        window.addEventListener('load', () => applyHostIsolationStyles(host, isLeft), { once: true });
        // Re-assert host visibility after first layout frame and after deferred theme toolbars settle, then measure actual proof.
        requestAnimationFrame(() => {
            applyHostIsolationStyles(host, isLeft);
            setTimeout(() => {
                applyHostIsolationStyles(host, isLeft);
                reportRenderDiagnostics(false);
            }, 420);
        });
    }

    fetch(`${apiBase}?action=widget_config&widgetId=${encodeURIComponent(widgetId)}&_=${Date.now()}`, { cache: 'no-store' })
        .then(r => r.json())
        .then(cfg => {
            if (cfg && cfg.ok) mount(cfg);
        })
        .catch(() => {});
})();
