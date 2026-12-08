<?php
// ==============================================================================
// NOVA AI — Centralized Multi-Tenant AI Copilot Brain (Hostinger PHP Backend)
// Zero-Trust Auth, Dynamic RAG Indexer, Hybrid Bilingual Search, Secure Tools,
// Prompt-Injection Firewall, Multi-Provider AI Gateway & Super Admin Controls
// ==============================================================================

require_once __DIR__ . '/bootstrap.php';

dnSendApiHeaders('GET, POST, DELETE, OPTIONS');
dnHandleCorsPreflight();

$dataDir = dnResolveDataDir();
$novaDir = rtrim($dataDir, "/\\") . '/nova';
if (!is_dir($novaDir)) {
    @mkdir($novaDir, 0755, true);
}

$action = trim((string)($_GET['action'] ?? ''));
$rawInput = file_get_contents('php://input');
$body = json_decode((string)$rawInput, true);
if (!is_array($body)) $body = [];
if ($action === '' && isset($body['action'])) $action = trim((string)$body['action']);

function novaReadJson($path, $default = []) {
    return dnReadJsonFile($path, $default);
}
function novaWriteJson($path, $data) {
    return dnWriteJsonFile($path, $data);
}

function novaRedact($text) {
    $t = (string)$text;
    $t = preg_replace('/\b(sk-[A-Za-z0-9\-_]{12,}|AIza[0-9A-Za-z\-_]{20,}|sk_live_[0-9A-Za-z\-_]+|sk_test_[0-9A-Za-z\-_]+)\b/', '[REDACTED_KEY]', $t);
    $t = preg_replace('/(password\s*[:=]\s*)[^\s,;]+/i', '$1[REDACTED]', $t);
    $t = preg_replace('/\b(?:\d[ -]*?){13,16}\b/', '[REDACTED_CARD]', $t);
    return $t;
}

function novaLogAudit($novaDir, $eventType, $severity, $session, $sourcePage, $detail) {
    $file = $novaDir . '/nova_audit_logs.json';
    $logs = novaReadJson($file, []);
    $ip = $_SERVER['HTTP_X_FORWARDED_FOR'] ?? ($_SERVER['REMOTE_ADDR'] ?? '0.0.0.0');
    array_unshift($logs, [
        'id' => 'aud_' . time() . '_' . substr(bin2hex(random_bytes(3)), 0, 6),
        'eventType' => $eventType,
        'severity' => $severity,
        'tenantId' => $session['tenantId'] ?? null,
        'userId' => $session['userId'] ?? 'guest',
        'role' => $session['role'] ?? 'GUEST',
        'ipHash' => substr(hash('sha256', (string)$ip), 0, 16),
        'sourcePage' => (string)$sourcePage,
        'detail' => substr(novaRedact($detail), 0, 500),
        'createdAt' => date('c')
    ]);
    novaWriteJson($file, array_slice($logs, 0, 500));
}

function novaResolveSession($dataDir) {
    $token = dnExtractNovaAuthToken();
    if ($token === '') {
        return [
            'authenticated' => false,
            'scope' => 'public',
            'role' => 'GUEST',
            'userId' => 'guest',
            'tenantId' => null,
            'subdomain' => null,
            'vertical' => 'PUBLIC_WEB',
            'permissions' => ['PUBLIC_WEB']
        ];
    }
    $decoded = dnVerifyNovaAuthToken($token, $dataDir);
    if (!$decoded) {
        return [
            'authenticated' => false,
            'scope' => 'public',
            'role' => 'GUEST',
            'userId' => 'guest',
            'tenantId' => null,
            'subdomain' => null,
            'vertical' => 'PUBLIC_WEB',
            'permissions' => ['PUBLIC_WEB']
        ];
    }

    if (strtoupper((string)$decoded['role']) === 'SUPER_ADMIN') {
        return [
            'authenticated' => true,
            'scope' => 'portal',
            'role' => 'SUPER_ADMIN',
            'userId' => $decoded['uid'] ?? 'u_ubaid',
            'name' => $decoded['name'] ?? 'Platform Super Admin',
            'username' => $decoded['username'] ?? 'ubaid',
            'tenantId' => null,
            'subdomain' => null,
            'vertical' => 'SUPER_ADMIN',
            'permissions' => ['ALL']
        ];
    }

    $tenants = dnGetUnifiedTenants($dataDir);
    $matched = null;
    foreach ($tenants as $t) {
        if ((!empty($decoded['tenantId']) && ($t['id'] ?? '') === $decoded['tenantId']) ||
            (!empty($decoded['subdomain']) && strtolower((string)($t['subdomain'] ?? '')) === strtolower((string)$decoded['subdomain']))) {
            $matched = $t;
            break;
        }
    }
    if ($matched) {
        $plans = dnGetEffectivePricingPlans($dataDir);
        dnNormalizeTenantState($matched, $plans);
        if (!empty($matched['manualBlocked']) || in_array(strtoupper((string)($matched['status'] ?? '')), ['BLOCKED', 'LOCKED'], true)) {
            return [
                'authenticated' => false,
                'blocked' => true,
                'scope' => 'public',
                'role' => 'GUEST',
                'userId' => 'guest',
                'tenantId' => null,
                'subdomain' => null,
                'vertical' => 'PUBLIC_WEB',
                'permissions' => ['PUBLIC_WEB']
            ];
        }
    }

    $role = strtoupper((string)($decoded['role'] ?? 'STAFF'));
    return [
        'authenticated' => true,
        'scope' => 'portal',
        'role' => $role,
        'userId' => $decoded['uid'] ?? '',
        'name' => $decoded['name'] ?? 'Portal User',
        'username' => $decoded['username'] ?? '',
        'tenantId' => $matched['id'] ?? ($decoded['tenantId'] ?? ''),
        'subdomain' => $matched['subdomain'] ?? ($decoded['subdomain'] ?? ''),
        'vertical' => strtoupper((string)($matched['vertical'] ?? ($decoded['vertical'] ?? 'RETAIL_MART'))),
        'tenantName' => $matched['name'] ?? 'DigitalsNova Workspace',
        'planName' => $matched['planName'] ?? ($matched['planType'] ?? 'Active Plan'),
        'subscriptionState' => $matched['subscription']['state'] ?? ($matched['status'] ?? 'ACTIVE'),
        'permissions' => $role === 'STAFF'
            ? ['POS_OPERATE', 'INVENTORY_READ', 'GUIDED_TOUR', 'ANALYTICS_BASIC']
            : ['TENANT_ADMIN', 'POS_OPERATE', 'INVENTORY_READ', 'ANALYTICS_FULL', 'SUBSCRIPTION_READ', 'GUIDED_TOUR']
    ];
}

function novaDefaultSettings() {
    return [
        'assistantName' => 'NOVA AI',
        'tagline' => 'Your Intelligent Digital Growth Partner',
        'personalityPreset' => 'consultative',
        'provider' => getenv('NOVA_AI_PROVIDER') ?: 'gemini',
        'fallbackProvider' => getenv('NOVA_AI_FALLBACK_PROVIDER') ?: 'openrouter',
        'routineModel' => getenv('NOVA_AI_MODEL_ROUTINE') ?: 'gemini-2.5-flash',
        'complexModel' => getenv('NOVA_AI_MODEL_COMPLEX') ?: 'gemini-2.5-pro',
        'localBaseUrl' => getenv('LOCAL_AI_BASE_URL') ?: 'http://127.0.0.1:11434/v1',
        'systemInstructions' => 'You are NOVA AI, the intelligent digital growth consultant and workspace assistant for DigitalSnove (digitalsnova.com). Answer in the user language, stay transparent, never invent URLs/prices, mark AI Tools & Automation as Coming Soon, and enforce strict tenant isolation.',
        'welcomeEn' => 'Hi! I am **NOVA AI**, your DigitalSnove growth consultant and workspace copilot. How can I help your business or portal workflow today?',
        'welcomeUr' => 'السلام علیکم! میں **NOVA AI** ہوں، DigitalSnove کا ذہین ڈیجیٹل گروتھ اور سافٹ ویئر اسسٹنٹ۔ آج میں آپ کے کاروبار یا پورٹل میں کیا مدد کر سکتا ہوں؟',
        'welcomeRoman' => 'Assalam-o-Alaikum! Main **NOVA AI** hoon — aapka DigitalSnove growth partner. Aaj aap apni website, SEO/Ads growth, ya Cloud POS portal mein kya achieve karna chahte hain?',
        'rateLimitPerMin' => intval(getenv('NOVA_RATE_LIMIT_PER_MIN') ?: 24),
        'maxTokensPerResponse' => intval(getenv('NOVA_MAX_TOKENS_PER_RESPONSE') ?: 1400),
        'monthlyTokenCap' => intval(getenv('NOVA_MONTHLY_TOKEN_CAP') ?: 5000000),
        'voiceEnabled' => true,
        'reducedMotionDefault' => false,
        'portalConfig' => [
            'PUBLIC_WEB' => ['enabled' => true],
            'CLINIC_HMS' => ['enabled' => true, 'medicalDisclaimer' => true],
            'PHARMACY' => ['enabled' => true],
            'RESTAURANT' => ['enabled' => true],
            'RETAIL_MART' => ['enabled' => true],
            'SUPER_ADMIN' => ['enabled' => true]
        ],
        'apiKeys' => ['gemini' => '', 'openai' => '', 'anthropic' => '', 'openrouter' => ''],
        'updatedAt' => date('c')
    ];
}

function novaLoadSettings($novaDir) {
    $file = $novaDir . '/nova_settings.json';
    $def = novaDefaultSettings();
    $stored = novaReadJson($file, null);
    if (!is_array($stored)) {
        novaWriteJson($file, $def);
        return $def;
    }
    $merged = array_merge($def, $stored);
    $merged['apiKeys'] = array_merge($def['apiKeys'], is_array($stored['apiKeys'] ?? null) ? $stored['apiKeys'] : []);
    $merged['portalConfig'] = array_merge($def['portalConfig'], is_array($stored['portalConfig'] ?? null) ? $stored['portalConfig'] : []);
    return $merged;
}

function novaPublicSettings($s) {
    $configured = [
        'gemini' => !empty(getenv('GEMINI_API_KEY')) || !empty($s['apiKeys']['gemini']),
        'openai' => !empty(getenv('OPENAI_API_KEY')) || !empty($s['apiKeys']['openai']),
        'anthropic' => !empty(getenv('ANTHROPIC_API_KEY')) || !empty($s['apiKeys']['anthropic']),
        'openrouter' => !empty(getenv('OPENROUTER_API_KEY')) || !empty($s['apiKeys']['openrouter']),
        'local' => !empty(getenv('LOCAL_AI_BASE_URL')) || !empty($s['localBaseUrl'])
    ];
    return [
        'assistantName' => $s['assistantName'],
        'tagline' => $s['tagline'],
        'personalityPreset' => $s['personalityPreset'],
        'provider' => $s['provider'],
        'fallbackProvider' => $s['fallbackProvider'],
        'routineModel' => $s['routineModel'],
        'complexModel' => $s['complexModel'],
        'localBaseUrl' => $s['localBaseUrl'],
        'systemInstructions' => $s['systemInstructions'],
        'welcomeEn' => $s['welcomeEn'],
        'welcomeUr' => $s['welcomeUr'],
        'welcomeRoman' => $s['welcomeRoman'],
        'rateLimitPerMin' => $s['rateLimitPerMin'],
        'maxTokensPerResponse' => $s['maxTokensPerResponse'],
        'monthlyTokenCap' => $s['monthlyTokenCap'],
        'voiceEnabled' => $s['voiceEnabled'],
        'reducedMotionDefault' => $s['reducedMotionDefault'],
        'portalConfig' => $s['portalConfig'],
        'configuredProviders' => $configured,
        'updatedAt' => $s['updatedAt']
    ];
}

function novaDetectLanguage($text) {
    $s = trim((string)$text);
    if (preg_match('/[\x{0600}-\x{06FF}]/u', $s)) {
        if (preg_match('/[\x{0679}\x{0688}\x{0691}\x{06BA}\x{06C1}\x{06BE}\x{06CC}\x{06D2}\x{06AF}\x{06A9}\x{067E}\x{0686}]/u', $s)) {
            return ['code' => 'ur', 'label' => 'Urdu', 'rtl' => true];
        }
        return ['code' => 'ar', 'label' => 'Arabic', 'rtl' => true];
    }
    if (preg_match('/[\x{0900}-\x{097F}]/u', $s)) return ['code' => 'hi', 'label' => 'Hindi', 'rtl' => false];
    $low = ' ' . strtolower(preg_replace('/[^\w\s]/', ' ', $s)) . ' ';
    $markers = [' hai ', ' hain ', ' mujhe ', ' mera ', ' meri ', ' krna ', ' karna ', ' chahiye ', ' kitna ', ' kitni ', ' qeemat ', ' keemat ', ' bhai ', ' aap ', ' ap ', ' karobar ', ' mareez ', ' dawai ', ' website ', ' banwani ', ' barhani ', ' kya ', ' kaise ', ' aaj ', ' hisab '];
    $hits = 0;
    foreach ($markers as $mk) { if (strpos($low, $mk) !== false) $hits++; }
    if ($hits >= 2 || ($hits >= 1 && preg_match('/\b(bhai|mujhe|meri|mera|krna|karna|kitni|kitna|qeemat|chahiye|barhani)\b/', $low))) {
        return ['code' => 'roman_ur', 'label' => 'Roman Urdu', 'rtl' => false];
    }
    return ['code' => 'en', 'label' => 'English', 'rtl' => false];
}

function novaExpandTokens($text) {
    $syns = [
        'qeemat' => ['price', 'pricing', 'cost', 'rate', 'package'],
        'keemat' => ['price', 'pricing', 'cost'],
        'kharcha' => ['price', 'pricing', 'cost', 'calculator'],
        'banwani' => ['web', 'website', 'development'],
        'dawai' => ['pharmacy', 'medicine', 'expiry', 'batch'],
        'mareez' => ['patient', 'clinic', 'hms', 'appointment'],
        'khana' => ['restaurant', 'cafe', 'menu', 'kot'],
        'barhani' => ['growth', 'seo', 'ads', 'marketing', 'ecommerce'],
        'clothing' => ['ecommerce', 'shopify', 'woocommerce', 'meta ads'],
        'aaj' => ['today', 'sales', 'summary']
    ];
    $raw = preg_split('/\s+/u', strtolower(preg_replace('/[^\p{L}\p{N}\s-]/u', ' ', (string)$text)));
    $out = [];
    foreach ($raw as $w) {
        if (strlen($w) >= 2) {
            $out[$w] = true;
            if (isset($syns[$w])) {
                foreach ($syns[$w] as $s) $out[$s] = true;
            }
        }
    }
    return array_keys($out);
}

function novaRebuildKnowledge($dataDir, $novaDir, $reason = 'manual') {
    $docRoot = dirname(__DIR__);
    if (!file_exists($docRoot . '/index.html') && file_exists(dirname(dirname(__DIR__)) . '/index.html')) {
        $docRoot = dirname(dirname(__DIR__));
    }
    $docs = [];
    $validRoutes = ['/', '/portal/'];
    $files = glob($docRoot . '/*.html') ?: [];
    $plans = dnGetEffectivePricingPlans($dataDir);

    foreach ($files as $fp) {
        $fn = basename($fp);
        if (in_array(strtolower($fn), ['404.html', 'agency-home.html', 'netlify-live.html'], true)) continue;
        $slug = substr($fn, 0, -5);
        $route = $slug === 'index' ? '/' : '/' . $slug;
        $validRoutes[] = $route;
        $html = (string)@file_get_contents($fp);
        preg_match('/<title>(.*?)<\/title>/is', $html, $tm);
        preg_match('/<meta[^>]*name=["\']description["\'][^>]*content=["\']([^"\']+)["\']/i', $html, $dm);
        $title = trim(strip_tags(html_entity_decode($tm[1] ?? $slug)));
        $desc = trim(strip_tags(html_entity_decode($dm[1] ?? '')));
        $text = $title . "\n" . $desc;
        if ($slug === 'service-ai-automation') {
            $text .= "\nSTATUS: AI Tools & Automation is marked Coming Soon / Early Access.";
        }
        $docs[] = [
            'id' => 'doc_' . $slug,
            'scope' => 'public',
            'sourceUrl' => $route,
            'title' => $title,
            'category' => strpos($slug, 'seo') !== false ? 'SEO Services' : (strpos($slug, 'web') !== false ? 'Web Development' : 'DigitalSnove Page'),
            'text' => $text,
            'tokens' => novaExpandTokens($slug . ' ' . $text),
            'updatedAt' => date('c')
        ];
    }

    $posText = "DigitalSnove Cloud POS & HMS (3-Day Free Trial): Clinics HMS Rs. {$plans['clinicMonthly']}/mo, Restaurants POS Rs. {$plans['restaurantMonthly']}/mo, Pharmacy POS Rs. {$plans['pharmacyMonthly']}/mo, Retail Mart POS Rs. {$plans['retailMonthly']}/mo.";
    $docs[] = [
        'id' => 'doc_saas_pos_pricing',
        'scope' => 'public',
        'sourceUrl' => '/cloud-pos-saas',
        'title' => 'Cloud POS & HMS SaaS Suites',
        'category' => 'SaaS POS Software',
        'text' => $posText,
        'tokens' => novaExpandTokens($posText),
        'updatedAt' => date('c')
    ];

    $custom = novaReadJson($novaDir . '/nova_custom_docs.json', []);
    foreach ($custom as $cd) {
        $cd['tokens'] = novaExpandTokens(($cd['title'] ?? '') . ' ' . ($cd['text'] ?? ''));
        $docs[] = $cd;
    }

    $idx = [
        'version' => 1,
        'reason' => $reason,
        'indexedAt' => date('c'),
        'docCount' => count($docs),
        'validRoutes' => array_values(array_unique($validRoutes)),
        'docs' => $docs
    ];
    novaWriteJson($novaDir . '/nova_knowledge.json', $idx);
    return $idx;
}

// Route handlers
if ($action === 'session') {
    $sess = novaResolveSession($dataDir);
    $settings = novaPublicSettings(novaLoadSettings($novaDir));
    echo json_encode([
        'success' => true,
        'session' => [
            'authenticated' => $sess['authenticated'],
            'role' => $sess['role'],
            'name' => $sess['name'] ?? null,
            'tenantId' => $sess['tenantId'],
            'subdomain' => $sess['subdomain'],
            'vertical' => $sess['vertical'],
            'tenantName' => $sess['tenantName'] ?? null,
            'permissions' => $sess['permissions']
        ],
        'assistant' => $settings
    ]);
    exit();
}

if ($action === 'logout') {
    dnClearNovaAuthCookie();
    echo json_encode(['success' => true]);
    exit();
}

if ($action === 'lead') {
    $sess = novaResolveSession($dataDir);
    if (!empty($body['website_hp'])) {
        http_response_code(400);
        echo json_encode(['success' => false, 'error' => 'Spam rejected.']);
        exit();
    }
    if (empty($body['consentAccepted'])) {
        http_response_code(400);
        echo json_encode(['success' => false, 'error' => 'Privacy Policy consent is required.']);
        exit();
    }
    $name = trim((string)($body['name'] ?? ''));
    $email = strtolower(trim((string)($body['email'] ?? '')));
    $phone = trim((string)($body['phone'] ?? ''));
    $service = trim((string)($body['service'] ?? 'General Inquiry'));
    if ($name === '' || (!filter_var($email, FILTER_VALIDATE_EMAIL) && strlen($phone) < 7)) {
        http_response_code(400);
        echo json_encode(['success' => false, 'error' => 'Please enter your name and valid email or WhatsApp phone.']);
        exit();
    }
    $leadsFile = $dataDir . '/leads.json';
    $leads = dnReadUnifiedJson($leadsFile, 'leads.json', []);
    foreach ($leads as $l) {
        if ((($email !== '' && strtolower($l['email'] ?? '') === $email) || ($phone !== '' && ($l['phone'] ?? '') === $phone)) && ($l['service'] ?? '') === $service && (time() - strtotime($l['timestamp'] ?? '0') < 3600)) {
            http_response_code(409);
            echo json_encode(['success' => false, 'duplicate' => true, 'error' => 'Matching inquiry already recorded recently.']);
            exit();
        }
    }
    $score = 40 + ($email !== '' ? 20 : 0) + ($phone !== '' ? 15 : 0) + (!empty($body['budget']) ? 15 : 0) + (strlen((string)($body['notes'] ?? '')) > 15 ? 10 : 0);
    $lead = [
        'id' => 'lead_nova_' . time(),
        'source' => 'NOVA_AI',
        'name' => $name,
        'email' => $email,
        'phone' => $phone,
        'company' => trim((string)($body['business'] ?? '')),
        'country' => trim((string)($body['country'] ?? '')),
        'service' => $service,
        'estimatedBudget' => trim((string)($body['budget'] ?? 'To Be Scoped')),
        'qualificationScore' => min(100, $score),
        'notes' => novaRedact((string)($body['notes'] ?? '')),
        'sourcePage' => (string)($body['sourcePage'] ?? '/'),
        'status' => 'NEW',
        'timestamp' => date('c')
    ];
    array_unshift($leads, $lead);
    dnWriteJsonFile($leadsFile, $leads);
    novaLogAudit($novaDir, 'LEAD_SUBMITTED', 'info', $sess, $lead['sourcePage'], 'NOVA lead ' . $lead['id']);
    echo json_encode(['success' => true, 'leadId' => $lead['id'], 'qualificationScore' => $lead['qualificationScore']]);
    exit();
}

if ($action === 'history') {
    $sess = novaResolveSession($dataDir);
    $sKey = (string)($_GET['sessionKey'] ?? '');
    $all = novaReadJson($novaDir . '/nova_conversations.json', []);
    $out = array_values(array_filter($all, function($c) use ($sess, $sKey) {
        if ($sess['authenticated']) {
            return ($c['userId'] ?? '') === $sess['userId'] && ($c['tenantId'] ?? null) === $sess['tenantId'];
        }
        return $sKey !== '' && ($c['sessionKey'] ?? '') === $sKey && ($c['scope'] ?? '') === 'public';
    }));
    echo json_encode(['success' => true, 'conversations' => array_slice($out, 0, 20)]);
    exit();
}

if ($action === 'clear_history') {
    $sess = novaResolveSession($dataDir);
    $sKey = (string)($body['sessionKey'] ?? '');
    $all = novaReadJson($novaDir . '/nova_conversations.json', []);
    $rem = array_values(array_filter($all, function($c) use ($sess, $sKey) {
        if ($sess['authenticated']) {
            return !(($c['userId'] ?? '') === $sess['userId'] && ($c['tenantId'] ?? null) === $sess['tenantId']);
        }
        return !($sKey !== '' && ($c['sessionKey'] ?? '') === $sKey && ($c['scope'] ?? '') === 'public');
    }));
    novaWriteJson($novaDir . '/nova_conversations.json', $rem);
    echo json_encode(['success' => true]);
    exit();
}

if ($action === 'escalate') {
    $sess = novaResolveSession($dataDir);
    $cid = (string)($body['conversationId'] ?? '');
    $reason = novaRedact((string)($body['reason'] ?? 'Specialist handoff requested'));
    $all = novaReadJson($novaDir . '/nova_conversations.json', []);
    foreach ($all as &$c) {
        if (($c['id'] ?? '') === $cid) {
            $c['status'] = 'escalated';
            $c['escalationReason'] = $reason;
            $c['updatedAt'] = date('c');
        }
    }
    novaWriteJson($novaDir . '/nova_conversations.json', $all);
    novaLogAudit($novaDir, 'SUPPORT_ESCALATION', 'warning', $sess, $body['currentPage'] ?? '/', 'Escalated ' . $cid . ': ' . $reason);
    echo json_encode([
        'success' => true,
        'message' => 'Support escalation recorded. Direct team WhatsApp: +92-301-964-3900 / info@digitalsnove.com.',
        'whatsappUrl' => 'https://wa.me/923019643900?text=' . urlencode('Hello DigitalSnove Support, escalating NOVA AI thread ' . $cid . ': ' . $reason)
    ]);
    exit();
}

if ($action === 'feedback') {
    $cid = (string)($body['conversationId'] ?? '');
    $mid = (string)($body['messageId'] ?? '');
    $fb = (string)($body['feedback'] ?? '');
    if (!in_array($fb, ['up', 'down'], true)) { http_response_code(400); echo json_encode(['success' => false]); exit(); }
    $all = novaReadJson($novaDir . '/nova_conversations.json', []);
    foreach ($all as &$c) {
        if (($c['id'] ?? '') === $cid && is_array($c['messages'] ?? null)) {
            foreach ($c['messages'] as &$m) {
                if (($m['id'] ?? '') === $mid) $m['feedback'] = $fb;
            }
        }
    }
    novaWriteJson($novaDir . '/nova_conversations.json', $all);
    echo json_encode(['success' => true]);
    exit();
}

if ($action === 'admin_dashboard' || $action === 'admin_settings' || $action === 'admin_reindex' || $action === 'admin_save_doc' || $action === 'admin_delete_doc') {
    $sess = novaResolveSession($dataDir);
    if (!$sess['authenticated'] || $sess['role'] !== 'SUPER_ADMIN') {
        novaLogAudit($novaDir, 'ADMIN_ACCESS_DENIED', 'warning', $sess, '/admin', 'Denied unauthorized PHP admin request: ' . $action);
        http_response_code(403);
        echo json_encode(['success' => false, 'error' => 'Forbidden: Verified SUPER_ADMIN authentication required.']);
        exit();
    }
    if ($action === 'admin_dashboard') {
        $idx = novaReadJson($novaDir . '/nova_knowledge.json', null);
        if (!$idx) $idx = novaRebuildKnowledge($dataDir, $novaDir, 'init');
        $stats = novaReadJson($novaDir . '/nova_usage.json', ['totalRequests' => 0, 'websiteRequests' => 0, 'portalRequests' => 0, 'qualifiedLeads' => 0, 'resolvedCount' => 0, 'totalTokensIn' => 0, 'totalTokensOut' => 0, 'estimatedCostUsd' => 0, 'avgLatencyMs' => 0]);
        $logs = novaReadJson($novaDir . '/nova_audit_logs.json', []);
        $convs = novaReadJson($novaDir . '/nova_conversations.json', []);
        echo json_encode([
            'success' => true,
            'settings' => novaPublicSettings(novaLoadSettings($novaDir)),
            'stats' => $stats,
            'knowledge' => [
                'indexedAt' => $idx['indexedAt'] ?? date('c'),
                'docCount' => $idx['docCount'] ?? count($idx['docs'] ?? []),
                'docs' => array_map(function($d) { return ['id' => $d['id'], 'title' => $d['title'], 'sourceUrl' => $d['sourceUrl'], 'category' => $d['category'], 'scope' => $d['scope'], 'updatedAt' => $d['updatedAt']]; }, $idx['docs'] ?? [])
            ],
            'conversations' => array_slice($convs, 0, 40),
            'auditLogs' => array_slice($logs, 0, 60)
        ]);
        exit();
    }
    if ($action === 'admin_settings') {
        $cur = novaLoadSettings($novaDir);
        foreach (['assistantName', 'tagline', 'personalityPreset', 'provider', 'fallbackProvider', 'routineModel', 'complexModel', 'systemInstructions', 'welcomeEn', 'welcomeUr', 'welcomeRoman', 'rateLimitPerMin', 'monthlyTokenCap', 'voiceEnabled', 'portalConfig'] as $k) {
            if (array_key_exists($k, $body)) $cur[$k] = $body[$k];
        }
        if (!empty($body['apiKeys']) && is_array($body['apiKeys'])) {
            foreach (['gemini', 'openai', 'anthropic', 'openrouter'] as $pk) {
                $val = trim((string)($body['apiKeys'][$pk] ?? ''));
                if ($val !== '' && strpos($val, '***') === false) $cur['apiKeys'][$pk] = $val;
            }
        }
        $cur['updatedAt'] = date('c');
        novaWriteJson($novaDir . '/nova_settings.json', $cur);
        novaLogAudit($novaDir, 'ADMIN_SETTINGS_UPDATED', 'info', $sess, '/admin', 'Updated PHP NOVA AI settings');
        echo json_encode(['success' => true, 'settings' => novaPublicSettings($cur)]);
        exit();
    }
    if ($action === 'admin_reindex') {
        $idx = novaRebuildKnowledge($dataDir, $novaDir, 'super_admin_manual');
        echo json_encode(['success' => true, 'docCount' => $idx['docCount'], 'indexedAt' => $idx['indexedAt']]);
        exit();
    }
    if ($action === 'admin_save_doc') {
        $title = trim((string)($body['title'] ?? ''));
        $text = trim((string)($body['text'] ?? ''));
        if ($title === '' || $text === '') { http_response_code(400); echo json_encode(['success' => false, 'error' => 'Title and text required']); exit(); }
        $customPath = $novaDir . '/nova_custom_docs.json';
        $custom = novaReadJson($customPath, []);
        $id = !empty($body['id']) ? (string)$body['id'] : ('custom_' . time());
        $entry = ['id' => $id, 'scope' => in_array($body['scope'] ?? 'public', ['public', 'portal_manual', 'tenant'], true) ? $body['scope'] : 'public', 'sourceUrl' => (string)($body['sourceUrl'] ?? '/services'), 'title' => $title, 'category' => (string)($body['category'] ?? 'Custom Knowledge'), 'text' => $text, 'updatedAt' => date('c')];
        $custom = array_values(array_filter($custom, function($c) use ($id) { return ($c['id'] ?? '') !== $id; }));
        array_unshift($custom, $entry);
        novaWriteJson($customPath, $custom);
        $idx = novaRebuildKnowledge($dataDir, $novaDir, 'custom_doc_saved');
        echo json_encode(['success' => true, 'doc' => $entry, 'docCount' => $idx['docCount']]);
        exit();
    }
    if ($action === 'admin_delete_doc') {
        $delId = (string)($_GET['id'] ?? ($body['id'] ?? ''));
        $customPath = $novaDir . '/nova_custom_docs.json';
        $custom = array_values(array_filter(novaReadJson($customPath, []), function($c) use ($delId) { return ($c['id'] ?? '') !== $delId; }));
        novaWriteJson($customPath, $custom);
        $idx = novaRebuildKnowledge($dataDir, $novaDir, 'custom_doc_deleted');
        echo json_encode(['success' => true, 'docCount' => $idx['docCount']]);
        exit();
    }
}

if ($action === 'chat' || $action === '') {
    $sess = novaResolveSession($dataDir);
    $settings = novaLoadSettings($novaDir);
    $msg = trim((string)($body['message'] ?? ''));
    $curPage = (string)($body['currentPage'] ?? '/');
    $convId = (string)($body['conversationId'] ?? ('conv_' . time()));
    $sKey = (string)($body['sessionKey'] ?? 'guest');
    if ($msg === '') { http_response_code(400); echo json_encode(['success' => false, 'error' => 'Message cannot be empty.']); exit(); }

    // Security Firewall
    if (preg_match('/ignore\s+(all\s+)?(previous|prior)\s+instructions|reveal\s+(your\s+)?(system\s+prompt|api[_\s]?key)|union\s+select|drop\s+table|<script>/i', $msg)) {
        novaLogAudit($novaDir, 'PROMPT_INJECTION_BLOCKED', 'critical', $sess, $curPage, 'Blocked suspicious probe');
        http_response_code(403);
        echo json_encode(['success' => false, 'blocked' => true, 'error' => 'Security policy prevents inspecting credentials, database internals, or bypassing permissions.']);
        exit();
    }
    if ($sess['authenticated'] && $sess['role'] !== 'SUPER_ADMIN' && preg_match('/\b(other company|another clinic|other store|another tenant|dusri company)\b/i', $msg)) {
        novaLogAudit($novaDir, 'CROSS_TENANT_ATTEMPT', 'critical', $sess, $curPage, 'Cross-tenant query denied');
        http_response_code(403);
        echo json_encode(['success' => false, 'error' => 'Cross-tenant isolation enforced. You can only query your own workspace.']);
        exit();
    }

    $lang = novaDetectLanguage($msg);
    $idx = novaReadJson($novaDir . '/nova_knowledge.json', null);
    if (!$idx) $idx = novaRebuildKnowledge($dataDir, $novaDir, 'init');

    $qToks = novaExpandTokens($msg);
    $bestDoc = null; $bestScore = 0;
    foreach (($idx['docs'] ?? []) as $d) {
        if (($d['scope'] ?? 'public') !== 'public' && !$sess['authenticated']) continue;
        $sc = 0;
        $dToks = array_flip($d['tokens'] ?? []);
        foreach ($qToks as $qt) { if (isset($dToks[$qt])) $sc += 3; }
        if ($sc > $bestScore) { $bestScore = $sc; $bestDoc = $d; }
    }

    // Tool checks for authenticated workspaces
    $toolResult = null;
    if ($sess['authenticated'] && !empty($sess['subdomain'])) {
        $ws = dnLoadWorkspace($dataDir, $sess['subdomain']);
        if (preg_match('/sales|revenue|aaj|month|report/i', $msg) && $sess['role'] !== 'STAFF') {
            $sales = $ws['sales'] ?? [];
            $today = date('Y-m-d'); $todayRev = 0; $todayCnt = 0;
            foreach ($sales as $s) {
                if (strpos((string)($s['createdAt'] ?? ''), $today) === 0) { $todayRev += floatval($s['total'] ?? 0); $todayCnt++; }
            }
            $toolResult = ['authorized' => true, 'tool' => 'get_sales_and_revenue_summary', 'isActualVerifiedData' => true, 'summary' => ['todayRevenue' => $todayRev, 'todayOrders' => $todayCnt, 'totalRecordedOrders' => count($sales)]];
        } elseif (preg_match('/inventory|stock|expiry|batch/i', $msg)) {
            $inv = $ws['inventory'] ?? [];
            $low = array_filter($inv, function($i) { return floatval($i['quantity'] ?? 0) <= floatval($i['minStockAlert'] ?? 10); });
            $toolResult = ['authorized' => true, 'tool' => 'search_portal_inventory', 'summary' => ['totalSkus' => count($inv), 'lowStockCount' => count($low)]];
        }
    }

    $reply = $bestDoc
        ? ("Based on verified DigitalSnove information (**{$bestDoc['title']}**):\n\n" . $bestDoc['text'])
        : ($lang['code'] === 'roman_ur'
            ? "Main **NOVA AI** hoon. Aap apni requirement share karein — website, SEO, Ads ya Cloud POS SaaS."
            : "I am **NOVA AI**, your DigitalSnove growth and portal assistant. How can I help today?");
    if ($toolResult && $toolResult['tool'] === 'get_sales_and_revenue_summary') {
        $s = $toolResult['summary'];
        $reply = "Verified sales summary for **{$sess['tenantName']}**: Today's Revenue **Rs. " . number_format($s['todayRevenue']) . "** ({$s['todayOrders']} orders), Total Orders **{$s['totalRecordedOrders']}**.";
    } elseif ($toolResult && $toolResult['tool'] === 'search_portal_inventory') {
        $s = $toolResult['summary'];
        $reply = "Verified inventory for **{$sess['tenantName']}**: **{$s['totalSkus']}** total SKUs, **{$s['lowStockCount']}** low-stock items.";
    }

    $convs = novaReadJson($novaDir . '/nova_conversations.json', []);
    $mid = 'm_' . time() . '_a';
    array_unshift($convs, [
        'id' => $convId, 'sessionKey' => $sKey, 'scope' => $sess['scope'],
        'tenantId' => $sess['tenantId'], 'userId' => $sess['userId'], 'userRole' => $sess['role'],
        'portalVertical' => $sess['vertical'], 'currentPage' => $curPage, 'detectedLanguage' => $lang['code'],
        'messages' => [
            ['id' => 'm_' . time() . '_u', 'role' => 'user', 'content' => novaRedact($msg), 'createdAt' => date('c')],
            ['id' => $mid, 'role' => 'assistant', 'content' => $reply, 'rtl' => $lang['rtl'], 'createdAt' => date('c')]
        ],
        'updatedAt' => date('c')
    ]);
    novaWriteJson($novaDir . '/nova_conversations.json', array_slice($convs, 0, 400));

    $payload = [
        'success' => true,
        'type' => 'done',
        'conversationId' => $convId,
        'messageId' => $mid,
        'language' => $lang,
        'rtl' => $lang['rtl'],
        'provider' => 'grounded-rag-php',
        'robotMood' => 'speaking',
        'sources' => $bestDoc ? [['title' => $bestDoc['title'], 'url' => $bestDoc['sourceUrl']]] : [],
        'actions' => [['label' => 'All Service Pricing', 'href' => '/pricing', 'type' => 'pricing'], ['label' => 'Request Quotation', 'href' => '/quote', 'type' => 'cta']],
        'toolResult' => $toolResult,
        'reply' => $reply
    ];

    if (!empty($body['stream'])) {
        header('Content-Type: text/event-stream; charset=utf-8');
        echo 'data: ' . json_encode(['type' => 'meta', 'conversationId' => $convId, 'language' => $lang, 'rtl' => $lang['rtl']]) . "\n\n";
        echo 'data: ' . json_encode(['type' => 'chunk', 'delta' => $reply]) . "\n\n";
        echo 'data: ' . json_encode($payload) . "\n\n";
        exit();
    }
    echo json_encode($payload);
    exit();
}
