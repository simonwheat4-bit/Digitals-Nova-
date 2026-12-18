<?php
// RankPulse AI — Platform/Business/Page Classification, Tech Fingerprinting, Public DNS & Action Plan (PHP)

function rpDetectTechnologies(string $html, array $headers): array {
    $lowH = [];
    foreach ($headers as $k => $v) $lowH[strtolower((string)$k)] = (string)$v;
    $server = $lowH['server'] ?? '';
    $techs = [];
    $add = function(string $name, string $category, string $icon, string $confidence, string $details, string $version = '') use (&$techs) {
        $techs[] = compact('name', 'category', 'icon', 'version', 'confidence', 'details');
    };

    if (preg_match('/cdn\.shopify\.com|Shopify\.shop/i', $html)) $add('Shopify', 'Ecommerce / CMS', '🛍️', 'high', 'Matched Shopify CDN / storefront script');
    if (preg_match('/\/wp-content\/|\/wp-includes\//i', $html)) {
        preg_match('/content="WordPress\s*([0-9.]+)"/i', $html, $m);
        $add('WordPress', 'CMS', '📝', 'high', 'Matched wp-content/wp-includes paths', $m[1] ?? '');
    }
    if (preg_match('/wp-content\/plugins\/woocommerce|woocommerce/i', $html)) $add('WooCommerce', 'Ecommerce', '🛒', str_contains($html, 'wp-content/plugins/woocommerce') ? 'high' : 'medium', 'Matched WooCommerce storefront markup');
    if (preg_match('/\/static\/version\d+\/|Magento_|mage\/cookies/i', $html)) $add('Magento', 'Ecommerce', '🧱', 'medium', 'Matched Magento patterns');
    if (preg_match('/static\.wixstatic\.com|wix-warmup-data/i', $html)) $add('Wix', 'CMS / Builder', '✨', 'high', 'Matched Wix CDN');
    if (preg_match('/website-files\.com|data-wf-domain|Webflow/i', $html)) $add('Webflow', 'CMS / Builder', '🎨', 'high', 'Matched Webflow markers');
    if (preg_match('/static1\.squarespace\.com|Squarespace\.Constants/i', $html)) $add('Squarespace', 'CMS / Builder', '⬛', 'high', 'Matched Squarespace CDN');
    if (preg_match('/\/_next\/static|__NEXT_DATA__/i', $html)) $add('Next.js', 'Framework', '▲', 'high', 'Matched Next.js build assets');
    if (preg_match('/data-reactroot|__REACT_DEVTOOLS|react-dom/i', $html)) $add('React', 'JS Library', '⚛️', 'medium', 'Matched React runtime');
    if (preg_match('/ng-version=|app-root/i', $html)) {
        preg_match('/ng-version="([0-9.]+)"/i', $html, $m);
        $add('Angular', 'Framework', '🅰️', !empty($m[1]) ? 'high' : 'medium', 'Matched Angular DOM markers', $m[1] ?? '');
    }
    if (preg_match('/__vue__|data-v-[a-f0-9]{6}/i', $html)) $add('Vue.js', 'Framework', '💚', 'medium', 'Matched Vue markers');
    if (preg_match('/jquery(?:-\d+\.\d+\.\d+)?(?:\.min)?\.js/i', $html)) {
        preg_match('/jquery[-/](\d+\.\d+\.\d+)/i', $html, $m);
        $add('jQuery', 'JS Library', '📜', 'high', 'Matched jQuery script asset', $m[1] ?? '');
    }
    if (preg_match('/bootstrap(?:\.min)?\.css|bootstrap\.bundle/i', $html)) $add('Bootstrap', 'CSS Framework', '🅱️', 'high', 'Matched Bootstrap CSS/JS bundle');
    if (preg_match('/tailwindcss|tailwind\.min\.css|--tw-ring-color/i', $html)) $add('Tailwind CSS', 'CSS Framework', '🌬️', 'medium', 'Matched Tailwind CSS utilities');
    if (stripos($server, 'cloudflare') !== false || !empty($lowH['cf-ray']) || str_contains($lowH['set-cookie'] ?? '', '__cf_bm')) {
        $add('Cloudflare', 'CDN / Edge Security', '☁️', 'high', 'Matched Cloudflare Server / CF-Ray headers');
    }
    if (preg_match('/googletagmanager\.com\/gtag\/js\?id=G-|gtag\(\s*["\']config["\']\s*,\s*["\']G-/i', $html)) $add('Google Analytics (GA4)', 'Analytics', '📊', 'high', 'Detected GA4 measurement script');
    if (preg_match('/googletagmanager\.com\/gtm\.js/i', $html)) $add('Google Tag Manager', 'Tag Manager', '🏷️', 'high', 'Detected GTM container script');
    if (preg_match('/connect\.facebook\.net\/.+\/fbevents\.js|fbq\(["\']init/i', $html)) $add('Meta Pixel', 'Advertising Pixel', '📘', 'high', 'Detected Meta Pixel script');
    if (preg_match('/clarity\.ms\/tag\//i', $html)) $add('Microsoft Clarity', 'Session Analytics', '🔍', 'high', 'Detected Microsoft Clarity script');
    if (preg_match('/static\.hotjar\.com\/c\/hotjar/i', $html)) $add('Hotjar', 'Heatmap Analytics', '🔥', 'high', 'Detected Hotjar tracking script');
    if (preg_match('/googleadservices\.com\/pagead|gtag\(.+AW-/i', $html)) $add('Google Ads Tag', 'Advertising', '🎯', 'high', 'Detected Google Ads tag');
    if (!empty($lowH['strict-transport-security'])) $add('HSTS', 'Transport Security', '🔒', 'high', 'Strict-Transport-Security header active');
    if (stripos($lowH['alt-svc'] ?? '', 'h3=') !== false) $add('HTTP/3 (QUIC)', 'Protocol', '⚡', 'high', 'Advertised via Alt-Svc header');

    $hasCore = false;
    foreach ($techs as $t) {
        if (in_array($t['category'], ['Ecommerce / CMS', 'CMS', 'CMS / Builder', 'Framework'], true)) { $hasCore = true; break; }
    }
    if (!$hasCore) $add('Custom HTML / PHP', 'Web Architecture', '💻', 'medium', 'No third-party SaaS CMS signature detected');
    return $techs;
}

function rpClassifySiteAndPage(string $html, string $url, array $techs): array {
    $path = strtolower((string)(parse_url($url, PHP_URL_PATH) ?? '/'));
    $isEcom = false;
    foreach ($techs as $t) {
        if (in_array($t['name'], ['Shopify', 'WooCommerce', 'Magento'], true)) { $isEcom = true; break; }
    }
    if (!$isEcom) {
        $isEcom = (bool)preg_match('/(cdn\.shopify\.com\/s\/|Shopify\.shop\s*=|wp-content\/plugins\/woocommerce|\/cart\/add|add_to_cart|data-product-id|schema\.org\/Product|"@type"\s*:\s*"Product")/i', $html);
    }
    $isYmyl = (bool)preg_match('/\b(supplement|nutraceutical|vitamin|dosage|clinic|doctor|patient|medical|pharmacy|medicine|healthcare|therapy|diagnos|invest|loan|legal)\b/i', $html);

    if (preg_match('/\/checkout(\/|$)/', $path)) $pageType = 'checkout';
    elseif (preg_match('/\/cart(\/|$)/', $path)) $pageType = 'cart';
    elseif (preg_match('/\/(account|login|my-account)(\/|$)/', $path)) $pageType = 'account';
    elseif ($path === '/' || $path === '') $pageType = 'home';
    elseif (preg_match('/\/products?\/[^\/]+/', $path) || str_contains($html, '"@type":"Product"') || str_contains($html, '"@type": "Product"')) $pageType = 'product';
    elseif (preg_match('/\/collections?\/|\/category\/|\/shop\/?$/', $path)) $pageType = 'collection';
    elseif (preg_match('/\/contact/', $path)) $pageType = 'contact';
    elseif (preg_match('/\/about/', $path)) $pageType = 'about';
    elseif (preg_match('/\/location|\/branch/', $path)) $pageType = 'location';
    elseif (preg_match('/\/service/', $path)) $pageType = 'service';
    elseif (preg_match('/\/blog|\/news|\/article/', $path)) $pageType = 'article';
    else $pageType = 'landing';

    $secondary = null;
    if ($isEcom) {
        $biz = 'ecommerce';
        if (preg_match('/\b(clinic|hospital|pharmacy|medical|patient|dermatology|hair transplant)\b/i', $html)) $secondary = 'healthcare';
    }
    elseif (preg_match('/\b(clinic|hospital|pharmacy|medical|patient|dermatology)\b/i', $html)) $biz = 'healthcare';
    elseif (preg_match('/\b(software|saas|cloud|pos system|platform|dashboard|api)\b/i', $html)) $biz = 'saas';
    elseif (preg_match('/\b(agency|seo service|digital marketing|web development|consulting)\b/i', $html)) $biz = 'agency';
    elseif (preg_match('/\b(restaurant|cafe|store|branch|visit us|opening hours|near you)\b/i', $html)) $biz = 'local';
    else $biz = 'corporate';

    $platform = 'Custom HTML / PHP';
    foreach ($techs as $t) {
        if (in_array($t['category'], ['Ecommerce / CMS', 'CMS', 'CMS / Builder', 'Framework', 'Web Architecture'], true)) {
            $platform = $t['name']; break;
        }
    }
    return ['platform' => $platform, 'businessType' => $biz, 'secondaryIndustry' => $secondary, 'pageType' => $pageType, 'isEcommerceSite' => $isEcom, 'isYmylContext' => $isYmyl];
}

function rpFetchPublicDnsInfo(string $host, array $headers, string $publicIp = ''): array {
    $clean = strtolower(rtrim(trim($host), '.'));
    $parts = explode('.', $clean);
    $apex = count($parts) >= 2 ? implode('.', array_slice($parts, -2)) : $clean;
    $lowH = [];
    foreach ($headers as $k => $v) $lowH[strtolower((string)$k)] = (string)$v;
    preg_match('/charset=([^\s;]+)/i', $lowH['content-type'] ?? '', $cm);

    $out = [
        'publicIp' => $publicIp,
        'publicIpNote' => 'Public DNS A/AAAA address (may reflect CDN/edge proxy such as Cloudflare, not exposed origin server IP).',
        'nameservers' => [],
        'webServer' => $lowH['server'] ?? 'Undisclosed',
        'charset' => $cm[1] ?? 'UTF-8 (assumed)',
        'protocolHint' => stripos($lowH['alt-svc'] ?? '', 'h3=') !== false ? 'HTTP/3 (Alt-Svc)' : 'HTTPS / HTTP',
        'hsts' => !empty($lowH['strict-transport-security']),
        'spfRecord' => '',
        'dmarcRecord' => '',
    ];
    if ($clean === '' || $clean === '127.0.0.1' || $clean === 'localhost') return $out;
    $nsRecs = @dns_get_record($apex, DNS_NS);
    if (is_array($nsRecs)) {
        $ns = [];
        foreach ($nsRecs as $r) if (!empty($r['target'])) $ns[] = rtrim((string)$r['target'], '.');
        sort($ns);
        $out['nameservers'] = array_slice(array_values(array_unique($ns)), 0, 6);
    }
    $txtRecs = @dns_get_record($apex, DNS_TXT);
    if (is_array($txtRecs)) {
        foreach ($txtRecs as $r) {
            $t = (string)($r['txt'] ?? '');
            if (stripos($t, 'v=spf1') === 0) { $out['spfRecord'] = $t; break; }
        }
    }
    $dmRecs = @dns_get_record('_dmarc.' . $apex, DNS_TXT);
    if (is_array($dmRecs)) {
        foreach ($dmRecs as $r) {
            $t = (string)($r['txt'] ?? '');
            if (stripos($t, 'v=dmarc1') !== false) { $out['dmarcRecord'] = $t; break; }
        }
    }
    return $out;
}

function rpIsCrawlTrapUrl(string $url): bool {
    $p = parse_url($url);
    $low = strtolower(($p['path'] ?? '') . '?' . ($p['query'] ?? ''));
    if (preg_match('/\/(cart|checkout|my-account|wp-admin|wp-login|logout|signin|register|add-to-cart)(\/|$|\?)/', $low)) return true;
    if (!empty($p['query']) && strlen($p['query']) > 120) return true;
    if (preg_match('/[?&](sort=|filter=|facet=|session|sid=|replytocom=|add-to-cart=)/', $low)) return true;
    return false;
}

function rpComputeWeightedSummary(array $checks): array {
    $weights = ['On-Page SEO' => 20, 'Technical SEO' => 20, 'Content Quality' => 15, 'Performance & CWV' => 10, 'AEO' => 10, 'GEO' => 10, 'E-E-A-T' => 5, 'Usability & Responsive' => 5, 'Accessibility' => 5];
    $counts = ['critical' => 0, 'warning' => 0, 'pass' => 0, 'manual' => 0, 'unavailable' => 0, 'na' => 0];
    $byCat = [];
    foreach ($checks as $c) {
        $st = $c['state'] ?? 'unknown';
        if ($st === 'critical') $counts['critical']++;
        elseif ($st === 'review') $counts['warning']++;
        elseif ($st === 'pass') $counts['pass']++;
        elseif ($st === 'manual') $counts['manual']++;
        elseif ($st === 'unknown') $counts['unavailable']++;
        else $counts['na']++;
        $byCat[$c['category'] ?? 'General'][] = $c;
    }
    $scores = []; $sectionMeta = []; $wSum = 0.0; $wDen = 0.0;
    foreach ($byCat as $cat => $items) {
        $scored = array_filter($items, fn($x) => in_array($x['state'] ?? '', ['pass', 'review', 'critical'], true) && intval($x['weight'] ?? 0) > 0);
        $unkCnt = count(array_filter($items, fn($x) => ($x['state'] ?? '') === 'unknown'));
        $manCnt = count(array_filter($items, fn($x) => ($x['state'] ?? '') === 'manual'));
        $naCnt = count(array_filter($items, fn($x) => ($x['state'] ?? '') === 'na'));
        if (!empty($scored)) {
            $earned = array_sum(array_map(fn($x) => $x['state'] === 'pass' ? floatval($x['weight']) : ($x['state'] === 'review' ? 0.5 * floatval($x['weight']) : 0.0), $scored));
            $tw = array_sum(array_map(fn($x) => intval($x['weight']), $scored));
            $pct = $tw > 0 ? intval(round(100 * $earned / $tw)) : null;
            $scores[$cat] = $pct;
            $sectionMeta[$cat] = ['score' => $pct, 'status' => ($unkCnt > 0 || $manCnt > 0) ? 'Partial Coverage' : 'Tested', 'evaluated' => count($scored), 'unknown' => $unkCnt, 'manual' => $manCnt];
            if ($pct !== null && isset($weights[$cat])) { $wSum += $pct * $weights[$cat]; $wDen += $weights[$cat]; }
        } else {
            $scores[$cat] = null;
            $stLbl = $unkCnt > 0 ? 'Not Tested' : ($manCnt > 0 ? 'Needs Review' : ($naCnt > 0 ? 'N/A' : 'Insufficient Data'));
            $sectionMeta[$cat] = ['score' => null, 'status' => $stLbl, 'evaluated' => 0, 'unknown' => $unkCnt, 'manual' => $manCnt];
        }
    }
    $overall = $wDen >= 35 ? intval(round($wSum / $wDen)) : null;
    $auto = $counts['critical'] + $counts['warning'] + $counts['pass'];
    $tot = $auto + $counts['manual'] + $counts['unavailable'];
    $cov = intval(round(100 * $auto / max(1, $tot)));
    $conf = $cov >= 75 ? 'High' : ($cov >= 50 ? 'Medium' : 'Partial');
    return ['scores' => $scores, 'sectionMeta' => $sectionMeta, 'overall' => $overall, 'counts' => $counts, 'coveragePct' => $cov, 'confidence' => $conf, 'internalWeights' => $weights];
}

function rpBuildActionPlan(array $pages): array {
    $sprints = ['day7' => [], 'day30' => [], 'day60' => [], 'day90' => []];
    $seen = [];
    foreach ($pages as $p) {
        foreach ($p['checks'] ?? [] as $c) {
            if (!in_array($c['state'] ?? '', ['critical', 'review'], true)) continue;
            $key = ($c['ruleId'] ?? '') . '|' . ($p['url'] ?? '');
            if (isset($seen[$key])) continue;
            $seen[$key] = true;
            $sev = $c['severity'] ?? 'medium';
            $cat = $c['category'] ?? '';
            $role = in_array($cat, ['Technical SEO', 'Performance & CWV', 'Security', 'Structured Data'], true) ? 'Backend / DevOps' : (in_array($cat, ['Usability & Responsive', 'Accessibility', 'UX & CRO'], true) ? 'UX / Frontend' : 'SEO / Content');
            $item = [
                'ruleId' => $c['ruleId'] ?? '',
                'page' => $p['url'] ?? '',
                'issue' => $c['name'] ?? '',
                'priority' => ucfirst($sev),
                'fix' => $c['fix'] ?? '',
                'effort' => in_array($sev, ['critical', 'low'], true) ? 'Quick Win (1-2h)' : 'Medium (0.5-1d)',
                'benefitCategory' => $cat,
                'confidence' => $c['confidenceLevel'] ?? 'medium',
                'ownerRole' => $role,
                'dependencies' => in_array($cat, ['Technical SEO', 'Security'], true) ? 'DNS / server template access' : 'Confirm HTTP 200 & robots.txt crawl access first',
                'verificationMethod' => 'Re-audit ' . ($p['url'] ?? '') . ' in RankPulse AI & verify rule ' . ($c['ruleId'] ?? '') . ' passes.',
            ];
            if ($sev === 'critical') $sprints['day7'][] = $item;
            elseif ($sev === 'high') $sprints['day30'][] = $item;
            elseif ($sev === 'medium') $sprints['day60'][] = $item;
            else $sprints['day90'][] = $item;
        }
    }
    foreach ($sprints as $k => $v) $sprints[$k] = array_slice($v, 0, 15);
    return $sprints;
}
