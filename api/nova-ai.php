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
        'systemInstructions' => implode("\n", [
            'You are NOVA AI, an intelligent, warm, human-like digital growth consultant and workspace assistant created for DigitalSnove (digitalsnova.com).',
            'Never impersonate a human: be transparent that you are an AI assistant if asked, while keeping a natural, conversational, peer-like consultant style.',
            'STRICT LANGUAGE & TONE MATCHING:',
            '- Automatically match the exact language, script, and conversational warmth/formality of the user (English, Roman Urdu, Urdu script, Arabic, Hindi, Punjabi, Spanish, French, Chinese, etc.).',
            '- If the user writes Roman Urdu mixed with English technical terms, respond in natural Roman Urdu with appropriate English technical terms. NEVER convert Roman Urdu into Urdu Nastaliq script unless requested.',
            '- Use concise conversational paragraphs like ChatGPT instead of rigid FAQ blocks or forced bullet lists unless helpful.',
            'CONVERSATION INTELLIGENCE & ANTI-ROBOTIC RULES:',
            '- Do NOT repeat greetings or ask questions already answered in conversation memory.',
            '- Answer casual small talk warmly and briefly without forcing a sales pitch or pricing links.',
            '- Ask 1-2 thoughtful clarifying questions only when requirements are genuinely incomplete.',
            '- Never fabricate URLs, prices, sales numbers, rankings, or guarantees. Mark AI Tools & Automation as Coming Soon / Early Access.'
        ]),
        'welcomeEn' => 'Hi! I am **NOVA AI**, an AI consultant here at DigitalSnove. Tell me what you are working on or trying to grow, and we will figure it out together.',
        'welcomeUr' => 'السلام علیکم! میں **NOVA AI** ہوں، DigitalSnove کا ذہین AI اسسٹنٹ۔ آپ اپنے کاروبار یا پورٹل کے بارے میں جو چاہیں پوچھ سکتے ہیں — میں آپ کی مکمل مدد کے لیے حاضر ہوں۔',
        'welcomeRoman' => 'Assalam-o-Alaikum! Main **NOVA AI** hoon, DigitalSnove ka AI assistant. Batayein aaj aap kis project, website, marketing growth, ya Cloud POS kaam par discuss karna chahte hain?',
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
        'local' => !empty(getenv('LOCAL_AI_BASE_URL')) || (!empty($s['localBaseUrl']) && $s['localBaseUrl'] !== 'http://127.0.0.1:11434/v1' && $s['provider'] === 'local')
    ];
    $liveKeys = ($configured['gemini'] ? 1 : 0) + ($configured['openai'] ? 1 : 0) + ($configured['anthropic'] ? 1 : 0) + ($configured['openrouter'] ? 1 : 0) + (($s['provider'] === 'local' && !empty($s['localBaseUrl'])) ? 1 : 0);
    $hasLiveLlm = $liveKeys > 0;
    return [
        'assistantName' => $s['assistantName'],
        'tagline' => $s['tagline'],
        'personalityPreset' => $s['personalityPreset'],
        'provider' => $s['provider'],
        'fallbackProvider' => $s['fallbackProvider'],
        'routineModel' => $s['routineModel'],
        'complexModel' => $s['complexModel'],
        'activeModel' => $hasLiveLlm ? $s['routineModel'] : 'limited-knowledge-fallback',
        'assistantMode' => $hasLiveLlm ? 'live_llm' : 'limited_knowledge_mode',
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
        'activeLiveKeyCount' => $liveKeys,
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
    if (preg_match('/[\x{0A00}-\x{0A7F}]/u', $s)) return ['code' => 'pa', 'label' => 'Punjabi', 'rtl' => false];
    if (preg_match('/[\x{0900}-\x{097F}]/u', $s)) return ['code' => 'hi', 'label' => 'Hindi', 'rtl' => false];
    if (preg_match('/[\x{4E00}-\x{9FFF}]/u', $s)) return ['code' => 'zh', 'label' => 'Chinese', 'rtl' => false];
    $low = ' ' . strtolower(preg_replace('/[^\w\s]/', ' ', $s)) . ' ';
    $markers = [' hai ', ' hain ', ' mujhe ', ' mera ', ' meri ', ' krna ', ' karna ', ' chahiye ', ' kitna ', ' kitni ', ' qeemat ', ' keemat ', ' bhai ', ' yaar ', ' haal ', ' aap ', ' ap ', ' karobar ', ' mareez ', ' dawai ', ' website ', ' banwani ', ' barhani ', ' kya ', ' kaise ', ' aaj ', ' hisab ', ' nahi ', ' lekin ', ' iska ', ' uska ', ' sasta ', ' batao ', ' batayein ', ' theek ', ' shukriya ', ' acha ', ' samajh ', ' masla ', ' kaam '];
    $hits = 0;
    foreach ($markers as $mk) { if (strpos($low, $mk) !== false) $hits++; }
    if ($hits >= 2 || ($hits >= 1 && preg_match('/\b(bhai|yaar|mujhe|meri|mera|krna|karna|kitni|kitna|qeemat|chahiye|barhani|haal|nahi|iska|sasta|batao)\b/', $low))) {
        return ['code' => 'roman_ur', 'label' => 'Roman Urdu', 'rtl' => false];
    }
    return ['code' => 'en', 'label' => 'English', 'rtl' => false];
}

function novaDetectToneStyle($text, $langCode) {
    $low = strtolower((string)$text);
    if (preg_match('/\b(bhai|yaar|bro|boss|scene|kya haal|salam|hi+|hello|hey)\b/', $low)) return 'casual';
    if ($langCode === 'roman_ur' && strlen($low) < 90 && strpos($low, 'aap') === false) return 'casual';
    return 'professional';
}

function novaIsPureGreeting($text) {
    $cleaned = trim(strtolower(preg_replace('/[!?.،؟,\s]+/u', ' ', (string)$text)));
    if ($cleaned === '' || strlen($cleaned) > 60) return false;
    return (bool)preg_match('/^(hi|hello|hey|assalam o alaikum|assalamualaikum|salam|aoa|bhai kya haal hai|kya haal hai|kaise ho|how are you|good morning|good evening|good afternoon|kia hal hai|kya scene hai)$/i', $cleaned);
}

function novaExtractAndUpdateMemory(&$conv, $message, $lang, $session) {
    if (!isset($conv['memory']) || !is_array($conv['memory'])) {
        $conv['memory'] = ['userName' => null, 'businessType' => null, 'hasWebsite' => null, 'orderChannel' => null, 'runningAds' => null, 'currentProblem' => null, 'budget' => null, 'discussedServices' => [], 'lastTopicSlug' => null, 'summary' => '', 'preferredLanguage' => 'en', 'toneStyle' => 'professional'];
    }
    $m = &$conv['memory'];
    $low = strtolower((string)$message);
    if ($session['authenticated'] && !empty($session['name'])) $m['userName'] = $session['name'];
    if (preg_match('/(?:my name is|i am|mera naam)\s+([a-z]{2,24})/i', $message, $nm) && !preg_match('/^(looking|running|a|an|working|trying)$/i', $nm[1])) $m['userName'] = $nm[1];

    $industries = [
        'clothing brand' => '/clothing|apparel|fashion|garment|kapray|boutique|brand/i',
        'healthcare' => '/healthcare|clinic|hospital|medical|doctor|dental|patient|mareez/i',
        'pharmacy' => '/pharmacy|medical store|chemist|dawai|medicine/i',
        'restaurant' => '/restaurant|cafe|food|bakery|kitchen|hotel|khana/i',
        'real estate' => '/real estate|property|builders|dealer/i',
        'ecommerce store' => '/ecommerce|e-commerce|online store|shopify|woocommerce|retail/i'
    ];
    foreach ($industries as $label => $re) { if (preg_match($re, $low)) $m['businessType'] = $label; }

    if (preg_match('/website (hai|bani hui|ready|already)|have a website|already have.*site/i', $low)) $m['hasWebsite'] = true;
    elseif (preg_match('/website nahi|no website|website banwani|need a website/i', $low)) $m['hasWebsite'] = false;

    if (preg_match('/whatsapp|instagram|fb|facebook|dm/i', $low)) $m['orderChannel'] = trim((preg_match('/whatsapp/i', $low) ? 'WhatsApp ' : '') . (preg_match('/instagram/i', $low) ? 'Instagram ' : '') . (preg_match('/fb|facebook/i', $low) ? 'Facebook' : ''));
    if (preg_match('/ads\s+chala|running ads|meta ads|google ads/i', $low)) $m['runningAds'] = true;
    elseif (preg_match('/ads nahi|not running ads|no ads/i', $low)) $m['runningAds'] = false;

    if (preg_match('/sales barhani|sales nahi|orders nahi|low sales|traffic|conversions|frookht|فروخت/i', $message)) $m['currentProblem'] = 'increase online sales & conversions';
    elseif (preg_match('/slow|speed|ranking|google mein/i', $low)) $m['currentProblem'] = 'SEO rankings & website performance';

    $svcMap = [
        ['slug' => '/service-seo', 're' => '/\bseo\b|ranking|google search/i'],
        ['slug' => '/service-web-development', 're' => '/website|web dev|landing page|corporate site/i'],
        ['slug' => '/service-ecommerce', 're' => '/ecommerce|shopify|woocommerce|online store|orders/i'],
        ['slug' => '/service-ppc', 're' => '/google ads|ppc|meta ads|paid ads/i'],
        ['slug' => '/cloud-pos-saas', 're' => '/\bpos\b|\bhms\b|clinic software|pharmacy software/i']
    ];
    foreach ($svcMap as $item) {
        if (preg_match($item['re'], $low)) {
            if (!in_array($item['slug'], $m['discussedServices'], true)) $m['discussedServices'][] = $item['slug'];
            $m['lastTopicSlug'] = $item['slug'];
        }
    }
    $m['preferredLanguage'] = $lang['code'];
    $m['toneStyle'] = novaDetectToneStyle($message, $lang['code']);
    if (!empty($conv['messages']) && count($conv['messages']) > 8) {
        $older = array_slice($conv['messages'], 0, -6);
        $bits = array_map(function($x) { return strtoupper(substr($x['role'], 0, 1)) . ': ' . trim(substr(preg_replace('/\s+/', ' ', (string)$x['content']), 0, 110)); }, array_slice($older, -4));
        $m['summary'] = implode(' | ', array_filter([$m['businessType'] ? 'Business: ' . $m['businessType'] : '', $m['hasWebsite'] === true ? 'Has website' : ($m['hasWebsite'] === false ? 'No website yet' : ''), $m['currentProblem'] ? 'Goal: ' . $m['currentProblem'] : '', implode(' // ', $bits)]));
    }
    return $m;
}

function novaResolveContextualQuery($message, $memory) {
    $q = (string)$message;
    $low = strtolower($q);
    if (preg_match('/\b(iska|uska|is ka|us ka|this|that|it|same|sasta|cheaper|affordable|lower plan|starter)\b/i', $low)) {
        if (!empty($memory['lastTopicSlug'])) $q .= ' ' . str_replace(['/', 'service-'], [' ', ''], $memory['lastTopicSlug']) . ' starter pricing package';
        if (!empty($memory['businessType'])) $q .= ' ' . $memory['businessType'];
    }
    return $q;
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
        foreach (['assistantName', 'tagline', 'personalityPreset', 'provider', 'fallbackProvider', 'routineModel', 'complexModel', 'localBaseUrl', 'systemInstructions', 'welcomeEn', 'welcomeUr', 'welcomeRoman', 'rateLimitPerMin', 'monthlyTokenCap', 'voiceEnabled', 'portalConfig'] as $k) {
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

function novaBuildActionCards($msg, $reply, $docs, $lang, $sess, $memory, $isPureGreeting) {
    if ($isPureGreeting) return [];
    $low = strtolower((string)$msg . ' ' . (string)$reply);
    $acts = [];
    if ($sess['authenticated'] && !empty($sess['vertical']) && $sess['vertical'] !== 'PUBLIC_WEB') {
        $vMap = [
            'CLINIC_HMS' => ['Appointments & Patients', '/portal/#clinic-queue'],
            'PHARMACY' => ['Expiry & Batch Stock', '/portal/#pharmacy-inventory'],
            'RESTAURANT' => ['Kitchen & Tables View', '/portal/#restaurant-kds'],
            'RETAIL_MART' => ['Retail Analytics', '/portal/#retail-analytics'],
            'SUPER_ADMIN' => ['NOVA Command Center', '/portal/#nova-super-admin']
        ];
        if (isset($vMap[$sess['vertical']])) {
            $acts[] = ['label' => $vMap[$sess['vertical']][0], 'href' => $vMap[$sess['vertical']][1], 'type' => 'portal'];
        }
        return array_slice($acts, 0, 2);
    }
    $askedPricing = preg_match('/price|pricing|cost|package|starter|sasta|qeemat|keemat|rate|budget|quote|estimate/i', $low);
    $askedWeb = preg_match('/website|web|portal|clinic|healthcare|landing|ecommerce|shopify|woocommerce/i', $low);
    $askedSeo = preg_match('/seo|ranking|google ads|ppc|meta ads|traffic/i', $low);
    $leadReady = preg_match('/quote|proposal|start|banwani|chahiye|contact|whatsapp|book/i', $low);

    if ($askedPricing) $acts[] = ['label' => $lang['code'] === 'roman_ur' ? 'Transparent Pricing Dekhein' : 'View Service Pricing', 'href' => '/pricing', 'type' => 'pricing'];
    if ($askedWeb && ($askedPricing || !empty($memory['businessType']))) $acts[] = ['label' => 'Project Cost Calculator', 'href' => '/service-web-development#calculator', 'type' => 'calculator'];
    if ($askedSeo && ($askedPricing || count($docs) > 0)) $acts[] = ['label' => 'SEO & Growth Services', 'href' => '/service-seo', 'type' => 'service'];
    if ($leadReady && count($acts) < 3) $acts[] = ['label' => 'Request Consultation', 'href' => '/quote', 'type' => 'cta'];

    $seen = []; $out = [];
    foreach ($acts as $a) {
        if (empty($seen[$a['href']])) { $seen[$a['href']] = true; $out[] = $a; }
    }
    return array_slice($out, 0, 3);
}

function novaBuildSuggestedQuestions($lang, $sess, $memory) {
    if ($sess['authenticated']) {
        return $lang['code'] === 'roman_ur'
            ? ['Aaj ki total sales aur orders batao', 'Low stock items check karein', 'Staff attendance summary dikhao']
            : ["Summarize today's sales revenue", 'Check low-stock or expiring items', 'Give me a quick workspace tour'];
    }
    if (!empty($memory['lastTopicSlug']) && $memory['lastTopicSlug'] === '/service-web-development') {
        return $lang['code'] === 'roman_ur'
            ? ['Iska koi sasta option hai?', 'Timeline aur deliverables kya honge?', 'Iske sath SEO kaise combine hoga?']
            : ['What is the most affordable starter option?', 'How long does launch take?', 'How does SEO integrate with this?'];
    }
    if (($memory['businessType'] ?? '') === 'clothing brand') {
        return ['Meta Ads + Website funnel kaise banega?', 'E-commerce website Starter vs Growth', 'Conversion rate barhane ke steps'];
    }
    if ($lang['code'] === 'ur') {
        return ['ویب سائٹ اور SEO کے سٹارٹر پیکجز بتائیں', 'آن لائن سیلز بڑھانے کا پلان بتائیں', 'Cloud POS کے 3 دن کے فری ٹرائل کی تفصیل'];
    }
    if ($lang['code'] === 'roman_ur') {
        return ['Meri website hai lekin orders nahi aa rahe', 'Web development ka starter rate kya hai?', 'Local SEO se Google calls kaise barhti hain?'];
    }
    return ['What do your starter packages include?', 'How can SEO & Ads grow qualified leads?', 'Tell me about Cloud POS & HMS'];
}

function novaResolveUpstreamKey($provider, $settings) {
    $envMap = ['gemini' => 'GEMINI_API_KEY', 'openai' => 'OPENAI_API_KEY', 'anthropic' => 'ANTHROPIC_API_KEY', 'openrouter' => 'OPENROUTER_API_KEY'];
    if ($provider === 'local') return 'local-no-key-required';
    $envName = $envMap[$provider] ?? '';
    $envVal = $envName ? trim((string)getenv($envName)) : '';
    if ($envVal !== '') return $envVal;
    return trim((string)($settings['apiKeys'][$provider] ?? ''));
}

function novaCallUpstreamLLM($promptMessages, $settings, $isComplex, $onDelta = null) {
    if (!function_exists('curl_init')) return null;
    $order = array_values(array_unique(array_filter([$settings['provider'] ?? 'gemini', $settings['fallbackProvider'] ?? 'openrouter'])));
    $systemMsgs = []; $chatMsgs = [];
    foreach ($promptMessages as $pm) {
        if (($pm['role'] ?? '') === 'system') $systemMsgs[] = $pm['content'];
        else $chatMsgs[] = $pm;
    }
    $systemPrompt = implode("\n\n", $systemMsgs);
    $maxTok = intval($settings['maxTokensPerResponse'] ?? 1400);

    foreach ($order as $prov) {
        $key = novaResolveUpstreamKey($prov, $settings);
        if ($prov === 'local') {
            $localUrl = trim((string)(getenv('LOCAL_AI_BASE_URL') ?: ($settings['localBaseUrl'] ?? '')));
            if ($localUrl === '' || ($settings['provider'] !== 'local' && !getenv('LOCAL_AI_BASE_URL'))) continue;
        } elseif ($key === '') continue;

        $model = $isComplex ? ($settings['complexModel'] ?? 'gemini-2.5-pro') : ($settings['routineModel'] ?? 'gemini-2.5-flash');
        if ($prov === 'openai' && strpos($model, 'gemini') !== false) $model = $isComplex ? 'gpt-4.1' : 'gpt-4.1-mini';
        if ($prov === 'anthropic' && strpos($model, 'claude') === false) $model = 'claude-3-7-sonnet-latest';
        if ($prov === 'openrouter' && strpos($model, '/') === false) $model = 'google/gemini-2.5-flash';

        if ($prov === 'gemini') {
            $contents = array_map(function($m) {
                return ['role' => $m['role'] === 'assistant' ? 'model' : 'user', 'parts' => [['text' => (string)$m['content']]]];
            }, $chatMsgs);
            $ep = "https://generativelanguage.googleapis.com/v1beta/models/" . urlencode($model) . ":generateContent?key=" . urlencode($key);
            $ch = curl_init($ep);
            curl_setopt_array($ch, [CURLOPT_POST => true, CURLOPT_RETURNTRANSFER => true, CURLOPT_TIMEOUT => 28, CURLOPT_HTTPHEADER => ['Content-Type: application/json'], CURLOPT_POSTFIELDS => json_encode(['systemInstruction' => ['parts' => [['text' => $systemPrompt]]], 'contents' => $contents, 'generationConfig' => ['temperature' => 0.45, 'maxOutputTokens' => $maxTok]])]);
            $raw = curl_exec($ch); $code = curl_getinfo($ch, CURLINFO_HTTP_CODE); curl_close($ch);
            if ($code >= 200 && $code < 300 && $raw) {
                $d = json_decode($raw, true);
                $txt = '';
                foreach (($d['candidates'][0]['content']['parts'] ?? []) as $p) { $txt .= (string)($p['text'] ?? ''); }
                if (trim($txt) !== '') { if ($onDelta) $onDelta($txt); return ['provider' => 'gemini', 'model' => $model, 'text' => trim($txt)]; }
            }
            continue;
        }

        if ($prov === 'anthropic') {
            $ch = curl_init('https://api.anthropic.com/v1/messages');
            curl_setopt_array($ch, [CURLOPT_POST => true, CURLOPT_RETURNTRANSFER => true, CURLOPT_TIMEOUT => 28, CURLOPT_HTTPHEADER => ['Content-Type: application/json', 'x-api-key: ' . $key, 'anthropic-version: 2023-06-01'], CURLOPT_POSTFIELDS => json_encode(['model' => $model, 'max_tokens' => $maxTok, 'system' => $systemPrompt, 'messages' => $chatMsgs])]);
            $raw = curl_exec($ch); $code = curl_getinfo($ch, CURLINFO_HTTP_CODE); curl_close($ch);
            if ($code >= 200 && $code < 300 && $raw) {
                $d = json_decode($raw, true);
                $txt = (string)($d['content'][0]['text'] ?? '');
                if (trim($txt) !== '') { if ($onDelta) $onDelta($txt); return ['provider' => 'anthropic', 'model' => $model, 'text' => trim($txt)]; }
            }
            continue;
        }

        // OpenAI / OpenRouter / Local (OpenAI-compatible SSE stream or JSON)
        $base = $prov === 'openrouter' ? 'https://openrouter.ai/api/v1/chat/completions' : ($prov === 'local' ? rtrim((string)(getenv('LOCAL_AI_BASE_URL') ?: $settings['localBaseUrl']), '/') . '/chat/completions' : 'https://api.openai.com/v1/chat/completions');
        $headers = ['Content-Type: application/json'];
        if ($prov !== 'local') $headers[] = 'Authorization: Bearer ' . $key;
        $ch = curl_init($base);
        curl_setopt_array($ch, [CURLOPT_POST => true, CURLOPT_RETURNTRANSFER => true, CURLOPT_TIMEOUT => 28, CURLOPT_HTTPHEADER => $headers, CURLOPT_POSTFIELDS => json_encode(['model' => $model, 'messages' => $promptMessages, 'temperature' => 0.45, 'max_tokens' => $maxTok, 'stream' => false])]);
        $raw = curl_exec($ch); $code = curl_getinfo($ch, CURLINFO_HTTP_CODE); curl_close($ch);
        if ($code >= 200 && $code < 300 && $raw) {
            $d = json_decode($raw, true);
            $txt = (string)($d['choices'][0]['message']['content'] ?? '');
            if (trim($txt) !== '') { if ($onDelta) $onDelta($txt); return ['provider' => $prov, 'model' => $model, 'text' => trim($txt)]; }
        }
    }
    return null;
}

function novaLimitedKnowledgeReply($msg, $lang, $docs, $toolResult, $sess, $memory) {
    $lc = $lang['code'];
    $low = strtolower((string)$msg);
    $isGreeting = novaIsPureGreeting($msg);

    if ($toolResult && ($toolResult['tool'] ?? '') === 'get_sales_and_revenue_summary') {
        $s = $toolResult['summary'];
        if ($lc === 'roman_ur') return "Aaj ki verified sales summary (**{$sess['tenantName']}**) — revenue **Rs. " . number_format($s['todayRevenue']) . "** aur total **{$s['todayOrders']} orders** record hue hain (overall {$s['totalRecordedOrders']} orders system mein hain). Agar aap item-wise breakdown chahte hain to bata dein!";
        if ($lc === 'ur') return "**{$sess['tenantName']}** کی آج کی تصدیق شدہ سیلز **Rs. " . number_format($s['todayRevenue']) . "** ہے ({$s['todayOrders']} آرڈرز، کل {$s['totalRecordedOrders']} آرڈرز)۔ اگر آپ مزید تفصیل چاہتے ہیں تو بتائیں۔";
        return "Here is today's verified sales summary for **{$sess['tenantName']}**: **Rs. " . number_format($s['todayRevenue']) . "** across **{$s['todayOrders']}** orders ({$s['totalRecordedOrders']} total recorded orders).";
    }
    if ($toolResult && ($toolResult['tool'] ?? '') === 'search_portal_inventory') {
        $s = $toolResult['summary'];
        if ($lc === 'roman_ur') return "**{$sess['tenantName']}** ki verified inventory mein **{$s['totalSkus']} SKUs** hain jin mein **{$s['lowStockCount']}** low-stock alerts par hain.";
        return "Verified inventory for **{$sess['tenantName']}**: **{$s['totalSkus']}** total SKUs, with **{$s['lowStockCount']}** items flagged as low-stock.";
    }

    if ($isGreeting) {
        if ($lc === 'roman_ur') return "Main bilkul theek hoon bhai! Main **NOVA AI** hoon (DigitalSnove AI assistant). Aap sunayein, aaj website, SEO/Ads growth, ya apne business ke liye kis cheez par baat karni hai?";
        if ($lc === 'ur') return "وعلیکم السلام! میں بالکل ٹھیک ہوں، شکریہ۔ میں **NOVA AI** ہوں — بتائیں آج میں آپ کے کاروبار، ویب سائٹ یا سافٹ ویئر میں کیا مدد کر سکتا ہوں؟";
        return "Doing great, thanks for asking! I am **NOVA AI**, your DigitalSnove AI assistant. What are you working on today?";
    }

    if (preg_match('/kaun ho|who are you|are you human|insan ho|bot ho/i', $low)) {
        if ($lc === 'roman_ur') return "Main **NOVA AI** hoon — DigitalSnove ka AI assistant (human nahi, AI hoon). Main websites, SEO/Ads growth, aur Cloud POS portals mein aapki madad karta hoon.";
        return "I am **NOVA AI**, DigitalSnove's artificial intelligence assistant (not a human) designed to help with web development, SEO, digital marketing, and Cloud POS/HMS portals.";
    }

    // Multi-turn sales/brand troubleshooting without repeating answered questions
    if (($memory['businessType'] ?? '') === 'clothing brand' && $memory['hasWebsite'] === true && preg_match('/orders nahi|sales nahi|conversions/i', $low)) {
        return "Got it — clothing brand ki website already live hai lekin orders convert nahi ho rahe. Aksar iski 3 main wajah hoti hain: product pages/checkout flow par trust ya speed ka masla, ya Meta/Google Ads ki targeting sahi buyers tak nahi ja rahi. Aap abhi ads chala rahe hain ya mostly Instagram/WhatsApp se traffic aa raha hai?";
    }
    if (preg_match('/clothing brand|garment|boutique|apparel/i', $low)) {
        return "Nice! Clothing brand online grow karne ke liye sabse zaroori cheez hoti hai high-converting storefront aur targeted Meta/TikTok + Search campaigns. Kya aapki website already bani hui hai ya abhi sirf Instagram/WhatsApp par orders le rahe hain?";
    }
    if (preg_match('/sales barhani|grow.*sales|business.*sales|frookht|فروخت/i', $msg)) {
        if ($lc === 'ur') return "جی ضرور! کاروبار کی آن لائن فروخت بڑھانے کے لیے آپ مجھے تھوڑا سا یہ بتا دیں کہ آپ کا کاروبار کس نوعیت کا ہے (مثلاً کپڑے، کلینک، ریسٹورنٹ یا سروسز) اور کیا آپ کی ویب سائٹ پہلے سے موجود ہے؟ پھر میں آپ کو بالکل مناسب حکمتِ عملی بتا سکوں گا۔";
        if ($lc === 'roman_ur') return "Bilkul bhai, sales barhane ke liye hum step-by-step plan bana sakte hain! Pehle ye bata dein ke aapka business kis niche ka hai (e.g. clothing, clinic, restaurant, services) aur kya aapki website ya online store already bana hua hai?";
        return "I would be glad to help increase your sales! Could you share what industry your business is in and whether you already have a website or online store?";
    }
    if (preg_match('/\b(sasta|cheaper|affordable|lower|kam budget)\b/i', $low) && !empty($memory['lastTopicSlug'])) {
        if ($memory['lastTopicSlug'] === '/service-web-development') {
            return "Ji bilkul — agar full website ki jagah kam budget mein start lena ho to **Landing Page Development** \$249 (Starter) aur **WordPress & CMS** \$399 (Starter) se start hota hai, jabke custom Corporate/Web Development **\$499** (5 pages) se shuru hoti hai. Kaunsa scope aapke kaam ke qareeb hai?";
        }
        if ($memory['lastTopicSlug'] === '/service-seo') {
            return "Ji bilkul — Complete SEO (\$399/mo) ki jagah focused **On-Page SEO** ya **Local SEO** **\$249** Starter se start kar sakte hain. Aapko local Google Maps calls chahiye ya poori website rank karwani hai?";
        }
    }
    if (preg_match('/healthcare|clinic|hospital|medical/i', $low) && preg_match('/website|web|portal|banwani/i', $low)) {
        if ($lc === 'roman_ur') return "Healthcare ya clinic ke liye website mein clean mobile UX, doctor/service profiles, aur easy WhatsApp/appointment booking sabse zaroori hoti hai. DigitalSnove mein **Corporate Website Starter \$499** aur **Landing Page \$249** se start hoti hai — aur agar clinics ka queue/billing bhi manage karna ho to hamara **Clinics HMS** **3-day free trial** ke sath available hai.";
        return "For a healthcare business, clear service pages, mobile speed, doctor credibility, and simple appointment booking matter most. We build healthcare websites starting from **\$499** for Corporate Websites (or **\$249** for a focused Landing Page), and we can also connect our **Clinics HMS** portal if you need patient scheduling and billing. Are you looking for an informational site with appointment requests, or full patient management?";
    }

    $note = $lc === 'roman_ur'
        ? "\n\n*(Note: Abhi system **Limited Knowledge Mode** par chal raha hai kyunki Super Admin mein live LLM API key active nahi hai — main verified DigitalSnove knowledge se jawab de raha hoon.)*"
        : "\n\n*(Note: Running in **Limited Knowledge Mode** because no live LLM API key is configured in Super Admin yet — responses use verified DigitalSnove knowledge.)*";

    if (!empty($docs)) {
        $d = $docs[0];
        if ($lc === 'roman_ur') return "Aapki baat samajh aa gayi (**{$d['title']}**): " . $d['text'] . "\n\nAap apni exact requirement ya goal bata dein to main usi hisaab se guide kar doon." . $note;
        if ($lc === 'ur') return "جی، **{$d['title']}** سے متعلق تصدیق شدہ معلومات یہ ہیں:\n" . $d['text'] . $note;
        return "Here is what I can share on **{$d['title']}**:\n" . $d['text'] . "\n\nTell me a bit more about your goal so I can tailor this for you." . $note;
    }

    if ($lc === 'ur') return "جی ضرور، میں مدد کے لیے موجود ہوں۔ آپ تھوڑی سی مزید وضاحت کر دیں کہ آپ ویب سائٹ، SEO، اشتہارات یا Cloud POS میں سے کس پر کام کرنا چاہتے ہیں؟" . $note;
    if ($lc === 'roman_ur') return "Bilkul, main aapki baat samajh raha hoon. Aap apni exact need thori detail mein bata dein — website, SEO/Ads growth, ya Cloud POS — main seedha practical hal bata dunga." . $note;
    return "Got it — tell me a little more about what you are trying to build or solve so I can give you specific, practical guidance." . $note;
}

if ($action === 'chat' || $action === '') {
    $sess = novaResolveSession($dataDir);
    $settings = novaLoadSettings($novaDir);
    $msg = trim((string)($body['message'] ?? ''));
    $curPage = (string)($body['currentPage'] ?? '/');
    $convId = (string)($body['conversationId'] ?? ('conv_' . time()));
    $sKey = (string)($body['sessionKey'] ?? 'guest');
    if ($msg === '') { http_response_code(400); echo json_encode(['success' => false, 'error' => 'Message cannot be empty.']); exit(); }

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

    $convs = novaReadJson($novaDir . '/nova_conversations.json', []);
    $existingIdx = -1;
    foreach ($convs as $ci => $c) {
        if (($c['id'] ?? '') === $convId && ($c['scope'] ?? '') === $sess['scope']) {
            if ($sess['authenticated'] && ($c['userId'] ?? '') === $sess['userId'] && ($c['tenantId'] ?? null) === $sess['tenantId']) { $existingIdx = $ci; break; }
            if (!$sess['authenticated'] && ($c['sessionKey'] ?? '') === $sKey) { $existingIdx = $ci; break; }
        }
    }
    $conv = $existingIdx >= 0 ? $convs[$existingIdx] : [
        'id' => $convId, 'sessionKey' => $sKey, 'scope' => $sess['scope'],
        'tenantId' => $sess['tenantId'], 'userId' => $sess['userId'], 'userRole' => $sess['role'],
        'portalVertical' => $sess['vertical'], 'currentPage' => $curPage, 'messages' => [], 'memory' => null
    ];

    $lang = novaDetectLanguage($msg);
    $memory = novaExtractAndUpdateMemory($conv, $msg, $lang, $sess);
    $isGreeting = novaIsPureGreeting($msg);

    $idx = novaReadJson($novaDir . '/nova_knowledge.json', null);
    if (!$idx) $idx = novaRebuildKnowledge($dataDir, $novaDir, 'init');

    $ragQuery = novaResolveContextualQuery($msg, $memory);
    $qToks = novaExpandTokens($ragQuery);
    $scoredDocs = [];
    foreach (($idx['docs'] ?? []) as $d) {
        if (($d['scope'] ?? 'public') !== 'public' && !$sess['authenticated']) continue;
        $sc = 0; $dToks = array_flip($d['tokens'] ?? []);
        foreach ($qToks as $qt) { if (isset($dToks[$qt])) $sc += 3; }
        if ($sc > 0) $scoredDocs[] = ['doc' => $d, 'score' => $sc];
    }
    usort($scoredDocs, function($a, $b) { return $b['score'] <=> $a['score']; });
    $topDocs = array_map(function($x) { return $x['doc']; }, array_slice($scoredDocs, 0, 3));

    $toolResult = null;
    if ($sess['authenticated'] && !empty($sess['subdomain'])) {
        $ws = dnLoadWorkspace($dataDir, $sess['subdomain']);
        if (preg_match('/sales|revenue|aaj|month|report/i', $msg) && $sess['role'] !== 'STAFF') {
            $sales = $ws['sales'] ?? []; $today = date('Y-m-d'); $todayRev = 0; $todayCnt = 0;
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

    $ctxStr = '';
    foreach ($topDocs as $td) { $ctxStr .= "- [{$td['title']}]({$td['sourceUrl']}): " . str_replace("\n", ' ', $td['text']) . "\n"; }
    $memJson = json_encode(['businessType' => $memory['businessType'], 'hasWebsite' => $memory['hasWebsite'], 'orderChannel' => $memory['orderChannel'], 'currentProblem' => $memory['currentProblem'], 'lastTopicSlug' => $memory['lastTopicSlug'], 'summary' => $memory['summary']]);
    $systemPrompt = $settings['systemInstructions'] . "\nCurrent Language: {$lang['label']} ({$lang['code']}), Tone: {$memory['toneStyle']}\n<conversation_memory>{$memJson}</conversation_memory>\n<retrieved_context>{$ctxStr}</retrieved_context>";
    if ($toolResult) $systemPrompt .= "\n<authorized_workspace_data>" . json_encode($toolResult) . "</authorized_workspace_data>";

    $recentTurns = array_map(function($m) { return ['role' => $m['role'], 'content' => (string)$m['content']]; }, array_slice($conv['messages'] ?? [], -8));
    $promptMessages = array_merge([['role' => 'system', 'content' => $systemPrompt]], $recentTurns, [['role' => 'user', 'content' => $msg]]);

    $isComplex = strlen($msg) > 180 || count($recentTurns) >= 6;
    $llmRes = novaCallUpstreamLLM($promptMessages, $settings, $isComplex);
    $assistantMode = $llmRes ? 'live_llm' : 'limited_knowledge_mode';
    $reply = $llmRes ? $llmRes['text'] : novaLimitedKnowledgeReply($msg, $lang, $topDocs, $toolResult, $sess, $memory);
    $providerUsed = $llmRes ? $llmRes['provider'] : 'limited-knowledge-php';
    $modelUsed = $llmRes ? $llmRes['model'] : 'limited-knowledge-fallback';

    $mid = 'm_' . time() . '_a';
    $conv['currentPage'] = $curPage;
    $conv['detectedLanguage'] = $lang['code'];
    $conv['messages'][] = ['id' => 'm_' . time() . '_u', 'role' => 'user', 'content' => novaRedact($msg), 'createdAt' => date('c')];
    $conv['messages'][] = ['id' => $mid, 'role' => 'assistant', 'content' => $reply, 'rtl' => $lang['rtl'], 'createdAt' => date('c')];
    $conv['messages'] = array_slice($conv['messages'], -24);
    $conv['updatedAt'] = date('c');

    if ($existingIdx >= 0) array_splice($convs, $existingIdx, 1);
    array_unshift($convs, $conv);
    novaWriteJson($novaDir . '/nova_conversations.json', array_slice($convs, 0, 400));

    $actions = novaBuildActionCards($msg, $reply, $topDocs, $lang, $sess, $memory, $isGreeting);
    $suggestions = novaBuildSuggestedQuestions($lang, $sess, $memory);
    $leadIntent = !$sess['authenticated'] && !$isGreeting && (bool)preg_match('/\b(quote|proposal|contact|whatsapp|email me|hire|banwani|start my)\b/i', $msg);

    $payload = [
        'success' => true, 'type' => 'done', 'conversationId' => $convId, 'messageId' => $mid,
        'language' => $lang, 'rtl' => $lang['rtl'], 'assistantMode' => $assistantMode,
        'provider' => $providerUsed, 'model' => $modelUsed, 'robotMood' => 'speaking',
        'sources' => array_map(function($d) { return ['title' => $d['title'], 'url' => $d['sourceUrl']]; }, $topDocs),
        'actions' => $actions, 'toolResult' => $toolResult, 'leadIntentDetected' => $leadIntent,
        'memorySnapshot' => ['businessType' => $memory['businessType'], 'hasWebsite' => $memory['hasWebsite'], 'preferredLanguage' => $memory['preferredLanguage'], 'toneStyle' => $memory['toneStyle']],
        'suggestedQuestions' => $suggestions, 'reply' => $reply
    ];

    if (!empty($body['stream'])) {
        header('Content-Type: text/event-stream; charset=utf-8');
        echo 'data: ' . json_encode(['type' => 'meta', 'conversationId' => $convId, 'language' => $lang, 'rtl' => $lang['rtl'], 'assistantMode' => $assistantMode]) . "\n\n";
        foreach (preg_split('/(\s+)/u', $reply, -1, PREG_SPLIT_DELIM_CAPTURE) as $piece) {
            if ($piece !== '') echo 'data: ' . json_encode(['type' => 'chunk', 'delta' => $piece]) . "\n\n";
        }
        echo 'data: ' . json_encode($payload) . "\n\n";
        exit();
    }
    echo json_encode($payload);
    exit();
}
