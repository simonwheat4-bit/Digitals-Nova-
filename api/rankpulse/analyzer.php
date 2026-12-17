<?php
// RankPulse AI — Enterprise SEO, Technical, Schema, E-Commerce, International, A11y & Performance Analyzer (PHP)

require_once __DIR__ . '/knowledge.php';
require_once __DIR__ . '/fetcher.php';

function rpAnalyzeHtml(string $html, string $url, int $status = 200, array $headers = [], array $robotsInfo = [], string $keyword = '', array $redirectHops = [], int $fetchMs = 0): array {
    $dom = new DOMDocument();
    libxml_use_internal_errors(true);
    @$dom->loadHTML('<?xml encoding="UTF-8">' . $html);
    libxml_clear_errors();
    $xp = new DOMXPath($dom);

    $parsed = parse_url($url);
    $scheme = strtolower($parsed['scheme'] ?? 'http');
    $baseHost = rpNormalizeHost((string)($parsed['host'] ?? ''));
    $googleAllowed = $robotsInfo['googlebotAllowed'] ?? null;
    $checks = [];

    // 1. Technical SEO
    $checks[] = rpBuildFinding('TECH-HTTP-200', $status === 200 ? 'pass' : 'critical', "Status: {$status} | Final URL: {$url} | Redirect hops: " . count($redirectHops));
    $checks[] = rpBuildFinding('TECH-HTTPS', $scheme === 'https' ? 'pass' : 'critical', "Scheme: {$scheme} ({$url})");

    $metaRobots = '';
    foreach ($xp->query('//meta[@name]') as $m) {
        $n = strtolower((string)$m->getAttribute('name'));
        if ($n === 'robots' || $n === 'googlebot') {
            $metaRobots .= ' ' . $m->getAttribute('content');
        }
    }
    $xRobots = (string)($headers['x-robots-tag'] ?? '');
    $combinedRob = trim($metaRobots . ' ' . $xRobots);
    $noindexed = (bool)preg_match('/\b(noindex|none)\b/i', $combinedRob);
    $checks[] = rpBuildFinding('TECH-NOINDEX-CHECK', $noindexed ? 'critical' : 'pass', $combinedRob ?: 'No noindex or none directive detected');

    $robState = $googleAllowed === null ? 'unknown' : ($googleAllowed ? 'pass' : 'critical');
    $checks[] = rpBuildFinding('TECH-ROBOTS-TXT', $robState, 'Googlebot allowed: ' . ($googleAllowed === null ? 'unknown' : ($googleAllowed ? 'true' : 'false')) . ' (robots.txt HTTP ' . ($robotsInfo['robotsStatus'] ?? 'n/a') . ')');

    $canonNodes = $xp->query('//link[contains(concat(" ", normalize-space(translate(@rel,"ABCDEFGHIJKLMNOPQRSTUVWXYZ","abcdefghijklmnopqrstuvwxyz")), " "), " canonical ")]');
    $canonHref = ($canonNodes && $canonNodes->length > 0) ? trim((string)$canonNodes->item(0)->getAttribute('href')) : '';
    $canonValid = ($canonNodes && $canonNodes->length === 1 && preg_match('#^https?://#i', $canonHref));
    $checks[] = rpBuildFinding('TECH-CANONICAL', $canonValid ? 'pass' : 'review', 'Count: ' . ($canonNodes ? $canonNodes->length : 0) . ' | Canonical: ' . ($canonHref ?: 'Not declared'));
    $checks[] = rpBuildFinding('TECH-REDIRECT-CHAIN', count($redirectHops) <= 1 ? 'pass' : 'review', empty($redirectHops) ? 'Direct 0 redirect hops' : count($redirectHops) . ' redirect hop(s): ' . json_encode(array_slice($redirectHops, 0, 4)));

    $smValid = $robotsInfo['sitemapValidXml'] ?? null;
    $smState = $smValid === true ? 'pass' : ($smValid === null ? 'unknown' : 'review');
    $checks[] = rpBuildFinding('TECH-SITEMAP', $smState, 'URL: ' . (($robotsInfo['sitemapCheckedUrl'] ?? '') ?: 'Not found') . ' | Entries: ' . intval($robotsInfo['sitemapEntryCount'] ?? 0));

    // 2. On-Page SEO
    $titleNodes = $xp->query('//title');
    $title = ($titleNodes && $titleNodes->length > 0) ? trim(preg_replace('/\s+/', ' ', (string)$titleNodes->item(0)->textContent)) : '';
    $tLen = function_exists('mb_strlen') ? mb_strlen($title) : strlen($title);
    $checks[] = rpBuildFinding('ONPAGE-TITLE', ($title !== '' && $tLen >= 15 && $tLen <= 70) ? 'pass' : 'review', $title !== '' ? "{$tLen} chars: {$title}" : 'Missing <title>');

    $desc = '';
    foreach ($xp->query('//meta[@name]') as $m) {
        if (strtolower((string)$m->getAttribute('name')) === 'description') {
            $desc = trim((string)$m->getAttribute('content'));
            break;
        }
    }
    $dLen = function_exists('mb_strlen') ? mb_strlen($desc) : strlen($desc);
    $checks[] = rpBuildFinding('ONPAGE-META-DESC', ($desc !== '' && $dLen >= 50 && $dLen <= 170) ? 'pass' : 'review', $desc !== '' ? "{$dLen} chars: " . substr($desc, 0, 180) : 'Missing meta description');

    $h1Texts = [];
    foreach ($xp->query('//h1') as $h1Node) {
        $t = trim(preg_replace('/\s+/', ' ', (string)$h1Node->textContent));
        if ($t !== '') $h1Texts[] = $t;
    }
    $checks[] = rpBuildFinding('ONPAGE-H1-PRIMARY', count($h1Texts) === 1 ? 'pass' : 'review', !empty($h1Texts) ? count($h1Texts) . ' H1 tag(s): ' . json_encode(array_slice($h1Texts, 0, 3), JSON_UNESCAPED_UNICODE) : 'No H1 element found');

    $headings = $xp->query('//h1|//h2|//h3|//h4|//h5|//h6');
    $prevLvl = 0; $skips = 0; $subheadingsCount = 0;
    foreach ($headings as $hn) {
        $lvl = intval(substr($hn->nodeName, 1));
        if ($lvl >= 2 && $lvl <= 4 && trim((string)$hn->textContent) !== '') $subheadingsCount++;
        if ($prevLvl > 0 && ($lvl - $prevLvl) > 1) $skips++;
        $prevLvl = $lvl;
    }
    $checks[] = rpBuildFinding('ONPAGE-HEADING-ORDER', ($headings->length > 0 && $skips === 0) ? 'pass' : 'review', "{$headings->length} headings analyzed; {$skips} skipped heading level jump(s)");

    $internal = []; $external = []; $genericAnchors = 0;
    foreach ($xp->query('//a[@href]') as $aNode) {
        $absU = explode('#', rpResolveRelativeUrl($url, (string)$aNode->getAttribute('href')))[0];
        $sp = parse_url($absU);
        $sc = strtolower($sp['scheme'] ?? '');
        if ($sc !== 'http' && $sc !== 'https') continue;
        $isInt = rpNormalizeHost((string)($sp['host'] ?? '')) === $baseHost;
        if ($isInt) {
            $internal[$absU] = true;
            $aTxt = strtolower(trim(preg_replace('/\s+/', ' ', (string)$aNode->textContent)));
            if (in_array($aTxt, ['click here', 'read more', 'learn more', 'more', 'here'], true)) $genericAnchors++;
        } else {
            $external[$absU] = true;
        }
    }
    $internalList = array_keys($internal);
    $externalList = array_keys($external);
    $checks[] = rpBuildFinding('ONPAGE-INTERNAL-LINKS', (!empty($internalList) && $genericAnchors <= 2) ? 'pass' : 'review', count($internalList) . " unique internal URL(s); {$genericAnchors} generic anchor label(s)");

    $ogTitle = ''; $ogDesc = ''; $ogImg = ''; $twCard = '';
    foreach ($xp->query('//meta') as $m) {
        $prop = strtolower((string)$m->getAttribute('property'));
        $nm = strtolower((string)$m->getAttribute('name'));
        if ($prop === 'og:title') $ogTitle = $m->getAttribute('content');
        if ($prop === 'og:description') $ogDesc = $m->getAttribute('content');
        if ($prop === 'og:image') $ogImg = $m->getAttribute('content');
        if ($nm === 'twitter:card') $twCard = $m->getAttribute('content');
    }
    $checks[] = rpBuildFinding('ONPAGE-SOCIAL-OG', ($ogTitle && $ogDesc && $ogImg) ? 'pass' : 'review', 'og:title=' . ($ogTitle ? 'true' : 'false') . ', og:description=' . ($ogDesc ? 'true' : 'false') . ', og:image=' . ($ogImg ? 'true' : 'false') . ', twitter:card=' . ($twCard ? 'true' : 'false'));

    // Visible text extraction (excluding script/style)
    $mainNode = $xp->query('//main')->item(0) ?: ($xp->query('//article')->item(0) ?: ($xp->query('//body')->item(0) ?: $dom->documentElement));
    $cleanText = '';
    if ($mainNode) {
        $clone = $mainNode->cloneNode(true);
        $cxp = new DOMXPath($dom);
        foreach (iterator_to_array($clone->getElementsByTagName('script')) as $rm) $rm->parentNode?->removeChild($rm);
        foreach (iterator_to_array($clone->getElementsByTagName('style')) as $rm) $rm->parentNode?->removeChild($rm);
        $cleanText = trim(preg_replace('/\s+/', ' ', (string)$clone->textContent));
    }
    $words = $cleanText !== '' ? preg_split('/\s+/', $cleanText) : [];
    $wordCount = count($words);
    if (trim($keyword) !== '') {
        $kw = strtolower(trim($keyword));
        $matches = preg_match_all('/' . preg_quote($kw, '/') . '/i', strtolower($cleanText));
        $kwTokens = max(1, count(preg_split('/\s+/', $kw)));
        $density = round(($matches * $kwTokens / max(1, $wordCount)) * 100, 2);
        $checks[] = rpBuildFinding('ONPAGE-KEYWORD-REPETITION', $density > 4.0 ? 'review' : 'pass', "Keyword '{$keyword}': {$matches} occurrence(s) across {$wordCount} words (~{$density}% density)");
    } else {
        $checks[] = rpBuildFinding('ONPAGE-KEYWORD-REPETITION', 'na', 'No target keyword provided; skipped repetition heuristic');
    }

    // 3. Structured Data & E-Commerce
    $ldScripts = $xp->query('//script[@type="application/ld+json"]');
    $ldErrors = 0; $ldTypes = []; $hasProduct = false; $hasOffer = false;
    foreach ($ldScripts as $sc) {
        $decoded = json_decode((string)$sc->textContent, true);
        if (json_last_error() !== JSON_ERROR_NONE) {
            $ldErrors++;
            continue;
        }
        $stack = [$decoded];
        while (!empty($stack)) {
            $node = array_pop($stack);
            if (is_array($node)) {
                if (isset($node['@type'])) {
                    $ts = is_array($node['@type']) ? $node['@type'] : [strval($node['@type'])];
                    foreach ($ts as $tv) {
                        $ldTypes[$tv] = true;
                        if (strcasecmp($tv, 'Product') === 0) $hasProduct = true;
                        if (in_array(strtolower($tv), ['offer', 'aggregateoffer'], true) && (isset($node['price']) || isset($node['lowPrice']))) $hasOffer = true;
                    }
                }
                if (isset($node['offers'])) $hasOffer = true;
                foreach ($node as $v) { if (is_array($v)) $stack[] = $v; }
            }
        }
    }
    $ldTypesList = array_keys($ldTypes);
    $checks[] = rpBuildFinding('SCHEMA-JSONLD-SYNTAX', $ldErrors > 0 ? 'review' : ($ldScripts->length > 0 ? 'pass' : 'na'), "{$ldScripts->length} JSON-LD block(s); {$ldErrors} parse error(s); types: " . json_encode($ldTypesList, JSON_UNESCAPED_UNICODE));
    $checks[] = rpBuildFinding('SCHEMA-CONTENT-PARITY', $ldScripts->length > 0 ? 'manual' : 'na', $ldScripts->length > 0 ? 'Detected @types ' . json_encode($ldTypesList) . ' — confirm visible UI parity manually.' : 'No JSON-LD blocks present');

    $isEcom = (bool)preg_match('/(cdn\.shopify\.com\/s\/|Shopify\.shop\s*=|wp-content\/plugins\/woocommerce|\/cart\/add|add_to_cart|single_add_to_cart_button|data-product-id|schema\.org\/Product|"@type"\s*:\s*"Product")/i', $html);
    $checks[] = rpBuildFinding('ECOM-PRODUCT-SCHEMA', $isEcom ? (($hasProduct && $hasOffer) ? 'pass' : 'review') : 'na', $isEcom ? "Ecommerce signals=true; Product=" . ($hasProduct ? 'true' : 'false') . "; Offer/price=" . ($hasOffer ? 'true' : 'false') : 'No ecommerce signals detected');

    // 4. International SEO
    $htmlNode = $dom->getElementsByTagName('html')->item(0);
    $htmlLang = $htmlNode ? trim((string)$htmlNode->getAttribute('lang')) : '';
    $checks[] = rpBuildFinding('INTL-HTML-LANG', (bool)preg_match('/^[a-z]{2,3}(-[a-z0-9]{2,4})?$/i', $htmlLang) ? 'pass' : 'review', $htmlLang ? "<html lang=\"{$htmlLang}\">" : 'Missing <html lang> attribute');

    $hreflangs = $xp->query('//link[contains(concat(" ", normalize-space(translate(@rel,"ABCDEFGHIJKLMNOPQRSTUVWXYZ","abcdefghijklmnopqrstuvwxyz")), " "), " alternate ") and @hreflang]');
    if ($hreflangs && $hreflangs->length > 0) {
        $invalidCodes = []; $hasXdef = false;
        foreach ($hreflangs as $hl) {
            $c = trim((string)$hl->getAttribute('hreflang'));
            if (strtolower($c) === 'x-default') $hasXdef = true;
            elseif (!preg_match('/^[a-z]{2}(-[a-z]{2})?$/i', $c)) $invalidCodes[] = $c;
        }
        $checks[] = rpBuildFinding('INTL-HREFLANG', (empty($invalidCodes) && $hasXdef) ? 'pass' : 'review', "{$hreflangs->length} hreflang link(s); x-default=" . ($hasXdef ? 'true' : 'false') . "; invalid=" . json_encode($invalidCodes));
    } else {
        $checks[] = rpBuildFinding('INTL-HREFLANG', 'na', 'No hreflang alternates declared');
    }

    // 5. Accessibility
    $imgs = $xp->query('//img');
    $missingAlt = 0; $missingDims = 0;
    foreach ($imgs as $im) {
        if (!$im->hasAttribute('alt')) $missingAlt++;
        if (!$im->hasAttribute('width') || !$im->hasAttribute('height')) $missingDims++;
    }
    $checks[] = rpBuildFinding('A11Y-IMG-ALT', $missingAlt > 0 ? 'review' : ($imgs->length > 0 ? 'pass' : 'na'), "{$missingAlt} missing alt attribute(s) across {$imgs->length} image(s)");

    $hasMain = $xp->query('//main')->length > 0;
    $unlabeledInputs = 0;
    foreach ($xp->query('//input[@type!="hidden" and @type!="submit" and @type!="button"]|//input[not(@type)]|//select|//textarea') as $inp) {
        $hasLbl = $inp->hasAttribute('aria-label') || $inp->hasAttribute('aria-labelledby');
        if (!$hasLbl && $inp->getAttribute('id')) {
            $idEsc = str_replace('"', '', $inp->getAttribute('id'));
            if ($xp->query("//label[@for=\"{$idEsc}\"]")->length > 0) $hasLbl = true;
        }
        $p = $inp->parentNode;
        while ($p && !$hasLbl) { if ($p->nodeName === 'label') $hasLbl = true; $p = $p->parentNode; }
        if (!$hasLbl) $unlabeledInputs++;
    }
    $emptyInteractive = 0;
    foreach ($xp->query('//button|//a[@href]') as $ctrl) {
        $txt = trim((string)$ctrl->textContent);
        if ($txt === '' && !$ctrl->hasAttribute('aria-label') && !$ctrl->hasAttribute('title')) {
            $imgAlt = $xp->query('.//img[@alt!=""]', $ctrl);
            if ($imgAlt->length === 0) $emptyInteractive++;
        }
    }
    $checks[] = rpBuildFinding('A11Y-LANDMARKS', ($hasMain && $unlabeledInputs === 0 && $emptyInteractive === 0) ? 'pass' : 'review', '<main>=' . ($hasMain ? 'true' : 'false') . "; unlabeled controls={$unlabeledInputs}; empty links/buttons={$emptyInteractive}");

    // 6. Performance & CWV Readiness
    $htmlBytes = strlen($html);
    $enc = $headers['content-encoding'] ?? 'none';
    $cacheCtrl = $headers['cache-control'] ?? 'none';
    $checks[] = rpBuildFinding('PERF-TTFB-PAYLOAD', ($fetchMs <= 1200 && $htmlBytes <= 500000) ? 'pass' : 'review', "Server fetch={$fetchMs}ms | HTML=" . round($htmlBytes / 1024, 1) . "KB | Encoding={$enc} | Cache-Control={$cacheCtrl}");

    $blockingScripts = 0;
    foreach ($xp->query('//head//script[@src]') as $sc) {
        if (!$sc->hasAttribute('defer') && !$sc->hasAttribute('async') && strtolower((string)$sc->getAttribute('type')) !== 'module') {
            $blockingScripts++;
        }
    }
    $stylesheets = $xp->query('//link[contains(concat(" ", normalize-space(translate(@rel,"ABCDEFGHIJKLMNOPQRSTUVWXYZ","abcdefghijklmnopqrstuvwxyz")), " "), " stylesheet ")]')->length;
    $checks[] = rpBuildFinding('PERF-RENDER-BLOCKING', $blockingScripts <= 2 ? 'pass' : 'review', "{$blockingScripts} render-blocking <script src> in <head>; {$stylesheets} stylesheet link(s)");
    $checks[] = rpBuildFinding('PERF-CLS-DIMENSIONS', $imgs->length === 0 ? 'na' : ($missingDims === 0 ? 'pass' : 'review'), $imgs->length > 0 ? "{$missingDims} of {$imgs->length} image(s) missing width/height attributes" : 'No <img> elements found');
    $checks[] = rpBuildFinding('PERF-PSI-CWV', 'unknown', 'Run Live PageSpeed Insights panel when PSI_API_KEY / quota is available for CrUX & Lighthouse metrics.');

    // 7. Responsive & Mobile
    $vpContent = '';
    foreach ($xp->query('//meta[@name]') as $m) {
        if (strtolower((string)$m->getAttribute('name')) === 'viewport') {
            $vpContent = (string)$m->getAttribute('content');
            break;
        }
    }
    $blocksZoom = (bool)preg_match('/(user-scalable\s*=\s*(no|0)|maximum-scale\s*=\s*1(\.0)?(\s|,|$))/i', $vpContent);
    $checks[] = rpBuildFinding('RESP-VIEWPORT', (stripos($vpContent, 'width=device-width') !== false && !$blocksZoom) ? 'pass' : 'review', 'viewport="' . ($vpContent ?: 'Missing') . '" | blocksZoom=' . ($blocksZoom ? 'true' : 'false'));
    $checks[] = rpBuildFinding('RESP-MULTI-VIEWPORT', 'manual', 'Static Chromium rendering runs when RANKPULSE_PY_BACKEND_URL worker is configured; otherwise inspect Responsive meta/layout manually.');

    // 8. Security
    $secHits = [
        'hsts' => !empty($headers['strict-transport-security']),
        'nosniff' => stripos((string)($headers['x-content-type-options'] ?? ''), 'nosniff') !== false,
        'frameProtection' => !empty($headers['x-frame-options']) || stripos((string)($headers['content-security-policy'] ?? ''), 'frame-ancestors') !== false,
        'referrerPolicy' => !empty($headers['referrer-policy']),
    ];
    $secScoreCount = count(array_filter($secHits));
    $checks[] = rpBuildFinding('SEC-HEADERS', $secScoreCount >= 2 ? 'pass' : 'review', json_encode($secHits));

    // 9. AEO, GEO & Trust E-E-A-T
    $paragraphs = [];
    foreach ($xp->query('//main//p|//article//p|//body//p') as $pn) {
        $pt = trim(preg_replace('/\s+/', ' ', (string)$pn->textContent));
        if (strlen($pt) > 20) { $paragraphs[] = $pt; if (count($paragraphs) >= 3) break; }
    }
    $faqDetected = (bool)preg_match('/\bfaq\b|frequently asked|FAQPage/i', $html);
    $checks[] = rpBuildFinding('AEO-ANSWER-CLARITY', 'manual', "{$wordCount} words | FAQ signals=" . ($faqDetected ? 'true' : 'false') . " | Intro: " . substr($paragraphs[0] ?? 'None detected', 0, 200));
    $checks[] = rpBuildFinding('GEO-CITATIONS-DEPTH', 'manual', "{$subheadingsCount} subheading(s); " . count($externalList) . ' external destination link(s); review original depth & citations manually.');

    $hasAuthor = $xp->query('//*[@rel="author"]|//meta[@name="author"]|//*[@itemprop="author"]')->length > 0;
    $trustLinks = array_values(array_filter($internalList, fn($u) => (bool)preg_match('#/(about|contact|privacy|terms|team|policy)#i', $u)));
    $checks[] = rpBuildFinding('TRUST-EEAT', 'manual', 'Author metadata=' . ($hasAuthor ? 'true' : 'false') . '; trust links=' . count($trustLinks) . ' ' . json_encode(array_slice($trustLinks, 0, 4)));

    // Compute honest custom weighted scores (excludes manual / unknown / na)
    $eng = rpLoadKnowledgeEngine();
    $scores = [];
    foreach ($eng['categories'] ?? [] as $cat) {
        $items = array_filter($checks, fn($c) => $c['category'] === $cat && in_array($c['state'], ['pass', 'review', 'critical'], true) && $c['weight'] > 0);
        if (!empty($items)) {
            $pw = array_sum(array_map(fn($c) => $c['state'] === 'pass' ? $c['weight'] : 0, $items));
            $tw = array_sum(array_map(fn($c) => $c['weight'], $items));
            $scores[$cat] = $tw > 0 ? intval(round(100 * $pw / $tw)) : null;
        } else {
            $scores[$cat] = null;
        }
    }
    $allScored = array_filter($checks, fn($c) => in_array($c['state'], ['pass', 'review', 'critical'], true) && $c['weight'] > 0);
    $overall = !empty($allScored)
        ? intval(round(100 * array_sum(array_map(fn($c) => $c['state'] === 'pass' ? $c['weight'] : 0, $allScored)) / array_sum(array_map(fn($c) => $c['weight'], $allScored))))
        : null;

    $platform = (str_contains($html, 'cdn.shopify.com') || str_contains($html, 'Shopify.shop'))
        ? 'Shopify'
        : (str_contains($html, 'wp-content') ? 'WordPress / WooCommerce' : (str_contains($html, '/_next/static') ? 'Next.js' : 'Custom / HTML'));

    return [
        'url' => $url,
        'statusCode' => $status,
        'fetchMs' => $fetchMs,
        'htmlBytes' => $htmlBytes,
        'redirectHops' => $redirectHops,
        'title' => $title,
        'description' => $desc,
        'h1' => $h1Texts[0] ?? '',
        'canonical' => $canonHref,
        'schemaTypes' => $ldTypesList,
        'keyword' => $keyword,
        'wordCount' => $wordCount,
        'internalCount' => count($internalList),
        'externalCount' => count($externalList),
        'internal' => array_slice($internalList, 0, 100),
        'checks' => $checks,
        'scores' => $scores,
        'overall' => $overall,
        'platform' => $platform,
        'drafts' => [
            'title' => ($h1Texts[0] ?? $title) ? substr(($h1Texts[0] ?? $title) . ' | Optimized Title Draft', 0, 65) : '',
            'description' => substr($paragraphs[0] ?? $desc, 0, 160),
            'intro' => $paragraphs[0] ?? '',
        ],
        'note' => $eng['disclaimer'] ?? '',
    ];
}

function rpDetectDuplicates(array $pages): array {
    $tMap = []; $dMap = [];
    foreach ($pages as $p) {
        $t = trim((string)($p['title'] ?? ''));
        $d = trim((string)($p['description'] ?? ''));
        if ($t !== '') $tMap[$t][] = $p['url'];
        if ($d !== '') $dMap[$d][] = $p['url'];
    }
    $dupT = []; $dupD = [];
    foreach ($tMap as $k => $urls) if (count($urls) > 1) $dupT[] = ['title' => $k, 'urls' => $urls];
    foreach ($dMap as $k => $urls) if (count($urls) > 1) $dupD[] = ['description' => $k, 'urls' => $urls];
    return ['duplicateTitles' => $dupT, 'duplicateDescriptions' => $dupD];
}
