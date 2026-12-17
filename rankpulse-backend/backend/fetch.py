import http.client
import ipaddress
import os
import re
import socket
import ssl
import time
from urllib.parse import urljoin, urlsplit
from urllib.robotparser import RobotFileParser

UA = 'RankPulseAudit/2.0 (+https://digitalsnova.com/tools/seo-auditor/)'
CGNAT_NET = ipaddress.ip_network('100.64.0.0/10')


def is_safe_public_ip(raw_ip: str) -> bool:
    if os.getenv('RANKPULSE_ALLOW_TEST_LOCALHOST') == '1' and raw_ip in ('127.0.0.1', '::1'):
        return True
    try:
        ip_obj = ipaddress.ip_address(raw_ip.split('%')[0])
    except ValueError:
        return False
    if isinstance(ip_obj, ipaddress.IPv6Address) and ip_obj.ipv4_mapped:
        ip_obj = ip_obj.ipv4_mapped
    if (
        ip_obj.is_private
        or ip_obj.is_loopback
        or ip_obj.is_link_local
        or ip_obj.is_multicast
        or ip_obj.is_reserved
        or ip_obj.is_unspecified
        or not ip_obj.is_global
    ):
        return False
    if isinstance(ip_obj, ipaddress.IPv4Address) and ip_obj in CGNAT_NET:
        return False
    return True


def normalize_host(host: str) -> str:
    h = (host or '').lower().strip().rstrip('.')
    return h[4:] if h.startswith('www.') else h


def validate(url: str):
    p = urlsplit((url or '').strip())
    if p.scheme not in ('http', 'https') or not p.hostname or p.username or p.password or p.port not in (None, 80, 443):
        raise ValueError('Only public HTTP(S) URLs on standard ports (80/443) are allowed')
    host_low = p.hostname.lower()
    if os.getenv('RANKPULSE_ALLOW_TEST_LOCALHOST') != '1' and (host_low == 'localhost' or host_low.endswith('.local') or host_low.endswith('.internal')):
        raise ValueError('Local or internal hostnames are blocked')
    port = p.port or (443 if p.scheme == 'https' else 80)
    try:
        infos = socket.getaddrinfo(p.hostname, port, type=socket.SOCK_STREAM)
    except OSError as exc:
        raise ValueError(f'DNS lookup failed for host: {exc}') from exc
    if not infos:
        raise ValueError('No DNS records resolved for host')
    ips = []
    for info in infos:
        ip_str = info[4][0]
        if not is_safe_public_ip(ip_str):
            raise ValueError('Private, CGNAT, loopback, or reserved network IP blocked')
        ips.append(ip_str)
    return p, ips[0]


def fetch(url: str, limit: int = 2_500_000, timeout: float = 12.0):
    hops = []
    current_url = url
    t0 = time.perf_counter()
    for _ in range(6):
        p, ip = validate(current_url)
        port = p.port or (443 if p.scheme == 'https' else 80)
        conn = http.client.HTTPConnection(p.hostname, port, timeout=timeout)

        def pinned_connect():
            raw_sock = socket.create_connection((ip, port), timeout=timeout)
            conn.sock = ssl.create_default_context().wrap_socket(raw_sock, server_hostname=p.hostname) if p.scheme == 'https' else raw_sock

        conn.connect = pinned_connect
        try:
            target_path = (p.path or '/') + (('?' + p.query) if p.query else '')
            conn.request(
                'GET',
                target_path,
                headers={
                    'User-Agent': UA,
                    'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
                    'Accept-Encoding': 'identity',
                },
            )
            resp = conn.getresponse()
            headers = {k.lower(): v for k, v in resp.getheaders()}
            status = int(resp.status)
            if status in (301, 302, 303, 307, 308) and headers.get('location'):
                nxt = urljoin(current_url, headers['location'])
                hops.append({'from': current_url, 'status': status, 'to': nxt})
                current_url = nxt
                continue
            body = resp.read(limit + 1)
            if len(body) > limit:
                raise ValueError('Response exceeds maximum allowed byte limit')
            elapsed_ms = round((time.perf_counter() - t0) * 1000)
            return current_url, status, headers, body, hops, elapsed_ms, ip
        finally:
            conn.close()
    raise ValueError('Too many redirects (exceeded 5 hops)')


def robots_and_sitemap(url: str) -> dict:
    p = urlsplit(url)
    origin = f'{p.scheme}://{p.netloc}'
    info = {
        'rankpulseAllowed': None,
        'googlebotAllowed': None,
        'googleExtendedAllowed': None,
        'robotsStatus': None,
        'sitemapsDeclared': [],
        'sitemapValidXml': None,
        'sitemapEntryCount': 0,
        'sitemapCheckedUrl': '',
    }
    try:
        _, r_status, _, r_body, _, _, _ = fetch(origin + '/robots.txt', limit=500_000, timeout=8.0)
        info['robotsStatus'] = r_status
        text = r_body.decode('utf-8', 'replace')
        if r_status in (404, 410):
            info['rankpulseAllowed'] = True
            info['googlebotAllowed'] = True
            info['googleExtendedAllowed'] = True
        elif r_status == 200:
            lines = text.splitlines()
            rp = RobotFileParser()
            rp.parse(lines)
            info['rankpulseAllowed'] = rp.can_fetch('RankPulseAudit', url)
            info['googlebotAllowed'] = rp.can_fetch('Googlebot', url)
            info['googleExtendedAllowed'] = rp.can_fetch('Google-Extended', url)
            for line in lines:
                m = re.match(r'^\s*Sitemap:\s*(\S+)', line, re.I)
                if m:
                    info['sitemapsDeclared'].append(m.group(1).strip())
    except Exception:
        pass

    candidate_sm = info['sitemapsDeclared'][0] if info['sitemapsDeclared'] else (origin + '/sitemap.xml')
    try:
        if normalize_host(urlsplit(candidate_sm).hostname or '') == normalize_host(p.hostname or ''):
            final_sm, sm_status, _, sm_body, _, _, _ = fetch(candidate_sm, limit=1_500_000, timeout=8.0)
            info['sitemapCheckedUrl'] = final_sm
            if sm_status == 200:
                xml_text = sm_body.decode('utf-8', 'replace')
                if '<urlset' in xml_text or '<sitemapindex' in xml_text:
                    info['sitemapValidXml'] = True
                    info['sitemapEntryCount'] = len(re.findall(r'<loc>', xml_text, re.I))
                else:
                    info['sitemapValidXml'] = False
    except Exception:
        pass
    return info
