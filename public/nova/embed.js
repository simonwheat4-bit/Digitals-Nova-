(function () {
    'use strict';
    const currentScript = document.currentScript || document.querySelector('script[data-widget-id][src*="embed"]') || document.querySelector('script[data-widget-id]');
    const previewOnly = currentScript && currentScript.getAttribute('data-preview-only') === '1';
    const scriptSrc = currentScript && currentScript.src ? currentScript.src : 'https://digitalsnova.com/nova/embed.js';
    const baseOrigin = new URL(scriptSrc, location.href).origin;
    const qs = new URL(scriptSrc, location.href).searchParams;

    const widgetIdFromTag = (currentScript && currentScript.getAttribute('data-widget-id'))
        || qs.get('id')
        || qs.get('widgetId')
        || window.NOVA_WIDGET_ID
        || '';

    if (!previewOnly && !widgetIdFromTag) return;
    if (!previewOnly && window.__NOVA_SAAS_INIT__ === widgetIdFromTag && document.getElementById('nova-saas-widget-root')) return;
    if (!previewOnly && widgetIdFromTag) window.__NOVA_SAAS_INIT__ = widgetIdFromTag;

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

    function hexToRgb(hex) {
        let h = safeHex(hex, '#FFFFFF').slice(1);
        if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
        const n = parseInt(h.slice(0, 6), 16);
        return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 };
    }

    function mixHex(c1, c2, ratio) {
        const a = hexToRgb(c1), b = hexToRgb(c2);
        const r = Math.round(a.r + (b.r - a.r) * ratio);
        const g = Math.round(a.g + (b.g - a.g) * ratio);
        const bl = Math.round(a.b + (b.b - a.b) * ratio);
        return '#' + [r, g, bl].map(v => Math.max(0, Math.min(255, v)).toString(16).padStart(2, '0')).join('');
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

    function clampSpacing(v, fallback) {
        const n = Number(v);
        return Number.isFinite(n) ? Math.max(0, Math.min(180, Math.round(n))) : fallback;
    }

    function resolveRobotSize(theme) {
        const custom = Number(theme.robotSizePx);
        if (Number.isFinite(custom) && custom >= 48 && custom <= 140) return Math.round(custom);
        const sizeMap = { compact: 68, small: 68, medium: 87, large: 108 };
        return sizeMap[theme.sizePreset] || 87;
    }

    function createRobotSvg(theme, sizeW, sizeH) {
        const uid = 'nv3d_' + Math.random().toString(36).slice(2, 7);
        const body = safeHex(theme.robotBodyColor, '#FFFFFF');
        const isDefaultWhite = body.toUpperCase() === '#FFFFFF' || body.toUpperCase() === '#FFF';
        const shell0 = isDefaultWhite ? '#FFFFFF' : mixHex(body, '#FFFFFF', 0.25);
        const shell1 = isDefaultWhite ? '#F8FAFC' : body;
        const shell2 = isDefaultWhite ? '#E6ECF5' : mixHex(body, '#64748B', 0.16);
        const shell3 = isDefaultWhite ? '#CBD5E1' : mixHex(body, '#334155', 0.28);

        const visor = safeHex(theme.visorColor, '#0B1328');
        const visorTop = visor.toUpperCase() === '#0B1328' ? '#131F3D' : mixHex(visor, '#FFFFFF', 0.08);
        const visorBot = visor.toUpperCase() === '#0B1328' ? '#050914' : mixHex(visor, '#000000', 0.45);

        const eye = safeHex(theme.eyeGlowColor, '#60A5FA');
        const glow = safeHex(theme.accentGlowColor, safeHex(theme.primaryColor, '#5B46F6'));
        const eyeMid = eye.toUpperCase() === '#60A5FA' ? '#818CF8' : mixHex(eye, glow, 0.45);
        const eyeEnd = eye.toUpperCase() === '#60A5FA' ? '#A855F7' : mixHex(glow, '#38BDF8', 0.35);

        return `<svg class="nova-robot-svg nv-rsvg" viewBox="0 0 120 132" width="${sizeW}" height="${sizeH}" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" style="display:block;width:${sizeW}px;height:${sizeH}px;overflow:visible;flex-shrink:0;">
            <defs>
                <radialGradient id="novaGlow_${uid}" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stop-color="${glow}" stop-opacity="0.48"/>
                    <stop offset="48%" stop-color="${eye}" stop-opacity="0.22"/>
                    <stop offset="78%" stop-color="#38BDF8" stop-opacity="0.09"/>
                    <stop offset="100%" stop-color="${glow}" stop-opacity="0"/>
                </radialGradient>
                <linearGradient id="novaShell_${uid}" x1="20" y1="16" x2="100" y2="112" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stop-color="${shell0}"/>
                    <stop offset="42%" stop-color="${shell1}"/>
                    <stop offset="76%" stop-color="${shell2}"/>
                    <stop offset="100%" stop-color="${shell3}"/>
                </linearGradient>
                <linearGradient id="novaShellSheen_${uid}" x1="30" y1="22" x2="88" y2="50" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.92"/>
                    <stop offset="100%" stop-color="#E0E7FF" stop-opacity="0.1"/>
                </linearGradient>
                <linearGradient id="novaMetal_${uid}" x1="25" y1="74" x2="95" y2="118" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stop-color="#F1F5F9"/>
                    <stop offset="50%" stop-color="#94A3B8"/>
                    <stop offset="100%" stop-color="#475569"/>
                </linearGradient>
                <linearGradient id="novaVisor_${uid}" x1="32" y1="28" x2="88" y2="68" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stop-color="${visorTop}"/>
                    <stop offset="52%" stop-color="${visor}"/>
                    <stop offset="100%" stop-color="${visorBot}"/>
                </linearGradient>
                <linearGradient id="novaAccent_${uid}" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stop-color="${eye}"/>
                    <stop offset="50%" stop-color="${glow}"/>
                    <stop offset="100%" stop-color="${mixHex(glow, '#0F172A', 0.25)}"/>
                </linearGradient>
                <linearGradient id="novaEyeGrad_${uid}" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stop-color="${eye}"/>
                    <stop offset="52%" stop-color="${eyeMid}"/>
                    <stop offset="100%" stop-color="${eyeEnd}"/>
                </linearGradient>
                <filter id="novaEyeGlow_${uid}" x="-45%" y="-45%" width="190%" height="190%">
                    <feGaussianBlur stdDeviation="2.1" result="blur"/>
                    <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
                </filter>
            </defs>
            <ellipse cx="60" cy="122" rx="28" ry="6" fill="#0F172A" opacity="0.24" class="nova-shadow"/>
            <circle cx="60" cy="64" r="56" fill="url(#novaGlow_${uid})" class="nova-aura"/>
            <g class="nova-bot-float">
                <rect x="57.5" y="10" width="5" height="12" rx="2.5" fill="url(#novaMetal_${uid})"/>
                <circle cx="60" cy="9" r="5.3" fill="url(#novaAccent_${uid})" stroke="#E0E7FF" stroke-width="0.9" class="nv-ant"/>
                <path d="M35 79 C35 72, 85 72, 85 79 L89 96 C89 109, 31 109, 31 96 Z" fill="url(#novaShell_${uid})" stroke="#94A3B8" stroke-width="1.5"/>
                <circle cx="60" cy="91" r="7.8" fill="${visor}" stroke="#94A3B8" stroke-width="1.3"/>
                <circle cx="60" cy="91" r="4.5" fill="url(#novaEyeGrad_${uid})" filter="url(#novaEyeGlow_${uid})" class="nv-ant"/>
                <ellipse cx="26" cy="90" rx="6" ry="10" transform="rotate(14 26 90)" fill="url(#novaShell_${uid})" stroke="#94A3B8" stroke-width="1.35"/>
                <ellipse cx="94" cy="90" rx="6" ry="10" transform="rotate(-14 94 90)" fill="url(#novaShell_${uid})" stroke="#94A3B8" stroke-width="1.35"/>
                <rect x="22" y="21" width="76" height="54" rx="26" fill="url(#novaShell_${uid})" stroke="#94A3B8" stroke-width="1.65"/>
                <path d="M36 24 C48 22, 72 22, 84 24 C74 28, 46 28, 36 24 Z" fill="url(#novaShellSheen_${uid})"/>
                <rect x="16.5" y="40" width="7.5" height="16" rx="3.75" fill="url(#novaAccent_${uid})" stroke="#C7D2FE" stroke-width="0.8"/>
                <rect x="96" y="40" width="7.5" height="16" rx="3.75" fill="url(#novaAccent_${uid})" stroke="#C7D2FE" stroke-width="0.8"/>
                <rect x="30" y="29" width="60" height="38" rx="17" fill="url(#novaVisor_${uid})" stroke="#475569" stroke-width="1.4"/>
                <rect x="31.5" y="30.5" width="57" height="35" rx="15.5" fill="none" stroke="${eye}" stroke-opacity="0.34" stroke-width="0.9"/>
                <path d="M38 33 C48 30, 70 30, 82 34 C72 35, 50 35, 38 33 Z" fill="#FFFFFF" opacity="0.26"/>
                <g class="nova-eyes">
                    <rect x="39.5" y="39.5" width="11.5" height="14.5" rx="5.75" fill="url(#novaEyeGrad_${uid})" filter="url(#novaEyeGlow_${uid})" class="nv-eye"/>
                    <rect x="69" y="39.5" width="11.5" height="14.5" rx="5.75" fill="url(#novaEyeGrad_${uid})" filter="url(#novaEyeGlow_${uid})" class="nv-eye"/>
                    <circle cx="43.5" cy="43.8" r="2.1" fill="#FFFFFF" opacity="0.95"/>
                    <circle cx="73" cy="43.8" r="2.1" fill="#FFFFFF" opacity="0.95"/>
                </g>
            </g>
        </svg>`;
    }

    function detectBottomOffset(baseBottom) {
        let base = window.innerWidth <= 520 ? Math.min(baseBottom, 16) : baseBottom;
        base = Math.max(base, 0);
        try {
            if (window.innerWidth <= 900 && typeof document.elementFromPoint === 'function') {
                const probe = document.elementFromPoint(Math.round(window.innerWidth * 0.5), window.innerHeight - 16);
                let cur = probe;
                let steps = 0;
                while (cur && cur !== document.body && cur !== document.documentElement && steps < 10) {
                    if (cur.id === 'nova-saas-widget-root') break;
                    const cs = getComputedStyle(cur);
                    const r = cur.getBoundingClientRect();
                    if ((cs.position === 'fixed' || cs.position === 'sticky') && r.width > window.innerWidth * 0.55 && r.height >= 36 && r.height <= 96 && r.bottom >= window.innerHeight - 8) {
                        base = Math.max(baseBottom, Math.round(r.height) + 12);
                        break;
                    }
                    cur = cur.parentElement;
                    steps++;
                }
            }
        } catch { /* ignore */ }
        return Math.max(base, baseBottom === 20 ? base : baseBottom);
    }

    function applyHostIsolationStyles(host, isLeft, bottomSpacing, sideSpacing) {
        const bottomPx = detectBottomOffset(bottomSpacing);
        const sidePx = window.innerWidth <= 520 ? Math.min(sideSpacing, 14) : sideSpacing;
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

    function mount(cfg, opts) {
        opts = opts || {};
        const activeWidgetId = cfg.widgetId || widgetIdFromTag;
        const previewMode = Boolean(opts.previewMode);
        const previewToken = opts.previewToken || '';
        const mountContainer = opts.container || document.body;
        if (!mountContainer) {
            setTimeout(() => mount(cfg, opts), 40);
            return null;
        }
        const existingHost = document.getElementById('nova-saas-widget-root');
        if (existingHost) {
            try { existingHost.remove(); } catch { /* ignore */ }
        }

        let currentCfg = { ...cfg, theme: { ...(cfg.theme || {}) } };
        const theme = currentCfg.theme;
        const primary = safeHex(theme.primaryColor, '#5B46F6');
        const eyeColor = safeHex(theme.eyeGlowColor, '#60A5FA');
        const glowColor = safeHex(theme.accentGlowColor, primary);
        const isLeft = theme.position === 'left';
        const btnW = resolveRobotSize(theme);
        const btnH = Math.round(btnW * 1.08);
        const mobW = Math.min(btnW, 74);
        const mobH = Math.round(mobW * 1.08);
        const animEnabled = theme.animationEnabled !== false;
        const showGreetingBubble = theme.showLauncherGreeting === true;
        const greeting = String(theme.launcherGreeting || cfg.behavior?.welcomeMessage || `Hi! Need help from ${cfg.assistantName || 'us'}?`).replace(/\*\*/g, '').slice(0, 56);
        const safeLogoUrl = normalizeAssetUrl(theme.customLogoUrl);
        const bottomSpacing = clampSpacing(theme.bottomOffset, 20);
        const sideSpacing = clampSpacing(theme.sideOffset, 20);

        const glowRgb = hexToRgb(glowColor);
        const dropRgba = `rgba(${glowRgb.r},${glowRgb.g},${glowRgb.b},0.34)`;
        const dropHoverRgba = `rgba(${glowRgb.r},${glowRgb.g},${glowRgb.b},0.50)`;

        const host = document.createElement('div');
        host.id = 'nova-saas-widget-root';
        host.className = 'nova-saas-widget-host';
        host.setAttribute('data-widget-id', activeWidgetId);
        if (cfg.configVersion) host.setAttribute('data-config-version', cfg.configVersion);
        applyHostIsolationStyles(host, isLeft, bottomSpacing, sideSpacing);
        host.style.setProperty(
            'font-family',
            theme.fontFamily || 'system-ui,-apple-system,Segoe UI,Roboto,sans-serif',
            'important'
        );

        // Defeat host CSS rules such as Shopify Halo `div:empty { display: none }` while keeping Shadow DOM clean.
        const emptyGuard = document.createElement('span');
        emptyGuard.setAttribute('aria-hidden', 'true');
        emptyGuard.style.cssText = 'display:none !important;width:0 !important;height:0 !important;overflow:hidden !important;position:absolute !important;';
        host.appendChild(emptyGuard);

        const shadow = host.attachShadow ? host.attachShadow({ mode: 'open' }) : host;

        const style = document.createElement('style');
        style.textContent = `
            :host {
                display: block !important;
                visibility: visible !important;
                opacity: 1 !important;
                background: transparent !important;
                border: 0 !important;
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
                gap: 8px !important;
                background: transparent !important;
                visibility: visible !important;
                opacity: 1 !important;
            }
            @keyframes nvFloat { 0%,100% { transform: translateY(0px); } 50% { transform: translateY(-4.5px); } }
            @keyframes nvShadowPulse { 0%,100% { transform: scaleX(1); opacity: 0.24; } 50% { transform: scaleX(0.86); opacity: 0.14; } }
            @keyframes nvEyeBlink { 0%,92%,100% { transform: scaleY(1); } 96% { transform: scaleY(0.14); } }
            @keyframes nvPulse { 0%,100% { opacity: 1; } 50% { opacity: 0.62; } }
            .nv-row {
                display: flex !important;
                align-items: center !important;
                gap: 10px !important;
                flex-direction: ${isLeft ? 'row-reverse' : 'row'} !important;
                background: transparent !important;
                visibility: visible !important;
                opacity: 1 !important;
            }
            .nv-pill {
                background: #0F172A !important;
                color: #FFFFFF !important;
                border: 1px solid ${glowColor} !important;
                border-radius: 14px 14px 4px 14px !important;
                padding: 8px 13px !important;
                font-size: 12.5px !important;
                font-weight: 700 !important;
                line-height: 1.35 !important;
                box-shadow: 0 12px 28px rgba(15,23,42,.22) !important;
                cursor: pointer !important;
                max-width: min(250px, calc(100vw - 120px)) !important;
                white-space: nowrap !important;
                overflow: hidden !important;
                text-overflow: ellipsis !important;
                display: block !important;
                visibility: visible !important;
            }
            .nv-pill.hidden { display: none !important; }
            .nv-btn {
                width: ${btnW}px !important;
                height: ${btnH}px !important;
                min-width: ${btnW}px !important;
                min-height: ${btnH}px !important;
                max-width: none !important;
                max-height: none !important;
                border: 0 !important;
                border-radius: 0 !important;
                padding: 2px !important;
                margin: 0 !important;
                background: transparent !important;
                background-color: transparent !important;
                box-shadow: none !important;
                outline: none !important;
                cursor: pointer !important;
                display: inline-flex !important;
                align-items: center !important;
                justify-content: center !important;
                position: relative !important;
                overflow: visible !important;
                visibility: visible !important;
                opacity: 1 !important;
                pointer-events: auto !important;
                filter: drop-shadow(0 12px 20px ${dropRgba}) !important;
                transition: transform 0.28s cubic-bezier(0.22, 1, 0.36, 1), filter 0.28s ease !important;
            }
            .nv-btn:hover, .nv-btn:focus-visible {
                transform: translateY(-5px) scale(1.06) !important;
                filter: drop-shadow(0 16px 26px ${dropHoverRgba}) !important;
            }
            .nv-btn:focus-visible {
                outline: 2px solid ${glowColor} !important;
                outline-offset: 4px !important;
                border-radius: 50% !important;
            }
            .nv-robot {
                display: flex !important;
                align-items: center !important;
                justify-content: center !important;
                width: 100% !important;
                height: 100% !important;
                background: transparent !important;
                overflow: visible !important;
                pointer-events: none !important;
            }
            .nv-robot svg {
                display: block !important;
                visibility: visible !important;
                opacity: 1 !important;
                width: 100% !important;
                height: 100% !important;
                overflow: visible !important;
            }
            .nv-robot img {
                width: 68px !important;
                height: 68px !important;
                object-fit: cover !important;
                border-radius: 999px !important;
                display: block !important;
                background: transparent !important;
                box-shadow: 0 10px 24px ${dropRgba} !important;
            }
            .nova-bot-float {
                transform-origin: center !important;
                ${animEnabled ? 'animation: nvFloat 3.4s ease-in-out infinite;' : ''}
            }
            .nova-shadow {
                transform-origin: 60px 122px !important;
                ${animEnabled ? 'animation: nvShadowPulse 3.4s ease-in-out infinite;' : ''}
            }
            .nv-eye {
                transform-origin: center 47px !important;
                ${animEnabled ? 'animation: nvEyeBlink 4.6s infinite;' : ''}
            }
            .nv-ant {
                ${animEnabled ? 'animation: nvPulse 2.2s ease-in-out infinite;' : ''}
            }
            .nv-frame-box {
                width: min(392px, calc(100vw - 28px)) !important;
                height: min(600px, calc(100vh - 124px)) !important;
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
                .nv-btn {
                    width: ${mobW}px !important;
                    height: ${mobH}px !important;
                    min-width: ${mobW}px !important;
                    min-height: ${mobH}px !important;
                }
                .nv-frame-box {
                    width: calc(100vw - 24px) !important;
                    height: min(72vh, calc(100vh - 150px)) !important;
                }
                .nv-pill { display: none !important; }
            }
            @media (prefers-reduced-motion: reduce) {
                .nova-bot-float, .nova-shadow, .nv-eye, .nv-ant { animation: none !important; }
            }
        `;
        shadow.appendChild(style);

        const wrap = document.createElement('div');
        wrap.className = 'nv-wrap';

        const frameBox = document.createElement('div');
        frameBox.className = 'nv-frame-box';
        const frame = document.createElement('iframe');
        const pvParam = previewToken ? `&previewToken=${encodeURIComponent(previewToken)}` : '';
        frame.src = `${frameBase}?widgetId=${encodeURIComponent(activeWidgetId)}&apiBase=${encodeURIComponent(apiBase)}&parentOrigin=${encodeURIComponent(location.origin)}${pvParam}`;
        frame.title = cfg.assistantName || 'NOVA AI Assistant';
        frame.setAttribute('allow', 'microphone');
        frameBox.appendChild(frame);

        const row = document.createElement('div');
        row.className = 'nv-row';

        let pill = null;
        if (showGreetingBubble && greeting) {
            pill = document.createElement('button');
            pill.type = 'button';
            pill.className = 'nv-pill';
            pill.textContent = greeting;
            row.appendChild(pill);
        }

        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'nv-btn';
        btn.setAttribute('aria-label', `Open ${cfg.assistantName || 'AI Assistant'}`);
        const syncBtnDims = (curW, curH, curMobW, curMobH) => {
            const mob = window.innerWidth <= 520;
            const w = mob ? curMobW : curW;
            const h = mob ? curMobH : curH;
            btn.style.setProperty('width', `${w}px`, 'important');
            btn.style.setProperty('height', `${h}px`, 'important');
            btn.style.setProperty('min-width', `${w}px`, 'important');
            btn.style.setProperty('min-height', `${h}px`, 'important');
        };
        syncBtnDims(btnW, btnH, mobW, mobH);

        const avatarWrap = document.createElement('div');
        avatarWrap.className = 'nv-robot';

        function renderFallbackRobot() {
            avatarWrap.innerHTML = createRobotSvg(theme, btnW, btnH);
        }

        if (theme.avatarMode === 'custom_logo' && safeLogoUrl) {
            const img = document.createElement('img');
            img.src = safeLogoUrl;
            img.alt = cfg.assistantName || 'Assistant Logo';
            img.referrerPolicy = 'no-referrer';
            img.addEventListener('error', renderFallbackRobot, { once: true });
            avatarWrap.appendChild(img);
        } else if (theme.avatarMode === 'geometric') {
            avatarWrap.innerHTML = `<span style="width:62px;height:62px;border-radius:18px;background:linear-gradient(135deg,${primary},${eyeColor});display:flex;align-items:center;justify-content:center;font-weight:800;font-size:26px;color:#fff;box-shadow:0 12px 24px ${dropRgba};">${(cfg.assistantName || 'N').charAt(0).toUpperCase()}</span>`;
        } else {
            renderFallbackRobot();
        }
        btn.appendChild(avatarWrap);

        row.appendChild(btn);
        wrap.appendChild(frameBox);
        wrap.appendChild(row);
        shadow.appendChild(wrap);
        mountContainer.appendChild(host);

        let open = Boolean(opts.preserveOpen);
        if (open) {
            frameBox.classList.add('open');
            if (pill) pill.classList.add('hidden');
        }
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
                    initialConfig: currentCfg,
                    previewTheme: currentCfg.theme
                }, frameOrigin);
            } catch { /* ignore */ }
        }

        function setOpen(next) {
            open = Boolean(next);
            frameBox.classList.toggle('open', open);
            if (pill) pill.classList.toggle('hidden', open);
            if (typeof opts.onOpenChange === 'function') opts.onOpenChange(open);
            if (open) {
                pushContextToFrame();
                setTimeout(pushContextToFrame, 120);
            }
        }

        btn.addEventListener('click', () => setOpen(!open));
        if (pill) pill.addEventListener('click', () => setOpen(true));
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
            }
        });

        function detectEnvironment() {
            if (previewMode) return 'studio_preview';
            try {
                const ref = String(document.referrer || '');
                if ((window.Shopify && window.Shopify.designMode === true) || /[?&]preview_theme_id=/i.test(location.search) || /admin\.shopify\.com|shopifypreview\.com/i.test(ref)) {
                    return 'shopify_theme_editor';
                }
                if (/\.shopifypreview\.com$/i.test(location.hostname)) return 'preview';
                if (window.innerWidth < 60 || window.innerHeight < 60 || document.visibilityState === 'hidden') return 'hidden_viewport';
                if (/\.myshopify\.com$/i.test(location.hostname)) {
                    const canon = document.querySelector('link[rel="canonical"]')?.href || '';
                    if (canon && !canon.toLowerCase().includes(location.hostname.toLowerCase())) {
                        return 'preview';
                    }
                    return 'shopify_domain_alias';
                }
            } catch { /* ignore */ }
            return 'live_storefront';
        }

        function measureRenderDiagnostics() {
            const hostRect = host.getBoundingClientRect();
            const btnRect = btn.getBoundingClientRect();
            const svgOrImg = avatarWrap.querySelector('svg, img, span');
            const avatarRect = svgOrImg ? svgOrImg.getBoundingClientRect() : { width: 0, height: 0 };
            const hs = window.getComputedStyle(host);
            const bs = window.getComputedStyle(btn);
            const hostVisible = hs.display !== 'none' && hs.visibility !== 'hidden' && parseFloat(hs.opacity || '1') > 0;
            const btnVisible = bs.display !== 'none' && bs.visibility !== 'hidden' && parseFloat(bs.opacity || '1') > 0;
            const hasBox = btnRect.width >= 36 && btnRect.height >= 36;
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
                robotRendered: Boolean(svgOrImg && (avatarRect.width >= 20 || theme.avatarMode === 'geometric')),
                launcherVisible: Boolean(hostVisible && btnVisible && hasBox && inViewport && hitVisible),
                chatFunctional: Boolean(frame.isConnected && (frameReady || frameBox.contains(frame))),
                transparentBackground: bs.backgroundColor === 'rgba(0, 0, 0, 0)' || bs.backgroundColor === 'transparent',
                shopifyDesignMode: Boolean(window.Shopify && window.Shopify.designMode === true),
                documentHidden: document.visibilityState === 'hidden' || Boolean(document.hidden),
                environment: detectEnvironment(),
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

        let deferredRetryDone = false;
        let deferredVisBound = false;
        function reportRenderDiagnostics(forceUpdate) {
            if (previewMode) return;
            const env = detectEnvironment();
            if (env === 'hidden_viewport' || window.innerWidth < 60 || window.innerHeight < 60 || document.visibilityState === 'hidden') {
                if (!deferredVisBound) {
                    deferredVisBound = true;
                    const wake = () => {
                        if (window.innerWidth >= 60 && window.innerHeight >= 60 && document.visibilityState !== 'hidden') {
                            reapply();
                            setTimeout(() => reportRenderDiagnostics(true), 350);
                        }
                    };
                    document.addEventListener('visibilitychange', wake, { once: true });
                    window.addEventListener('resize', wake, { once: true });
                }
                return;
            }
            if (renderPingSent && !forceUpdate) return;
            const diag = measureRenderDiagnostics();
            if (!diag.launcherVisible && !deferredRetryDone && env === 'live_storefront') {
                deferredRetryDone = true;
                reapply();
                setTimeout(() => reportRenderDiagnostics(forceUpdate), 550);
                return;
            }
            renderPingSent = true;
            try {
                fetch(`${apiBase}?action=widget_verify_install`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        widgetId: activeWidgetId,
                        domain: location.hostname,
                        platform: platformHint,
                        environment: env,
                        renderDiagnostics: diag
                    }),
                    keepalive: true
                }).catch(() => {});
            } catch { /* ignore */ }
        }

        function applyLiveThemePatch(nextTheme) {
            const nt = { ...currentCfg.theme, ...(nextTheme || {}) };
            currentCfg.theme = nt;
            const nPrimary = safeHex(nt.primaryColor, '#5B46F6');
            const nEye = safeHex(nt.eyeGlowColor, '#60A5FA');
            const nGlow = safeHex(nt.accentGlowColor, nPrimary);
            const nLeft = nt.position === 'left';
            const nW = resolveRobotSize(nt);
            const nH = Math.round(nW * 1.08);
            const nMobW = Math.min(nW, 74);
            const nMobH = Math.round(nMobW * 1.08);
            const nAnim = nt.animationEnabled !== false;
            const nBottom = clampSpacing(nt.bottomOffset, 20);
            const nSide = clampSpacing(nt.sideOffset, 20);
            const nGlowRgb = hexToRgb(nGlow);
            const nDropRgba = `rgba(${nGlowRgb.r},${nGlowRgb.g},${nGlowRgb.b},0.34)`;
            const nLogo = normalizeAssetUrl(nt.customLogoUrl);

            applyHostIsolationStyles(host, nLeft, nBottom, nSide);
            wrap.style.setProperty('align-items', nLeft ? 'flex-start' : 'flex-end', 'important');
            row.style.setProperty('flex-direction', nLeft ? 'row-reverse' : 'row', 'important');

            const targetW = window.innerWidth <= 520 ? nMobW : nW;
            const targetH = window.innerWidth <= 520 ? nMobH : nH;
            btn.style.setProperty('width', `${targetW}px`, 'important');
            btn.style.setProperty('height', `${targetH}px`, 'important');
            btn.style.setProperty('min-width', `${targetW}px`, 'important');
            btn.style.setProperty('min-height', `${targetH}px`, 'important');
            btn.style.setProperty('filter', `drop-shadow(0 12px 20px ${nDropRgba})`, 'important');

            avatarWrap.innerHTML = '';
            if (nt.avatarMode === 'custom_logo' && nLogo) {
                const img = document.createElement('img');
                img.src = nLogo;
                img.alt = currentCfg.assistantName || 'Assistant Logo';
                img.referrerPolicy = 'no-referrer';
                img.addEventListener('error', () => { avatarWrap.innerHTML = createRobotSvg(nt, nW, nH); }, { once: true });
                avatarWrap.appendChild(img);
            } else if (nt.avatarMode === 'geometric') {
                avatarWrap.innerHTML = `<span style="width:62px;height:62px;border-radius:18px;background:linear-gradient(135deg,${nPrimary},${nEye});display:flex;align-items:center;justify-content:center;font-weight:800;font-size:26px;color:#fff;box-shadow:0 12px 24px ${nDropRgba};">${(currentCfg.assistantName || 'N').charAt(0).toUpperCase()}</span>`;
            } else {
                avatarWrap.innerHTML = createRobotSvg(nt, nW, nH);
            }

            const floatEl = avatarWrap.querySelector('.nova-bot-float');
            const shEl = avatarWrap.querySelector('.nova-shadow');
            const antEls = avatarWrap.querySelectorAll('.nv-ant');
            const eyeEls = avatarWrap.querySelectorAll('.nv-eye');
            if (floatEl) floatEl.style.animation = nAnim ? 'nvFloat 3.4s ease-in-out infinite' : 'none';
            if (shEl) shEl.style.animation = nAnim ? 'nvShadowPulse 3.4s ease-in-out infinite' : 'none';
            eyeEls.forEach(el => { el.style.animation = nAnim ? 'nvEyeBlink 4.6s infinite' : 'none'; });
            antEls.forEach(el => { el.style.animation = nAnim ? 'nvPulse 2.2s ease-in-out infinite' : 'none'; });

            const wantPill = nt.showLauncherGreeting === true;
            const pillTxt = String(nt.launcherGreeting || currentCfg.behavior?.welcomeMessage || `Hi! Need help from ${currentCfg.assistantName || 'us'}?`).replace(/\*\*/g, '').slice(0, 56);
            if (wantPill && pillTxt) {
                if (!pill) {
                    pill = document.createElement('button');
                    pill.type = 'button';
                    pill.className = 'nv-pill';
                    pill.addEventListener('click', () => setOpen(true));
                    row.insertBefore(pill, btn);
                }
                pill.textContent = pillTxt;
                pill.style.setProperty('border-color', nGlow, 'important');
                pill.classList.toggle('hidden', open);
            } else if (pill) {
                pill.remove();
                pill = null;
            }

            try {
                if (frame.contentWindow) {
                    frame.contentWindow.postMessage({ type: 'nova_preview_theme', theme: nt }, frameOrigin);
                }
            } catch { /* ignore */ }
        }

        const reapply = () => {
            const curT = currentCfg.theme || {};
            const cW = resolveRobotSize(curT);
            const cH = Math.round(cW * 1.08);
            syncBtnDims(cW, cH, Math.min(cW, 74), Math.round(Math.min(cW, 74) * 1.08));
            applyHostIsolationStyles(host, curT.position === 'left', clampSpacing(curT.bottomOffset, 20), clampSpacing(curT.sideOffset, 20));
        };
        window.addEventListener('resize', reapply);
        if (!previewMode) {
            window.addEventListener('load', () => {
                reapply();
                requestAnimationFrame(() => requestAnimationFrame(() => setTimeout(() => reportRenderDiagnostics(true), 250)));
            }, { once: true });
        }

        requestAnimationFrame(() => {
            reapply();
            if (!previewMode) {
                requestAnimationFrame(() => {
                    setTimeout(() => {
                        reapply();
                        reportRenderDiagnostics(false);
                    }, 450);
                });
            }
        });

        return {
            host,
            setOpen,
            isOpen: () => open,
            updateTheme: applyLiveThemePatch,
            getDiagnostics: measureRenderDiagnostics
        };
    }

    window.NovaEmbedWidget = { mount, resolveRobotSize, clampSpacing };

    if (!previewOnly && widgetIdFromTag) {
        fetch(`${apiBase}?action=widget_config&widgetId=${encodeURIComponent(widgetIdFromTag)}&_=${Date.now()}`, { cache: 'no-store' })
            .then(r => r.json())
            .then(cfg => {
                if (cfg && cfg.ok) mount(cfg);
            })
            .catch(() => {});
    }
})();
