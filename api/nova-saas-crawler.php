<?php
/**
 * NOVA AI for Business — SSRF-Hardened Website Crawler, Domain Verifier, Document Parser & Multi-Tenant RAG
 * Strictly treats all ingested website/document content as untrusted data (never system instructions).
 */

if (!function_exists('novaSaasNormalizeHost')) {
    function novaSaasNormalizeHost($urlOrHost) {
        $s = trim((string)$urlOrHost);
        if ($s === '') return '';
        if (strpos($s, '://') === false) $s = 'https://' . ltrim($s, '/');
        $p = @parse_url($s);
        $host = strtolower((string)($p['host'] ?? ''));
        return preg_replace('/^www\./', '', $host);
    }
}

if (!function_exists('novaSaasNormalizeAssetUrl')) {
    function novaSaasNormalizeAssetUrl($rawUrl) {
        $s = trim((string)$rawUrl);
        if ($s === '') return '';
        if (preg_match('/^(?:javascript|vbscript|data:image\/svg\+xml)/i', $s)) return '';
        if (strpos($s, '//') === 0) $s = 'https:' . $s;
        $p = @parse_url($s);
        if (!$p || empty($p['scheme']) || empty($p['host'])) return '';
        $scheme = strtolower((string)$p['scheme']);
        if (!in_array($scheme, ['http', 'https'], true)) return '';
        $host = strtolower((string)$p['host']);
        $isLocal = in_array($host, ['localhost', '127.0.0.1', '0.0.0.0', '::1'], true)
            || preg_match('/^(?:192\.168\.|10\.|172\.(?:1[6-9]|2\d|3[01])\.)/', $host);
        if ($scheme === 'http' && !$isLocal) {
            $s = 'https://' . substr($s, 7);
        }
        return $s;
    }
}

if (!function_exists('novaSaasIsPrivateIp')) {
    function novaSaasIsPrivateIp($ip) {
        $ip = trim((string)$ip);
        if (!filter_var($ip, FILTER_VALIDATE_IP)) return true;
        // Unwrap IPv4-mapped IPv6 addresses (e.g. ::ffff:127.0.0.1 or ::ffff:169.254.169.254)
        if (stripos($ip, '::ffff:') === 0) {
            $mapped = substr($ip, 7);
            if (filter_var($mapped, FILTER_VALIDATE_IP, FILTER_FLAG_IPV4)) {
                $ip = $mapped;
            }
        }
        if (!filter_var($ip, FILTER_VALIDATE_IP, FILTER_FLAG_NO_PRIV_RANGE | FILTER_FLAG_NO_RES_RANGE)) {
            return true;
        }
        $low = strtolower($ip);
        if ($low === '::' || $low === '::1' || preg_match('/^(fe[89ab][0-9a-f]:|fc|fd|ff)/i', $low)) {
            return true;
        }
        return false;
    }
}

if (!function_exists('novaSaasIsBlockedPath')) {
    function novaSaasIsBlockedPath($path) {
        $low = strtolower((string)$path);
        return (bool)preg_match('~/(wp-admin|wp-login\.php|admin|administrator|checkout|cart|my-account|account|login|signin|billing|payment|stripe|paypal|api/internal|portal/)~i', $low);
    }
}

if (!function_exists('novaSaasAssertSafeUrl')) {
    function novaSaasAssertSafeUrl($url, $allowLocalMock = false) {
        $raw = trim((string)$url);
        if ($raw === '' || strlen($raw) > 2048) {
            return ['ok' => false, 'error' => 'Invalid URL length or empty URL.'];
        }
        if (strpos($raw, '://') === false) $raw = 'https://' . ltrim($raw, '/');
        $parts = @parse_url($raw);
        if (!$parts || empty($parts['scheme']) || empty($parts['host'])) {
            return ['ok' => false, 'error' => 'Malformed URL.'];
        }
        if (!empty($parts['user']) || !empty($parts['pass'])) {
            return ['ok' => false, 'error' => 'URLs with embedded credentials are rejected.'];
        }
        $scheme = strtolower($parts['scheme']);
        if (!in_array($scheme, ['http', 'https'], true)) {
            return ['ok' => false, 'error' => 'Only HTTP/HTTPS URLs are permitted.'];
        }
        $host = strtolower($parts['host']);
        if (preg_match('/^(localhost|.*\.local|.*\.internal|0\.0\.0\.0)$/i', $host) && !$allowLocalMock) {
            return ['ok' => false, 'error' => 'Internal/local hostnames are blocked for SSRF protection.'];
        }
        if (novaSaasIsBlockedPath($parts['path'] ?? '/')) {
            return ['ok' => false, 'error' => 'Restricted path (admin, account, login, checkout, or billing) cannot be crawled.'];
        }

        // Direct IP check (local mock ONLY permits 127.0.0.1 loopback; NEVER cloud metadata 169.254.169.254 or RFC1918 LAN IPs)
        if (filter_var($host, FILTER_VALIDATE_IP)) {
            $isLoopbackMock = $allowLocalMock && $host === '127.0.0.1';
            if (!$isLoopbackMock && novaSaasIsPrivateIp($host)) {
                return ['ok' => false, 'error' => 'Private, loopback, or link-local IP addresses are blocked.'];
            }
            return ['ok' => true, 'url' => $raw, 'host' => $host, 'ips' => [$host], 'port' => $parts['port'] ?? ($scheme === 'https' ? 443 : 80)];
        }

        $ips = [];
        $v4List = [];
        $v6List = [];
        if (function_exists('dns_get_record')) {
            $recsA = @dns_get_record($host, DNS_A);
            if (is_array($recsA)) {
                foreach ($recsA as $r) {
                    if (!empty($r['ip'])) $v4List[] = $r['ip'];
                }
            }
            $recs6 = @dns_get_record($host, DNS_AAAA);
            if (is_array($recs6)) {
                foreach ($recs6 as $r) {
                    if (!empty($r['ipv6'])) $v6List[] = $r['ipv6'];
                }
            }
        }
        if (empty($v4List)) {
            $v4 = @gethostbynamel($host);
            if (is_array($v4)) $v4List = $v4;
        }
        $ips = array_values(array_unique(array_merge($v4List, $v6List)));
        if (empty($ips)) {
            if ($allowLocalMock && ($host === '127.0.0.1' || $host === 'localhost')) {
                return ['ok' => true, 'url' => $raw, 'host' => $host, 'ips' => ['127.0.0.1'], 'port' => $parts['port'] ?? 80];
            }
            return ['ok' => false, 'error' => "DNS resolution failed for {$host}."];
        }
        foreach ($ips as $ip) {
            if (!$allowLocalMock && novaSaasIsPrivateIp($ip)) {
                return ['ok' => false, 'error' => "Resolved IP ({$ip}) falls inside a private or restricted network range (SSRF blocked)."];
            }
        }
        return ['ok' => true, 'url' => $raw, 'host' => $host, 'ips' => $ips, 'port' => $parts['port'] ?? ($scheme === 'https' ? 443 : 80)];
    }
}

if (!function_exists('novaSaasSafeFetch')) {
    function novaSaasSafeFetch($url, $maxBytes = 2621440, $timeoutSec = 12, $allowLocalMock = false) {
        if (!function_exists('curl_init')) return ['ok' => false, 'error' => 'cURL unavailable'];
        $current = $url;
        $hops = 0;
        while ($hops < 4) {
            $check = novaSaasAssertSafeUrl($current, $allowLocalMock);
            if (empty($check['ok'])) return $check;
            $candidateIps = !empty($check['ips']) ? array_slice($check['ips'], 0, 2) : [''];
            $body = ''; $tooLarge = false; $location = ''; $code = 0; $ctype = ''; $cerr = '';
            foreach ($candidateIps as $pinIp) {
                $ch = curl_init($check['url']);
                $body = '';
                $tooLarge = false;
                $location = '';
                $opts = [
                    CURLOPT_RETURNTRANSFER => false,
                    CURLOPT_FOLLOWLOCATION => false, // Re-validate every redirect hop explicitly
                    CURLOPT_CONNECTTIMEOUT => 6,
                    CURLOPT_TIMEOUT => $timeoutSec,
                    CURLOPT_SSL_VERIFYPEER => true,
                    CURLOPT_ENCODING => '',
                    CURLOPT_HTTP_VERSION => CURL_HTTP_VERSION_1_1,
                    CURLOPT_USERAGENT => 'Mozilla/5.0 (compatible; DigitalsNova-NOVA-Crawler/2.2; +https://digitalsnova.com/nova-ai)',
                    CURLOPT_HTTPHEADER => [
                        'Accept: text/html,application/xhtml+xml,application/xml,application/json;q=0.9,*/*;q=0.8',
                        'Accept-Language: en-US,en;q=0.9'
                    ],
                    CURLOPT_HEADERFUNCTION => function($c, $h) use (&$location) {
                        if (stripos($h, 'Location:') === 0) $location = trim(substr($h, 9));
                        return strlen($h);
                    },
                    CURLOPT_WRITEFUNCTION => function($c, $chunk) use (&$body, &$tooLarge, $maxBytes) {
                        $len = strlen($chunk);
                        if ($tooLarge) {
                            return 0;
                        }
                        if (strlen($body) + $len > $maxBytes) {
                            $body .= substr($chunk, 0, max(0, $maxBytes - strlen($body)));
                            $tooLarge = true;
                            return 0;
                        }
                        $body .= $chunk;
                        return $len;
                    }
                ];
                if ($pinIp !== '' && defined('CURLOPT_RESOLVE')) {
                    $opts[CURLOPT_RESOLVE] = ["{$check['host']}:{$check['port']}:{$pinIp}"];
                }
                if (defined('CURLOPT_PROTOCOLS') && defined('CURLPROTO_HTTP') && defined('CURLPROTO_HTTPS')) {
                    $opts[CURLOPT_PROTOCOLS] = CURLPROTO_HTTP | CURLPROTO_HTTPS;
                }
                curl_setopt_array($ch, $opts);
                curl_exec($ch);
                $code = intval(curl_getinfo($ch, CURLINFO_HTTP_CODE));
                $ctype = (string)curl_getinfo($ch, CURLINFO_CONTENT_TYPE);
                $cerr = curl_error($ch);
                curl_close($ch);
                if ($code > 0 || ($tooLarge && strlen($body) > 1000)) {
                    break;
                }
            }

            if ($code >= 300 && $code < 400 && $location !== '') {
                $hops++;
                if (strpos($location, '://') === false) {
                    $p = parse_url($check['url']);
                    $base = $p['scheme'] . '://' . $p['host'] . (isset($p['port']) ? ':' . $p['port'] : '');
                    $location = $base . (strpos($location, '/') === 0 ? $location : '/' . ltrim($location, '/'));
                }
                $current = $location;
                continue;
            }
            $isOk = ($code >= 200 && $code < 400) || ($tooLarge && strlen($body) > 2000 && ($code === 0 || $code === 200));
            return [
                'ok' => $isOk,
                'url' => $check['url'],
                'code' => $code,
                'contentType' => $ctype,
                'body' => $body,
                'truncated' => $tooLarge,
                'error' => !$isOk ? ($code === 0 ? ($cerr ?: 'Network timeout') : "HTTP {$code}") : ''
            ];
        }
        return ['ok' => false, 'error' => 'Too many redirects (>3).'];
    }
}

if (!function_exists('novaSaasFetchRobots')) {
    function novaSaasFetchRobots($baseUrl, $allowLocalMock = false) {
        $p = parse_url($baseUrl);
        if (!$p || empty($p['scheme']) || empty($p['host'])) return ['disallow' => [], 'sitemaps' => []];
        $robotsUrl = $p['scheme'] . '://' . $p['host'] . (isset($p['port']) ? ':' . $p['port'] : '') . '/robots.txt';
        $res = novaSaasSafeFetch($robotsUrl, 131072, 6, $allowLocalMock);
        if (empty($res['ok'])) return ['disallow' => [], 'sitemaps' => []];
        $lines = preg_split('/\r?\n/', (string)$res['body']);
        $disallow = []; $sitemaps = []; $activeAgent = false;
        foreach ($lines as $ln) {
            $ln = trim(preg_replace('/#.*$/', '', $ln));
            if ($ln === '') continue;
            if (preg_match('/^User-agent:\s*(.+)$/i', $ln, $m)) {
                $ag = trim(strtolower($m[1]));
                $activeAgent = ($ag === '*' || strpos($ag, 'nova') !== false);
            } elseif ($activeAgent && preg_match('/^Disallow:\s*(.+)$/i', $ln, $m)) {
                $path = trim($m[1]);
                if ($path !== '') $disallow[] = $path;
            } elseif (preg_match('/^Sitemap:\s*(https?:\/\/\S+)$/i', $ln, $m)) {
                $sitemaps[] = trim($m[1]);
            }
        }
        return ['disallow' => array_values(array_unique($disallow)), 'sitemaps' => array_values(array_unique($sitemaps))];
    }
}

if (!function_exists('novaSaasVerifyDomain')) {
    function novaSaasVerifyDomain($domain, $method, $expectedToken, $allowLocalMock = false) {
        $host = novaSaasNormalizeHost($domain);
        if ($host === '') return ['verified' => false, 'reason' => 'Invalid domain'];
        if ($method === 'dns_txt' && function_exists('dns_get_record')) {
            $recs = @dns_get_record($host, DNS_TXT);
            if (is_array($recs)) {
                foreach ($recs as $r) {
                    $txt = (string)($r['txt'] ?? '');
                    if (strpos($txt, $expectedToken) !== false) {
                        return ['verified' => true, 'method' => 'dns_txt', 'evidence' => 'TXT record matched'];
                    }
                }
            }
            return ['verified' => false, 'reason' => "TXT record containing {$expectedToken} not found on {$host} yet."];
        }
        if ($method === 'meta_tag') {
            $res = novaSaasSafeFetch('https://' . $host . '/', 524288, 10, $allowLocalMock);
            if (!empty($res['ok']) && strpos((string)$res['body'], $expectedToken) !== false) {
                if (preg_match('/<meta[^>]+name=["\']nova-site-verification["\'][^>]+content=["\']' . preg_quote($expectedToken, '/') . '["\']/i', $res['body']) ||
                    preg_match('/<meta[^>]+content=["\']' . preg_quote($expectedToken, '/') . '["\'][^>]+name=["\']nova-site-verification["\']/i', $res['body'])) {
                    return ['verified' => true, 'method' => 'meta_tag', 'evidence' => 'Meta verification tag matched'];
                }
            }
            return ['verified' => false, 'reason' => "Meta tag <meta name=\"nova-site-verification\" content=\"{$expectedToken}\"> not found on homepage."];
        }
        if ($method === 'well_known') {
            $res = novaSaasSafeFetch('https://' . $host . '/.well-known/nova-verify.txt', 16384, 8, $allowLocalMock);
            if (!empty($res['ok']) && strpos(trim((string)$res['body']), $expectedToken) !== false) {
                return ['verified' => true, 'method' => 'well_known', 'evidence' => '.well-known/nova-verify.txt matched'];
            }
            return ['verified' => false, 'reason' => "Verification token not found at https://{$host}/.well-known/nova-verify.txt."];
        }
        return ['verified' => false, 'reason' => 'Unknown verification method'];
    }
}

if (!function_exists('novaSaasExtractShopifyShopFromHtml')) {
    function novaSaasExtractShopifyShopFromHtml($html) {
        $s = (string)$html;
        if ($s === '') return '';
        $cand = '';
        if (preg_match('/Shopify\.shop\s*=\s*["\']([a-z0-9][a-z0-9\-]{1,80}\.myshopify\.com)["\']/i', $s, $m)) {
            $cand = strtolower($m[1]);
        } elseif (preg_match('/"myshopify_domain"\s*:\s*"([a-z0-9][a-z0-9\-]{1,80}\.myshopify\.com)"/i', $s, $m2)) {
            $cand = strtolower($m2[1]);
        }
        return $cand !== '' ? preg_replace('/^www\./', '', $cand) : '';
    }
}

if (!function_exists('novaSaasGetAuthorizedDomainAliases')) {
    function novaSaasGetAuthorizedDomainAliases($store, $asst, $verifyRemote = false, $allowLocalMock = false) {
        $aid = (string)($asst['id'] ?? '');
        $primaryHost = novaSaasNormalizeHost($asst['primary_domain'] ?? ($asst['website_url'] ?? ''));
        $aliases = [];
        $push = function($h) use (&$aliases) {
            $n = novaSaasNormalizeHost($h);
            if ($n !== '' && !in_array($n, $aliases, true)) $aliases[] = $n;
        };
        if ($primaryHost !== '') $push($primaryHost);
        $stored = json_decode((string)($asst['domain_aliases_json'] ?? '[]'), true);
        if (is_array($stored)) {
            foreach ($stored as $al) $push($al);
        }
        $prof = json_decode((string)($asst['business_profile_json'] ?? '{}'), true);
        if (is_array($prof) && !empty($prof['shopifyPermanentDomain'])) {
            $push($prof['shopifyPermanentDomain']);
        }
        if ($aid !== '') {
            foreach ($store->findAll('verified_domains', ['assistant_id' => $aid, 'verified' => 1], '', 20) as $vd) {
                $push($vd['domain'] ?? '');
            }
        }
        if ($verifyRemote && $primaryHost !== '' && intval($asst['domain_verified'] ?? 0) === 1 && strpos($primaryHost, '.') !== false) {
            $res = novaSaasSafeFetch('https://' . $primaryHost . '/', 1048576, 6, $allowLocalMock);
            if (!empty($res['ok']) && !empty($res['body'])) {
                $shopDom = novaSaasExtractShopifyShopFromHtml($res['body']);
                if ($shopDom !== '' && !in_array($shopDom, $aliases, true)) {
                    $push($shopDom);
                    if ($aid !== '') {
                        $savedOnly = array_values(array_filter($aliases, fn($x) => $x !== $primaryHost));
                        $store->updateWhere('ai_assistants', ['id' => $aid], ['domain_aliases_json' => json_encode($savedOnly)]);
                    }
                }
            }
        }
        return $aliases;
    }
}

if (!function_exists('novaSaasExtractHtml')) {
    function novaSaasExtractHtml($html, $pageUrl) {
        $htmlStr = (string)$html;
        $title = '';
        if (preg_match('/<title[^>]*>(.*?)<\/title>/is', $htmlStr, $m)) {
            $title = trim(html_entity_decode(strip_tags($m[1]), ENT_QUOTES | ENT_HTML5, 'UTF-8'));
        }
        $metaDesc = '';
        if (preg_match('/<meta[^>]+name=["\']description["\'][^>]+content=["\']([^"\']*)["\']/is', $htmlStr, $m)) {
            $metaDesc = trim(html_entity_decode($m[1], ENT_QUOTES | ENT_HTML5, 'UTF-8'));
        }
        $canonical = $pageUrl;
        if (preg_match('/<link[^>]+rel=["\']canonical["\'][^>]+href=["\']([^"\']+)["\']/is', $htmlStr, $m)) {
            $canonical = trim($m[1]);
        }
        $shopifyShop = novaSaasExtractShopifyShopFromHtml($htmlStr);
        $themeColor = '';
        if (preg_match('/<meta[^>]+name=["\']theme-color["\'][^>]+content=["\'](#[0-9a-fA-F]{3,8})["\']/i', $htmlStr, $m)) {
            $themeColor = $m[1];
        } elseif (preg_match('/--(?:brand|primary|accent)[a-z-]*\s*:\s*(#[0-9a-fA-F]{3,6})/i', $htmlStr, $m)) {
            $themeColor = $m[1];
        }
        $logoUrl = '';
        $baseP = parse_url($pageUrl);
        $baseHost = novaSaasNormalizeHost($baseP['host'] ?? '');
        $baseOrigin = ($baseP['scheme'] ?? 'https') . '://' . ($baseP['host'] ?? '') . (isset($baseP['port']) ? ':' . $baseP['port'] : '');
        $resolveRel = function($src) use ($baseP, $baseOrigin) {
            $s = html_entity_decode(trim((string)$src), ENT_QUOTES | ENT_HTML5, 'UTF-8');
            if ($s === '' || strpos($s, 'data:') === 0) return '';
            if (strpos($s, '//') === 0) return ($baseP['scheme'] ?? 'https') . ':' . $s;
            if (strpos($s, '/') === 0) return $baseOrigin . $s;
            if (strpos($s, '://') === false) return $baseOrigin . '/' . ltrim($s, './');
            return $s;
        };
        if (preg_match('/<img[^>]+(?:class|id|alt)=["\'][^"\']*logo[^"\']*["\'][^>]+src=["\']([^"\']+)["\']/i', $htmlStr, $lm1)) {
            $logoUrl = novaSaasNormalizeAssetUrl($resolveRel($lm1[1]));
        } elseif (preg_match('/<link[^>]+rel=["\'](?:apple-touch-icon|icon)["\'][^>]+href=["\']([^"\']+)["\']/i', $htmlStr, $lm2)) {
            $logoUrl = novaSaasNormalizeAssetUrl($resolveRel($lm2[1]));
        } elseif (preg_match('/<meta[^>]+property=["\']og:image["\'][^>]+content=["\']([^"\']+)["\']/i', $htmlStr, $lm3)) {
            $logoUrl = novaSaasNormalizeAssetUrl($resolveRel($lm3[1]));
        }

        // JSON-LD structured data
        $structuredItems = [];
        if (preg_match_all('/<script[^>]+type=["\']application\/ld\+json["\'][^>]*>(.*?)<\/script>/is', $htmlStr, $jm)) {
            foreach ($jm[1] as $rawJson) {
                $decoded = json_decode(trim($rawJson), true);
                if (is_array($decoded)) $structuredItems[] = $decoded;
            }
        }

        // Collect internal links before stripping tags
        $links = [];
        if (preg_match_all('/<a[^>]+href=["\']([^"\'#]+)["\']/i', $htmlStr, $lm)) {
            foreach ($lm[1] as $href) {
                $href = html_entity_decode(trim($href), ENT_QUOTES | ENT_HTML5, 'UTF-8');
                if ($href === '' || preg_match('/^(mailto:|tel:|javascript:|data:)/i', $href)) continue;
                if (strpos($href, '//') === 0) $href = ($baseP['scheme'] ?? 'https') . ':' . $href;
                elseif (strpos($href, '/') === 0) $href = $baseOrigin . $href;
                elseif (strpos($href, '://') === false) {
                    $baseDir = rtrim(dirname($baseP['path'] ?? '/'), '/\\');
                    $href = $baseOrigin . ($baseDir === '' ? '' : $baseDir) . '/' . ltrim(preg_replace('/^\.\//', '', $href), '/');
                }
                $lp = @parse_url($href);
                if (!$lp || novaSaasNormalizeHost($lp['host'] ?? '') !== $baseHost) continue;
                if (novaSaasIsBlockedPath($lp['path'] ?? '/')) continue;
                if (preg_match('/\.(jpg|jpeg|png|gif|webp|svg|ico|css|js|woff2?|mp4|zip|pdf)$/i', $lp['path'] ?? '')) continue;
                $clean = ($lp['scheme'] ?? 'https') . '://' . $lp['host'] . (isset($lp['port']) ? ':' . $lp['port'] : '') . ($lp['path'] ?? '/');
                $links[$clean] = true;
            }
        }

        // Detect Shopify currency & inline product card snippets right from HTML
        $siteCurrency = '';
        if (preg_match('/Shopify\.currency\s*=\s*\{\s*"active"\s*:\s*"([A-Z]{3})"/i', $htmlStr, $scm)) {
            $siteCurrency = strtoupper($scm[1]);
        } elseif (preg_match('/"priceCurrency"\s*:\s*"([A-Z]{3})"/i', $htmlStr, $pcm)) {
            $siteCurrency = strtoupper($pcm[1]);
        }
        $htmlCards = [];
        if (preg_match_all('/<a[^>]+href=["\']((?:https?:\/\/' . preg_quote($baseHost, '/') . ')?\/products\/([a-z0-9-]+)(?:\?[^"\']*)?)["\'][^>]*>([\s\S]{0,600}?)<\/a>/is', $htmlStr, $pmList, PREG_OFFSET_CAPTURE)) {
            $seenHandles = [];
            foreach ($pmList[1] as $idx => $hrefMatch) {
                $handle = strtolower((string)($pmList[2][$idx][0] ?? ''));
                if ($handle === '' || isset($seenHandles[$handle])) continue;
                $offset = $pmList[0][$idx][1];
                $window = substr($htmlStr, $offset, 1800);
                $innerRaw = trim(html_entity_decode(strip_tags((string)($pmList[3][$idx][0] ?? '')), ENT_QUOTES | ENT_HTML5, 'UTF-8'));
                $innerClean = trim(preg_replace('/\s+/', ' ', $innerRaw));
                // Also inspect card title / heading inside window if anchor wraps image
                $cardTitle = '';
                if (preg_match('/<(?:h[1-5]|a|span|div)[^>]*class=["\'][^"\']*(?:title|heading|name)[^"\']*["\'][^>]*>([\s\S]{2,140}?)<\/(?:h[1-5]|a|span|div)>/i', $window, $tm)) {
                    $cardTitle = trim(preg_replace('/\s+/', ' ', html_entity_decode(strip_tags($tm[1]), ENT_QUOTES | ENT_HTML5, 'UTF-8')));
                }
                if ($cardTitle === '' && preg_match('/title=["\']([^"\']{3,140})["\']/i', $pmList[0][$idx][0], $ttm)) {
                    $cardTitle = trim(html_entity_decode($ttm[1], ENT_QUOTES | ENT_HTML5, 'UTF-8'));
                }
                if ($cardTitle === '' && preg_match('/alt=["\']([^"\']{3,140})["\']/i', $pmList[0][$idx][0], $atm)) {
                    $cardTitle = trim(html_entity_decode($atm[1], ENT_QUOTES | ENT_HTML5, 'UTF-8'));
                }
                if ($cardTitle === '' && strlen($innerClean) >= 3 && !preg_match('/^(quick\s*view|view|buy\s*now|add\s*to\s*cart)$/i', $innerClean)) {
                    $cardTitle = $innerClean;
                }
                if ($cardTitle === '') {
                    $cardTitle = ucwords(str_replace('-', ' ', $handle));
                }
                $priceFound = '';
                $currFound = $siteCurrency;
                if (preg_match('/(Rs\.?|PKR|USD|\$|GBP|£|EUR|€|AED)\s*([0-9][0-9,]*(?:\.[0-9]{1,2})?)/i', $window, $prm)) {
                    $sym = strtoupper(trim($prm[1]));
                    $priceFound = str_replace(',', '', $prm[2]);
                    if ($currFound === '') {
                        if (strpos($sym, 'RS') !== false || $sym === 'PKR') $currFound = 'PKR';
                        elseif ($sym === '£' || $sym === 'GBP') $currFound = 'GBP';
                        elseif ($sym === '€' || $sym === 'EUR') $currFound = 'EUR';
                        elseif ($sym === '$' || $sym === 'USD') $currFound = 'USD';
                        else $currFound = $sym;
                    }
                }
                $seenHandles[$handle] = true;
                $htmlCards[] = [
                    'name' => substr($cardTitle, 0, 160),
                    'category' => 'Store Product',
                    'price' => $priceFound,
                    'currency' => $currFound ?: 'PKR',
                    'sourceUrl' => $baseOrigin . '/products/' . $handle,
                    'inStock' => stripos($window, 'sold out') === false && stripos($window, 'out of stock') === false
                ];
                if (count($htmlCards) >= 60) break;
            }
        }

        // Remove non-content tags
        $cleaned = preg_replace('#<(script|style|noscript|svg|iframe)[^>]*>.*?</\1>#is', ' ', $htmlStr);
        $cleaned = preg_replace('#<(br|p|div|li|h[1-6]|tr|section|article)[^>]*>#i', "\n", $cleaned);
        $text = html_entity_decode(strip_tags($cleaned), ENT_QUOTES | ENT_HTML5, 'UTF-8');
        $text = preg_replace('/[ \t]+/', ' ', $text);
        $text = preg_replace('/\n{3,}/', "\n\n", trim($text));

        // Detect SPA shell requiring headless JS rendering
        $hasSpaRoot = (bool)preg_match('/<div[^>]+id=["\'](?:root|app|__next|__nuxt)["\'][^>]*>\s*<\/div>/is', $htmlStr);
        $requiresJs = ($hasSpaRoot && strlen($text) < 280);

        return [
            'title' => $title ?: ($baseP['path'] ?? '/'),
            'metaDescription' => $metaDesc,
            'canonicalUrl' => $canonical,
            'themeColor' => $themeColor,
            'logoUrl' => $logoUrl,
            'shopifyShop' => $shopifyShop,
            'platform' => novaSaasDetectPlatform($htmlStr, $pageUrl),
            'detectedCurrency' => $siteCurrency,
            'structuredData' => $structuredItems,
            'htmlProductCards' => $htmlCards,
            'ogPrice' => preg_match('/<meta[^>]+property=["\']product:price:amount["\'][^>]+content=["\']([^"\']+)["\']/i', $htmlStr, $opm) ? trim($opm[1]) : '',
            'ogCurrency' => preg_match('/<meta[^>]+property=["\']product:price:currency["\'][^>]+content=["\']([^"\']+)["\']/i', $htmlStr, $ocm) ? trim($ocm[1]) : '',
            'links' => array_keys($links),
            'text' => $text,
            'requiresJsWorker' => $requiresJs
        ];
    }
}

if (!function_exists('novaSaasDetectPlatform')) {
    function novaSaasDetectPlatform($htmlStr, $url = '') {
        $low = strtolower((string)$htmlStr);
        if (strpos($low, 'cdn.shopify.com') !== false || strpos($low, 'shopify.theme') !== false) return 'Shopify';
        if (strpos($low, 'woocommerce') !== false || strpos($low, 'wc-block') !== false) return 'WooCommerce / WordPress';
        if (strpos($low, 'wp-content/') !== false || strpos($low, 'wp-includes/') !== false) return 'WordPress';
        if (strpos($low, 'webflow.com') !== false || strpos($low, 'w-webflow-badge') !== false) return 'Webflow';
        if (strpos($low, 'wixstatic.com') !== false || strpos($low, 'x-wix-') !== false) return 'Wix';
        if (strpos($low, '__next_data__') !== false || strpos($low, '/_next/static') !== false) return 'Next.js / React';
        return 'Custom HTML';
    }
}

if (!function_exists('novaSaasExtractStructuredProducts')) {
    function novaSaasExtractStructuredProducts($pages) {
        $items = [];
        $seen = [];
        $pushItem = function($row) use (&$items, &$seen) {
            $name = trim((string)($row['name'] ?? ''));
            if ($name === '' || strlen($name) < 2) return;
            $key = strtolower(preg_replace('/\s+/', ' ', $name));
            if (isset($seen[$key])) return;
            $seen[$key] = true;
            $items[] = [
                'name' => substr($name, 0, 160),
                'category' => substr(trim((string)($row['category'] ?? 'Offering')), 0, 80),
                'price' => substr(trim((string)($row['price'] ?? '')), 0, 40),
                'currency' => substr(trim((string)($row['currency'] ?? '')), 0, 12),
                'description' => substr(trim((string)($row['description'] ?? '')), 0, 500),
                'specs' => is_array($row['specs'] ?? null) ? $row['specs'] : [],
                'sourceUrl' => substr((string)($row['sourceUrl'] ?? ''), 0, 300),
                'inStock' => !isset($row['inStock']) || !empty($row['inStock'])
            ];
        };

        $inspectLd = function($node, $pageUrl) use (&$inspectLd, $pushItem) {
            if (!is_array($node)) return;
            if (isset($node['@graph']) && is_array($node['@graph'])) {
                foreach ($node['@graph'] as $g) $inspectLd($g, $pageUrl);
                return;
            }
            if (array_is_list($node)) {
                foreach ($node as $el) $inspectLd($el, $pageUrl);
                return;
            }
            $type = $node['@type'] ?? '';
            $typeStr = is_array($type) ? implode(',', $type) : (string)$type;
            if (preg_match('/Product|Service|Offer|MenuItem|SoftwareApplication/i', $typeStr) && !empty($node['name'])) {
                $offers = is_array($node['offers'] ?? null) ? $node['offers'] : [];
                if (array_is_list($offers) && !empty($offers[0])) $offers = $offers[0];
                $price = (string)($offers['price'] ?? ($offers['lowPrice'] ?? ($node['price'] ?? '')));
                $curr = (string)($offers['priceCurrency'] ?? ($node['priceCurrency'] ?? ''));
                $avail = (string)($offers['availability'] ?? '');
                $pushItem([
                    'name' => (string)$node['name'],
                    'category' => preg_replace('/[^a-zA-Z0-9\s]/', '', $typeStr) ?: 'Product',
                    'price' => $price,
                    'currency' => $curr,
                    'description' => strip_tags((string)($node['description'] ?? '')),
                    'specs' => array_filter([
                        'sku' => (string)($node['sku'] ?? ''),
                        'brand' => is_array($node['brand'] ?? null) ? ($node['brand']['name'] ?? '') : (string)($node['brand'] ?? '')
                    ]),
                    'sourceUrl' => $pageUrl,
                    'inStock' => stripos($avail, 'OutOfStock') === false
                ]);
            } elseif (!empty($node['hasVariant']) && is_array($node['hasVariant'])) {
                foreach ($node['hasVariant'] as $vh) $inspectLd($vh, $pageUrl);
            }
        };

        // Pass 1: authoritative JSON-LD & detailed product pages
        foreach ($pages as $pg) {
            $pUrl = (string)($pg['url'] ?? '');
            foreach (($pg['structuredData'] ?? []) as $ld) {
                $inspectLd($ld, $pUrl);
            }
            if (!empty($pg['ogPrice']) && !empty($pg['title'])) {
                $pushItem([
                    'name' => trim(preg_split('/\s+[\|\-–—:]\s+/', (string)$pg['title'])[0] ?? (string)$pg['title']),
                    'category' => 'Product',
                    'price' => $pg['ogPrice'],
                    'currency' => $pg['ogCurrency'] ?? ($pg['detectedCurrency'] ?? ''),
                    'description' => (string)($pg['metaDescription'] ?? ''),
                    'sourceUrl' => $pUrl
                ]);
            }
        }
        // Pass 2: Shopify/ecommerce HTML collection & homepage product cards
        foreach ($pages as $pg) {
            foreach (($pg['htmlProductCards'] ?? []) as $hc) {
                $pushItem($hc);
            }
            $pUrl = (string)($pg['url'] ?? '');
            $txt = (string)($pg['text'] ?? '');
            if (preg_match_all('/^([^\n\$€£Rs]{3,75})\s+((?:\$|USD|EUR|GBP|PKR|Rs\.?)\s*\d[\d,]*(?:\.\d{1,2})?(?:\s*\/[a-z]+)?)/mi', $txt, $pm, PREG_SET_ORDER)) {
                foreach (array_slice($pm, 0, 12) as $m) {
                    $label = trim($m[1]);
                    if (preg_match('/^(total|subtotal|shipping|tax|discount|save)/i', $label)) continue;
                    $pushItem([
                        'name' => $label,
                        'category' => 'Extracted Offering',
                        'price' => trim($m[2]),
                        'description' => substr(trim($pg['metaDescription'] ?? ''), 0, 220),
                        'sourceUrl' => $pUrl
                    ]);
                }
            }
        }
        return array_slice($items, 0, 80);
    }
}

if (!function_exists('novaSaasSearchCatalog')) {
    function novaSaasSearchCatalog($store, $assistantId, $query, $limit = 6) {
        $rows = $store->findAll('structured_products', ['assistant_id' => $assistantId], '', 300);
        if (empty($rows)) return [];
        $qToks = novaSaasTokenize($query);
        $qLow = strtolower((string)$query);
        $scored = [];
        foreach ($rows as $r) {
            $hay = strtolower(($r['name'] ?? '') . ' ' . ($r['category'] ?? '') . ' ' . ($r['description'] ?? ''));
            $score = 0.0;
            foreach ($qToks as $qt) {
                if (stripos((string)($r['name'] ?? ''), $qt) !== false) $score += 4.0;
                elseif (strpos($hay, $qt) !== false) $score += 1.5;
            }
            if (strlen($qLow) >= 4 && strpos($hay, $qLow) !== false) $score += 5.0;
            if ($score > 0 || empty($qToks) || preg_match('/product|service|price|plan|menu|offer|catalog|cost/i', $qLow)) {
                $scored[] = ['score' => $score > 0 ? $score : 0.2, 'row' => $r];
            }
        }
        usort($scored, fn($a, $b) => $b['score'] <=> $a['score']);
        return array_map(fn($x) => $x['row'], array_slice($scored, 0, $limit));
    }
}

if (!function_exists('novaSaasTokenize')) {
    function novaSaasTokenize($text) {
        $low = strtolower((string)$text);
        $parts = preg_split('/[^a-z0-9\x{0600}-\x{06FF}]+/u', $low);
        $stop = array_flip(['the','and','for','with','that','this','from','are','was','were','your','you','our','can','will','have','has','not','but','all','any','more','about','into','than','then','their','what','when','how','why']);
        $freq = [];
        foreach ($parts as $w) {
            if (strlen($w) < 2 || isset($stop[$w])) continue;
            $freq[$w] = ($freq[$w] ?? 0) + 1;
        }
        arsort($freq);
        return array_slice(array_keys($freq), 0, 80);
    }
}

if (!function_exists('novaSaasIndexDocument')) {
    function novaSaasIndexDocument($store, $assistantId, $sourceType, $title, $content, $sourceUrl = '', $meta = []) {
        $clean = trim((string)$content);
        if ($clean === '') return null;
        $hash = hash('sha256', $clean);
        $existing = $store->findOne('knowledge_documents', ['assistant_id' => $assistantId, 'title' => $title, 'source_type' => $sourceType]);
        $version = 1;
        if ($existing) {
            if (($existing['content_hash'] ?? '') === $hash) {
                return ['document' => $existing, 'unchanged' => true, 'chunksAdded' => 0];
            }
            $version = intval($existing['version'] ?? 1) + 1;
            $store->deleteWhere('knowledge_chunks', ['document_id' => $existing['id']]);
            $store->updateWhere('knowledge_documents', ['id' => $existing['id']], [
                'version' => $version, 'content_hash' => $hash, 'source_url' => $sourceUrl,
                'raw_meta_json' => json_encode($meta, JSON_UNESCAPED_UNICODE), 'updated_at' => date('c')
            ]);
            $docId = $existing['id'];
        } else {
            $docId = 'doc_' . bin2hex(random_bytes(6));
            $store->insert('knowledge_documents', [
                'id' => $docId, 'assistant_id' => $assistantId, 'source_type' => $sourceType,
                'title' => substr((string)$title, 0, 220), 'source_url' => (string)$sourceUrl,
                'version' => 1, 'content_hash' => $hash, 'status' => 'active',
                'raw_meta_json' => json_encode($meta, JSON_UNESCAPED_UNICODE),
                'created_at' => date('c'), 'updated_at' => date('c')
            ]);
        }

        // Chunk by ~900 chars preserving paragraphs
        $paras = preg_split('/\n{2,}/', $clean);
        $chunks = []; $buf = '';
        foreach ($paras as $p) {
            $p = trim($p);
            if ($p === '') continue;
            if (strlen($buf) + strlen($p) + 2 > 900 && $buf !== '') {
                $chunks[] = trim($buf);
                $buf = $p;
            } else {
                $buf = ($buf === '' ? '' : $buf . "\n\n") . $p;
            }
        }
        if (trim($buf) !== '') $chunks[] = trim($buf);
        if (empty($chunks)) $chunks[] = substr($clean, 0, 900);

        foreach ($chunks as $idx => $chunkText) {
            $chunkBody = substr($chunkText, 0, 1400);
            $store->insert('knowledge_chunks', [
                'id' => 'chk_' . bin2hex(random_bytes(6)),
                'document_id' => $docId,
                'assistant_id' => $assistantId, // Tenant/assistant hard isolation key
                'chunk_index' => $idx,
                'title' => substr((string)$title, 0, 220),
                'content' => $chunkBody,
                'tokens_json' => json_encode(novaSaasTokenize($title . ' ' . $chunkBody)),
                'source_url' => (string)$sourceUrl,
                'version' => $version,
                'created_at' => date('c')
            ]);
        }
        return ['document' => $store->findOne('knowledge_documents', ['id' => $docId]), 'unchanged' => false, 'chunksAdded' => count($chunks)];
    }
}

if (!function_exists('novaSaasSearchChunks')) {
    function novaSaasSearchChunks($store, $assistantId, $query, $topK = 5) {
        $chunks = $store->findAll('knowledge_chunks', ['assistant_id' => $assistantId], '', 600);
        if (empty($chunks)) return [];
        $qToks = novaSaasTokenize($query);
        $qLow = strtolower((string)$query);
        $scored = [];
        foreach ($chunks as $c) {
            $toks = json_decode((string)($c['tokens_json'] ?? '[]'), true) ?: [];
            $score = 0.0;
            $titleLow = strtolower((string)($c['title'] ?? ''));
            $bodyLow = strtolower((string)($c['content'] ?? ''));
            foreach ($qToks as $qt) {
                if (in_array($qt, $toks, true)) $score += 3.0;
                if (strpos($titleLow, $qt) !== false) $score += 2.5;
                if (strpos($bodyLow, $qt) !== false) $score += 1.0;
            }
            if (strlen($qLow) >= 5 && strpos($bodyLow, $qLow) !== false) $score += 6.0;
            // Prioritize custom instructions and manual FAQs slightly
            if (strpos($titleLow, 'faq') !== false || strpos($titleLow, 'instruction') !== false) $score += 0.8;
            $score += min(1.0, intval($c['version'] ?? 1) * 0.2);
            if ($score > 0 || empty($qToks)) {
                $scored[] = ['score' => $score, 'chunk' => $c];
            }
        }
        usort($scored, fn($a, $b) => $b['score'] <=> $a['score']);
        $top = array_slice($scored, 0, $topK);
        if (empty($top)) {
            $top = array_map(fn($c) => ['score' => 0.1, 'chunk' => $c], array_slice($chunks, 0, min(3, count($chunks))));
        }
        return array_map(function($item) {
            $c = $item['chunk'];
            return [
                'chunkId' => $c['id'],
                'title' => $c['title'],
                'sourceUrl' => $c['source_url'],
                'content' => $c['content'],
                'score' => round($item['score'], 2),
                'version' => intval($c['version'] ?? 1)
            ];
        }, $top);
    }
}

if (!function_exists('novaSaasParseUploadedDoc')) {
    function novaSaasParseUploadedDoc($type, $rawContent, $fileName = 'document') {
        $t = strtolower(trim((string)$type));
        if ($t === 'text' || $t === 'txt' || $t === 'md' || $t === 'faq') {
            return ['ok' => true, 'text' => trim((string)$rawContent)];
        }
        if ($t === 'csv') {
            $lines = preg_split('/\r?\n/', trim((string)$rawContent));
            if (empty($lines)) return ['ok' => false, 'error' => 'Empty CSV'];
            $headers = str_getcsv(array_shift($lines));
            $out = [];
            foreach (array_slice($lines, 0, 500) as $ln) {
                if (trim($ln) === '') continue;
                $cols = str_getcsv($ln);
                $pairs = [];
                foreach ($headers as $i => $h) {
                    $val = trim((string)($cols[$i] ?? ''));
                    if ($val !== '') $pairs[] = trim((string)$h) . ': ' . $val;
                }
                if (!empty($pairs)) $out[] = implode(' | ', $pairs);
            }
            return ['ok' => true, 'text' => implode("\n", $out)];
        }
        if ($t === 'docx' && class_exists('ZipArchive')) {
            $tmp = tempnam(sys_get_temp_dir(), 'nvdocx_');
            file_put_contents($tmp, $rawContent);
            $zip = new ZipArchive();
            $txt = '';
            if ($zip->open($tmp) === true) {
                $xml = $zip->getFromName('word/document.xml');
                $zip->close();
                if ($xml) {
                    $xml = preg_replace('/<\/w:p>/', "\n", $xml);
                    $txt = trim(html_entity_decode(strip_tags($xml), ENT_QUOTES | ENT_XML1, 'UTF-8'));
                }
            }
            @unlink($tmp);
            return $txt !== '' ? ['ok' => true, 'text' => $txt] : ['ok' => false, 'error' => 'Could not extract text from DOCX file.'];
        }
        if ($t === 'pdf') {
            $raw = (string)$rawContent;
            $texts = [];
            if (preg_match_all('/\(([^\(\)]{2,240})\)\s*Tj/s', $raw, $m)) {
                foreach ($m[1] as $seg) {
                    $clean = preg_replace('/[^\P{C}\s]/u', '', stripcslashes($seg));
                    if (trim($clean) !== '') $texts[] = trim($clean);
                }
            }
            $joined = trim(implode(' ', $texts));
            if (strlen($joined) >= 24) return ['ok' => true, 'text' => $joined];
            return ['ok' => false, 'error' => "Compressed or scanned PDF detected ({$fileName}). Please paste extracted text or upload UTF-8 TXT/CSV/DOCX."];
        }
        return ['ok' => true, 'text' => trim((string)$rawContent)];
    }
}

if (!function_exists('novaSaasAnalyzeBusinessProfile')) {
    function novaSaasAnalyzeBusinessProfile($pages, $startUrl) {
        $combinedText = '';
        $titles = [];
        $shopifyShop = novaSaasExtractShopifyShopFromHtml($htmlStr);
        $themeColor = '';
        $logoUrl = '';
        $emails = []; $phones = []; $prices = []; $faqs = []; $locations = [];
        foreach ($pages as $pg) {
            if (!empty($pg['title'])) $titles[] = $pg['title'];
            if (!$themeColor && !empty($pg['themeColor'])) $themeColor = $pg['themeColor'];
            if (!$logoUrl && !empty($pg['logoUrl'])) $logoUrl = $pg['logoUrl'];
            $txt = (string)($pg['text'] ?? '');
            $combinedText .= "\n" . ($pg['title'] ?? '') . "\n" . $txt;
            if (preg_match_all('/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i', $txt, $em)) {
                foreach ($em[0] as $e) $emails[strtolower($e)] = true;
            }
            if (preg_match_all('/(?:\+?\d[\d\s\-()]{7,16}\d)/', $txt, $pm)) {
                foreach (array_slice($pm[0], 0, 5) as $ph) $phones[trim($ph)] = true;
            }
            if (preg_match_all('/(?:\$|USD|\bEUR|\bGBP|\bPKR|\bRs\.?)[ \t]*\d[\d,]*(?:\.\d{1,2})?(?:[ \t]*\/[ \t]*(?:mo|month|yr|year))?/i', $txt, $prm)) {
                foreach (array_slice($prm[0], 0, 12) as $pr) $prices[trim($pr)] = true;
            }
            if (preg_match_all('/^([^\n?]{10,120}\?)\s*\n([^\n]{15,300})/m', $txt, $fm, PREG_SET_ORDER)) {
                foreach (array_slice($fm, 0, 6) as $fq) {
                    $faqs[] = ['q' => trim($fq[1]), 'a' => trim($fq[2])];
                }
            }
            if (preg_match_all('/(?:address|location|office|clinic|store)\s*[:\-]\s*([^\n]{12,120})/i', $txt, $locM)) {
                foreach (array_slice($locM[1], 0, 4) as $locStr) $locations[trim($locStr)] = true;
            }
        }
        $low = strtolower($combinedText);
        $industry = 'General Business';
        if (preg_match('/shopify|add to cart|checkout|shipping|store|collection|apparel|sku|ecommerce/i', $low)) $industry = 'E-Commerce & Retail';
        elseif (preg_match('/clinic|patient|doctor|appointment|dental|pharmacy|medical|hospital/i', $low)) $industry = 'Healthcare & Clinics';
        elseif (preg_match('/restaurant|menu|table|dining|delivery|kitchen|pizza|burger|cafe/i', $low)) $industry = 'Restaurant & Food';
        elseif (preg_match('/saas|software|api|cloud|crm|platform|automation|pricing plan/i', $low)) $industry = 'SaaS & Software';
        elseif (preg_match('/real estate|property|apartment|villa|mortgage|broker/i', $low)) $industry = 'Real Estate';
        elseif (preg_match('/agency|seo|marketing|web development|branding|consulting/i', $low)) $industry = 'Agency & B2B Services';

        $host = novaSaasNormalizeHost($startUrl);
        $bizName = $titles[0] ?? ucfirst(explode('.', $host)[0] ?? 'Business');
        $bizName = trim(preg_split('/\s+[\|\-–—:]\s+/', $bizName)[0] ?? $bizName);
        $platform = 'Custom HTML';
        foreach ($pages as $pg) {
            if (!empty($pg['platform']) && $pg['platform'] !== 'Custom HTML') { $platform = $pg['platform']; break; }
        }
        $products = novaSaasExtractStructuredProducts($pages);
        $hasShipping = (bool)preg_match('/shipping\s+policy|delivery\s+time/i', $low);
        $hasReturn = (bool)preg_match('/return\s+policy|refund\s+policy/i', $low);
        $hasHours = (bool)preg_match('/\b(mon|tue|wed|thu|fri|sat|sun)\b.*?\d{1,2}\s*(?:am|pm)/i', $low);
        $coverage = min(100, (count($pages) > 0 ? 25 : 0) + (min(25, count($pages) * 5)) + (!empty($emails) || !empty($phones) ? 15 : 0) + (!empty($products) || !empty($prices) ? 15 : 0) + ($hasShipping || $hasReturn ? 10 : 0) + (!empty($faqs) ? 10 : 0));

        return [
            'businessName' => substr($bizName, 0, 80),
            'websiteUrl' => $startUrl,
            'primaryDomain' => $host,
            'platform' => $platform,
            'industry' => $industry,
            'pagesAnalyzed' => count($pages),
            'productsCount' => count($products),
            'catalogPreview' => array_slice($products, 0, 25),
            'detectedThemeColor' => $themeColor ?: '#5B46F6',
            'logoUrl' => $logoUrl,
            'publicEmails' => array_slice(array_keys($emails), 0, 4),
            'publicPhones' => array_slice(array_keys($phones), 0, 3),
            'locations' => array_slice(array_keys($locations), 0, 4),
            'pricingSignals' => array_slice(array_keys($prices), 0, 10),
            'detectedFaqs' => array_slice($faqs, 0, 5),
            'hasShippingPolicy' => $hasShipping,
            'hasReturnPolicy' => $hasReturn,
            'hasBusinessHours' => $hasHours,
            'coverageScore' => $coverage,
            'reviewRequired' => true,
            'analyzedAt' => date('c')
        ];
    }
}

if (!function_exists('novaSaasBuildBrandedRobot')) {
    function novaSaasBuildBrandedRobot($profile, $asst, $curTheme = [], $curBehavior = []) {
        $primary = (string)($profile['detectedThemeColor'] ?? '#5B46F6');
        if (!preg_match('/^#[0-9a-fA-F]{3,8}$/', $primary)) $primary = '#5B46F6';
        $industry = (string)($profile['industry'] ?? 'General Business');
        $biz = trim((string)($profile['businessName'] ?? ($asst['name'] ?? 'Assistant')));
        $secondaryMap = [
            'E-Commerce & Retail' => '#0EA5E9',
            'Healthcare & Clinics' => '#10B981',
            'Restaurant & Food' => '#F97316',
            'Agency & B2B Services' => '#14B8A6',
            'SaaS & Software' => '#6366F1'
        ];
        $secondary = $secondaryMap[$industry] ?? '#14B8A6';
        $logoUrl = novaSaasNormalizeAssetUrl($profile['logoUrl'] ?? ($curTheme['customLogoUrl'] ?? ''));

        $theme = array_merge([
            'primaryColor' => $primary,
            'secondaryColor' => $secondary,
            'headerTextColor' => '#FFFFFF',
            'robotBodyColor' => '#FFFFFF',
            'visorColor' => '#0B1328',
            'eyeGlowColor' => $secondary,
            'accentGlowColor' => $primary,
            'headerTheme' => 'gradient',
            'fontFamily' => 'Plus Jakarta Sans',
            'animationEnabled' => true,
            'surfaceTheme' => 'light',
            'position' => 'right',
            'sizePreset' => 'medium',
            'robotSizePx' => 0,
            'bottomOffset' => 20,
            'sideOffset' => 20,
            'avatarMode' => 'nova_robot',
            'customLogoUrl' => $logoUrl,
            'launcherGreeting' => "Hi! Welcome to {$biz}. Ask me anything!",
            'showLauncherGreeting' => false,
            'showBrandingBadge' => true,
            'showSourcesFooter' => true
        ], is_array($curTheme) ? $curTheme : []);
        $theme['primaryColor'] = $primary;
        $theme['secondaryColor'] = $secondary;
        if ($logoUrl !== '') $theme['customLogoUrl'] = $logoUrl;
        elseif (!empty($theme['customLogoUrl'])) $theme['customLogoUrl'] = novaSaasNormalizeAssetUrl($theme['customLogoUrl']);

        $prods = $profile['catalogPreview'] ?? [];
        $topProdName = !empty($prods[0]['name']) ? $prods[0]['name'] : '';
        $chips = ['What products or services do you offer?'];
        if ($topProdName !== '') {
            $chips[] = "Tell me pricing and details for {$topProdName}";
        } else {
            $chips[] = 'How does your pricing work?';
        }
        $chips[] = 'How can I contact or place an order?';

        $tplMap = [
            'E-Commerce & Retail' => 'ecommerce',
            'Healthcare & Clinics' => 'healthcare',
            'Restaurant & Food' => 'restaurant',
            'SaaS & Software' => 'saas',
            'Real Estate' => 'realestate'
        ];
        $tpl = $tplMap[$industry] ?? 'general';
        $healthGuard = ($tpl === 'healthcare')
            ? 'Provide verified published product/service details accurately without diagnosing conditions, prescribing medications, or guaranteeing medical cures.'
            : '';

        $behavior = array_merge([
            'assistantName' => "{$biz} AI",
            'industryTemplate' => $tpl,
            'responseLength' => 'balanced',
            'strictGrounding' => true,
            'autoDetectLanguage' => true,
            'enableLeadCapture' => true,
            'enableHumanHandoff' => true,
            'welcomeMessage' => "Hi! I am the **{$biz}** AI assistant. Ask me about our products, services, pricing, or support in English, Urdu, or Roman Urdu.",
            'suggestedQuestions' => $chips,
            'handoffEmail' => (string)($profile['publicEmails'][0] ?? '')
        ], is_array($curBehavior) ? $curBehavior : []);
        $behavior['industryTemplate'] = $tpl;
        if (!empty($profile['publicEmails'][0]) && empty($behavior['handoffEmail'])) {
            $behavior['handoffEmail'] = $profile['publicEmails'][0];
        }

        return ['theme' => $theme, 'behavior' => $behavior, 'safetyInstruction' => $healthGuard];
    }
}

if (!function_exists('novaSaasEvaluateReadiness')) {
    function novaSaasEvaluateReadiness($store, $asst, $cfg = [], $sources = null, $docs = null, $products = null, $installs = null, $sub = null) {
        $aid = (string)($asst['id'] ?? '');
        if ($aid === '') {
            return ['readyForInstall' => false, 'readyLive' => false, 'stage' => 0, 'stages' => [], 'primaryNextAction' => ['id' => 'create', 'label' => 'Create Your AI', 'section' => 'onboarding']];
        }
        if ($sources === null) $sources = $store->findAll('website_sources', ['assistant_id' => $aid, 'status' => 'indexed'], '', 500);
        if ($docs === null) $docs = $store->findAll('knowledge_documents', ['assistant_id' => $aid], '', 200);
        if ($products === null) $products = $store->findAll('structured_products', ['assistant_id' => $aid], '', 300);
        if ($installs === null) $installs = $store->findAll('widget_installations', ['assistant_id' => $aid], 'last_ping_at DESC', 20);
        $chunks = $store->findAll('knowledge_chunks', ['assistant_id' => $aid], '', 200);

        $prof = json_decode((string)($asst['business_profile_json'] ?? '{}'), true) ?: [];
        $pagesCrawled = count(array_filter($sources, fn($s) => ($s['status'] ?? 'indexed') !== 'removed'));
        $docsCount = count($docs);
        $chunksCount = count($chunks);
        $productsCount = count($products);
        $hasWebsite = trim((string)($asst['website_url'] ?? '')) !== '';
        $hasIdentity = trim((string)($asst['name'] ?? '')) !== '' && $hasWebsite;

        // Run real backend retrieval self-tests against assistant namespace (zero hallucinated checks)
        $idHits = $chunksCount > 0 ? novaSaasSearchChunks($store, $aid, ($prof['businessName'] ?? $asst['name']) . ' overview services products', 2) : [];
        $catHits = $productsCount > 0 ? novaSaasSearchCatalog($store, $aid, 'product service price', 2) : ($chunksCount > 0 ? novaSaasSearchChunks($store, $aid, 'pricing service offer', 2) : []);
        $contactHits = $chunksCount > 0 ? novaSaasSearchChunks($store, $aid, 'contact email phone policy shipping hours', 2) : [];

        $identityOk = ($chunksCount > 0 && !empty($idHits));
        $offeringsOk = ($productsCount > 0 || !empty($catHits));
        $policyOk = (!empty($contactHits) || !empty($prof['publicEmails']) || !empty($prof['publicPhones']));

        $hasIndexedKnowledge = ($pagesCrawled > 0 || $docsCount > 0) && $chunksCount > 0;
        $researchCompleted = $hasIdentity && $hasIndexedKnowledge;
        $readyForInstall = $researchCompleted && $identityOk;

        $domVerified = intval($asst['domain_verified'] ?? 0) === 1 || trim((string)($asst['primary_domain'] ?? '')) === '';
        $primaryHost = novaSaasNormalizeHost($asst['primary_domain'] ?? '');
        $authorizedDomains = novaSaasGetAuthorizedDomainAliases($store, $asst, false, false);

        // Partition installations by environment so Shopify Theme Editor / 0x0 hidden viewports never overwrite verified production storefronts.
        $liveRows = [];
        $otherEnvs = [];
        $anyAiVerifiedAt = '';
        foreach ($installs as $rowItem) {
            if (!empty($rowItem['ai_verified_at']) && $anyAiVerifiedAt === '') {
                $anyAiVerifiedAt = (string)$rowItem['ai_verified_at'];
            }
            $rDiag = json_decode((string)($rowItem['diagnostics_json'] ?? '{}'), true);
            if (!is_array($rDiag)) $rDiag = [];
            $rEnv = strtolower(trim((string)($rowItem['environment'] ?? 'live_storefront')));
            if ($rEnv === '') $rEnv = 'live_storefront';
            $rPing = strtolower((string)($rowItem['ping_status'] ?? ''));
            $vp = $rDiag['viewport'] ?? [];
            $isHiddenVp = ($rPing === 'hidden_viewport' || $rEnv === 'hidden_viewport' || !empty($rDiag['documentHidden']) || !empty($rDiag['shopifyDesignMode']) || (isset($vp['width'], $vp['height']) && intval($vp['width']) === 0 && intval($vp['height']) === 0));
            if ($isHiddenVp && $rEnv === 'live_storefront') {
                $rEnv = 'shopify_theme_editor';
            }
            $rHost = novaSaasNormalizeHost($rowItem['installed_domain'] ?? '');
            $rIsLive = in_array($rEnv, ['live_storefront', 'shopify_domain_alias'], true) && !$isHiddenVp;
            $rowItem['_diag'] = $rDiag;
            $rowItem['_env'] = $rEnv;
            $rowItem['_host'] = $rHost;
            $rowItem['_hostOk'] = ($rHost === '' || $primaryHost === '' || in_array($rHost, $authorizedDomains, true));
            $rowItem['_hasRenderProof'] = !empty($rDiag['containerMounted']) && !empty($rDiag['robotRendered']) && !empty($rDiag['launcherVisible']);
            $rowItem['_isVerifiedLive'] = $rIsLive && $rPing === 'verified' && $rowItem['_hasRenderProof'] && $rowItem['_hostOk'];
            if ($rIsLive) {
                $liveRows[] = $rowItem;
            } else {
                $otherEnvs[] = [
                    'domain' => $rHost,
                    'environment' => $rEnv,
                    'pingStatus' => $rPing ?: 'hidden_viewport',
                    'lastPingAt' => (string)($rowItem['last_ping_at'] ?? ''),
                    'reason' => (string)($rDiag['reason'] ?? ($isHiddenVp ? 'Collapsed / Theme Editor viewport' : ''))
                ];
            }
        }

        // Prefer verified live primary storefront row over alias rows, then any live row
        $verifiedLiveInst = null;
        foreach ($liveRows as $lr) {
            if ($lr['_isVerifiedLive']) {
                if ($lr['_host'] === $primaryHost || $verifiedLiveInst === null) {
                    $verifiedLiveInst = $lr;
                    if ($lr['_host'] === $primaryHost) break;
                }
            }
        }
        $inst = $verifiedLiveInst ?: ($liveRows[0] ?? ($installs[0] ?? null));
        $instDiag = $inst['_diag'] ?? [];
        $hasRenderProof = !empty($inst['_hasRenderProof']);
        $pingVerified = ($inst && ($inst['ping_status'] ?? '') === 'verified' && $hasRenderProof && !empty($inst['_hostOk']));
        $rawPingStatus = strtolower((string)($inst['ping_status'] ?? ''));
        $installedHost = $inst['_host'] ?? novaSaasNormalizeHost($inst['installed_domain'] ?? '');

        $unauthorizedLiveHost = '';
        if (!$verifiedLiveInst) {
            foreach (array_merge($liveRows, $installs) as $lr) {
                $lrHost = $lr['_host'] ?? novaSaasNormalizeHost($lr['installed_domain'] ?? '');
                $lrHostOk = ($lrHost === '' || $primaryHost === '' || in_array($lrHost, $authorizedDomains, true));
                if (!$lrHostOk && in_array(strtolower((string)$lr['ping_status']), ['domain_mismatch', 'verified', 'heartbeat_only', 'render_blocked'], true)) {
                    $unauthorizedLiveHost = $lrHost;
                    break;
                }
            }
        }
        $domainMismatch = ($unauthorizedLiveHost !== '' && $primaryHost !== '');
        $subStatus = strtolower((string)($sub['status'] ?? 'active'));
        $isSuspended = in_array($subStatus, ['suspended', 'canceled', 'cancelled', 'expired'], true);

        $latestJob = $store->findAll('crawl_jobs', ['assistant_id' => $aid], 'started_at DESC', 1)[0] ?? null;
        $issues = [];
        if (!$hasIndexedKnowledge) {
            $issues[] = !empty($latestJob['error_message'])
                ? (string)$latestJob['error_message']
                : 'Zero website pages or knowledge documents are indexed yet. Run automatic research to build business knowledge.';
        }
        if ($hasIndexedKnowledge && $productsCount === 0 && stripos((string)($prof['industry'] ?? ''), 'commerce') !== false) {
            $issues[] = 'Website pages were indexed, but no structured product prices were detected. Upload a CSV catalog or ensure product pages are accessible.';
        }
        if (!empty($prof['requiresJsWorker'])) {
            $issues[] = 'JavaScript-rendered SPA detected; static HTML only crawled because external headless worker is not configured.';
        }
        if (!$domVerified) {
            $issues[] = 'Website domain ownership is not verified yet (required before live activation).';
        }
        if ($domainMismatch) {
            $issues[] = "Installed widget reported unauthorized domain '{$unauthorizedLiveHost}' instead of configured '{$primaryHost}'.";
        }
        if (!$verifiedLiveInst && $inst && in_array($inst['_env'] ?? '', ['live_storefront', 'shopify_domain_alias'], true)) {
            if ($rawPingStatus === 'render_blocked') {
                $issues[] = 'Widget script loaded on ' . ($installedHost ?: 'external site') . ', but visible launcher rendering failed' . (!empty($instDiag['reason']) ? ': ' . $instDiag['reason'] : '.');
            } elseif ($rawPingStatus === 'heartbeat_only' || ($rawPingStatus === 'verified' && !$hasRenderProof)) {
                $issues[] = 'Heartbeat ping received without visible launcher render proof yet. Open the website in a real browser to verify visible rendering.';
            }
        }
        if ($isSuspended) {
            $issues[] = "Subscription status is '{$subStatus}'. Reactivate billing or redeem an activation code to resume widget replies.";
        }

        // Installation lifecycle state machine
        $installState = 'training_incomplete';
        if ($isSuspended) $installState = 'suspended';
        elseif ($domainMismatch) $installState = 'domain_mismatch';
        elseif ($verifiedLiveInst && $pingVerified && ($asst['status'] ?? '') === 'active' && $domVerified) $installState = 'live_verified';
        elseif (!$verifiedLiveInst && $inst && ($inst['_env'] ?? '') === 'live_storefront' && $rawPingStatus === 'render_blocked') $installState = 'render_blocked';
        elseif (!$verifiedLiveInst && $inst && ($inst['_env'] ?? '') === 'live_storefront' && ($rawPingStatus === 'heartbeat_only' || ($rawPingStatus === 'verified' && !$hasRenderProof))) $installState = 'heartbeat_only';
        elseif (!$readyForInstall) $installState = 'training_incomplete';
        elseif ($pingVerified) $installState = 'installed_not_activated';
        elseif ($domVerified) $installState = 'code_generated';
        else $installState = 'not_installed';

        $stage1Done = $researchCompleted;
        $stage2Done = $readyForInstall;
        $stage3Done = ($readyForInstall && $domVerified && ($asst['status'] ?? '') === 'active' && $pingVerified && !$isSuspended);

        $nextAction = ['id' => 'run_research', 'label' => 'Run Website Research', 'section' => 'home'];
        if (!$hasWebsite) $nextAction = ['id' => 'create', 'label' => 'Create Your AI', 'section' => 'home'];
        elseif ($latestJob && ($latestJob['status'] ?? '') === 'running') $nextAction = ['id' => 'wait_research', 'label' => 'Research in Progress', 'section' => 'home'];
        elseif (!$readyForInstall) $nextAction = ['id' => 'run_research', 'label' => 'Run Website Research', 'section' => 'home'];
        elseif (!$domVerified) $nextAction = ['id' => 'verify_website', 'label' => 'Verify Your Website', 'section' => 'installation'];
        elseif (!$pingVerified) $nextAction = ['id' => 'install_on_website', 'label' => 'Install on Your Website', 'section' => 'installation'];
        elseif (($asst['status'] ?? '') !== 'active') $nextAction = ['id' => 'activate_live', 'label' => 'Go Live on Website', 'section' => 'installation'];
        else $nextAction = ['id' => 'live', 'label' => 'Your AI Is Live', 'section' => 'installation'];

        return [
            'readyForInstall' => $readyForInstall,
            'readyLive' => $stage3Done,
            'pagesCrawled' => $pagesCrawled,
            'documentsCount' => $docsCount,
            'chunksCount' => $chunksCount,
            'productsCount' => $productsCount,
            'platform' => (string)($prof['platform'] ?? 'Custom HTML'),
            'industry' => (string)($prof['industry'] ?? 'General Business'),
            'domainVerified' => $domVerified,
            'installationVerified' => $pingVerified,
            'installationState' => $installState,
            'installDiagnostics' => [
                'scriptLoaded' => !empty($instDiag['scriptLoaded']),
                'configRetrieved' => !empty($instDiag['configRetrieved']),
                'containerMounted' => !empty($instDiag['containerMounted']),
                'robotRendered' => !empty($instDiag['robotRendered']),
                'launcherVisible' => !empty($instDiag['launcherVisible']),
                'chatFunctional' => !empty($instDiag['chatFunctional']) || $anyAiVerifiedAt !== '',
                'aiResponseSuccessful' => $anyAiVerifiedAt !== '' || !empty($instDiag['aiResponseSuccessful']),
                'boundingBox' => $instDiag['boundingBox'] ?? null,
                'viewport' => $instDiag['viewport'] ?? null,
                'occludedBy' => (string)($instDiag['occludedBy'] ?? ''),
                'reason' => (!$verifiedLiveInst ? (string)($instDiag['reason'] ?? '') : ''),
                'activeDomain' => $installedHost,
                'activeEnvironment' => (string)($inst['_env'] ?? 'live_storefront'),
                'authorizedDomains' => $authorizedDomains,
                'otherEnvironments' => $otherEnvs,
                'lastCheckedAt' => (string)(($inst['last_verified_at'] ?? '') ?: ($inst['last_ping_at'] ?? '')),
                'aiVerifiedAt' => $anyAiVerifiedAt
            ],
            'validationTests' => [
                'identity' => ['passed' => $identityOk, 'hits' => count($idHits), 'label' => 'Business identity & summary retrieval'],
                'offerings' => ['passed' => $offeringsOk, 'hits' => $productsCount > 0 ? $productsCount : count($catHits), 'label' => 'Products, services & pricing retrieval'],
                'contactOrPolicy' => ['passed' => $policyOk, 'hits' => count($contactHits), 'label' => 'Contact details & business policies']
            ],
            'stages' => [
                ['key' => 'researched', 'title' => '1. Business Researched', 'done' => $stage1Done, 'detail' => $stage1Done ? "{$pagesCrawled} page(s), {$productsCount} item(s)" : 'Waiting for website research'],
                ['key' => 'trained', 'title' => '2. AI Trained & Validated', 'done' => $stage2Done, 'detail' => $stage2Done ? "{$chunksCount} knowledge chunk(s) verified" : 'Not enough indexed knowledge'],
                ['key' => 'live', 'title' => '3. Live on Website', 'done' => $stage3Done, 'detail' => $stage3Done ? "Verified on {$installedHost}" : ($domVerified ? 'Ready to install & verify' : 'Verify website ownership to go live')]
            ],
            'issues' => $issues,
            'primaryNextAction' => $nextAction
        ];
    }
}

if (!function_exists('novaSaasCrawlSite')) {
    function novaSaasCrawlSite($store, $assistantId, $startUrl, $maxPages = 10, $allowLocalMock = false, $saasSettings = []) {
        $startCheck = novaSaasAssertSafeUrl($startUrl, $allowLocalMock);
        if (empty($startCheck['ok'])) {
            return ['ok' => false, 'error' => $startCheck['error']];
        }
        $normStart = $startCheck['url'];
        $startHost = novaSaasNormalizeHost($normStart);
        $robots = novaSaasFetchRobots($normStart, $allowLocalMock);

        $jobId = 'job_' . bin2hex(random_bytes(6));
        $store->insert('crawl_jobs', [
            'id' => $jobId, 'assistant_id' => $assistantId, 'status' => 'running', 'mode' => 'http',
            'pages_found' => 0, 'pages_indexed' => 0, 'pages_changed' => 0, 'pages_removed' => 0,
            'error_message' => '', 'started_at' => date('c'), 'finished_at' => ''
        ]);

        $queue = [$normStart];
        $sp = parse_url($normStart);
        $baseRoot = ($sp['scheme'] ?? 'https') . '://' . $sp['host'] . (isset($sp['port']) ? ':' . $sp['port'] : '');
        // Discover sitemap & child product/page sitemaps (bounded)
        $sitemapSeeds = $robots['sitemaps'];
        if (empty($sitemapSeeds)) {
            $sitemapSeeds[] = $baseRoot . '/sitemap.xml';
        }
        $sitemapQueue = array_slice($sitemapSeeds, 0, 2);
        $seenSm = [];
        $productSitemapUrls = [];
        $pageSitemapUrls = [];
        $otherSitemapUrls = [];
        while (!empty($sitemapQueue) && count($seenSm) < 8) {
            $smUrl = array_shift($sitemapQueue);
            if (isset($seenSm[$smUrl])) continue;
            $seenSm[$smUrl] = true;
            $smRes = novaSaasSafeFetch($smUrl, 1048576, 8, $allowLocalMock);
            if (empty($smRes['ok'])) continue;
            $smBody = (string)$smRes['body'];
            if (preg_match_all('/<sitemap\b[^>]*>[\s\S]*?<loc>\s*(https?:\/\/[^<\s]+)\s*<\/loc>[\s\S]*?<\/sitemap>/is', $smBody, $childSm)) {
                foreach ($childSm[1] as $csm) {
                    $csm = trim(html_entity_decode($csm, ENT_QUOTES | ENT_HTML5, 'UTF-8'));
                    if (novaSaasNormalizeHost($csm) === $startHost && !isset($seenSm[$csm]) && count($sitemapQueue) < 10) {
                        $sitemapQueue[] = $csm;
                    }
                }
            }
            if (preg_match_all('/<url\b[^>]*>[\s\S]*?<loc>\s*(https?:\/\/[^<\s]+)\s*<\/loc>/is', $smBody, $locs)) {
                foreach (array_slice($locs[1], 0, 120) as $loc) {
                    $loc = trim(html_entity_decode($loc, ENT_QUOTES | ENT_HTML5, 'UTF-8'));
                    if (preg_match('/\.xml(\?|$)/i', $loc)) continue;
                    if (novaSaasNormalizeHost($loc) !== $startHost || novaSaasIsBlockedPath(parse_url($loc, PHP_URL_PATH) ?: '/')) continue;
                    $lpPath = strtolower(parse_url($loc, PHP_URL_PATH) ?: '/');
                    if (preg_match('~/products/~', $lpPath)) $productSitemapUrls[] = $loc;
                    elseif (preg_match('~/(pages|collections|services|pricing|about|contact|faq|policy|policies)~', $lpPath)) $pageSitemapUrls[] = $loc;
                    else $otherSitemapUrls[] = $loc;
                }
            }
        }
        // Balanced queue: Policy/About/Collection pages + Product detail pages + other pages
        foreach (array_slice(array_values(array_unique($pageSitemapUrls)), 0, 10) as $pu) $queue[] = $pu;
        foreach (array_slice(array_values(array_unique($productSitemapUrls)), 0, max(6, $maxPages)) as $pru) $queue[] = $pru;
        foreach (array_slice(array_values(array_unique($otherSitemapUrls)), 0, 10) as $ou) $queue[] = $ou;

        // Fallback discovery paths used only if homepage links + sitemap yield fewer pages than maxPages
        $fallbackPaths = ['/collections/all', '/collections', '/products', '/shop', '/services', '/pricing', '/about', '/contact', '/faq'];

        $visited = [];
        $failedUrls = [];
        $crawledPages = [];
        $indexedCount = 0; $changedCount = 0; $jsNeeded = false;
        $seenUrlsThisRun = [];
        $apiCatalogProducts = [];
        $detectedCurrency = '';

        while ((!empty($queue) || !empty($fallbackPaths)) && count($crawledPages) < $maxPages) {
            if (empty($queue) && !empty($fallbackPaths)) {
                $queue[] = $baseRoot . array_shift($fallbackPaths);
            }
            // Check cancellation flag between pages
            $curJob = $store->findOne('crawl_jobs', ['id' => $jobId]);
            if ($curJob && ($curJob['status'] ?? '') === 'cancelled') {
                return ['ok' => false, 'cancelled' => true, 'jobId' => $jobId, 'error' => 'Crawl job cancelled by user.'];
            }
            $u = array_shift($queue);
            $uClean = strtok($u, '#');
            if (isset($visited[$uClean])) continue;
            $visited[$uClean] = true;

            $uPath = parse_url($uClean, PHP_URL_PATH) ?: '/';
            $disallowed = false;
            foreach ($robots['disallow'] as $dis) {
                if ($dis === '/' || ($dis !== '' && strpos($uPath, $dis) === 0)) { $disallowed = true; break; }
            }
            if ($disallowed) continue;

            $res = novaSaasSafeFetch($uClean, 2621440, 14, $allowLocalMock);
            if (empty($res['ok'])) {
                $failedUrls[] = [
                    'url' => $uClean,
                    'code' => intval($res['code'] ?? 0),
                    'error' => (string)($res['error'] ?? 'Fetch failed')
                ];
                continue;
            }
            $ext = novaSaasExtractHtml($res['body'], $res['url']);
            if (!empty($ext['requiresJsWorker'])) $jsNeeded = true;
            if ($detectedCurrency === '' && !empty($ext['detectedCurrency'])) {
                $detectedCurrency = $ext['detectedCurrency'];
            }

            foreach ($ext['links'] as $nxt) {
                if (!isset($visited[$nxt]) && count($queue) < $maxPages * 5) $queue[] = $nxt;
            }

            $bodyText = trim($ext['metaDescription'] . "\n\n" . $ext['text']);
            if (!empty($ext['structuredData'])) {
                $bodyText .= "\n\nStructured Data:\n" . substr(json_encode($ext['structuredData'], JSON_UNESCAPED_UNICODE), 0, 2000);
            }
            if (strlen($bodyText) < 40) {
                $failedUrls[] = ['url' => $uClean, 'code' => intval($res['code'] ?? 200), 'error' => 'Page returned too little readable text (<40 chars)'];
                continue;
            }

            $canon = $ext['canonicalUrl'] ?: $res['url'];
            $hash = hash('sha256', $bodyText);
            $seenUrlsThisRun[$canon] = true;

            $existingSource = $store->findOne('website_sources', ['assistant_id' => $assistantId, 'canonical_url' => $canon]);
            if (!$existingSource || ($existingSource['content_hash'] ?? '') !== $hash) {
                $changedCount++;
                $store->upsert('website_sources', 'id', [
                    'id' => $existingSource ? $existingSource['id'] : 'src_' . bin2hex(random_bytes(5)),
                    'assistant_id' => $assistantId,
                    'url' => $res['url'],
                    'canonical_url' => $canon,
                    'page_title' => substr($ext['title'], 0, 200),
                    'content_hash' => $hash,
                    'status' => 'indexed',
                    'requires_js_worker' => !empty($ext['requiresJsWorker']) ? 1 : 0,
                    'last_crawled_at' => date('c')
                ]);
                novaSaasIndexDocument($store, $assistantId, 'url', $ext['title'], $bodyText, $canon, ['crawled' => true]);
            }
            $indexedCount++;
            $crawledPages[] = array_merge($ext, ['url' => $canon, 'hash' => $hash]);
        }

        // Optional isolated external JS headless worker if SPA detected & worker configured
        $usedMode = 'http';
        $workerUrl = trim((string)($saasSettings['jsWorkerUrl'] ?? ''));
        if ($jsNeeded && $workerUrl !== '') {
            $sig = hash_hmac('sha256', $normStart . '|' . $maxPages, (string)($saasSettings['jsWorkerSecret'] ?? 'nova_worker'));
            $wRes = novaExecCurlJson($workerUrl, ['Content-Type: application/json', 'X-Nova-Worker-Signature: ' . $sig], [
                'url' => $normStart, 'maxPages' => min(10, $maxPages)
            ], 35, 8);
            if ($wRes['code'] === 200 && !empty($wRes['raw'])) {
                $wd = json_decode($wRes['raw'], true);
                if (!empty($wd['pages']) && is_array($wd['pages'])) {
                    $usedMode = 'js_worker';
                    foreach ($wd['pages'] as $wpg) {
                        $wUrl = (string)($wpg['url'] ?? $normStart);
                        $wTxt = trim((string)($wpg['text'] ?? ''));
                        if (strlen($wTxt) > 60) {
                            novaSaasIndexDocument($store, $assistantId, 'url', (string)($wpg['title'] ?? $wUrl), $wTxt, $wUrl, ['jsWorker' => true]);
                            $crawledPages[] = $wpg;
                            $indexedCount++;
                        }
                    }
                }
            }
        }

        // Detect removed pages from previous crawls
        $removedCount = 0;
        $prevSources = $store->findAll('website_sources', ['assistant_id' => $assistantId], '', 500);
        if (!empty($crawledPages)) {
            foreach ($prevSources as $ps) {
                if (($ps['status'] ?? '') !== 'removed' && empty($seenUrlsThisRun[$ps['canonical_url'] ?? ''])) {
                    $store->updateWhere('website_sources', ['id' => $ps['id']], ['status' => 'removed', 'last_crawled_at' => date('c')]);
                    $removedCount++;
                }
            }
        }

        $profile = novaSaasAnalyzeBusinessProfile($crawledPages, $normStart);
        $asstRow = $store->findOne('ai_assistants', ['id' => $assistantId]);
        $orgId = (string)($asstRow['organization_id'] ?? '');

        // Safe public Shopify & WooCommerce catalog discovery (same-origin read-only JSON feeds, honoring robots.txt)
        $robotsAllows = function($p) use ($robots) {
            foreach ($robots['disallow'] as $dis) {
                if ($dis === '/' || ($dis !== '' && strpos($p, $dis) === 0)) return false;
            }
            return true;
        };
        if ($detectedCurrency === '') $detectedCurrency = 'USD';
        if (stripos((string)$profile['platform'], 'Shopify') !== false || $robotsAllows('/products.json')) {
            $pMax = ($maxPages >= 10) ? 2 : 1;
            for ($pageNum = 1; $pageNum <= $pMax; $pageNum++) {
                $pjUrl = $baseRoot . "/products.json?limit=50&page={$pageNum}";
                $pjRes = novaSaasSafeFetch($pjUrl, 1572864, 10, $allowLocalMock);
                if (intval($pjRes['code'] ?? 0) === 429) {
                    usleep(400000);
                    $pjRes = novaSaasSafeFetch($pjUrl, 1572864, 10, $allowLocalMock);
                }
                if (empty($pjRes['ok'])) {
                    if (intval($pjRes['code'] ?? 0) === 429) {
                        $failedUrls[] = ['url' => $pjUrl, 'code' => 429, 'error' => 'Shopify /products.json rate-limited (429) — falling back to HTML & JSON-LD catalog extraction'];
                    }
                    break;
                }
                $pj = json_decode((string)$pjRes['body'], true);
                if (empty($pj['products']) || !is_array($pj['products'])) break;
                $profile['platform'] = 'Shopify';
                foreach ($pj['products'] as $spItem) {
                    $v0 = $spItem['variants'][0] ?? [];
                    $avail = false;
                    foreach (($spItem['variants'] ?? []) as $vv) {
                        if (!empty($vv['available'])) { $avail = true; break; }
                    }
                    $priceStr = (string)($v0['price'] ?? '');
                    $descClean = trim(html_entity_decode(strip_tags((string)($spItem['body_html'] ?? '')), ENT_QUOTES | ENT_HTML5, 'UTF-8'));
                    $descClean = preg_replace('/\s+/', ' ', $descClean);
                    $handle = (string)($spItem['handle'] ?? '');
                    $prodUrl = $handle !== '' ? ($baseRoot . '/products/' . $handle) : $normStart;
                    $imgUrl = (string)($spItem['images'][0]['src'] ?? '');
                    $apiCatalogProducts[] = [
                        'name' => substr((string)($spItem['title'] ?? ''), 0, 160),
                        'category' => substr((string)($spItem['product_type'] ?: 'Shopify Product'), 0, 80),
                        'price' => $priceStr,
                        'currency' => $detectedCurrency,
                        'description' => substr($descClean, 0, 500),
                        'specs' => array_filter([
                            'vendor' => (string)($spItem['vendor'] ?? ''),
                            'sku' => (string)($v0['sku'] ?? ''),
                            'tags' => is_array($spItem['tags'] ?? null) ? implode(', ', array_slice($spItem['tags'], 0, 6)) : (string)($spItem['tags'] ?? ''),
                            'imageUrl' => $imgUrl
                        ]),
                        'sourceUrl' => $prodUrl,
                        'inStock' => $avail
                    ];
                }
                if (count($pj['products']) < 50) break;
            }
            if ($robotsAllows('/collections.json')) {
                $colRes = novaSaasSafeFetch($baseRoot . '/collections.json?limit=25', 524288, 8, $allowLocalMock);
                $colJson = !empty($colRes['ok']) ? json_decode((string)$colRes['body'], true) : null;
                if (!empty($colJson['collections']) && is_array($colJson['collections'])) {
                    $profile['platform'] = 'Shopify';
                    $colLines = [];
                    foreach ($colJson['collections'] as $col) {
                        $cTitle = trim((string)($col['title'] ?? ''));
                        if ($cTitle === '') continue;
                        $colLines[] = $cTitle . ' (' . $baseRoot . '/collections/' . ($col['handle'] ?? '') . '): ' . trim(strip_tags((string)($col['body_html'] ?? '')));
                    }
                    if (!empty($colLines)) {
                        novaSaasIndexDocument($store, $assistantId, 'collections', 'Store Collections & Categories', implode("\n", $colLines), $baseRoot . '/collections', ['platform' => 'Shopify']);
                        if ($indexedCount === 0) $indexedCount = 1;
                    }
                }
            }
        }
        if (empty($apiCatalogProducts) && stripos((string)$profile['platform'], 'WooCommerce') !== false && $robotsAllows('/wp-json/wc/store')) {
            $wcRes = novaSaasSafeFetch($baseRoot . '/wp-json/wc/store/v1/products?per_page=40', 1048576, 10, $allowLocalMock);
            $wcArr = !empty($wcRes['ok']) ? json_decode((string)$wcRes['body'], true) : null;
            if (is_array($wcArr)) {
                foreach ($wcArr as $wp) {
                    if (empty($wp['name'])) continue;
                    $prObj = $wp['prices'] ?? [];
                    $minor = intval($prObj['currency_minor_unit'] ?? 2);
                    $rawPrice = floatval($prObj['price'] ?? 0) / pow(10, $minor);
                    $apiCatalogProducts[] = [
                        'name' => substr((string)$wp['name'], 0, 160),
                        'category' => substr((string)($wp['categories'][0]['name'] ?? 'WooCommerce Product'), 0, 80),
                        'price' => $rawPrice > 0 ? number_format($rawPrice, $minor > 0 ? 2 : 0, '.', '') : '',
                        'currency' => (string)($prObj['currency_code'] ?? ''),
                        'description' => substr(trim(strip_tags((string)($wp['short_description'] ?? ($wp['description'] ?? '')))), 0, 500),
                        'specs' => array_filter(['sku' => (string)($wp['sku'] ?? ''), 'imageUrl' => (string)($wp['images'][0]['src'] ?? '')]),
                        'sourceUrl' => (string)($wp['permalink'] ?? $normStart),
                        'inStock' => !empty($wp['is_in_stock'])
                    ];
                }
            }
        }

        // Merge structured HTML + JSON-LD + API catalog products uniquely
        $mergedMap = [];
        foreach (array_merge($apiCatalogProducts, novaSaasExtractStructuredProducts($crawledPages)) as $item) {
            $k = strtolower(preg_replace('/\s+/', ' ', (string)($item['name'] ?? '')));
            if ($k !== '' && !isset($mergedMap[$k])) $mergedMap[$k] = $item;
        }
        $products = array_values($mergedMap);
        $profile['productsCount'] = count($products);
        $profile['catalogPreview'] = array_slice($products, 0, 25);
        if (!empty($products)) {
            $store->deleteWhere('structured_products', ['assistant_id' => $assistantId]);
            $catalogLines = [];
            foreach ($products as $pr) {
                $store->insert('structured_products', [
                    'id' => 'spr_' . bin2hex(random_bytes(5)),
                    'assistant_id' => $assistantId,
                    'organization_id' => $orgId,
                    'name' => $pr['name'],
                    'category' => $pr['category'],
                    'price' => $pr['price'],
                    'currency' => $pr['currency'],
                    'description' => $pr['description'],
                    'specs_json' => json_encode($pr['specs'], JSON_UNESCAPED_UNICODE),
                    'source_url' => $pr['sourceUrl'],
                    'in_stock' => !empty($pr['inStock']) ? 1 : 0,
                    'created_at' => date('c')
                ]);
                $catalogLines[] = $pr['name'] . ($pr['price'] !== '' ? ' (' . trim($pr['currency'] . ' ' . $pr['price']) . ')' : '') . ($pr['sourceUrl'] !== '' ? ' [Link: ' . $pr['sourceUrl'] . ']' : '') . ($pr['description'] !== '' ? ': ' . $pr['description'] : '');
            }
            novaSaasIndexDocument($store, $assistantId, 'catalog', 'Extracted Products & Services Catalog', implode("\n", $catalogLines), $normStart, ['count' => count($products), 'platform' => $profile['platform']]);
            if ($indexedCount === 0) $indexedCount = 1;
        }
        $profile['requiresJsWorker'] = $jsNeeded && $usedMode !== 'js_worker';
        $detectedShopifyDom = '';
        foreach ($crawledPages as $cp) {
            if (!empty($cp['shopifyShop'])) { $detectedShopifyDom = (string)$cp['shopifyShop']; break; }
        }
        if ($detectedShopifyDom !== '') {
            $profile['shopifyPermanentDomain'] = $detectedShopifyDom;
        }
        $asstUpdData = [
            'business_profile_json' => json_encode($profile, JSON_UNESCAPED_UNICODE),
            'updated_at' => date('c')
        ];
        if ($detectedShopifyDom !== '' && $asstRow) {
            $curAliases = json_decode((string)($asstRow['domain_aliases_json'] ?? '[]'), true);
            if (!is_array($curAliases)) $curAliases = [];
            if (!in_array($detectedShopifyDom, $curAliases, true)) {
                $curAliases[] = $detectedShopifyDom;
                $asstUpdData['domain_aliases_json'] = json_encode(array_values($curAliases));
            }
        }
        $store->updateWhere('ai_assistants', ['id' => $assistantId], $asstUpdData);
        if ($orgId !== '' && !empty($profile['industry'])) {
            $store->updateWhere('ai_organizations', ['id' => $orgId], [
                'detected_industry' => $profile['industry'],
                'updated_at' => date('c')
            ]);
        }

        $failErrMsg = '';
        if ($indexedCount === 0 && empty($crawledPages)) {
            $failErrMsg = !empty($failedUrls[0]['error'])
                ? ("Unable to fetch {$failedUrls[0]['url']}: {$failedUrls[0]['error']}")
                : 'No public readable text content found (site may block automated requests or require JS rendering).';
        }
        $store->updateWhere('crawl_jobs', ['id' => $jobId], [
            'status' => ($indexedCount === 0 && empty($crawledPages)) ? 'failed' : 'completed',
            'mode' => $usedMode,
            'pages_found' => count($visited),
            'pages_indexed' => $indexedCount,
            'pages_changed' => $changedCount,
            'pages_removed' => $removedCount,
            'error_message' => $failErrMsg,
            'finished_at' => date('c')
        ]);

        return [
            'ok' => ($indexedCount > 0 || !empty($crawledPages)),
            'jobId' => $jobId,
            'mode' => $usedMode,
            'jsWorkerAvailable' => ($workerUrl !== ''),
            'requiresJsWorker' => $jsNeeded && $usedMode !== 'js_worker',
            'jsWorkerNotice' => ($jsNeeded && $usedMode !== 'js_worker') ? 'JavaScript-rendered SPA detected; shared PHP hosting extracted static HTML only because external headless worker (NOVA_JS_WORKER_URL) is not configured.' : '',
            'pagesFound' => count($visited),
            'pagesIndexed' => $indexedCount,
            'pagesChanged' => $changedCount,
            'pagesRemoved' => $removedCount,
            'productsDiscovered' => count($products),
            'failedUrls' => array_slice($failedUrls, 0, 20),
            'error' => $failErrMsg,
            'structuredProducts' => array_slice($products, 0, 50),
            'businessProfile' => $profile
        ];
    }
}
