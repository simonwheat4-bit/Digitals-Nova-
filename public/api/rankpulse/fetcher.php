<?php
// RankPulse AI — SSRF-Hardened Pinned-IP Fetcher, Robots.txt & Recursive XML Sitemap Index Parser

define('RP_AUDIT_UA', 'RankPulseAudit/4.0 (+https://digitalsnova.com/tools/seo-auditor/)');

function rpNormalizeHost(string $host): string {
    $h = strtolower(rtrim(trim($host), '.'));
    return str_starts_with($h, 'www.') ? substr($h, 4) : $h;
}

function rpIsSafePublicIp(string $rawIp): bool {
    if (getenv('RANKPULSE_ALLOW_TEST_LOCALHOST') === '1' && ($rawIp === '127.0.0.1' || $rawIp === '::1')) {
        return true;
    }
    $cleanIp = preg_replace('/%.+$/', '', trim($rawIp));
    if (preg_match('/^::ffff:(\d+\.\d+\.\d+\.\d+)$/i', $cleanIp, $m)) {
        $cleanIp = $m[1];
    }
    if (!filter_var($cleanIp, FILTER_VALIDATE_IP)) {
        return false;
    }
    if (filter_var($cleanIp, FILTER_VALIDATE_IP, FILTER_FLAG_NO_PRIV_RANGE | FILTER_FLAG_NO_RES_RANGE) === false) {
        return false;
    }
    if (filter_var($cleanIp, FILTER_VALIDATE_IP, FILTER_FLAG_IPV4)) {
        $long = ip2long($cleanIp);
        $cgnatStart = ip2long('100.64.0.0');
        $cgnatEnd = ip2long('100.127.255.255');
        if ($long !== false && $long >= $cgnatStart && $long <= $cgnatEnd) {
            return false;
        }
    }
    return true;
}

function rpResolveSafeUrl(string $url): array {
    $p = parse_url(trim($url));
    if (!$p || empty($p['scheme']) || empty($p['host'])) {
        throw new InvalidArgumentException('Invalid URL format. Include http:// or https://');
    }
    $scheme = strtolower($p['scheme']);
    if (!in_array($scheme, ['http', 'https'], true)) {
        throw new InvalidArgumentException('Only HTTP and HTTPS protocols are permitted.');
    }
    if (isset($p['user']) || isset($p['pass'])) {
        throw new InvalidArgumentException('URL credentials are not permitted.');
    }
    $port = isset($p['port']) ? intval($p['port']) : ($scheme === 'https' ? 443 : 80);
    if (!in_array($port, [80, 443], true)) {
        throw new InvalidArgumentException('Only standard HTTP/HTTPS ports (80, 443) are allowed.');
    }
    $host = trim($p['host'], '[]');
    $hostLow = strtolower($host);
    if (getenv('RANKPULSE_ALLOW_TEST_LOCALHOST') !== '1' && ($hostLow === 'localhost' || str_ends_with($hostLow, '.local') || str_ends_with($hostLow, '.internal'))) {
        throw new InvalidArgumentException('Local or internal hostnames are blocked.');
    }

    $ips = [];
    if (filter_var($host, FILTER_VALIDATE_IP)) {
        if (!rpIsSafePublicIp($host)) {
            throw new InvalidArgumentException('Private, CGNAT, loopback, or reserved IP blocked.');
        }
        $ips[] = $host;
    } else {
        $records = @dns_get_record($host, DNS_A | DNS_AAAA);
        if (is_array($records)) {
            foreach ($records as $rec) {
                $cand = $rec['ip'] ?? ($rec['ipv6'] ?? '');
                if ($cand !== '') {
                    if (!rpIsSafePublicIp($cand)) {
                        throw new InvalidArgumentException('Resolved IP belongs to private/reserved network.');
                    }
                    $ips[] = $cand;
                }
            }
        }
        if (empty($ips)) {
            $v4s = @gethostbynamel($host) ?: [];
            foreach ($v4s as $cand) {
                if (!rpIsSafePublicIp($cand)) {
                    throw new InvalidArgumentException('Resolved IP belongs to private/reserved network.');
                }
                $ips[] = $cand;
            }
        }
    }
    if (empty($ips)) {
        throw new InvalidArgumentException("DNS resolution failed for host: {$host}");
    }
    return ['parts' => $p, 'scheme' => $scheme, 'host' => $host, 'port' => $port, 'ip' => $ips[0]];
}

function rpResolveRelativeUrl(string $base, string $rel): string {
    if (preg_match('#^https?://#i', $rel)) return $rel;
    $p = parse_url($base);
    $origin = ($p['scheme'] ?? 'https') . '://' . ($p['host'] ?? '') . (isset($p['port']) ? ':' . $p['port'] : '');
    if (str_starts_with($rel, '//')) return ($p['scheme'] ?? 'https') . ':' . $rel;
    if (str_starts_with($rel, '/')) return $origin . $rel;
    $dir = preg_replace('#/[^/]*$#', '/', $p['path'] ?? '/');
    return $origin . $dir . $rel;
}

function rpFetchUrl(string $url, int $maxBytes = 2500000, int $timeoutSec = 12): array {
    $current = trim($url);
    $hops = [];
    $t0 = microtime(true);

    for ($step = 0; $step < 6; $step++) {
        $resolved = rpResolveSafeUrl($current);
        $host = $resolved['host'];
        $port = $resolved['port'];
        $ip = $resolved['ip'];

        if (function_exists('curl_init')) {
            $ch = curl_init($current);
            $respHeaders = [];
            $body = '';
            $overflow = false;
            $curlOpts = [
                CURLOPT_RETURNTRANSFER => false,
                CURLOPT_FOLLOWLOCATION => false,
                CURLOPT_TIMEOUT => $timeoutSec,
                CURLOPT_CONNECTTIMEOUT => min(8, $timeoutSec),
                CURLOPT_SSL_VERIFYPEER => true,
                CURLOPT_SSL_VERIFYHOST => 2,
                CURLOPT_USERAGENT => RP_AUDIT_UA,
                CURLOPT_ENCODING => '',
                CURLOPT_HTTPHEADER => ['Accept: text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8'],
                CURLOPT_HEADERFUNCTION => function ($ch, $line) use (&$respHeaders) {
                    $len = strlen($line);
                    $parts = explode(':', $line, 2);
                    if (count($parts) === 2) {
                        $respHeaders[strtolower(trim($parts[0]))] = trim($parts[1]);
                    }
                    return $len;
                },
                CURLOPT_WRITEFUNCTION => function ($ch, $chunk) use (&$body, &$overflow, $maxBytes) {
                    $body .= $chunk;
                    if (strlen($body) > $maxBytes) {
                        $overflow = true;
                        return 0;
                    }
                    return strlen($chunk);
                },
            ];
            if (getenv('RANKPULSE_ALLOW_TEST_LOCALHOST') !== '1' && defined('CURLOPT_RESOLVE')) {
                $curlOpts[CURLOPT_RESOLVE] = ["{$host}:{$port}:{$ip}"];
            }
            curl_setopt_array($ch, $curlOpts);
            $ok = curl_exec($ch);
            $status = intval(curl_getinfo($ch, CURLINFO_HTTP_CODE));
            $err = curl_error($ch);
            curl_close($ch);
            if ($overflow) {
                throw new RuntimeException('Response exceeds maximum byte limit.');
            }
            if (!$ok && $status === 0) {
                throw new RuntimeException('Fetch connection failed: ' . ($err ?: 'network error'));
            }
        } else {
            throw new RuntimeException('PHP cURL extension is required for pinned-IP fetching.');
        }

        if (in_array($status, [301, 302, 303, 307, 308], true) && !empty($respHeaders['location'])) {
            $next = rpResolveRelativeUrl($current, $respHeaders['location']);
            $hops[] = ['from' => $current, 'status' => $status, 'to' => $next];
            $current = $next;
            continue;
        }
        $fetchMs = intval(round((microtime(true) - $t0) * 1000));
        return [
            'finalUrl' => $current,
            'resolvedIp' => $ip,
            'status' => $status,
            'headers' => $respHeaders,
            'body' => $body,
            'redirectHops' => $hops,
            'fetchMs' => $fetchMs,
        ];
    }
    throw new RuntimeException('Too many redirects (exceeded 5 hops).');
}

function rpParseRobotsRule(string $robotsTxt, string $uaToken, string $pathWithQuery): bool {
    $lines = preg_split('/\r\n|\r|\n/', $robotsTxt);
    $active = false;
    $starRules = [];
    $uaRules = [];
    foreach ($lines as $line) {
        $line = preg_replace('/#.*$/', '', $line);
        $line = trim($line);
        if ($line === '' || !str_contains($line, ':')) continue;
        [$k, $v] = array_map('trim', explode(':', $line, 2));
        $kl = strtolower($k);
        if ($kl === 'user-agent') {
            $vl = strtolower($v);
            $active = ($vl === '*') ? 'star' : (str_contains($vl, strtolower($uaToken)) ? 'ua' : false);
        } elseif ($active && in_array($kl, ['allow', 'disallow'], true)) {
            $entry = ['type' => $kl, 'path' => $v];
            if ($active === 'ua') $uaRules[] = $entry;
            else $starRules[] = $entry;
        }
    }
    $rules = !empty($uaRules) ? $uaRules : $starRules;
    $bestMatchLen = -1;
    $allowed = true;
    foreach ($rules as $rule) {
        $pat = $rule['path'];
        if ($pat === '') continue;
        $regex = '#^' . str_replace(['\\*', '\\$'], ['.*', '$'], preg_quote($pat, '#')) . '#';
        if (preg_match($regex, $pathWithQuery)) {
            $len = strlen($pat);
            if ($len >= $bestMatchLen) {
                $bestMatchLen = $len;
                $allowed = ($rule['type'] === 'allow');
            }
        }
    }
    return $allowed;
}

function rpExtractSitemapLocs(string $xml): array {
    if (!preg_match_all('/<loc>\s*(https?:\/\/[^<\s]+)\s*<\/loc>/i', $xml, $m)) return [];
    return array_values(array_map('trim', $m[1]));
}

function rpCheckRobotsAndSitemap(string $url, bool $expandSitemaps = true): array {
    $p = parse_url($url);
    $origin = ($p['scheme'] ?? 'https') . '://' . ($p['host'] ?? '') . (isset($p['port']) ? ':' . $p['port'] : '');
    $origHost = rpNormalizeHost((string)($p['host'] ?? ''));
    $pathWithQuery = ($p['path'] ?? '/') . (isset($p['query']) ? '?' . $p['query'] : '');
    $info = [
        'rankpulseAllowed' => null,
        'googlebotAllowed' => null,
        'googleExtendedAllowed' => null,
        'robotsStatus' => null,
        'sitemapsDeclared' => [],
        'sitemapValidXml' => null,
        'sitemapEntryCount' => 0,
        'sitemapChildCount' => 0,
        'sitemapCheckedUrl' => '',
        'sitemapUrlsSample' => [],
    ];
    try {
        $r = rpFetchUrl($origin . '/robots.txt', 500000, 8);
        $info['robotsStatus'] = $r['status'];
        if (in_array($r['status'], [404, 410], true)) {
            $info['rankpulseAllowed'] = true;
            $info['googlebotAllowed'] = true;
            $info['googleExtendedAllowed'] = true;
        } elseif ($r['status'] === 200) {
            $info['rankpulseAllowed'] = rpParseRobotsRule($r['body'], 'RankPulseAudit', $pathWithQuery);
            $info['googlebotAllowed'] = rpParseRobotsRule($r['body'], 'Googlebot', $pathWithQuery);
            $info['googleExtendedAllowed'] = rpParseRobotsRule($r['body'], 'Google-Extended', $pathWithQuery);
            if (preg_match_all('/^\s*Sitemap:\s*(\S+)/im', $r['body'], $sm)) {
                $info['sitemapsDeclared'] = array_values(array_unique($sm[1]));
            }
        }
    } catch (Throwable $e) {
        // Leave null if unreachable
    }

    $candidates = !empty($info['sitemapsDeclared'])
        ? $info['sitemapsDeclared']
        : [$origin . '/sitemap.xml', $origin . '/sitemap_index.xml', $origin . '/wp-sitemap.xml'];
    $seenUrls = [];
    $samples = [];
    $totalEntries = 0;
    $childCount = 0;

    foreach (array_slice($candidates, 0, 3) as $smUrl) {
        try {
            $smHost = rpNormalizeHost((string)(parse_url($smUrl, PHP_URL_HOST) ?? ''));
            if ($smHost !== $origHost) continue;
            $smRes = rpFetchUrl($smUrl, 1500000, 8);
            if ($smRes['status'] !== 200) continue;
            $info['sitemapCheckedUrl'] = $smRes['finalUrl'];
            $xml = $smRes['body'];
            if (str_contains($xml, '<sitemapindex')) {
                $info['sitemapValidXml'] = true;
                $childLocs = rpExtractSitemapLocs($xml);
                $childCount += count($childLocs);
                if (!$expandSitemaps) {
                    $totalEntries = $childCount;
                    break;
                }
                foreach (array_slice($childLocs, 0, 4) as $cLoc) {
                    try {
                        if (rpNormalizeHost((string)(parse_url($cLoc, PHP_URL_HOST) ?? '')) !== $origHost) continue;
                        $csRes = rpFetchUrl($cLoc, 1500000, 7);
                        if ($csRes['status'] === 200) {
                            $locs = rpExtractSitemapLocs($csRes['body']);
                            $totalEntries += count($locs);
                            foreach ($locs as $lu) {
                                if (!isset($seenUrls[$lu]) && count($samples) < 150) {
                                    $seenUrls[$lu] = true;
                                    $samples[] = $lu;
                                }
                            }
                        }
                    } catch (Throwable $ce) { continue; }
                }
                break;
            } elseif (str_contains($xml, '<urlset')) {
                $info['sitemapValidXml'] = true;
                $locs = rpExtractSitemapLocs($xml);
                $totalEntries += count($locs);
                foreach ($locs as $lu) {
                    if (!isset($seenUrls[$lu]) && count($samples) < 150) {
                        $seenUrls[$lu] = true;
                        $samples[] = $lu;
                    }
                }
                break;
            } else {
                $info['sitemapValidXml'] = false;
            }
        } catch (Throwable $e) {
            continue;
        }
    }
    $info['sitemapEntryCount'] = $totalEntries;
    $info['sitemapChildCount'] = $childCount;
    $info['sitemapUrlsSample'] = $samples;
    return $info;
}
