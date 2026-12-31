<?php
// RankPulse AI — Enterprise Technical, Content, Schema, Accessibility, DNS & Specialized SEO Analyzer v4.0.0

require_once __DIR__ . '/knowledge.php';
require_once __DIR__ . '/fetcher.php';
require_once __DIR__ . '/classifier_dns.php';

function rpMakeCmsFixes(string $ruleId, string $platform, string $url, string $currentVal = '', string $selectors = ''): array {
    $pLow = strtolower($platform);
    if (in_array($ruleId, ['ONPAGE-TITLE', 'ONPAGE-META-DESC'], true)) {
        $cmsNote = str_contains($pLow, 'shopify')
            ? 'Shopify Admin -> Online Store -> Preferences (Homepage) or Product/Page -> Search engine listing -> Edit.'
            : (str_contains($pLow, 'wordpress') ? 'WordPress -> Yoast SEO / Rank Math meta box -> Edit Title & Meta Description.' : 'Update <title> and <meta name="description"> in your HTML <head> template.');
        $snippet = "<title>Clear Descriptive Topic | Brand Name</title>\n<meta name=\"description\" content=\"Concise summary describing specific value on this page.\">";
        return [
            'cmsSpecific' => $cmsNote,
            'proposedReplacement' => $snippet,
            'codeSnippet' => $snippet,
            'currentCode' => substr($currentVal, 0, 300),
            'selectors' => $selectors,
            'verificationStep' => "Click Re-Audit on {$url} and inspect rule {$ruleId} & live SERP snippet preview.",
        ];
    }
    if ($ruleId === 'TECH-CANONICAL') {
        $snippet = "<link rel=\"canonical\" href=\"{$url}\">";
        return [
            'cmsSpecific' => 'Verify theme.liquid uses {{ canonical_url }} on Shopify, or check Canonical URL inside Yoast/Rank Math on WordPress/WooCommerce.',
            'proposedReplacement' => $snippet,
            'codeSnippet' => $snippet,
            'currentCode' => substr($currentVal, 0, 300),
            'selectors' => $selectors,
            'verificationStep' => "Re-audit {$url} and verify TECH-CANONICAL shows 1 matching absolute HTTPS canonical tag.",
        ];
    }
    if ($ruleId === 'ECOM-MERCHANT-IDENTITY') {
        $snippet = "<script type=\"application/ld+json\">\n{\n  \"@context\": \"https://schema.org\",\n  \"@type\": \"Organization\",\n  \"name\": \"Brand Name\",\n  \"url\": \"{$url}\"\n}\n</script>";
        return [
            'cmsSpecific' => 'Add Organization & WebSite JSON-LD to homepage header/theme.liquid (Shopify) or Site Schema (WooCommerce/Rank Math), plus visible Shipping & Refund links.',
            'proposedReplacement' => $snippet,
            'codeSnippet' => $snippet,
            'currentCode' => substr($currentVal, 0, 300),
            'selectors' => $selectors,
            'verificationStep' => "Re-audit {$url} and confirm Organization/WebSite JSON-LD & policy links are detected.",
        ];
    }
    if (in_array($ruleId, ['ECOM-PRODUCT-OFFER', 'SCHEMA-JSONLD-VALID'], true)) {
        $snippet = "<script type=\"application/ld+json\">\n{\n  \"@context\": \"https://schema.org\",\n  \"@type\": \"Product\",\n  \"name\": \"Example Product Name\",\n  \"offers\": {\"@type\": \"Offer\", \"price\": \"100.00\", \"priceCurrency\": \"USD\", \"availability\": \"https://schema.org/InStock\"}\n}\n</script>";
        return [
            'cmsSpecific' => 'Shopify OS 2.0 themes emit structured_data filters in main-product.liquid; WooCommerce emits Product schema via core/Rank Math.',
            'proposedReplacement' => $snippet,
            'codeSnippet' => $snippet,
            'currentCode' => substr($currentVal, 0, 300),
            'selectors' => $selectors,
            'verificationStep' => "Re-audit {$url} and validate structured data in Google Rich Results Test.",
        ];
    }
    if (in_array($ruleId, ['A11Y-FORM-LABELS', 'A11Y-INTERACTIVE-NAMES'], true)) {
        $snippet = "<button type=\"button\" aria-label=\"Open menu\">...</button>\n<label for=\"search-input\">Search</label><input id=\"search-input\" type=\"search\">";
        return [
            'cmsSpecific' => "Update interactive icon buttons or form input templates in {$platform} to include explicit labels or aria-label.",
            'proposedReplacement' => $snippet,
            'codeSnippet' => $snippet,
            'currentCode' => substr($currentVal, 0, 300),
            'selectors' => $selectors,
            'verificationStep' => "Re-audit {$url} and verify unlabeled inputs and empty controls drop to 0.",
        ];
    }
    return [
        'cmsSpecific' => "Apply template, header, or DNS fix on {$platform} and click Re-Audit to verify resolution.",
        'proposedReplacement' => '',
        'codeSnippet' => '',
        'currentCode' => substr($currentVal, 0, 300),
        'selectors' => $selectors,
        'verificationStep' => "Re-audit {$url} and verify rule {$ruleId} returns PASS.",
    ];
}

function rpAnalyzeHtml(string $html, string $url, int $status, array $headers, array $robotsInfo, string $keyword = '', array $redirectHops = [], int $fetchMs = 0, string $resolvedIp = ''): array {
    $dom = new DOMDocument();
    libxml_use_internal_errors(true);
    @$dom->loadHTML('<?xml encoding="UTF-8">' . ($html ?: '<html><body></body></html>'));
    libxml_clear_errors();
    $xp = new DOMXPath($dom);

    $parsed = parse_url($url);
    $scheme = strtolower($parsed['scheme'] ?? 'https');
    $host = (string)($parsed['host'] ?? '');
    $baseHost = rpNormalizeHost($host);
    $techs = rpDetectTechnologies($html, $headers);
    $clsInfo = rpClassifySiteAndPage($html, $url, $techs);
    $platform = $clsInfo['platform'];
    $pageType = $clsInfo['pageType'];
    $publicDns = rpFetchPublicDnsInfo($host, $headers, $resolvedIp);
    $googleAllowed = $robotsInfo['googlebotAllowed'] ?? null;

    $faviconUrl = ($scheme . '://' . ($parsed['host'] ?? '') . (isset($parsed['port']) ? ':' . $parsed['port'] : '')) . '/favicon.ico';
    foreach ($xp->query('//link[@rel and @href]') as $lk) {
        if (preg_match('/(icon|apple-touch-icon)/i', (string)$lk->getAttribute('rel'))) {
            $faviconUrl = rpResolveRelativeUrl($url, trim((string)$lk->getAttribute('href')));
            break;
        }
    }

    $checks = [];
    $emit = function(string $ruleId, string $state, string $evidence, string $selectors = '', string $snippet = '', string $methodology = '') use (&$checks, $platform, $url) {
        $f = rpBuildFinding($ruleId, $state, $evidence);
        $f['details'] = [
            'selectors' => $selectors,
            'htmlSnippet' => substr($snippet, 0, 500),
            'methodology' => $methodology ?: ($f['detectionMethod'] ?? ''),
            'whatIsWrong' => $f['description'] ?? '',
            'whyItMatters' => $f['recommendedSolution'] ?? ($f['fix'] ?? ''),
        ];
        $f['cmsFixes'] = rpMakeCmsFixes($ruleId, $platform, $url, $snippet, $selectors);
        $f['affectedUrl'] = $url;
        $checks[] = $f;
    };

    // 1. Technical SEO
    $emit('TECH-HTTP-200', $status === 200 ? 'pass' : 'critical', "HTTP {$status} · Final URL: {$url}", 'HTTP Status Header', "Status: {$status}");
    $emit('TECH-HTTPS', $scheme === 'https' ? 'pass' : 'critical', "Resolved scheme: {$scheme}", 'URL Scheme', $url);

    $metaRobots = '';
    foreach ($xp->query('//meta[@name]') as $m) {
        $n = strtolower((string)$m->getAttribute('name'));
        if ($n === 'robots' || $n === 'googlebot') $metaRobots .= ' ' . $m->getAttribute('content');
    }
    $xRobots = (string)($headers['x-robots-tag'] ?? '');
    $combinedRob = trim($metaRobots . ' ' . $xRobots);
    $noindexed = (bool)preg_match('/\b(noindex|none)\b/i', $combinedRob);
    $emit('TECH-NOINDEX', in_array($pageType, ['cart', 'checkout', 'account'], true) ? 'na' : ($noindexed ? 'critical' : 'pass'), $combinedRob ?: 'No blocking noindex/none directives present', 'meta[name="robots"], X-Robots-Tag', $combinedRob);
    $emit('TECH-ROBOTS-TXT', $googleAllowed === null ? 'unknown' : ($googleAllowed ? 'pass' : 'critical'), 'Googlebot allowed: ' . ($googleAllowed === null ? 'unknown' : ($googleAllowed ? 'true' : 'false')) . ' | robots.txt status: ' . ($robotsInfo['robotsStatus'] ?? 'n/a'), '/robots.txt');

    $canonNodes = $xp->query('//link[contains(concat(" ", normalize-space(translate(@rel,"ABCDEFGHIJKLMNOPQRSTUVWXYZ","abcdefghijklmnopqrstuvwxyz")), " "), " canonical ")]');
    $canonHref = ($canonNodes && $canonNodes->length > 0) ? trim((string)$canonNodes->item(0)->getAttribute('href')) : '';
    $canonOk = ($canonNodes && $canonNodes->length === 1 && preg_match('#^https?://#i', $canonHref));
    $emit('TECH-CANONICAL', $canonOk ? 'pass' : 'review', 'Count=' . ($canonNodes ? $canonNodes->length : 0) . ' · Canonical=' . ($canonHref ?: 'Not declared'), 'link[rel="canonical"]', $canonHref);

    $eligible = ($status === 200) && (!$noindexed) && ($googleAllowed !== false) && !in_array($pageType, ['cart', 'checkout', 'account'], true);
    $emit('TECH-INDEXING-ELIGIBILITY', in_array($pageType, ['cart', 'checkout', 'account'], true) ? 'na' : ($eligible ? 'pass' : 'critical'), 'Eligible=' . ($eligible ? 'true' : 'false') . ' · Live index confirmation requires Google Search Console API connection', 'HTTP Status, meta robots, robots.txt, canonical', "HTTP={$status}, noindex=" . ($noindexed ? 'true' : 'false') . ", canonicalOk=" . ($canonOk ? 'true' : 'false'));
    $emit('TECH-REDIRECT-CHAIN', count($redirectHops) <= 1 ? 'pass' : 'review', empty($redirectHops) ? 'Direct 0 redirect hops' : count($redirectHops) . ' redirect hop(s)', 'HTTP 3xx Redirects', json_encode(array_slice($redirectHops, 0, 4)));

    $smValid = $robotsInfo['sitemapValidXml'] ?? null;
    $smEntries = intval($robotsInfo['sitemapEntryCount'] ?? 0);
    $smChild = intval($robotsInfo['sitemapChildCount'] ?? 0);
    $emit('TECH-SITEMAP', $smValid === true ? 'pass' : ($smValid === null ? 'unknown' : 'review'), 'Sitemap: ' . (($robotsInfo['sitemapCheckedUrl'] ?? '') ?: 'Not found') . " · Entries: {$smEntries} ({$smChild} child sitemaps)", 'robots.txt Sitemap / /sitemap.xml');

    $pathStr = (string)($parsed['path'] ?? '/');
    $qStr = (string)($parsed['query'] ?? '');
    $cleanUrlOk = !preg_match('/(%20|_|\.(php|asp|aspx)$|[A-Z])/', $pathStr) && strlen($qStr) < 80;
    $emit('TECH-URL-HYGIENE', $cleanUrlOk ? 'pass' : 'review', "Path={$pathStr} · Query length=" . strlen($qStr), 'Request Path', $url);

    // Sanitized Main Content Extraction (exclude headers, navs, footers, announcement bars, cookie banners)
    $mainNode = $xp->query('//main')->item(0) ?: ($xp->query('//article')->item(0) ?: ($xp->query('//body')->item(0) ?: $dom->documentElement));
    $cleanText = ''; $listsTables = 0; $paragraphs = []; $mainCitations = [];
    if ($mainNode) {
        $clone = $mainNode->cloneNode(true);
        $rmList = [];
        $cDom = new DOMDocument();
        libxml_use_internal_errors(true);
        $imported = $cDom->importNode($clone, true);
        if ($imported) $cDom->appendChild($imported);
        libxml_clear_errors();
        $cXp = new DOMXPath($cDom);

        foreach ($cXp->query('//script|//style|//noscript|//svg|//template|//header|//nav|//footer|//aside|//form') as $rm) {
            $rmList[] = $rm;
        }
        foreach ($cXp->query('//*[@id or @class or @role]') as $cand) {
            if ($cand instanceof DOMElement) {
                $sig = $cand->getAttribute('id') . ' ' . $cand->getAttribute('class') . ' ' . $cand->getAttribute('role');
                if (preg_match('/(announcement|promo-bar|marquee|topbar|top-bar|cookie|consent|popup|modal|drawer|cart-drawer|newsletter-popup|banner|breadcrumb|skip-link|shopify-section-header|shopify-section-footer)/i', $sig)) {
                    $rmList[] = $cand;
                }
            }
        }
        foreach ($rmList as $rm) {
            if ($rm->parentNode) $rm->parentNode->removeChild($rm);
        }
        $cleanText = trim(preg_replace('/\s+/', ' ', (string)$cDom->textContent));
        foreach ($cXp->query('//p') as $pn) {
            $pt = trim(preg_replace('/\s+/', ' ', (string)$pn->textContent));
            if (strlen($pt) >= 28) { $paragraphs[] = $pt; if (count($paragraphs) >= 5) break; }
        }
        $listsTables = $cXp->query('//ul|//ol|//table')->length;
        foreach ($cXp->query('//a[@href]') as $ma) {
            $mh = trim((string)$ma->getAttribute('href'));
            if (preg_match('#^https?://#i', $mh) && preg_match('/(\.gov(\/|$)|\.edu(\/|$)|pubmed\.ncbi|nih\.gov|who\.int|w3\.org|developers\.google\.com|iso\.org|wikipedia\.org|\/research|\/clinical|\/study|\/guideline|\/whitepaper|\/docs\/)/i', $mh)) {
                $mainCitations[$mh] = true;
            }
        }
    }
    $mainCitationsList = array_keys($mainCitations);
    $words = $cleanText !== '' ? preg_split('/\s+/', $cleanText) : [];
    $wordCount = count($words);
    $soft404M = (bool)preg_match('/\b(page not found|404 error|nothing was found|cannot be found)\b/i', $cleanText);
    $emit('TECH-SOFT404-HINT', ($status === 200 && $soft404M && $wordCount < 160) ? 'review' : 'pass', "Words={$wordCount} · Not-found phrase=" . ($soft404M ? 'true' : 'false'), 'sanitized main text');

    // 2. On-Page SEO
    $titleNodes = $xp->query('//title');
    $title = ($titleNodes && $titleNodes->length > 0) ? trim(preg_replace('/\s+/', ' ', (string)$titleNodes->item(0)->textContent)) : '';
    $tLen = function_exists('mb_strlen') ? mb_strlen($title) : strlen($title);
    $emit('ONPAGE-TITLE', $title !== '' ? 'pass' : 'review', $title !== '' ? "{$tLen} chars · {$title}" : 'Missing <title>', 'head > title', $title ? "<title>{$title}</title>" : '');

    $desc = '';
    foreach ($xp->query('//meta[@name]') as $m) {
        if (strtolower((string)$m->getAttribute('name')) === 'description') { $desc = trim((string)$m->getAttribute('content')); break; }
    }
    $dLen = function_exists('mb_strlen') ? mb_strlen($desc) : strlen($desc);
    $emit('ONPAGE-META-DESC', $desc !== '' ? 'pass' : 'review', $desc !== '' ? "{$dLen} chars · " . substr($desc, 0, 180) : 'Missing <meta name="description">', 'meta[name="description"]', $desc);

    $h1Texts = [];
    foreach ($xp->query('//h1') as $h1n) {
        $t = trim(preg_replace('/\s+/', ' ', (string)$h1n->textContent));
        if ($t !== '') $h1Texts[] = $t;
    }
    $emit('ONPAGE-H1-TOPIC', !empty($h1Texts) ? 'pass' : 'review', !empty($h1Texts) ? count($h1Texts) . ' H1 element(s): ' . json_encode(array_slice($h1Texts, 0, 3), JSON_UNESCAPED_UNICODE) : 'No visible <h1> heading found', 'h1', implode(' | ', array_slice($h1Texts, 0, 3)));

    $headingsSummary = ['h1' => 0, 'h2' => 0, 'h3' => 0, 'h4' => 0, 'h5' => 0, 'h6' => 0];
    $headingOutline = []; $prevLvl = 0; $skips = 0; $qHeadings = 0;
    foreach ($xp->query('//h1|//h2|//h3|//h4|//h5|//h6') as $hn) {
        $htxt = trim(preg_replace('/\s+/', ' ', (string)$hn->textContent));
        if ($htxt === '') continue;
        $tag = strtolower($hn->nodeName);
        $lvl = intval(substr($tag, 1));
        $headingsSummary[$tag]++;
        if (count($headingOutline) < 25) $headingOutline[] = ['tag' => strtoupper($tag), 'text' => substr($htxt, 0, 120)];
        if (str_ends_with($htxt, '?') || preg_match('/^(what|how|why|when|where|which|who|can|does|is)\b/i', $htxt)) $qHeadings++;
        if ($prevLvl > 0 && ($lvl - $prevLvl) > 1) $skips++;
        $prevLvl = $lvl;
    }
    $emit('ONPAGE-HEADING-ORDER', (array_sum($headingsSummary) > 0 && $skips === 0) ? 'pass' : 'review', 'Totals=' . json_encode($headingsSummary) . " · Level skips={$skips}", 'h1..h6', json_encode(array_slice($headingOutline, 0, 8), JSON_UNESCAPED_UNICODE));

    $kw = trim($keyword);
    if ($kw !== '') {
        $kwLow = strtolower($kw);
        $matches = preg_match_all('/' . preg_quote($kwLow, '/') . '/i', strtolower($cleanText));
        $kwTokens = max(1, count(preg_split('/\s+/', $kwLow)));
        $density = round(($matches * $kwTokens / max(1, $wordCount)) * 100, 2);
        $inT = stripos($title, $kwLow) !== false;
        $inH1 = !empty(array_filter($h1Texts, fn($h) => stripos($h, $kwLow) !== false));
        $inD = stripos($desc, $kwLow) !== false;
        $emit('ONPAGE-KEYWORD-ALIGNMENT', ($density > 4.5 || (!$inT && !$inH1)) ? 'review' : 'pass', 'inTitle=' . ($inT ? 'true' : 'false') . ', inH1=' . ($inH1 ? 'true' : 'false') . ', inDesc=' . ($inD ? 'true' : 'false') . ", matches={$matches} (~{$density}%)", 'title, h1, description, body');
    } else {
        $emit('ONPAGE-KEYWORD-ALIGNMENT', 'na', 'No target keyword provided; optional alignment check skipped');
    }

    // 3. Links & Child Pages Discovery + Sitemap URLs
    $internalList = []; $internalSeen = []; $externalList = []; $externalSeen = [];
    $nofollow = 0; $sponsored = 0; $ugc = 0; $genericAnchors = 0; $childPagesDiscovered = [];
    foreach ($xp->query('//a[@href]') as $aNode) {
        $rawHref = trim((string)$aNode->getAttribute('href'));
        if ($rawHref === '' || str_starts_with($rawHref, '#') || preg_match('/^(mailto:|tel:|javascript:)/i', $rawHref)) continue;
        $absU = explode('#', rpResolveRelativeUrl($url, $rawHref))[0];
        $sp = parse_url($absU);
        $sc = strtolower($sp['scheme'] ?? '');
        if ($sc !== 'http' && $sc !== 'https') continue;
        $rel = strtolower((string)$aNode->getAttribute('rel'));
        if (str_contains($rel, 'nofollow')) $nofollow++;
        if (str_contains($rel, 'sponsored')) $sponsored++;
        if (str_contains($rel, 'ugc')) $ugc++;
        $anchor = trim(preg_replace('/\s+/', ' ', (string)$aNode->textContent));

        if (rpNormalizeHost((string)($sp['host'] ?? '')) === $baseHost) {
            if (!isset($internalSeen[$absU])) {
                $internalSeen[$absU] = true;
                $internalList[] = $absU;
                $cCls = rpClassifySiteAndPage('', $absU, $techs);
                $childPagesDiscovered[] = ['url' => $absU, 'pageType' => $cCls['pageType'], 'excludedTrap' => rpIsCrawlTrapUrl($absU), 'source' => 'dom_link'];
            }
            if (in_array(strtolower($anchor), ['click here', 'read more', 'learn more', 'more', 'here'], true)) $genericAnchors++;
        } elseif (!isset($externalSeen[$absU])) {
            $externalSeen[$absU] = true;
            $externalList[] = ['url' => $absU, 'anchor' => substr($anchor, 0, 80), 'rel' => $rel];
        }
    }
    foreach (($robotsInfo['sitemapUrlsSample'] ?? []) as $smU) {
        if (!isset($internalSeen[$smU]) && count($childPagesDiscovered) < 180) {
            $internalSeen[$smU] = true;
            $internalList[] = $smU;
            $cCls = rpClassifySiteAndPage('', $smU, $techs);
            $childPagesDiscovered[] = ['url' => $smU, 'pageType' => $cCls['pageType'], 'excludedTrap' => rpIsCrawlTrapUrl($smU), 'source' => 'xml_sitemap'];
        }
    }
    $emit('LINKS-INTERNAL-DEPTH', (!empty($internalList) && $genericAnchors <= 2) ? 'pass' : 'review', 'Internal unique=' . count($internalList) . ', Outbound links=' . count($externalList) . ", Nofollow={$nofollow}, Generic anchors={$genericAnchors}", 'a[href], xml sitemap');

    // JSON-LD Parsing
    $ldScripts = $xp->query('//script[@type="application/ld+json"]');
    $ldErrors = 0; $ldTypes = []; $hasProduct = false; $hasOffer = false; $hasOrgOrSite = false; $hasLocal = false; $hasVideoObj = false;
    foreach ($ldScripts as $sc) {
        $dec = json_decode((string)$sc->textContent, true);
        if (json_last_error() !== JSON_ERROR_NONE) { $ldErrors++; continue; }
        $stack = [$dec];
        while (!empty($stack)) {
            $node = array_pop($stack);
            if (is_array($node)) {
                if (isset($node['@type'])) {
                    $ts = is_array($node['@type']) ? $node['@type'] : [strval($node['@type'])];
                    foreach ($ts as $tv) {
                        $ldTypes[$tv] = true;
                        $tl = strtolower($tv);
                        if ($tl === 'product') $hasProduct = true;
                        if (in_array($tl, ['organization', 'website', 'onlinestore', 'store'], true)) $hasOrgOrSite = true;
                        if (in_array($tl, ['offer', 'aggregateoffer'], true) && (isset($node['price']) || isset($node['lowPrice']))) $hasOffer = true;
                        if (str_contains($tl, 'localbusiness') || in_array($tl, ['restaurant', 'medicalclinic', 'store', 'pharmacy', 'dentist'], true)) $hasLocal = true;
                        if ($tl === 'videoobject') $hasVideoObj = true;
                    }
                }
                if (isset($node['offers'])) $hasOffer = true;
                foreach ($node as $v) if (is_array($v)) $stack[] = $v;
            }
        }
    }
    $ldTypesList = array_keys($ldTypes);

    // 4. Content, AEO, GEO, E-E-A-T
    $subheadings = $headingsSummary['h2'] + $headingsSummary['h3'] + $headingsSummary['h4'];
    $emit('CONTENT-STRUCTURE-CLARITY', ($wordCount >= 120 && $subheadings >= 1) ? 'pass' : 'review', "{$wordCount} clean main words (menus/banners excluded) · {$subheadings} subheadings · {$listsTables} lists/tables", 'sanitized main p, h2..h4, ul, ol, table', $paragraphs[0] ?? 'No clean opening paragraph detected');
    $faqDetected = (bool)preg_match('/\bfaq\b|frequently asked|FAQPage/i', $html);
    $emit('AEO-ANSWER-STRUCTURE', (!empty($paragraphs) && ($qHeadings >= 1 || $faqDetected || $listsTables >= 1)) ? 'pass' : 'review', "Question headings={$qHeadings} · FAQ markers=" . ($faqDetected ? 'true' : 'false') . ' · Clean opening: ' . substr($paragraphs[0] ?? 'None detected', 0, 200), 'sanitized main p, headings', $paragraphs[0] ?? '');

    preg_match_all('/\b(nosnippet|max-snippet:[^,\s"\']+)/i', $combinedRob, $snM);
    $emit('GEO-AI-CRAWLER-POLICY', 'pass', 'Google-Extended allowed=' . (($robotsInfo['googleExtendedAllowed'] ?? null) === null ? 'unknown' : ($robotsInfo['googleExtendedAllowed'] ? 'true' : 'false')) . ' (controls Gemini training/grounding ONLY; Search & AI Overviews unchanged) · Preview flags=' . (!empty($snM[1]) ? implode(',', $snM[1]) : 'none'), 'robots.txt Google-Extended, meta robots');

    $hasEntitySchema = $hasOrgOrSite || $hasLocal || $hasProduct;
    $emit('GEO-ENTITY-CITATIONS', ($hasEntitySchema && (count($mainCitationsList) >= 1 || count($ldTypesList) >= 1)) ? 'pass' : 'review', 'Entity schema=' . ($hasEntitySchema ? 'true' : 'false') . ' · Authoritative main-body citations=' . count($mainCitationsList) . ' (distinct from ' . count($externalList) . ' general outbound links)', 'sanitized main a[href], JSON-LD entity', json_encode(array_slice($mainCitationsList, 0, 5)));

    $hasAuthor = $xp->query('//*[@rel="author"]|//meta[@name="author"]|//*[@itemprop="author"]')->length > 0 || in_array('Person', $ldTypesList, true);
    $trustLinks = array_values(array_filter($internalList, fn($u) => (bool)preg_match('#/(about|contact|privacy|terms|team|policy|refund|shipping)#i', $u)));
    $emit('EEAT-TRANSPARENCY-YMYL', (count($trustLinks) >= 2 && ($hasAuthor || !$clsInfo['isYmylContext'])) ? 'pass' : 'review', 'Author meta/schema=' . ($hasAuthor ? 'true' : 'false') . ' · Trust links=' . count($trustLinks) . ' · YMYL care=' . ($clsInfo['isYmylContext'] ? 'true' : 'false') . ' (human check required for credentials & medical accuracy)', '[rel=author], /about, /contact', json_encode(array_slice($trustLinks, 0, 6)));

    // 5. Responsive & Accessibility
    $vpContent = '';
    foreach ($xp->query('//meta[@name]') as $m) {
        if (strtolower((string)$m->getAttribute('name')) === 'viewport') { $vpContent = (string)$m->getAttribute('content'); break; }
    }
    $blocksZoom = (bool)preg_match('/(user-scalable\s*=\s*(no|0)|maximum-scale\s*=\s*1(\.0)?(\s|,|$))/i', $vpContent);
    $emit('RESP-VIEWPORT', (stripos($vpContent, 'width=device-width') !== false && !$blocksZoom) ? 'pass' : 'review', 'viewport="' . ($vpContent ?: 'Missing') . '" · blocksZoom=' . ($blocksZoom ? 'true' : 'false'), 'meta[name="viewport"]');
    $emit('RESP-VISUAL-INSPECT', 'unknown', 'Not Tested: Run Live Responsive Checker with connected Chromium worker across 320px–2560px.', 'Chromium Visual Worker');

    $hasMain = $xp->query('//main')->length > 0;
    $hasNav = $xp->query('//nav')->length > 0;
    $hasFooter = $xp->query('//footer')->length > 0;
    $emit('A11Y-LANDMARKS', ($hasMain && $hasNav) ? 'pass' : 'review', '<main>=' . ($hasMain ? 'true' : 'false') . ', <nav>=' . ($hasNav ? 'true' : 'false') . ', <footer>=' . ($hasFooter ? 'true' : 'false'), 'main, nav, footer');

    $formInputs = $xp->query('//input[@type!="hidden" and @type!="submit" and @type!="button"]|//input[not(@type)]|//select|//textarea');
    $unlabeledInputs = 0;
    foreach ($formInputs as $inp) {
        $hasLbl = $inp->hasAttribute('aria-label') || $inp->hasAttribute('aria-labelledby');
        if (!$hasLbl && $inp->getAttribute('id')) {
            $idEsc = str_replace('"', '', $inp->getAttribute('id'));
            if ($xp->query("//label[@for=\"{$idEsc}\"]")->length > 0) $hasLbl = true;
        }
        $p = $inp->parentNode;
        while ($p && !$hasLbl) { if ($p->nodeName === 'label') $hasLbl = true; $p = $p->parentNode; }
        if (!$hasLbl) $unlabeledInputs++;
    }
    $emit('A11Y-FORM-LABELS', $formInputs->length === 0 ? 'na' : ($unlabeledInputs === 0 ? 'pass' : 'review'), "Visible inputs={$formInputs->length}, unlabeled={$unlabeledInputs}", 'input, select, textarea, label');

    $ctrlNodes = $xp->query('//button|//a[@href]');
    $emptyInteractive = 0;
    foreach ($ctrlNodes as $ctrl) {
        if (trim((string)$ctrl->textContent) === '' && !$ctrl->hasAttribute('aria-label') && !$ctrl->hasAttribute('title')) {
            if ($xp->query('.//img[@alt!=""]', $ctrl)->length === 0) $emptyInteractive++;
        }
    }
    $emit('A11Y-INTERACTIVE-NAMES', $emptyInteractive === 0 ? 'pass' : 'review', "Controls checked={$ctrlNodes->length}, empty icon buttons/links={$emptyInteractive}", 'button, a[href]');
    $emit('A11Y-AXE-BROWSER', 'unknown', 'Not Tested: Browser contrast & WCAG 2.2 axe-core audit executes via Responsive Checker.', 'axe-core Chromium Worker');

    // 6. Performance
    $htmlBytes = strlen($html);
    $enc = $headers['content-encoding'] ?? 'none';
    $cacheCtrl = $headers['cache-control'] ?? 'none';
    $emit('PERF-TTFB-COMPRESSION', ($fetchMs <= 1200 && $htmlBytes <= 500000) ? 'pass' : 'review', "Fetch={$fetchMs}ms · HTML=" . round($htmlBytes / 1024, 1) . "KB · Encoding={$enc} · Cache={$cacheCtrl}", 'HTTP Response Headers');

    $blockingScripts = 0;
    foreach ($xp->query('//head//script[@src]') as $sc) {
        if (!$sc->hasAttribute('defer') && !$sc->hasAttribute('async') && strtolower((string)$sc->getAttribute('type')) !== 'module') $blockingScripts++;
    }
    $stylesheets = $xp->query('//link[contains(concat(" ", normalize-space(translate(@rel,"ABCDEFGHIJKLMNOPQRSTUVWXYZ","abcdefghijklmnopqrstuvwxyz")), " "), " stylesheet ")]')->length;
    $emit('PERF-RENDER-BLOCKING', $blockingScripts <= 2 ? 'pass' : 'review', "{$blockingScripts} blocking <script src> in <head>; {$stylesheets} stylesheet(s)", 'head > script[src]');
    $emit('PERF-PSI-CWV', 'unknown', 'Not Tested: Click Run PageSpeed Insights (Mobile & Desktop) when PSI_API_KEY / quota is available.', 'Google PSI v5 API');

    // 7. UX & Social
    $ctas = 0;
    foreach ($ctrlNodes as $el) {
        if (preg_match('/(get started|free|quote|contact|book|buy|add to cart|shop|auditor|consult|demo)/i', (string)$el->textContent)) $ctas++;
    }
    $hasContact = (bool)preg_match('/mailto:|tel:|\/contact/i', $html);
    $emit('UX-CRO-CONVERSION', 'manual', "{$ctas} CTA elements detected · Contact link=" . ($hasContact ? 'true' : 'false') . ' · Forms=' . $xp->query('//form')->length, 'a, button, form');

    $ogTitle = ''; $ogDesc = ''; $ogImg = ''; $twCard = '';
    foreach ($xp->query('//meta') as $m) {
        $prop = strtolower((string)$m->getAttribute('property'));
        $nm = strtolower((string)$m->getAttribute('name'));
        if ($prop === 'og:title') $ogTitle = $m->getAttribute('content');
        if ($prop === 'og:description') $ogDesc = $m->getAttribute('content');
        if ($prop === 'og:image') $ogImg = $m->getAttribute('content');
        if ($nm === 'twitter:card') $twCard = $m->getAttribute('content');
    }
    $socialProfiles = array_values(array_map(fn($x) => $x['url'], array_filter($externalList, fn($x) => (bool)preg_match('/(facebook\.com|instagram\.com|linkedin\.com|x\.com|twitter\.com|youtube\.com|tiktok\.com)/i', $x['url']))));
    $analyticsTags = array_values(array_map(fn($t) => $t['name'], array_filter($techs, fn($t) => in_array($t['category'], ['Analytics', 'Tag Manager', 'Advertising Pixel', 'Session Analytics', 'Heatmap Analytics', 'Advertising'], true))));
    $emit('SOCIAL-OG-TRACKING', ($ogTitle && $ogDesc && $ogImg) ? 'pass' : 'review', 'og:title=' . ($ogTitle ? 'true' : 'false') . ', og:desc=' . ($ogDesc ? 'true' : 'false') . ', og:image=' . ($ogImg ? 'true' : 'false') . ', twitter:card=' . ($twCard ? 'true' : 'false') . ' · Profiles=' . count($socialProfiles) . ' · Tracking=' . json_encode($analyticsTags), 'meta[property^="og:"]');

    // 8. Specialized SEO
    $isLocal = in_array($clsInfo['businessType'], ['local', 'healthcare'], true) || ($clsInfo['secondaryIndustry'] ?? '') === 'healthcare' || $hasLocal;
    $hasPhone = (bool)preg_match('/tel:|\+?\d[\d\-\s]{7,}\d/', $html);
    $hasMaps = (bool)preg_match('/maps\.google|goo\.gl\/maps|g\.page/i', $html);
    $emit('LOCAL-BUSINESS-NAP', ($hasLocal && $hasPhone) ? 'pass' : ($isLocal ? 'review' : 'na'), $isLocal ? 'LocalBusiness schema=' . ($hasLocal ? 'true' : 'false') . ', phone=' . ($hasPhone ? 'true' : 'false') . ', Maps=' . ($hasMaps ? 'true' : 'false') : 'Not applicable (non-local storefront default)', 'LocalBusiness JSON-LD, tel:');

    $hasEcomPolicies = (bool)preg_match('/shipping|return|refund/i', $html);
    if ($clsInfo['isEcommerceSite'] && in_array($pageType, ['home', 'collection', 'about'], true)) {
        $emit('ECOM-MERCHANT-IDENTITY', ($hasOrgOrSite && $hasEcomPolicies) ? 'pass' : 'review', 'Org/WebSite schema=' . ($hasOrgOrSite ? 'true' : 'false') . ' · Shipping/Return policies=' . ($hasEcomPolicies ? 'true' : 'false'), 'Organization / WebSite JSON-LD, policy links');
    } else {
        $emit('ECOM-MERCHANT-IDENTITY', 'na', "Applies to ecommerce homepages & collections (current pageType={$pageType})", 'Organization / WebSite JSON-LD');
    }

    if ($clsInfo['isEcommerceSite'] && $pageType === 'product') {
        $emit('ECOM-PRODUCT-OFFER', ($hasProduct && $hasOffer) ? 'pass' : 'review', 'Product=' . ($hasProduct ? 'true' : 'false') . ', Offer/price=' . ($hasOffer ? 'true' : 'false') . ', Policies=' . ($hasEcomPolicies ? 'true' : 'false'), 'Product/Offer JSON-LD');
    } else {
        $emit('ECOM-PRODUCT-OFFER', 'na', "Not applicable on pageType={$pageType}; Product markup belongs strictly on individual product landing pages.", 'Product/Offer JSON-LD');
    }

    $htmlNode = $dom->getElementsByTagName('html')->item(0);
    $htmlLang = $htmlNode ? trim((string)$htmlNode->getAttribute('lang')) : '';
    $hreflangs = $xp->query('//link[contains(concat(" ", normalize-space(translate(@rel,"ABCDEFGHIJKLMNOPQRSTUVWXYZ","abcdefghijklmnopqrstuvwxyz")), " "), " alternate ") and @hreflang]');
    $invalidHl = [];
    foreach ($hreflangs as $hl) {
        $c = trim((string)$hl->getAttribute('hreflang'));
        if ($c !== '' && strtolower($c) !== 'x-default' && !preg_match('/^[a-z]{2}(-[a-z]{2})?$/i', $c)) $invalidHl[] = $c;
    }
    $multiLangSignals = 0;
    foreach ($internalList as $iu) {
        if (preg_match('#/(ar|ur|fr|es|de|zh|hi)/|\?lang=#i', (string)$iu)) { $multiLangSignals++; break; }
    }
    $langOk = (bool)preg_match('/^[a-z]{2,3}(-[a-z0-9]{2,4})?$/i', $htmlLang);
    $hlPassed = $langOk && empty($invalidHl) && ($multiLangSignals === 0 || $hreflangs->length > 0);
    $hlSummary = $hreflangs->length > 0
        ? '<html lang="' . ($htmlLang ?: 'Missing') . '"> · hreflang tags=' . $hreflangs->length . ' · invalid=' . json_encode($invalidHl)
        : ($multiLangSignals > 0
            ? '<html lang="' . ($htmlLang ?: 'Missing') . '"> · Multi-language routes detected without rel="alternate" hreflang tags'
            : 'Single-language site (<html lang="' . ($htmlLang ?: 'Missing') . '">); hreflang not required unless serving localized alternates');
    $emit('INTL-LANG-HREFLANG', $hlPassed ? 'pass' : 'review', $hlSummary, 'html[lang], link[hreflang]');

    $imgs = $xp->query('//img');
    $missingAlt = 0; $decoEmptyAlt = 0; $missingDims = 0; $srcsetCount = 0; $modernImgs = 0;
    foreach ($imgs as $im) {
        if (!$im->hasAttribute('alt')) $missingAlt++;
        elseif (trim((string)$im->getAttribute('alt')) === '') $decoEmptyAlt++;
        if (!$im->hasAttribute('width') || !$im->hasAttribute('height')) $missingDims++;
        if ($im->hasAttribute('srcset')) $srcsetCount++;
        if (preg_match('/\.(webp|avif)(\?|$)/i', (string)$im->getAttribute('src'))) $modernImgs++;
    }
    $imgFindings = [];
    if ($missingAlt > 0) $imgFindings[] = "[Alt Text] {$missingAlt} image(s) missing alt attribute";
    if ($missingDims > 0) $imgFindings[] = "[CLS Sizing] {$missingDims} image(s) missing width/height attributes";
    if ($imgs->length > 0 && $srcsetCount === 0) $imgFindings[] = "[Responsive Images] 0 images expose srcset";
    $imgEvidence = empty($imgFindings)
        ? "Images={$imgs->length} · All non-decorative images include alt attributes · width/height verified · webp/avif={$modernImgs}"
        : "Images={$imgs->length} · " . implode(' | ', $imgFindings) . " · webp/avif={$modernImgs}";
    $emit('IMG-ALT-CLS-RESPONSIVE', $imgs->length === 0 ? 'na' : (($missingAlt === 0 && $missingDims <= max(1, intval($imgs->length / 3))) ? 'pass' : 'review'), $imgEvidence, 'img[alt], img[width][height]');

    $vids = $xp->query('//video|//iframe[contains(@src,"youtube") or contains(@src,"youtu.be") or contains(@src,"vimeo")]')->length;
    $emit('VIDEO-DISCOVERABILITY', $vids === 0 ? 'na' : ($hasVideoObj ? 'pass' : 'review'), $vids > 0 ? "{$vids} video embed(s); VideoObject schema=" . ($hasVideoObj ? 'true' : 'false') : 'No embedded videos detected on page', 'video, iframe, VideoObject');

    $microdataCount = $xp->query('//*[@itemscope]')->length;
    $emit('SCHEMA-JSONLD-VALID', $ldErrors > 0 ? 'review' : (($ldScripts->length > 0 || $microdataCount > 0) ? 'pass' : 'review'), "{$ldScripts->length} JSON-LD block(s) ({$ldErrors} invalid) · {$microdataCount} Microdata node(s) · @types=" . json_encode($ldTypesList, JSON_UNESCAPED_UNICODE), 'script[type="application/ld+json"], [itemscope]');

    // 9. Security
    $secHits = [
        'hsts' => !empty($headers['strict-transport-security']),
        'nosniff' => stripos((string)($headers['x-content-type-options'] ?? ''), 'nosniff') !== false,
        'frameProtection' => !empty($headers['x-frame-options']) || stripos((string)($headers['content-security-policy'] ?? ''), 'frame-ancestors') !== false,
        'referrerPolicy' => !empty($headers['referrer-policy']),
        'spf' => !empty($publicDns['spfRecord']),
        'dmarc' => !empty($publicDns['dmarcRecord']),
    ];
    $secSplit = [];
    $secSplit[] = 'HSTS=' . ($secHits['hsts'] ? 'PASS' : 'MISSING');
    $secSplit[] = 'X-Content-Type-Options=' . ($secHits['nosniff'] ? 'PASS' : 'MISSING');
    $secSplit[] = 'Frame-Protection=' . ($secHits['frameProtection'] ? 'PASS' : 'MISSING');
    $secSplit[] = 'Referrer-Policy=' . ($secHits['referrerPolicy'] ? 'PASS' : 'MISSING');
    $secSplit[] = 'DNS SPF=' . ($secHits['spf'] ? 'PASS' : 'MISSING');
    $secSplit[] = 'DNS DMARC=' . ($secHits['dmarc'] ? 'PASS' : 'MISSING');
    $emit('SEC-HEADERS-DNS', ($secHits['hsts'] && $secHits['nosniff'] && ($secHits['spf'] || $secHits['dmarc'])) ? 'pass' : 'review', implode(' | ', $secSplit), 'HTTP Security Headers & DNS TXT');

    $summary = rpComputeWeightedSummary($checks);
    $priOrder = ['critical' => 0, 'high' => 1, 'medium' => 2, 'low' => 3, 'info' => 4];
    $priRecs = array_values(array_filter($checks, fn($c) => in_array($c['state'], ['critical', 'review'], true)));
    usort($priRecs, function($a, $b) use ($priOrder) {
        $ca = $a['state'] === 'critical' ? 0 : 1;
        $cb = $b['state'] === 'critical' ? 0 : 1;
        if ($ca !== $cb) return $ca <=> $cb;
        return ($priOrder[$a['severity']] ?? 3) <=> ($priOrder[$b['severity']] ?? 3);
    });

    $crawlable = array_values(array_map(fn($c) => $c['url'], array_filter($childPagesDiscovered, fn($c) => empty($c['excludedTrap']))));
    $eng = rpLoadKnowledgeEngine();

    return [
        'url' => $url,
        'faviconUrl' => $faviconUrl,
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
        'classification' => $clsInfo,
        'platform' => $platform,
        'technologies' => $techs,
        'publicDns' => $publicDns,
        'headingsSummary' => $headingsSummary,
        'headingOutline' => $headingOutline,
        'linksSummary' => [
            'internalCount' => count($internalList),
            'externalCount' => count($externalList),
            'authoritativeCitationsCount' => count($mainCitationsList),
            'authoritativeCitations' => array_slice($mainCitationsList, 0, 10),
            'nofollowCount' => $nofollow,
            'sponsoredCount' => $sponsored,
            'ugcCount' => $ugc,
            'genericAnchorsCount' => $genericAnchors,
            'topInternalLinks' => array_slice($internalList, 0, 30),
            'topExternalLinks' => array_slice($externalList, 0, 20),
        ],
        'imagesSummary' => [
            'total' => $imgs->length,
            'missingAlt' => $missingAlt,
            'decorativeEmptyAlt' => $decoEmptyAlt,
            'missingDimensions' => $missingDims,
            'srcsetCount' => $srcsetCount,
            'modernFormatCount' => $modernImgs,
        ],
        'socialTracking' => [
            'ogTitle' => $ogTitle,
            'ogDescription' => $ogDesc,
            'ogImage' => $ogImg,
            'twitterCard' => $twCard,
            'socialProfiles' => array_slice($socialProfiles, 0, 10),
            'analyticsTags' => $analyticsTags,
        ],
        'childPagesDiscovered' => array_slice($childPagesDiscovered, 0, 180),
        'internalCount' => count($internalList),
        'externalCount' => count($externalList),
        'internal' => array_slice($crawlable, 0, 100),
        'checks' => $checks,
        'priorityRecommendations' => array_map(fn($r) => [
            'ruleId' => $r['ruleId'],
            'name' => $r['name'],
            'category' => $r['category'],
            'priority' => in_array($r['severity'], ['critical', 'high'], true) ? 'High Priority' : ($r['severity'] === 'medium' ? 'Medium Priority' : 'Low Priority'),
            'state' => $r['state'],
            'fix' => $r['fix'],
        ], array_slice($priRecs, 0, 14)),
        'scores' => $summary['scores'],
        'sectionMeta' => $summary['sectionMeta'],
        'overall' => $summary['overall'],
        'counts' => $summary['counts'],
        'coveragePct' => $summary['coveragePct'],
        'confidence' => $summary['confidence'],
        'internalWeights' => $summary['internalWeights'],
        'actionPlan' => rpBuildActionPlan([['url' => $url, 'checks' => $checks]]),
        'cleanMainParagraphs' => $paragraphs,
        'cleanMainSample' => substr($cleanText, 0, 1800),
        'drafts' => [
            'title' => ($h1Texts[0] ?? $title) ? substr(($h1Texts[0] ?? $title) . ' | Optimized Title Draft', 0, 65) : '',
            'description' => substr($paragraphs[0] ?? $desc, 0, 160),
            'intro' => $paragraphs[0] ?? '',
        ],
        'note' => $eng['disclaimer'] ?? '',
    ];
}

function rpDetectDuplicates(array $pages): array {
    if (count($pages) < 2) {
        return [
            'status' => 'Not Tested (Single-page audit — crawl >=2 pages to check cross-page duplicates)',
            'duplicateTitles' => [],
            'duplicateDescriptions' => [],
        ];
    }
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
    return ['status' => 'Tested', 'duplicateTitles' => $dupT, 'duplicateDescriptions' => $dupD];
}
