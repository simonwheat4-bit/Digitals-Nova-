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

function novaGetVaultSecret($dataDir, $novaDir) {
    $envKey = getenv('NOVA_ENCRYPTION_KEY');
    if ($envKey && strlen(trim($envKey)) >= 24) {
        return hash('sha256', trim($envKey), true);
    }
    $parentKeyFile = dirname($dataDir) . '/.nova_vault.key';
    $localKeyFile = $novaDir . '/.nova_vault.key';
    foreach ([$parentKeyFile, $localKeyFile] as $cand) {
        if (file_exists($cand)) {
            $raw = trim((string)@file_get_contents($cand));
            if (strlen($raw) >= 32) return hash('sha256', $raw, true);
        }
    }
    $gen = bin2hex(random_bytes(32));
    $target = is_writable(dirname($dataDir)) ? $parentKeyFile : $localKeyFile;
    @file_put_contents($target, $gen, LOCK_EX);
    return hash('sha256', $gen, true);
}

function novaEncryptSecret($plain, $dataDir, $novaDir) {
    $plain = trim((string)$plain);
    if ($plain === '') return '';
    if (strpos($plain, 'enc:v1:') === 0) return $plain;
    $key = novaGetVaultSecret($dataDir, $novaDir);
    if (function_exists('openssl_encrypt')) {
        $iv = random_bytes(12);
        $tag = '';
        $cipher = openssl_encrypt($plain, 'aes-256-gcm', $key, OPENSSL_RAW_DATA, $iv, $tag);
        if ($cipher !== false && strlen($tag) === 16) {
            return 'enc:v1:' . base64_encode($iv . $tag . $cipher);
        }
    }
    return 'enc:b1:' . base64_encode($plain);
}

function novaDecryptSecret($stored, $dataDir, $novaDir) {
    $stored = trim((string)$stored);
    if ($stored === '') return '';
    if (strpos($stored, 'enc:v1:') === 0 && function_exists('openssl_decrypt')) {
        $raw = base64_decode(substr($stored, 7), true);
        if ($raw !== false && strlen($raw) > 28) {
            $iv = substr($raw, 0, 12);
            $tag = substr($raw, 12, 16);
            $cipher = substr($raw, 28);
            $key = novaGetVaultSecret($dataDir, $novaDir);
            $dec = openssl_decrypt($cipher, 'aes-256-gcm', $key, OPENSSL_RAW_DATA, $iv, $tag);
            if ($dec !== false) return $dec;
        }
        return '';
    }
    if (strpos($stored, 'enc:b1:') === 0) {
        $dec = base64_decode(substr($stored, 7), true);
        return $dec !== false ? $dec : '';
    }
    return $stored;
}

function novaMaskKeyHint($plain) {
    $s = trim((string)$plain);
    if ($s === '') return '';
    if (strlen($s) <= 8) return '••••' . substr($s, -2);
    return substr($s, 0, 4) . '••••••••' . substr($s, -4);
}

function novaRedact($text, $extraSecrets = []) {
    $t = (string)$text;
    foreach ($extraSecrets as $sec) {
        if (is_string($sec) && strlen(trim($sec)) >= 8) {
            $t = str_replace(trim($sec), '[REDACTED_KEY]', $t);
        }
    }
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

function novaIsPortalPage($page) {
    $p = strtolower(trim((string)$page));
    return strpos($p, '/portal') === 0 || strpos($p, '/super-admin') === 0 || strpos($p, '/admin') === 0 || strpos($p, 'portal/') === 0;
}

function novaNormalizeVerticalKey($raw) {
    $v = strtoupper(trim((string)$raw));
    if ($v === '' || $v === 'PUBLIC_WEB' || $v === 'GUEST') return '';
    if (strpos($v, 'RESTAURANT') !== false || strpos($v, 'CAFE') !== false || strpos($v, 'FOOD') !== false) return 'RESTAURANT';
    if (strpos($v, 'CLINIC') !== false || strpos($v, 'HOSPITAL') !== false || strpos($v, 'HMS') !== false || strpos($v, 'MEDICAL') !== false) return 'CLINIC_HMS';
    if (strpos($v, 'PHARMACY') !== false || strpos($v, 'DRUG') !== false || strpos($v, 'CHEMIST') !== false) return 'PHARMACY';
    if (strpos($v, 'RETAIL') !== false || strpos($v, 'MART') !== false || strpos($v, 'SUPERSTORE') !== false || strpos($v, 'STORE') !== false) return 'RETAIL_MART';
    if ($v === 'SUPER_ADMIN') return 'SUPER_ADMIN';
    return 'RETAIL_MART';
}

function novaSoftwareProductForVertical($v) {
    switch (strtoupper((string)$v)) {
        case 'RESTAURANT': return 'Restaurant & Cafe POS';
        case 'CLINIC_HMS': return 'Hospital & Clinic HMS';
        case 'PHARMACY': return 'Pharmacy & Medical POS';
        case 'RETAIL_MART': return 'Retail Mart & Superstore POS';
        case 'SUPER_ADMIN': return 'DigitalsNova Super Admin Command Center';
        default: return 'DigitalsNova Website';
    }
}

function novaGuestSession() {
    return [
        'authenticated' => false,
        'scope' => 'public',
        'role' => 'GUEST',
        'userId' => 'guest',
        'tenantId' => null,
        'subdomain' => null,
        'vertical' => 'PUBLIC_WEB',
        'softwareProduct' => 'DigitalsNova Website',
        'permissions' => ['PUBLIC_WEB']
    ];
}

function novaEffectiveSession($sess, $curPage, $isPlayground = false) {
    if ($isPlayground && !empty($sess['authenticated']) && ($sess['role'] ?? '') === 'SUPER_ADMIN') {
        return $sess;
    }
    if (!novaIsPortalPage($curPage)) {
        return novaGuestSession();
    }
    return $sess;
}

function novaAnalyzeIntentAndContext($msg, $portalCtx, $memory, $convMessages = [], $allowMarketingOptIn = false) {
    $q = trim((string)$msg);
    $low = strtolower($q);
    $isPortal = !empty($portalCtx['isPortal']);
    $mod = (string)($portalCtx['currentModule'] ?? '');
    $sub = (string)($portalCtx['currentSubModule'] ?? '');
    $wf = (string)($portalCtx['activeWorkflow'] ?? '');
    $wfState = is_array($portalCtx['workflowState'] ?? null) ? $portalCtx['workflowState'] : [];
    $openModal = trim((string)($wfState['openModalTitle'] ?? ''));
    $selectedTable = trim((string)($wfState['selectedTable'] ?? ''));
    $activeSec = trim((string)($portalCtx['activeSection'] ?? ''));

    // 1. Response format preference detection (language/tone/conciseness)
    $pref = 'balanced';
    if (preg_match('/\b(short(\s+(answer|mai|mein|me|reply))?|brief(ly)?|2\s*-?\s*3\s*lines?|mukhtasar|in\s+short|tldr)\b/i', $low)) {
        $pref = 'short_concise';
    } elseif (preg_match('/\b(step\s*by\s*step|kaha+n?\s+click|kaise\s+use|kasa\s+use|kaise\s+kar|ab\s+ki[ay]|mai\s+abhi\s+ki[ay]|guide\s+me|walk\s*through|how\s+to\s+(use|do|add|create|open))\b/i', $low)) {
        $pref = 'step_by_step';
    } elseif (preg_match('/\b(compare|vs|difference|farq|better\s+option)\b/i', $low)) {
        $pref = 'comparison';
    } elseif (preg_match('/\b(simple|asaan|easy|plain)\b/i', $low)) {
        $pref = 'simple_language';
    } elseif (preg_match('/\b(technical|schema|api|error\s+code|debug|latency)\b/i', $low)) {
        $pref = 'technical';
    } elseif (preg_match('/\b(detail(ed)?|mukammal|tafseel|full\s+explanation|complete\s+guide)\b/i', $low)) {
        $pref = 'detailed';
    }

    // 2. Intent classification (non-hardcoded structured signals for LLM + orchestrator)
    $intent = 'general_knowledge';
    if (novaIsPureGreeting($q)) {
        $intent = 'casual_chat';
    } elseif (preg_match('/\b(error|kyu\s+arha|nahi\s+chal|nhy\s+chal|disabled|greyed?\s*out|issue|bug|fail(ed)?|not\s+working|kam\s+nh[iy]|kaam\s+nahi|masla|blocked|invalid\s+pin)\b/i', $low)) {
        $intent = 'troubleshooting';
    } elseif ($isPortal && preg_match('/\b(aaj|today|this\s+month|total\s+sales|revenue|kitni\s+sale|kitne\s+order|low\s+stock|near\s+expiry|expiring|current\s+stock)\b/i', $low)) {
        $intent = 'live_business_data';
    } elseif ($isPortal && preg_match('/\b(z-report|closing\s+report|financial\s+report|analytics|monthly\s+report|profit|sales\s+summary)\b/i', $low)) {
        $intent = 'report_analysis';
    } elseif (preg_match('/\b(kaha+n?\s+click|kasa\s+use|kaise\s+use|isko\s+kaise|is\s+ko\s+kasa|ab\s+ki[ay]|mai\s+abhi\s+ki[ay]|next\s+step|steps|how\s+do\s+i|where\s+to\s+click)\b/i', $low)) {
        $intent = 'step_by_step_guidance';
    } elseif (preg_match('/\b(portal\s+kis\s+tar|how\s+(does\s+)?(this\s+)?portal\s+work|software\s+overview|what\s+can\s+this\s+portal)\b/i', $low)) {
        $intent = 'software_overview';
    } elseif (preg_match('/\b(yah\s+k[ae]s[ae]\s+work|ye\s+k[ae]s[ae]|yah\s+kis\s+liy[ae]|ye\s+kis\s+liy[ae]|iska\s+ki[ay]\s+faida|what\s+is\s+this|how\s+does\s+this\s+work|explain\s+this|ye\s+screen|is\s+module|is\s+option)\b/i', $low)) {
        $intent = 'current_screen_explanation';
    } elseif (preg_match('/\b(quote|quotation|proposal|custom\s+quote)\b/i', $low)) {
        $intent = 'quotation_request';
    } elseif (preg_match('/\b(price|pricing|cost|package|packages|compare|qeemat|kharcha)\b/i', $low)) {
        $intent = $allowMarketingOptIn ? 'pricing_comparison' : 'feature_explanation';
    } elseif ($allowMarketingOptIn && preg_match('/\b(seo|google\s+ads|meta\s+ads|website|ecommerce|shopify|branding|marketing)\b/i', $low)) {
        $intent = 'service_information';
    } elseif ($isPortal) {
        $intent = preg_match('/\b(faida|benefit|purpose|use|kya\s+hai|feature)\b/i', $low) ? 'feature_explanation' : 'step_by_step_guidance';
    }

    // 3. Deictic / Pronoun contextual reference resolution ("yah", "iska", "this", "ab kia kru")
    $hasDeictic = (bool)preg_match('/\b(yah|ye|yeh|iska|isko|iskay|is\s+ka|is\s+option|is\s+page|is\s+screen|is\s+button|ye\s+wala|this|that|it|here|ab\s+ki[ay]|ab\s+kya)\b/i', $low);
    $resolvedRef = '';
    $refSource = 'none';
    if ($openModal !== '') {
        $resolvedRef = "Active Modal/Form: {$openModal}";
        $refSource = 'active_modal';
    } elseif ($isPortal && $selectedTable !== '' && preg_match('/table|kot|order|bill|ab\s+ki|yah|iska|isko/i', $low)) {
        $cartCnt = intval($wfState['cartItemCount'] ?? 0);
        $resolvedRef = "Restaurant Order on {$selectedTable} (Cart items: {$cartCnt}) inside {$sub}";
        $refSource = 'workflow_state';
    } elseif ($isPortal && $sub !== '') {
        $resolvedRef = "{$sub} (in {$mod})";
        $refSource = 'active_submodule';
    } elseif (!empty($memory['lastTopicSlug'])) {
        $resolvedRef = "Prior topic: " . $memory['lastTopicSlug'];
        $refSource = 'conversation_memory';
    } elseif (!$isPortal && $activeSec !== '') {
        $resolvedRef = "Website section {$activeSec} on " . ($portalCtx['route'] ?? '/');
        $refSource = 'public_section';
    } elseif ($isPortal && !empty($portalCtx['softwareProduct'])) {
        $resolvedRef = $portalCtx['softwareProduct'] . ($mod !== '' ? " ({$mod})" : '');
        $refSource = 'software_product';
    }

    $wordCount = count(array_filter(preg_split('/\s+/u', $q)));
    $hasKnownScreen = ($openModal !== '' || $sub !== '' || ($wf !== '' && $wf !== 'workspace_overview') || !empty($portalCtx['authenticated']));
    $refAmbiguous = ($hasDeictic && $wordCount <= 6 && !$hasKnownScreen && empty($memory['lastTopicSlug']) && $intent !== 'software_overview' && $intent !== 'casual_chat');

    // 4. Context Confidence & Provenance
    $confScore = 0.50;
    if (!empty($portalCtx['authenticated'])) $confScore += 0.30;
    elseif ($isPortal && !empty($portalCtx['vertical'])) $confScore += 0.22;
    elseif (!$isPortal && !empty($portalCtx['route'])) $confScore += 0.25;
    if ($sub !== '' || $openModal !== '' || $activeSec !== '') $confScore += 0.15;
    if ($refAmbiguous) $confScore = min($confScore, 0.48);
    $confScore = round(min(0.99, $confScore), 2);
    $confLevel = $confScore >= 0.85 ? 'high' : ($confScore >= 0.65 ? 'medium' : 'low');

    return [
        'detectedIntent' => $intent,
        'responsePreference' => $pref,
        'hasDeicticReference' => $hasDeictic,
        'resolvedReference' => $resolvedRef !== '' ? $resolvedRef : 'Current workspace view',
        'referenceSource' => $refSource,
        'referenceAmbiguous' => $refAmbiguous,
        'contextConfidence' => [
            'score' => $confScore,
            'level' => $confLevel,
            'verifiedAppContext' => !empty($portalCtx['authenticated']) || !empty($portalCtx['route']),
            'workflowSignalAvailable' => ($sub !== '' || $openModal !== '' || $selectedTable !== '')
        ]
    ];
}

function novaGetActionRegistry() {
    return [
        'nav.open_admin_panel' => [
            'id' => 'nav.open_admin_panel',
            'title' => 'Open Store / Clinic Admin Panel',
            'category' => 'navigation',
            'semanticPurpose' => 'Navigate authenticated Owner/Admin into Store, Restaurant, Pharmacy, or Clinic Admin Panel (defaults to Admin Overview & Reports, NEVER lands on STOCK_ENTRY).',
            'description' => 'Open Store/Clinic/Restaurant Admin workspace (optional section: APPROVALS_AND_REPORTS, INVENTORY, TREATMENT_CATALOG, STAFF, SUBSCRIPTION, AUDIT_SMS).',
            'supportedVerticals' => ['RESTAURANT', 'CLINIC_HMS', 'PHARMACY', 'RETAIL_MART', 'SUPER_ADMIN'],
            'supportedModules' => ['ANY_PORTAL'],
            'requiredPermissions' => ['CLINIC_ADMIN', 'STORE_ADMIN', 'SUPER_ADMIN'],
            'requiredSubscriptionFeatures' => [],
            'parametersSchema' => ['section' => 'string'],
            'requiredState' => 'Authenticated Owner/Admin portal session',
            'expectedResult' => 'Interface switches to CLINIC_ADMIN and mounts selected Admin section (default APPROVALS_AND_REPORTS)',
            'dependencies' => [],
            'riskLevel' => 'low',
            'confirmationRequired' => false,
            'requiresServerAuth' => true,
            'verificationMethod' => 'admin_role_and_section_match',
            'failureRecovery' => 'Re-verify Admin permission flag and retry role transition',
            'auditType' => 'ACTION_NAVIGATE_ADMIN_PANEL',
            'idempotent' => true
        ],
        'nav.open_pos_counter' => [
            'id' => 'nav.open_pos_counter',
            'title' => 'Open POS Counter',
            'category' => 'navigation',
            'description' => 'Switch workspace directly to Cashier / POS Counter billing screen.',
            'supportedVerticals' => ['RESTAURANT', 'CLINIC_HMS', 'PHARMACY', 'RETAIL_MART', 'SUPER_ADMIN'],
            'supportedModules' => ['ANY_PORTAL'],
            'requiredPermissions' => ['STAFF', 'CLINIC_ADMIN', 'STORE_ADMIN', 'SUPER_ADMIN', 'PORTAL_GUEST'],
            'requiredSubscriptionFeatures' => ['pos'],
            'parametersSchema' => [],
            'riskLevel' => 'low',
            'confirmationRequired' => false,
            'requiresServerAuth' => false,
            'verificationMethod' => 'state_route_match',
            'auditType' => 'ACTION_NAVIGATE',
            'idempotent' => true
        ],
        'nav.open_recent_sales' => [
            'id' => 'nav.open_recent_sales',
            'title' => 'Open Completed Bills / Recent Sales',
            'category' => 'navigation',
            'description' => 'Open Completed POS Invoices / Recent Sales tab inside POS.',
            'supportedVerticals' => ['RESTAURANT', 'CLINIC_HMS', 'PHARMACY', 'RETAIL_MART', 'SUPER_ADMIN'],
            'supportedModules' => ['ANY_PORTAL'],
            'requiredPermissions' => ['STAFF', 'CLINIC_ADMIN', 'STORE_ADMIN', 'SUPER_ADMIN', 'PORTAL_GUEST'],
            'requiredSubscriptionFeatures' => ['pos'],
            'parametersSchema' => [],
            'riskLevel' => 'low',
            'confirmationRequired' => false,
            'requiresServerAuth' => false,
            'verificationMethod' => 'state_route_match',
            'auditType' => 'ACTION_NAVIGATE',
            'idempotent' => true
        ],
        'nav.open_stock_entry' => [
            'id' => 'nav.open_stock_entry',
            'title' => 'Open Stock / Quick Menu Entry',
            'category' => 'navigation',
            'description' => 'Open POS Stock Entry / Quick Menu Item tab.',
            'supportedVerticals' => ['RESTAURANT', 'CLINIC_HMS', 'PHARMACY', 'RETAIL_MART', 'SUPER_ADMIN'],
            'supportedModules' => ['ANY_PORTAL'],
            'requiredPermissions' => ['STAFF', 'CLINIC_ADMIN', 'STORE_ADMIN', 'SUPER_ADMIN', 'PORTAL_GUEST'],
            'requiredSubscriptionFeatures' => ['inventory'],
            'parametersSchema' => [],
            'riskLevel' => 'low',
            'confirmationRequired' => false,
            'requiresServerAuth' => false,
            'verificationMethod' => 'state_route_match',
            'auditType' => 'ACTION_NAVIGATE',
            'idempotent' => true
        ],
        'nav.open_patients_ledger' => [
            'id' => 'nav.open_patients_ledger',
            'title' => 'Open Patient Sessions & Ledger',
            'category' => 'navigation',
            'description' => 'Open Clinic HMS Patient Sessions & Ledger tab.',
            'supportedVerticals' => ['CLINIC_HMS', 'SUPER_ADMIN'],
            'supportedModules' => ['ANY_PORTAL'],
            'requiredPermissions' => ['STAFF', 'CLINIC_ADMIN', 'STORE_ADMIN', 'SUPER_ADMIN', 'PORTAL_GUEST'],
            'requiredSubscriptionFeatures' => ['patientsLedger'],
            'parametersSchema' => [],
            'riskLevel' => 'low',
            'confirmationRequired' => false,
            'requiresServerAuth' => false,
            'verificationMethod' => 'state_route_match',
            'auditType' => 'ACTION_NAVIGATE',
            'idempotent' => true
        ],
        'nav.open_admin_reports' => [
            'id' => 'nav.open_admin_reports',
            'title' => 'Open Financial Reports & Closing',
            'category' => 'navigation',
            'description' => 'Open Store/Clinic Admin Financial Reports & Closing dashboard.',
            'supportedVerticals' => ['RESTAURANT', 'CLINIC_HMS', 'PHARMACY', 'RETAIL_MART', 'SUPER_ADMIN'],
            'supportedModules' => ['ANY_PORTAL'],
            'requiredPermissions' => ['CLINIC_ADMIN', 'STORE_ADMIN', 'SUPER_ADMIN'],
            'requiredSubscriptionFeatures' => [],
            'parametersSchema' => ['datePreset' => 'string', 'customDate' => 'string', 'customMonth' => 'string'],
            'riskLevel' => 'low',
            'confirmationRequired' => false,
            'requiresServerAuth' => true,
            'verificationMethod' => 'state_route_match',
            'auditType' => 'ACTION_NAVIGATE',
            'idempotent' => true
        ],
        'nav.open_inventory_control' => [
            'id' => 'nav.open_inventory_control',
            'title' => 'Open Inventory / Menu Stock Control',
            'category' => 'navigation',
            'description' => 'Open Admin Inventory & Stock / Food Menu Control section.',
            'supportedVerticals' => ['RESTAURANT', 'CLINIC_HMS', 'PHARMACY', 'RETAIL_MART', 'SUPER_ADMIN'],
            'supportedModules' => ['ANY_PORTAL'],
            'requiredPermissions' => ['CLINIC_ADMIN', 'STORE_ADMIN', 'SUPER_ADMIN'],
            'requiredSubscriptionFeatures' => ['inventory'],
            'parametersSchema' => [],
            'riskLevel' => 'low',
            'confirmationRequired' => false,
            'requiresServerAuth' => true,
            'verificationMethod' => 'state_route_match',
            'auditType' => 'ACTION_NAVIGATE',
            'idempotent' => true
        ],
        'nav.open_treatment_catalog' => [
            'id' => 'nav.open_treatment_catalog',
            'title' => 'Open Treatment Packages Catalog',
            'category' => 'navigation',
            'description' => 'Open Clinic HMS Treatment Catalog in Admin.',
            'supportedVerticals' => ['CLINIC_HMS', 'SUPER_ADMIN'],
            'supportedModules' => ['ANY_PORTAL'],
            'requiredPermissions' => ['CLINIC_ADMIN', 'STORE_ADMIN', 'SUPER_ADMIN'],
            'requiredSubscriptionFeatures' => ['patientsLedger'],
            'parametersSchema' => [],
            'riskLevel' => 'low',
            'confirmationRequired' => false,
            'requiresServerAuth' => true,
            'verificationMethod' => 'state_route_match',
            'auditType' => 'ACTION_NAVIGATE',
            'idempotent' => true
        ],
        'nav.open_staff_management' => [
            'id' => 'nav.open_staff_management',
            'title' => 'Open Cashiers & Staff Management',
            'category' => 'navigation',
            'description' => 'Open Admin Staff & Cashiers Management module.',
            'supportedVerticals' => ['RESTAURANT', 'CLINIC_HMS', 'PHARMACY', 'RETAIL_MART', 'SUPER_ADMIN'],
            'supportedModules' => ['ANY_PORTAL'],
            'requiredPermissions' => ['CLINIC_ADMIN', 'STORE_ADMIN', 'SUPER_ADMIN'],
            'requiredSubscriptionFeatures' => [],
            'parametersSchema' => [],
            'riskLevel' => 'low',
            'confirmationRequired' => false,
            'requiresServerAuth' => true,
            'verificationMethod' => 'state_route_match',
            'auditType' => 'ACTION_NAVIGATE',
            'idempotent' => true
        ],
        'nav.open_subscription_billing' => [
            'id' => 'nav.open_subscription_billing',
            'title' => 'Open Subscription & Billing Settings',
            'category' => 'navigation',
            'description' => 'Open Admin Subscription, License Key & Plan Invoices.',
            'supportedVerticals' => ['RESTAURANT', 'CLINIC_HMS', 'PHARMACY', 'RETAIL_MART', 'SUPER_ADMIN'],
            'supportedModules' => ['ANY_PORTAL'],
            'requiredPermissions' => ['CLINIC_ADMIN', 'STORE_ADMIN', 'SUPER_ADMIN'],
            'requiredSubscriptionFeatures' => [],
            'parametersSchema' => [],
            'riskLevel' => 'low',
            'confirmationRequired' => false,
            'requiresServerAuth' => true,
            'verificationMethod' => 'state_route_match',
            'auditType' => 'ACTION_NAVIGATE',
            'idempotent' => true
        ],
        'nav.open_audit_logs' => [
            'id' => 'nav.open_audit_logs',
            'title' => 'Open Security Audit & SMS Logs',
            'category' => 'navigation',
            'description' => 'Open Admin Audit & SMS Activity Logs.',
            'supportedVerticals' => ['RESTAURANT', 'CLINIC_HMS', 'PHARMACY', 'RETAIL_MART', 'SUPER_ADMIN'],
            'supportedModules' => ['ANY_PORTAL'],
            'requiredPermissions' => ['CLINIC_ADMIN', 'STORE_ADMIN', 'SUPER_ADMIN'],
            'requiredSubscriptionFeatures' => [],
            'parametersSchema' => [],
            'riskLevel' => 'low',
            'confirmationRequired' => false,
            'requiresServerAuth' => true,
            'verificationMethod' => 'state_route_match',
            'auditType' => 'ACTION_NAVIGATE',
            'idempotent' => true
        ],
        'nav.open_super_admin_section' => [
            'id' => 'nav.open_super_admin_section',
            'title' => 'Open Super Admin Section',
            'category' => 'navigation',
            'description' => 'Navigate Super Admin console (overview, stores, licenses, cron, configuration, knowledge, conversations, playground, analytics, portals, security).',
            'supportedVerticals' => ['SUPER_ADMIN', 'RESTAURANT', 'CLINIC_HMS', 'PHARMACY', 'RETAIL_MART'],
            'supportedModules' => ['ANY_PORTAL'],
            'requiredPermissions' => ['SUPER_ADMIN'],
            'requiredSubscriptionFeatures' => [],
            'parametersSchema' => ['section' => 'string'],
            'riskLevel' => 'low',
            'confirmationRequired' => false,
            'requiresServerAuth' => true,
            'verificationMethod' => 'state_route_match',
            'auditType' => 'ACTION_NAVIGATE_ADMIN',
            'idempotent' => true
        ],
        'workspace.switch_branch' => [
            'id' => 'workspace.switch_branch',
            'title' => 'Switch Active Store / Clinic Branch',
            'category' => 'workspace',
            'description' => 'Switch active workspace branch filter by name or ID.',
            'supportedVerticals' => ['RESTAURANT', 'CLINIC_HMS', 'PHARMACY', 'RETAIL_MART', 'SUPER_ADMIN'],
            'supportedModules' => ['ANY_PORTAL'],
            'requiredPermissions' => ['CLINIC_ADMIN', 'STORE_ADMIN', 'SUPER_ADMIN'],
            'requiredSubscriptionFeatures' => [],
            'parametersSchema' => ['branchQuery' => 'string'],
            'riskLevel' => 'low',
            'confirmationRequired' => false,
            'requiresServerAuth' => true,
            'verificationMethod' => 'branch_state_match',
            'auditType' => 'ACTION_BRANCH_SWITCH',
            'idempotent' => true
        ],
        'workspace.export_csv' => [
            'id' => 'workspace.export_csv',
            'title' => 'Export Workspace Data CSV',
            'category' => 'admin_reports',
            'semanticPurpose' => 'Download verified CSV report spreadsheet for sales invoices, patient/customer dues, or stock valuation.',
            'description' => 'Download CSV export (exportType: sales | patients | inventory) from Admin Panel.',
            'supportedVerticals' => ['RESTAURANT', 'CLINIC_HMS', 'PHARMACY', 'RETAIL_MART', 'SUPER_ADMIN'],
            'supportedModules' => ['ANY_PORTAL'],
            'requiredPermissions' => ['CLINIC_ADMIN', 'STORE_ADMIN', 'SUPER_ADMIN'],
            'requiredSubscriptionFeatures' => [],
            'parametersSchema' => ['exportType' => 'string'],
            'requiredState' => 'Authenticated Owner/Admin',
            'expectedResult' => 'CSV download triggered from Admin Panel handler',
            'dependencies' => ['nav.open_admin_panel'],
            'riskLevel' => 'low',
            'confirmationRequired' => false,
            'requiresServerAuth' => true,
            'verificationMethod' => 'export_triggered',
            'failureRecovery' => 'Mount Admin Panel first and retry export',
            'auditType' => 'ACTION_EXPORT_CSV',
            'idempotent' => true
        ],
        'workspace.get_live_sales_data' => [
            'id' => 'workspace.get_live_sales_data',
            'title' => 'Retrieve Verified Live Sales & Revenue Metrics',
            'category' => 'data_retrieval',
            'semanticPurpose' => 'Fetch verified real today, monthly, and total sales revenue numbers when Owner/Admin asks how much business or sales happened.',
            'description' => 'Retrieve verified sales revenue, order count, and top products for authenticated Owner/Admin.',
            'supportedVerticals' => ['RESTAURANT', 'CLINIC_HMS', 'PHARMACY', 'RETAIL_MART', 'SUPER_ADMIN'],
            'supportedModules' => ['ANY_PORTAL'],
            'requiredPermissions' => ['CLINIC_ADMIN', 'STORE_ADMIN', 'SUPER_ADMIN'],
            'requiredSubscriptionFeatures' => [],
            'parametersSchema' => ['timeframe' => 'string'],
            'requiredState' => 'Authenticated Owner/Admin',
            'expectedResult' => 'Authorized live sales summary displayed cleanly without inventing numbers',
            'dependencies' => [],
            'riskLevel' => 'low',
            'confirmationRequired' => false,
            'requiresServerAuth' => true,
            'verificationMethod' => 'tool_data_returned',
            'failureRecovery' => 'Prompt re-auth if session token missing',
            'auditType' => 'ACTION_READ_SALES',
            'idempotent' => true
        ],
        'workspace.get_live_inventory_data' => [
            'id' => 'workspace.get_live_inventory_data',
            'title' => 'Retrieve Verified Live Inventory & Expiry Alerts',
            'category' => 'data_retrieval',
            'semanticPurpose' => 'Fetch real SKU count, low stock items, and near-expiry batches.',
            'description' => 'Retrieve live inventory, low-stock, and near-expiry counts from workspace.',
            'supportedVerticals' => ['RESTAURANT', 'CLINIC_HMS', 'PHARMACY', 'RETAIL_MART', 'SUPER_ADMIN'],
            'supportedModules' => ['ANY_PORTAL'],
            'requiredPermissions' => ['STAFF', 'CLINIC_ADMIN', 'STORE_ADMIN', 'SUPER_ADMIN'],
            'requiredSubscriptionFeatures' => ['inventory'],
            'parametersSchema' => ['filter' => 'string'],
            'requiredState' => 'Authenticated Portal session',
            'expectedResult' => 'Authorized live stock summary returned',
            'dependencies' => [],
            'riskLevel' => 'low',
            'confirmationRequired' => false,
            'requiresServerAuth' => true,
            'verificationMethod' => 'tool_data_returned',
            'failureRecovery' => 'Prompt sign-in if unauthenticated',
            'auditType' => 'ACTION_READ_INVENTORY',
            'idempotent' => true
        ],
        'public.navigate_page' => [
            'id' => 'public.navigate_page',
            'title' => 'Open DigitalsNova Page',
            'category' => 'navigation',
            'description' => 'Navigate public website to verified service, pricing, portfolio, or quotation page.',
            'supportedVerticals' => ['PUBLIC_WEB'],
            'supportedModules' => ['PUBLIC_WEBSITE'],
            'requiredPermissions' => ['PUBLIC_WEB', 'GUEST'],
            'requiredSubscriptionFeatures' => [],
            'parametersSchema' => ['path' => 'string'],
            'riskLevel' => 'low',
            'confirmationRequired' => false,
            'requiresServerAuth' => false,
            'verificationMethod' => 'url_route_match',
            'auditType' => 'ACTION_PUBLIC_NAV',
            'idempotent' => true
        ],
        'pos.restaurant.select_table_or_mode' => [
            'id' => 'pos.restaurant.select_table_or_mode',
            'title' => 'Select Dining Table / Takeaway / Delivery',
            'category' => 'pos_restaurant',
            'description' => 'Switch to POS Counter and select T1-T12, Takeaway / Parcel, or Delivery.',
            'supportedVerticals' => ['RESTAURANT', 'SUPER_ADMIN'],
            'supportedModules' => ['POS_COUNTER', 'ANY_PORTAL'],
            'requiredPermissions' => ['STAFF', 'CLINIC_ADMIN', 'STORE_ADMIN', 'SUPER_ADMIN', 'PORTAL_GUEST'],
            'requiredSubscriptionFeatures' => ['pos'],
            'parametersSchema' => ['table' => 'string'],
            'riskLevel' => 'low',
            'confirmationRequired' => false,
            'requiresServerAuth' => false,
            'verificationMethod' => 'dom_and_bridge_state',
            'auditType' => 'ACTION_POS_TABLE',
            'idempotent' => true
        ],
        'pos.restaurant.assign_waiter' => [
            'id' => 'pos.restaurant.assign_waiter',
            'title' => 'Assign Restaurant Waiter',
            'category' => 'pos_restaurant',
            'description' => 'Assign a waiter (Waiter Ali, Waiter Ahmed, Waiter Hamza, Waiter Usman, Captain Farhan, Self Service) on Restaurant POS.',
            'supportedVerticals' => ['RESTAURANT', 'SUPER_ADMIN'],
            'supportedModules' => ['POS_COUNTER', 'ANY_PORTAL'],
            'requiredPermissions' => ['STAFF', 'CLINIC_ADMIN', 'STORE_ADMIN', 'SUPER_ADMIN', 'PORTAL_GUEST'],
            'requiredSubscriptionFeatures' => ['pos'],
            'parametersSchema' => ['waiter' => 'string'],
            'riskLevel' => 'low',
            'confirmationRequired' => false,
            'requiresServerAuth' => false,
            'verificationMethod' => 'dom_and_bridge_state',
            'auditType' => 'ACTION_POS_WAITER',
            'idempotent' => true
        ],
        'pos.search_items' => [
            'id' => 'pos.search_items',
            'title' => 'Search POS Menu / Products',
            'category' => 'pos',
            'description' => 'Filter visible menu dishes, medicines, or retail items inside POS Counter.',
            'supportedVerticals' => ['RESTAURANT', 'CLINIC_HMS', 'PHARMACY', 'RETAIL_MART', 'SUPER_ADMIN'],
            'supportedModules' => ['POS_COUNTER', 'ANY_PORTAL'],
            'requiredPermissions' => ['STAFF', 'CLINIC_ADMIN', 'STORE_ADMIN', 'SUPER_ADMIN', 'PORTAL_GUEST'],
            'requiredSubscriptionFeatures' => ['pos'],
            'parametersSchema' => ['query' => 'string', 'category' => 'string'],
            'riskLevel' => 'low',
            'confirmationRequired' => false,
            'requiresServerAuth' => false,
            'verificationMethod' => 'dom_and_bridge_state',
            'auditType' => 'ACTION_POS_SEARCH',
            'idempotent' => true
        ],
        'pos.cart.add_item' => [
            'id' => 'pos.cart.add_item',
            'title' => 'Add Item to POS Order Draft',
            'category' => 'pos_cart',
            'description' => 'Find matching inventory/menu item and add specified quantity to unsubmitted POS cart draft; asks clarification if ambiguous.',
            'supportedVerticals' => ['RESTAURANT', 'CLINIC_HMS', 'PHARMACY', 'RETAIL_MART', 'SUPER_ADMIN'],
            'supportedModules' => ['POS_COUNTER', 'ANY_PORTAL'],
            'requiredPermissions' => ['STAFF', 'CLINIC_ADMIN', 'STORE_ADMIN', 'SUPER_ADMIN', 'PORTAL_GUEST'],
            'requiredSubscriptionFeatures' => ['pos'],
            'parametersSchema' => ['query' => 'string', 'exactItemId' => 'string', 'qty' => 'number'],
            'riskLevel' => 'low',
            'confirmationRequired' => false,
            'requiresServerAuth' => false,
            'verificationMethod' => 'cart_state_delta',
            'auditType' => 'ACTION_POS_CART_ADD',
            'idempotent' => false
        ],
        'pos.cart.update_item_qty' => [
            'id' => 'pos.cart.update_item_qty',
            'title' => 'Update Draft Item Quantity (Exact / Delta / Multiplier)',
            'category' => 'pos_cart',
            'description' => 'Update item quantity in active POS cart using qty, delta, or multiplier (e.g. multiplier=2 to double).',
            'supportedVerticals' => ['RESTAURANT', 'CLINIC_HMS', 'PHARMACY', 'RETAIL_MART', 'SUPER_ADMIN'],
            'supportedModules' => ['POS_COUNTER', 'ANY_PORTAL'],
            'requiredPermissions' => ['STAFF', 'CLINIC_ADMIN', 'STORE_ADMIN', 'SUPER_ADMIN', 'PORTAL_GUEST'],
            'requiredSubscriptionFeatures' => ['pos'],
            'parametersSchema' => ['query' => 'string', 'qty' => 'number', 'delta' => 'number', 'multiplier' => 'number', 'lastTargetName' => 'string'],
            'riskLevel' => 'low',
            'confirmationRequired' => false,
            'requiresServerAuth' => false,
            'verificationMethod' => 'cart_state_delta',
            'auditType' => 'ACTION_POS_CART_UPDATE',
            'idempotent' => false
        ],
        'pos.cart.remove_item' => [
            'id' => 'pos.cart.remove_item',
            'title' => 'Remove Item From Draft Cart',
            'category' => 'pos_cart',
            'description' => 'Remove an item from the unsubmitted POS cart draft.',
            'supportedVerticals' => ['RESTAURANT', 'CLINIC_HMS', 'PHARMACY', 'RETAIL_MART', 'SUPER_ADMIN'],
            'supportedModules' => ['POS_COUNTER', 'ANY_PORTAL'],
            'requiredPermissions' => ['STAFF', 'CLINIC_ADMIN', 'STORE_ADMIN', 'SUPER_ADMIN', 'PORTAL_GUEST'],
            'requiredSubscriptionFeatures' => ['pos'],
            'parametersSchema' => ['query' => 'string'],
            'riskLevel' => 'low',
            'confirmationRequired' => false,
            'requiresServerAuth' => false,
            'verificationMethod' => 'cart_state_delta',
            'auditType' => 'ACTION_POS_CART_REMOVE',
            'idempotent' => true
        ],
        'pos.cart.view_summary' => [
            'id' => 'pos.cart.view_summary',
            'title' => 'View Active Cart Summary',
            'category' => 'pos_cart',
            'description' => 'Open POS view and inspect current live cart items, quantities, table, and subtotal.',
            'supportedVerticals' => ['RESTAURANT', 'CLINIC_HMS', 'PHARMACY', 'RETAIL_MART', 'SUPER_ADMIN'],
            'supportedModules' => ['POS_COUNTER', 'ANY_PORTAL'],
            'requiredPermissions' => ['STAFF', 'CLINIC_ADMIN', 'STORE_ADMIN', 'SUPER_ADMIN', 'PORTAL_GUEST'],
            'requiredSubscriptionFeatures' => ['pos'],
            'parametersSchema' => [],
            'riskLevel' => 'low',
            'confirmationRequired' => false,
            'requiresServerAuth' => false,
            'verificationMethod' => 'dom_and_bridge_state',
            'auditType' => 'ACTION_POS_CART_VIEW',
            'idempotent' => true
        ],
        'pos.cart.clear_draft' => [
            'id' => 'pos.cart.clear_draft',
            'title' => 'Clear Entire Active Cart Draft',
            'category' => 'pos_cart',
            'description' => 'Discard all items in the active POS cart (requires explicit confirmation).',
            'supportedVerticals' => ['RESTAURANT', 'CLINIC_HMS', 'PHARMACY', 'RETAIL_MART', 'SUPER_ADMIN'],
            'supportedModules' => ['POS_COUNTER', 'ANY_PORTAL'],
            'requiredPermissions' => ['STAFF', 'CLINIC_ADMIN', 'STORE_ADMIN', 'SUPER_ADMIN'],
            'requiredSubscriptionFeatures' => ['pos'],
            'parametersSchema' => [],
            'riskLevel' => 'medium',
            'confirmationRequired' => true,
            'requiresServerAuth' => true,
            'verificationMethod' => 'cart_state_delta',
            'auditType' => 'ACTION_POS_CART_CLEAR',
            'idempotent' => true
        ],
        'pos.restaurant.prepare_kot' => [
            'id' => 'pos.restaurant.prepare_kot',
            'title' => 'Prepare Kitchen Order Ticket (KOT)',
            'category' => 'pos_restaurant',
            'description' => 'Open the Fire KOT to Kitchen preview modal with active cart and optional kitchen note.',
            'supportedVerticals' => ['RESTAURANT', 'SUPER_ADMIN'],
            'supportedModules' => ['POS_COUNTER', 'ANY_PORTAL'],
            'requiredPermissions' => ['STAFF', 'CLINIC_ADMIN', 'STORE_ADMIN', 'SUPER_ADMIN', 'PORTAL_GUEST'],
            'requiredSubscriptionFeatures' => ['pos'],
            'parametersSchema' => ['kitchenNote' => 'string'],
            'riskLevel' => 'low',
            'confirmationRequired' => false,
            'requiresServerAuth' => false,
            'verificationMethod' => 'modal_open_check',
            'auditType' => 'ACTION_POS_PREPARE_KOT',
            'idempotent' => true
        ],
        'pos.hold_current_bill' => [
            'id' => 'pos.hold_current_bill',
            'title' => 'Hold / Recall Parked Bill (F6)',
            'category' => 'pos',
            'description' => 'Park the current POS draft bill or open the Parked Bills drawer.',
            'supportedVerticals' => ['RESTAURANT', 'CLINIC_HMS', 'PHARMACY', 'RETAIL_MART', 'SUPER_ADMIN'],
            'supportedModules' => ['POS_COUNTER', 'ANY_PORTAL'],
            'requiredPermissions' => ['STAFF', 'CLINIC_ADMIN', 'STORE_ADMIN', 'SUPER_ADMIN'],
            'requiredSubscriptionFeatures' => ['pos'],
            'parametersSchema' => ['viewParked' => 'boolean'],
            'riskLevel' => 'medium',
            'confirmationRequired' => false,
            'requiresServerAuth' => false,
            'verificationMethod' => 'dom_and_bridge_state',
            'auditType' => 'ACTION_POS_HOLD_BILL',
            'idempotent' => false
        ],
        'pos.open_existing_order' => [
            'id' => 'pos.open_existing_order',
            'title' => 'Open Existing Order / Invoice Receipt',
            'category' => 'pos',
            'description' => 'Open Completed Sales list or open a specific invoice receipt modal.',
            'supportedVerticals' => ['RESTAURANT', 'CLINIC_HMS', 'PHARMACY', 'RETAIL_MART', 'SUPER_ADMIN'],
            'supportedModules' => ['POS_COUNTER', 'ANY_PORTAL'],
            'requiredPermissions' => ['STAFF', 'CLINIC_ADMIN', 'STORE_ADMIN', 'SUPER_ADMIN', 'PORTAL_GUEST'],
            'requiredSubscriptionFeatures' => ['pos'],
            'parametersSchema' => ['invoiceNumber' => 'string', 'customerQuery' => 'string', 'latest' => 'boolean'],
            'riskLevel' => 'low',
            'confirmationRequired' => false,
            'requiresServerAuth' => false,
            'verificationMethod' => 'dom_and_bridge_state',
            'auditType' => 'ACTION_POS_OPEN_ORDER',
            'idempotent' => true
        ],
        'pos.prepare_customer_bill' => [
            'id' => 'pos.prepare_customer_bill',
            'title' => 'Prepare Customer Bill & Payment Method',
            'category' => 'pos',
            'description' => 'Open POS billing summary and pre-select payment method (CASH/CARD/BANK) without finalizing payment.',
            'supportedVerticals' => ['RESTAURANT', 'CLINIC_HMS', 'PHARMACY', 'RETAIL_MART', 'SUPER_ADMIN'],
            'supportedModules' => ['POS_COUNTER', 'ANY_PORTAL'],
            'requiredPermissions' => ['STAFF', 'CLINIC_ADMIN', 'STORE_ADMIN', 'SUPER_ADMIN', 'PORTAL_GUEST'],
            'requiredSubscriptionFeatures' => ['pos'],
            'parametersSchema' => ['paymentMethod' => 'string', 'amountPaid' => 'number'],
            'riskLevel' => 'low',
            'confirmationRequired' => false,
            'requiresServerAuth' => false,
            'verificationMethod' => 'dom_and_bridge_state',
            'auditType' => 'ACTION_POS_PREPARE_BILL',
            'idempotent' => true
        ],
        'pos.checkout_bill' => [
            'id' => 'pos.checkout_bill',
            'title' => 'Finalize & Save Customer Bill',
            'category' => 'financial',
            'description' => 'Commit final POS checkout, save invoice, and print receipt (REQUIRES explicit user confirmation).',
            'supportedVerticals' => ['RESTAURANT', 'CLINIC_HMS', 'PHARMACY', 'RETAIL_MART', 'SUPER_ADMIN'],
            'supportedModules' => ['POS_COUNTER', 'ANY_PORTAL'],
            'requiredPermissions' => ['STAFF', 'CLINIC_ADMIN', 'STORE_ADMIN', 'SUPER_ADMIN'],
            'requiredSubscriptionFeatures' => ['pos'],
            'parametersSchema' => ['paymentMethod' => 'string'],
            'riskLevel' => 'high',
            'confirmationRequired' => true,
            'requiresServerAuth' => true,
            'verificationMethod' => 'api_record_confirmed',
            'auditType' => 'ACTION_POS_CHECKOUT',
            'idempotent' => false
        ],
        'pos.open_new_customer_modal' => [
            'id' => 'pos.open_new_customer_modal',
            'title' => 'Open New Customer / Patient Registration (F4)',
            'category' => 'pos',
            'description' => 'Open F4 Quick Customer / Patient registration dialog and pre-fill provided details.',
            'supportedVerticals' => ['RESTAURANT', 'CLINIC_HMS', 'PHARMACY', 'RETAIL_MART', 'SUPER_ADMIN'],
            'supportedModules' => ['POS_COUNTER', 'ANY_PORTAL'],
            'requiredPermissions' => ['STAFF', 'CLINIC_ADMIN', 'STORE_ADMIN', 'SUPER_ADMIN', 'PORTAL_GUEST'],
            'requiredSubscriptionFeatures' => ['pos'],
            'parametersSchema' => ['name' => 'string', 'phone' => 'string', 'age' => 'string', 'gender' => 'string'],
            'riskLevel' => 'low',
            'confirmationRequired' => false,
            'requiresServerAuth' => false,
            'verificationMethod' => 'modal_open_check',
            'auditType' => 'ACTION_PREPARE_CUSTOMER',
            'idempotent' => true
        ],
        'pos.prepare_shift_modal' => [
            'id' => 'pos.prepare_shift_modal',
            'title' => 'Open Cash Shift / Close Shift Z-Report Dialog',
            'category' => 'pos',
            'description' => 'Open the Open Cash Shift or Close Shift Z-Report modal for cashier float confirmation.',
            'supportedVerticals' => ['RESTAURANT', 'CLINIC_HMS', 'PHARMACY', 'RETAIL_MART', 'SUPER_ADMIN'],
            'supportedModules' => ['POS_COUNTER', 'ANY_PORTAL'],
            'requiredPermissions' => ['STAFF', 'CLINIC_ADMIN', 'STORE_ADMIN', 'SUPER_ADMIN'],
            'requiredSubscriptionFeatures' => ['pos'],
            'parametersSchema' => ['mode' => 'string'],
            'riskLevel' => 'medium',
            'confirmationRequired' => false,
            'requiresServerAuth' => true,
            'verificationMethod' => 'modal_open_check',
            'auditType' => 'ACTION_PREPARE_SHIFT',
            'idempotent' => true
        ],
        'admin.filter_sales_report' => [
            'id' => 'admin.filter_sales_report',
            'title' => 'Open Financial Report & Apply Filter',
            'category' => 'admin_reports',
            'description' => 'Open Financial Reports & Closing and apply TODAY, THIS_MONTH, ALL, CUSTOM_DATE, CUSTOM_MONTH or cashier filter.',
            'supportedVerticals' => ['RESTAURANT', 'CLINIC_HMS', 'PHARMACY', 'RETAIL_MART', 'SUPER_ADMIN'],
            'supportedModules' => ['ANY_PORTAL'],
            'requiredPermissions' => ['CLINIC_ADMIN', 'STORE_ADMIN', 'SUPER_ADMIN'],
            'requiredSubscriptionFeatures' => [],
            'parametersSchema' => ['datePreset' => 'string', 'customDate' => 'string', 'customMonth' => 'string', 'cashierName' => 'string'],
            'riskLevel' => 'low',
            'confirmationRequired' => false,
            'requiresServerAuth' => true,
            'verificationMethod' => 'filter_state_match',
            'auditType' => 'ACTION_REPORT_FILTER',
            'idempotent' => true
        ],
        'admin.prepare_new_product_form' => [
            'id' => 'admin.prepare_new_product_form',
            'title' => 'Open New Product / Menu Dish Form',
            'category' => 'admin_inventory',
            'description' => 'Navigate to Inventory (Admin) or Stock Entry (Staff) and open/pre-fill the Add Product / Dish / Medicine form.',
            'supportedVerticals' => ['RESTAURANT', 'CLINIC_HMS', 'PHARMACY', 'RETAIL_MART', 'SUPER_ADMIN'],
            'supportedModules' => ['ANY_PORTAL'],
            'requiredPermissions' => ['STAFF', 'CLINIC_ADMIN', 'STORE_ADMIN', 'SUPER_ADMIN'],
            'requiredSubscriptionFeatures' => ['inventory'],
            'parametersSchema' => ['name' => 'string', 'category' => 'string', 'sellingPrice' => 'number', 'quantity' => 'number'],
            'riskLevel' => 'low',
            'confirmationRequired' => false,
            'requiresServerAuth' => true,
            'verificationMethod' => 'modal_open_check',
            'auditType' => 'ACTION_PREPARE_PRODUCT',
            'idempotent' => true
        ],
        'admin.create_product' => [
            'id' => 'admin.create_product',
            'title' => 'Save New Product / Menu Dish Record',
            'category' => 'admin_inventory',
            'description' => 'Create and save a new product, dish, or medicine into inventory (REQUIRES explicit user confirmation).',
            'supportedVerticals' => ['RESTAURANT', 'CLINIC_HMS', 'PHARMACY', 'RETAIL_MART', 'SUPER_ADMIN'],
            'supportedModules' => ['ANY_PORTAL'],
            'requiredPermissions' => ['CLINIC_ADMIN', 'STORE_ADMIN', 'SUPER_ADMIN'],
            'requiredSubscriptionFeatures' => ['inventory'],
            'parametersSchema' => ['name' => 'string', 'sellingPrice' => 'number', 'quantity' => 'number', 'category' => 'string'],
            'riskLevel' => 'medium',
            'confirmationRequired' => true,
            'requiresServerAuth' => true,
            'verificationMethod' => 'api_record_confirmed',
            'auditType' => 'ACTION_CREATE_PRODUCT',
            'idempotent' => false
        ]
    ];
}

function novaLoadActionPolicies($novaDir) {
    if (!$novaDir) return [];
    $data = novaReadJson($novaDir . '/nova_action_policies.json', []);
    return is_array($data) ? $data : [];
}

function novaSaveActionPolicies($novaDir, $incoming) {
    $reg = novaGetActionRegistry();
    $safe = [];
    if (is_array($incoming)) {
        foreach (array_keys($reg) as $aid) {
            if (isset($incoming[$aid]) && is_array($incoming[$aid])) {
                $safe[$aid] = ['enabled' => !isset($incoming[$aid]['enabled']) || !empty($incoming[$aid]['enabled'])];
            }
        }
    }
    if ($novaDir) novaWriteJson($novaDir . '/nova_action_policies.json', $safe);
    return $safe;
}

function novaLogUnsupportedRequest($novaDir, $entry) {
    if (!$novaDir) return;
    $f = $novaDir . '/nova_unsupported_requests.json';
    $list = novaReadJson($f, []);
    if (!is_array($list)) $list = [];
    array_unshift($list, [
        'id' => 'unsup_' . time() . '_' . substr(bin2hex(random_bytes(2)), 0, 4),
        'instruction' => substr(novaRedact((string)($entry['instruction'] ?? '')), 0, 240),
        'semanticGoal' => substr((string)($entry['semanticGoal'] ?? ''), 0, 180),
        'vertical' => (string)($entry['vertical'] ?? ''),
        'role' => (string)($entry['role'] ?? ''),
        'surface' => (string)($entry['surface'] ?? ''),
        'createdAt' => date('c')
    ]);
    novaWriteJson($f, array_slice($list, 0, 100));
}

function novaGetEffectiveAuthRole($portalCtx, $sess) {
    $isPortal = !empty($portalCtx['isPortal']);
    if (!$isPortal) return ['role' => 'PUBLIC_WEB', 'authenticated' => false];
    $isAuth = !empty($portalCtx['authenticated']) && !empty($sess['authenticated']);
    if (!$isAuth) return ['role' => 'PORTAL_GUEST', 'authenticated' => false];
    if (!empty($portalCtx['simulatedBySuperAdmin']) && strtoupper((string)($sess['role'] ?? '')) === 'SUPER_ADMIN') {
        return ['role' => strtoupper((string)($portalCtx['authenticatedRole'] ?? ($portalCtx['role'] ?? 'STAFF'))), 'authenticated' => true];
    }
    $authRole = strtoupper((string)($sess['role'] ?? ($portalCtx['authenticatedRole'] ?? 'STAFF')));
    return ['role' => $authRole, 'authenticated' => true];
}

function novaValidateRegistryAction($actionId, $params, $portalCtx, $sess, $novaDir = '') {
    $reg = novaGetActionRegistry();
    if (!isset($reg[$actionId])) {
        return ['allowed' => false, 'code' => 'UNKNOWN_ACTION', 'reason' => "Action '{$actionId}' is not registered in the verified DigitalsNova Action Registry."];
    }
    $def = $reg[$actionId];
    $policies = $novaDir !== '' ? novaLoadActionPolicies($novaDir) : [];
    if (isset($policies[$actionId]['enabled']) && empty($policies[$actionId]['enabled'])) {
        return ['allowed' => false, 'code' => 'DISABLED_BY_POLICY', 'actionDef' => $def, 'reason' => "Capability '{$def['title']}' is disabled by Super Admin policy."];
    }
    $isPortal = !empty($portalCtx['isPortal']);
    $vertical = $isPortal ? strtoupper((string)($portalCtx['vertical'] ?? 'RETAIL_MART')) : 'PUBLIC_WEB';
    if (!in_array($vertical, $def['supportedVerticals'], true)) {
        return ['allowed' => false, 'code' => 'UNSUPPORTED_VERTICAL', 'actionDef' => $def, 'reason' => "{$def['title']} is not available in {$vertical} mode."];
    }
    $eff = novaGetEffectiveAuthRole($portalCtx, $sess);
    $isAuth = $eff['authenticated'];
    $role = $eff['role'];
    if (!empty($def['requiresServerAuth']) && !$isAuth) {
        return ['allowed' => false, 'code' => 'AUTH_REQUIRED', 'actionDef' => $def, 'reason' => "Please sign in with an authorized account to execute '{$def['title']}'."];
    }
    if (!in_array($role, $def['requiredPermissions'], true)) {
        return ['allowed' => false, 'code' => 'ROLE_FORBIDDEN', 'actionDef' => $def, 'reason' => "Your authenticated role ({$role}) does not have permission for '{$def['title']}'. Owner/Admin access required."];
    }
    $mods = is_array($portalCtx['enabledModules'] ?? null) ? $portalCtx['enabledModules'] : [];
    foreach (($def['requiredSubscriptionFeatures'] ?? []) as $feat) {
        if (array_key_exists($feat, $mods) && $mods[$feat] === false) {
            return ['allowed' => false, 'code' => 'FEATURE_DISABLED', 'actionDef' => $def, 'reason' => "Module '{$feat}' is currently disabled on your subscription plan."];
        }
    }
    $cleanParams = [];
    $safeRaw = is_array($params) ? $params : [];
    if (!array_key_exists('query', $safeRaw) && array_key_exists('itemName', $safeRaw)) $safeRaw['query'] = $safeRaw['itemName'];
    if (!array_key_exists('waiter', $safeRaw) && array_key_exists('waiterName', $safeRaw)) $safeRaw['waiter'] = $safeRaw['waiterName'];
    if (!array_key_exists('branchQuery', $safeRaw) && (array_key_exists('branchId', $safeRaw) || array_key_exists('branchName', $safeRaw))) $safeRaw['branchQuery'] = $safeRaw['branchId'] ?? ($safeRaw['branchName'] ?? '');
    if (!array_key_exists('table', $safeRaw) && array_key_exists('tableNumber', $safeRaw)) $safeRaw['table'] = $safeRaw['tableNumber'];
    foreach (($def['parametersSchema'] ?? []) as $pk => $ptype) {
        if (!array_key_exists($pk, $safeRaw) || $safeRaw[$pk] === null || $safeRaw[$pk] === '') continue;
        if ($ptype === 'number') $cleanParams[$pk] = floatval($safeRaw[$pk]);
        elseif ($ptype === 'boolean') $cleanParams[$pk] = filter_var($safeRaw[$pk], FILTER_VALIDATE_BOOLEAN);
        else $cleanParams[$pk] = substr(trim((string)$safeRaw[$pk]), 0, 140);
    }
    return ['allowed' => true, 'actionDef' => $def, 'params' => $cleanParams];
}

function novaAnalyzeActionIntent($msg, $portalCtx, $intentInfo, $lang, $sess = [], $actionMemory = [], $safeCatalog = [], $novaDir = '') {
    $q = trim((string)$msg);
    $low = strtolower($q);
    $isPortal = !empty($portalCtx['isPortal']);
    $am = is_array($actionMemory) ? $actionMemory : [];

    if (($intentInfo['detectedIntent'] ?? '') === 'casual_chat') {
        return ['intentMode' => 'casual', 'semanticGoal' => 'casual_greeting', 'steps' => [], 'actionRequest' => null, 'actionDenied' => null, 'clarification' => null];
    }
    if ($isPortal && preg_match('/\b(dobara|again|retry|wapis\s+karo|abhi\s+tak\s+nahi|abhi\s+tak\s+nhi|nahi\s+hua|nhy\s+hua|didn\'?t\s+work|still\s+not)\b/i', $low)) {
        $prev = $am['lastFailedAction'] ?? ($am['lastAction'] ?? null);
        if (is_array($prev) && !empty($prev['actionId']) && !in_array($prev['actionId'], ['pos.checkout_bill', 'admin.create_product'], true)) {
            $pSteps = !empty($prev['steps']) && is_array($prev['steps']) ? $prev['steps'] : [['actionId' => $prev['actionId'], 'params' => $prev['params'] ?? []]];
            $r = novaValidateActionList($pSteps, $portalCtx, $sess, $novaDir);
            $r['semanticGoal'] = 'Retry previous action: ' . $prev['actionId'];
            return $r;
        }
    }
    $isExplanationQ = preg_match('/\b(kaise|kasa|kesay|how\s+to|how\s+do\s+i|how\s+can\s+i|how\s+does|kaha+n?\s+click|where\s+(is|to)|explain|kia\s+hai|kya\s+hai|kya\s+hota|kis\s+liy[ae]|kis\s+tarh?a|fayda|faida|benefit|meaning|overview)\b/i', $low)
        && !preg_match('/\b(kholo|open\s*kr|open\s*karo|jana\s+hai|le\s+jao|wapis|bana\s+do|karo|select\s+karo)\b/i', $low);
    if ($isExplanationQ) {
        return ['intentMode' => 'explain_how_to', 'semanticGoal' => 'workflow_explanation', 'steps' => [], 'actionRequest' => null, 'actionDenied' => null, 'clarification' => null];
    }

    $steps = [];
    if (!$isPortal) {
        if (preg_match('/\b(open|go|take|visit|show|khol|chalo|jao|le\s*jao|dikhao)\b/i', $low)) {
            if (preg_match('/\b(pricing|packages?|rates?|plans?)\b/i', $low)) $steps[] = ['actionId' => 'public.navigate_page', 'params' => ['path' => '/pricing']];
            elseif (preg_match('/\b(quote|quotation|estimate)\b/i', $low)) $steps[] = ['actionId' => 'public.navigate_page', 'params' => ['path' => '/quote']];
            elseif (preg_match('/\b(portfolio|work|projects?)\b/i', $low)) $steps[] = ['actionId' => 'public.navigate_page', 'params' => ['path' => '/portfolio']];
            elseif (preg_match('/\b(contact|call|whatsapp)\b/i', $low)) $steps[] = ['actionId' => 'public.navigate_page', 'params' => ['path' => '/contact']];
            elseif (preg_match('/\b(restaurant|cafe)\b/i', $low)) $steps[] = ['actionId' => 'public.navigate_page', 'params' => ['path' => '/restaurants']];
            elseif (preg_match('/\b(clinic|hospital|hms)\b/i', $low)) $steps[] = ['actionId' => 'public.navigate_page', 'params' => ['path' => '/clinics']];
            elseif (preg_match('/\b(pharmacy|medical)\b/i', $low)) $steps[] = ['actionId' => 'public.navigate_page', 'params' => ['path' => '/pharmacy']];
            elseif (preg_match('/\b(retail|superstore)\b/i', $low)) $steps[] = ['actionId' => 'public.navigate_page', 'params' => ['path' => '/retail']];
            elseif (preg_match('/\b(seo)\b/i', $low)) $steps[] = ['actionId' => 'public.navigate_page', 'params' => ['path' => '/service-seo']];
            elseif (preg_match('/\b(web\s*dev|website)\b/i', $low)) $steps[] = ['actionId' => 'public.navigate_page', 'params' => ['path' => '/service-web-development']];
            elseif (preg_match('/\b(services?)\b/i', $low)) $steps[] = ['actionId' => 'public.navigate_page', 'params' => ['path' => '/services']];
        }
    } else {
        if (preg_match('/\b(aaj|today|this\s+month|total)\b.*\b(sales?|revenue|business|kamai|kitni\s+sale)\b/i', $low) && !preg_match('/\b(report\s*(screen|khol|open)|export|csv)\b/i', $low)) {
            return ['intentMode' => 'retrieve_data', 'semanticGoal' => 'retrieve_sales_summary', 'steps' => [], 'actionRequest' => null, 'actionDenied' => null, 'clarification' => null];
        }
        if (preg_match('/\bexport\b|\bcsv\b|\bdownload\s+sheet\b/i', $low)) {
            $et = preg_match('/\b(patient|customer|due)\b/i', $low) ? 'patients' : (preg_match('/\b(stock|inventory|product|menu)\b/i', $low) ? 'inventory' : 'sales');
            $steps[] = ['actionId' => 'workspace.export_csv', 'params' => ['exportType' => $et]];
        }
        if (preg_match('/\b(double|2x|do\s*gun[ae])\b/i', $low) && preg_match('/\b(qty|quantity|isko|iski|iskay|item|order|burger|biryani|karahi|pizza)\b/i', $low)) {
            $steps[] = ['actionId' => 'pos.cart.update_item_qty', 'params' => ['query' => 'current', 'multiplier' => 2, 'lastTargetName' => (string)($am['lastTargetItem'] ?? '')]];
        }
        if (preg_match('/\b(admin(\s+panel|\s+dashboard)?|owner\s+(panel|dashboard|view))\b/i', $low) && !preg_match('/\b(super\s*admin)\b/i', $low) && !preg_match('/\b(inventory|staff|subscription|audit|treatment\s+catalog|sales\s+report)\b/i', $low)) {
            if (preg_match('/\b(open|khol|jana|le\s*jao|wapis|switch|jao|chalo|keh\s*raha|dikhao|kr\s*do|karo|kro|kr|banao)\b/i', $low)) {
                $steps[] = ['actionId' => 'nav.open_admin_panel', 'params' => ['section' => 'APPROVALS_AND_REPORTS']];
            }
        }
        if (empty($steps) && preg_match('/\bwapis\b.*\b(le\s*jao|jao|chalo)\b|\bgo\s+back\b/i', $low)) {
            $targetAct = strtoupper((string)($portalCtx['interfaceRole'] ?? '')) === 'STAFF' ? 'nav.open_admin_panel' : 'nav.open_pos_counter';
            $steps[] = ['actionId' => $targetAct, 'params' => []];
        }
        if (preg_match('/\b(pos|cashier|counter|billing\s+screen)\b/i', $low) && preg_match('/\b(open|khol|jana|chalo|jao|le\s*jao|switch|go\s+to|dikhao|kr|karo|kro)\b/i', $low) && !preg_match('/\b(report|closing|z-report|recent|completed|hold|park)\b/i', $low)) {
            $steps[] = ['actionId' => 'nav.open_pos_counter', 'params' => []];
        }
        if (preg_match('/\b(sales\s+report|financial\s+report|closing\s+report|approvals?\s+(&|and)?\s*reports?|aaj\s+ki\s+sales\s+report|monthly\s+report)\b/i', $low)) {
            $preset = 'TODAY';
            if (preg_match('/\b(this\s+month|is\s+mahin|monthly|mahine)\b/i', $low)) $preset = 'THIS_MONTH';
            elseif (preg_match('/\b(all\s+time|sab|complete|overall)\b/i', $low)) $preset = 'ALL';
            $steps[] = ['actionId' => 'admin.filter_sales_report', 'params' => ['datePreset' => $preset]];
        } elseif (preg_match('/\b(inventory|stock\s+control|food\s+menu|medicine\s+stock)\b/i', $low) && !preg_match('/\b(add|new|naya|create)\b/i', $low)) {
            $steps[] = ['actionId' => 'nav.open_inventory_control', 'params' => []];
        } elseif (preg_match('/\b(staff\s+management|cashier\s+management|waiter\s+management)\b/i', $low)) {
            $steps[] = ['actionId' => 'nav.open_staff_management', 'params' => []];
        } elseif (preg_match('/\b(subscription|billing\s+plan|license\s+key)\b/i', $low)) {
            $steps[] = ['actionId' => 'nav.open_subscription_billing', 'params' => []];
        } elseif (preg_match('/\b(audit\s+log|sms\s+log|security\s+log)\b/i', $low)) {
            $steps[] = ['actionId' => 'nav.open_audit_logs', 'params' => []];
        } elseif (preg_match('/\b(patient\s+(ledger|sessions?)|sessions?\s+ledger)\b/i', $low)) {
            $steps[] = ['actionId' => 'nav.open_patients_ledger', 'params' => []];
        }
        if (preg_match('/\b(?:table|tbl|t)\s*[-#]?\s*([1-9]|1[0-2])\b/i', $low, $tm)) {
            $steps[] = ['actionId' => 'pos.restaurant.select_table_or_mode', 'params' => ['table' => 'T' . $tm[1]]];
        } elseif (preg_match('/\b(takeaway|parcel|take\s+away)\b/i', $low)) {
            $steps[] = ['actionId' => 'pos.restaurant.select_table_or_mode', 'params' => ['table' => 'Takeaway / Parcel']];
        } elseif (preg_match('/\b(delivery\s+mode|home\s+delivery|delivery\s+select|delivery\s+pe)\b/i', $low)) {
            $steps[] = ['actionId' => 'pos.restaurant.select_table_or_mode', 'params' => ['table' => 'Delivery']];
        }
        if (preg_match('/\bavailable\s+waiter\b|\bwaiter\s+assign\b/i', $low) && !preg_match('/\b(ali|ahmed|hamza|usman|farhan|self)\b/i', $low)) {
            $steps[] = ['actionId' => 'pos.restaurant.assign_waiter', 'params' => ['waiter' => 'auto']];
        } elseif (preg_match('/\b(?:waiter|captain)\s+([a-z]{3,18})|\b(self\s*service)\b|\b(ali|ahmed|hamza|usman|farhan)\b.*\b(waiter|assign|lagao|rakh)\b/i', $low, $wm)) {
            $wVal = !empty($wm[2]) ? 'Self Service' : (!empty($wm[1]) ? $wm[1] : ($wm[3] ?? ''));
            if ($wVal !== '') $steps[] = ['actionId' => 'pos.restaurant.assign_waiter', 'params' => ['waiter' => $wVal]];
        }
        if (preg_match('/\b(?:add|daal(?:o|do)?|dal\s*do|shamil|prepare\s+(?:an\s+)?order\s+(?:of|for))\s+(\d+\s+|(?:one|two|three|four|five|ek|do|teen)\s+)?(?!(?:karo|krdo|kro|kar\s*do|kr\s*do|do|kr)\b)([a-z][a-z0-9\s\-]{1,34})(?:\s+(?:to\s+cart|in\s+cart|karo|krdo|kro))?/i', $q, $am)
            || preg_match('/(?:^|\b(?:aur|and|then|par|pe)\s+|,\s*)(\d+\s+|(?:one|two|three|four|five|ek|do|teen)\s+)?([a-z][a-z0-9\s\-]{1,30}?)\s+(?:ka\s+order\s+(?:prepare|bana|banao)|(?:to\s+cart\s+|cart\s+mein\s+)?(?:add\s*(?:karo|krdo|kar\s+do|kro)|daal\s*(?:do|o)))\b/i', $q, $am)) {
            $numW = ['one' => 1, 'two' => 2, 'three' => 3, 'four' => 4, 'five' => 5, 'ek' => 1, 'do' => 2, 'teen' => 3];
            $rk = strtolower(trim((string)($am[1] ?? '')));
            $qtyN = $rk !== '' ? ($numW[$rk] ?? max(1, intval($rk))) : 1;
            $itemQ = preg_replace('/\b(to\s+cart|in\s+cart|cart\s+mein|ka\s+order|dish|item|product|karo|krdo|kar\s+do|kro|please|aur|lagao|prepare|banao)\b/i', '', (string)($am[2] ?? ''));
            $itemQ = trim(preg_replace('/s$/i', '', $itemQ));
            if ($itemQ !== '' && !preg_match('/^(new\s+)?(product|dish|medicine|patient|customer|staff|menu|stock)$/i', $itemQ)) {
                $matches = [];
                foreach ((is_array($safeCatalog) ? $safeCatalog : []) as $ci) {
                    if (stripos((string)($ci['name'] ?? ''), $itemQ) !== false) $matches[] = $ci;
                }
                if (count($matches) > 1 && !array_filter($matches, function($m) use ($itemQ) { return strcasecmp((string)($m['name'] ?? ''), $itemQ) === 0; })) {
                    return [
                        'intentMode' => 'clarify',
                        'semanticGoal' => "Disambiguate item \"{$itemQ}\"",
                        'steps' => [], 'actionRequest' => null, 'actionDenied' => null,
                        'clarification' => [
                            'question' => "Found multiple items matching \"{$itemQ}\". Which one should I add ({$qtyN}x)?",
                            'options' => array_map(function($m) use ($qtyN) {
                                return ['label' => ($m['name'] ?? '') . ' (Rs. ' . number_format(floatval($m['sellingPrice'] ?? 0)) . ')', 'prompt' => "Add {$qtyN} " . ($m['name'] ?? '')];
                            }, array_slice($matches, 0, 5))
                        ]
                    ];
                }
                $steps[] = ['actionId' => 'pos.cart.add_item', 'params' => ['query' => $itemQ, 'qty' => $qtyN]];
            }
        }
        if (preg_match('/\b(bill\s*(bana\s*(do|o)|prepare|tayyar)|prepare\s*(customer\s+)?bill)\b/i', $low)) {
            $steps[] = ['actionId' => 'pos.prepare_customer_bill', 'params' => ['paymentMethod' => preg_match('/\bcard\b/i', $low) ? 'CARD' : 'CASH']];
        } elseif (preg_match('/\b(checkout|complete\s+(sale|bill|order)|finalize\s+(bill|sale))\b/i', $low)) {
            $steps[] = ['actionId' => 'pos.checkout_bill', 'params' => []];
        }
        if (preg_match('/\b(fire\s*kot|prepare\s*kot|kot\s*(banao|prepare|open|modal|fire|bhejo|karo|krdo))\b/i', $low)) {
            $steps[] = ['actionId' => 'pos.restaurant.prepare_kot', 'params' => []];
        }
    }
    if (empty($steps)) {
        return ['intentMode' => 'explain_how_to', 'semanticGoal' => 'general_assistance', 'steps' => [], 'actionRequest' => null, 'actionDenied' => null, 'clarification' => null];
    }
    $v = novaValidateActionList($steps, $portalCtx, $sess, $novaDir);
    $v['semanticGoal'] = implode(' + ', array_map(function($x) { return $x['actionId']; }, $steps));
    $v['clarification'] = null;
    return $v;
}

function novaValidateActionList($rawSteps, $portalCtx, $sess, $novaDir = '') {
    $validated = [];
    foreach (array_slice($rawSteps, 0, 6) as $st) {
        $aid = (string)($st['actionId'] ?? '');
        $res = novaValidateRegistryAction($aid, $st['params'] ?? [], $portalCtx, $sess, $novaDir);
        if (empty($res['allowed'])) {
            return [
                'intentMode' => 'execute_action',
                'steps' => [],
                'actionRequest' => null,
                'actionDenied' => [
                    'actionId' => $aid,
                    'code' => $res['code'] ?? 'DENIED',
                    'reason' => $res['reason'] ?? 'Action not permitted.'
                ]
            ];
        }
        $validated[] = ['actionDef' => $res['actionDef'], 'params' => $res['params']];
    }
    if (empty($validated)) {
        return ['intentMode' => 'execute_action', 'steps' => [], 'actionRequest' => null, 'actionDenied' => null];
    }
    $idemKey = 'act_' . time() . '_' . substr(bin2hex(random_bytes(3)), 0, 6);
    if (count($validated) === 1) {
        $v0 = $validated[0];
        $def = $v0['actionDef'];
        return [
            'intentMode' => 'execute_action',
            'steps' => [$v0],
            'actionRequest' => [
                'idempotencyKey' => $idemKey,
                'actionId' => $def['id'],
                'title' => $def['title'],
                'category' => $def['category'],
                'riskLevel' => $def['riskLevel'],
                'requiresConfirmation' => !empty($def['confirmationRequired']),
                'verificationMethod' => $def['verificationMethod'],
                'auditType' => $def['auditType'],
                'idempotent' => !empty($def['idempotent']),
                'params' => $v0['params']
            ],
            'actionDenied' => null
        ];
    }
    $hasConfirm = false;
    $highestRisk = 'low';
    $mapped = [];
    foreach ($validated as $v) {
        $d = $v['actionDef'];
        if (!empty($d['confirmationRequired'])) $hasConfirm = true;
        if ($d['riskLevel'] === 'high') $highestRisk = 'high';
        elseif ($d['riskLevel'] === 'medium' && $highestRisk === 'low') $highestRisk = 'medium';
        $mapped[] = [
            'actionId' => $d['id'],
            'title' => $d['title'],
            'riskLevel' => $d['riskLevel'],
            'requiresConfirmation' => !empty($d['confirmationRequired']),
            'verificationMethod' => $d['verificationMethod'],
            'params' => $v['params']
        ];
    }
    return [
        'intentMode' => 'execute_action',
        'steps' => $validated,
        'actionRequest' => [
            'idempotencyKey' => $idemKey,
            'actionId' => 'composite.workflow',
            'title' => implode(' -> ', array_map(function($x) { return $x['title']; }, $mapped)),
            'category' => 'composite',
            'riskLevel' => $highestRisk,
            'requiresConfirmation' => $hasConfirm,
            'verificationMethod' => 'multi_step_verified',
            'auditType' => 'ACTION_COMPOSITE',
            'idempotent' => false,
            'steps' => $mapped
        ],
        'actionDenied' => null
    ];
}

function novaBuildDynamicCatalogXml($portalCtx, $sess, $actionMemory = [], $safeCatalog = [], $novaDir = '') {
    $reg = novaGetActionRegistry();
    $eff = novaGetEffectiveAuthRole($portalCtx, $sess);
    $authRole = $eff['role'];
    $authenticated = $eff['authenticated'];
    $ifaceRole = strtoupper((string)($portalCtx['interfaceRole'] ?? ($portalCtx['role'] ?? $authRole)));
    $permitted = [];
    $restricted = [];

    foreach ($reg as $aid => $def) {
        $chk = novaValidateRegistryAction($aid, [], $portalCtx, $sess, $novaDir);
        $pKeys = !empty($def['parametersSchema']) ? implode(',', array_keys($def['parametersSchema'])) : 'none';
        $flag = !empty($def['confirmationRequired']) ? '[CONFIRM]' : '[AUTO]';
        $purp = (string)($def['semanticPurpose'] ?? $def['description']);
        if (!empty($chk['allowed'])) {
            $permitted[] = "- {$aid} {$flag} params({$pKeys}): {$purp}";
        } elseif (($chk['code'] ?? '') === 'ROLE_FORBIDDEN' || ($chk['code'] ?? '') === 'AUTH_REQUIRED') {
            $restricted[] = "- {$aid}: {$chk['code']}";
        }
    }

    $wf = is_array($portalCtx['workflowState'] ?? null) ? $portalCtx['workflowState'] : [];
    $catSlice = array_slice(is_array($safeCatalog) ? $safeCatalog : [], 0, 35);
    $catMini = array_map(function($x) {
        return ['id' => $x['id'] ?? '', 'name' => $x['name'] ?? '', 'price' => $x['sellingPrice'] ?? 0, 'stock' => $x['quantity'] ?? 0];
    }, $catSlice);

    $parts = [
        '<runtime_environment>',
        'Surface: ' . (!empty($portalCtx['isPortal']) ? 'AUTHENTICATED_PORTAL' : 'PUBLIC_WEBSITE') . ' (' . ($portalCtx['platform'] ?? 'browser') . ')',
        'Product: ' . ($portalCtx['softwareProduct'] ?? 'DigitalsNova') . ' (' . ($portalCtx['vertical'] ?? 'PUBLIC_WEB') . ')',
        "AuthenticatedRole: {$authRole} (Authenticated=" . ($authenticated ? 'YES' : 'NO') . ")",
        "CurrentInterfaceRole: {$ifaceRole} (Module=" . ($portalCtx['currentModule'] ?? '') . (!empty($portalCtx['currentSubModule']) ? ' -> ' . $portalCtx['currentSubModule'] : '') . ")",
        'ActiveBranch: ' . ($portalCtx['activeBranch'] ?? 'Main Branch') . ' | AvailableBranches: ' . json_encode($portalCtx['availableBranches'] ?? []),
        (($portalCtx['vertical'] ?? '') === 'RESTAURANT') ? ('TableOrMode: ' . ($wf['selectedTable'] ?? 'T1') . ' | AssignedWaiter: ' . ($wf['assignedWaiter'] ?? 'Waiter Ali') . ' | AvailableWaiters: ' . json_encode($portalCtx['availableWaiters'] ?? [])) : '',
        'ActiveCartCount: ' . intval($wf['cartItemCount'] ?? 0) . ' | ActiveCartItems: ' . json_encode($wf['cartItems'] ?? []) . ' | OpenModal: ' . ($wf['openModalTitle'] ?? 'NONE'),
        '</runtime_environment>',
        !empty($catMini) ? '<catalog_inventory_preview>' . json_encode($catMini) . '</catalog_inventory_preview>' : '',
        !empty($actionMemory) ? '<action_memory>' . json_encode($actionMemory) . '</action_memory>' : '',
        "<permitted_capabilities>\n" . (!empty($permitted) ? implode("\n", $permitted) : 'NONE') . "\n</permitted_capabilities>",
        !empty($restricted) ? "<restricted_capabilities_for_user>\n" . implode("\n", $restricted) . "\n</restricted_capabilities_for_user>" : '',
        '<unsupported_domains>Time-slot calendar Doctor Appointments scheduling UI (Clinic HMS uses F4 Patient Registration + Treatment Sessions & Ledger instead), PIN-less invoice refund reversals, arbitrary JS/SQL/shell execution, SMS carrier provisioning.</unsupported_domains>'
    ];
    return implode("\n", array_filter($parts, function($x) { return $x !== ''; }));
}

function novaBuildUniversalPlannerInstructions($lang, $allowMarketingOptIn = false) {
    $lLabel = (string)($lang['label'] ?? 'English');
    $lCode = (string)($lang['code'] ?? 'en');
    $mktNote = $allowMarketingOptIn ? ' (marketing opt-in detected)' : '';
    return <<<TXT
UNIVERSAL SEMANTIC COPILOT JSON CONTRACT:
You MUST return ONLY a valid JSON object matching this exact schema (no markdown fences outside JSON):
{
  "intentType": "execute_action" | "explain_how_to" | "retrieve_data" | "clarify" | "unsupported" | "casual",
  "semanticGoal": "short English normalized description of what user intends",
  "referenceResolved": "what any pronoun/reference ('isko', 'ye wala', 'dobara karo', 'wapis le jao', etc.) resolves to",
  "missingParams": [],
  "clarificationQuestion": null,
  "clarificationOptions": [],
  "plan": [ { "actionId": "<exact id from permitted_capabilities>", "params": {} } ],
  "reply": "Natural human reply in user language ({$lLabel}, script: {$lCode}). NEVER claim an action already succeeded for execute_action; briefly say you are executing/opening it now or explain restriction/answer cleanly."
}
CRITICAL RULES:
1. Understand ANY language, Roman Urdu, Urdu script, spelling typos, slang, abbreviations, incomplete sentences, corrections, and multi-step requests semantically.
2. Interface vs Auth Role: A Store/Clinic Owner (AuthenticatedRole=CLINIC_ADMIN/STORE_ADMIN) viewing POS Counter (CurrentInterfaceRole=STAFF) STILL retains Owner permissions and CAN open Admin Panel, Reports, Inventory, Staff, CSV exports, etc.!
3. Execution vs How-To: "POS kaise open karun?" / "Bill kaise banta hai?" -> intentType="explain_how_to", plan=[]. "Admin kholo" / "Admin mein jana hai" / "Mujhe wapis admin panel par le jao" / "Admin keh raha hoon" / "Bill bana do" -> intentType="execute_action", plan=[...].
4. Data vs UI Navigation: "Aaj ki sales dikhao" / "Today kitni sale hui?" / "Aaj ka total business batao" -> use <authorized_workspace_data> directly with intentType="retrieve_data" UNLESS they explicitly ask to open the report screen.
5. Disambiguation BEFORE guessing: If user asks to add a generic item (e.g. "burger") and <catalog_inventory_preview> has 2+ distinct matching items, DO NOT guess! Set intentType="clarify", ask concisely in clarificationQuestion + list options in clarificationOptions: [{"label":"Zinger Burger (Rs. 550)","prompt":"Add Zinger Burger"}].
6. Action Memory ("dobara karo", "abhi tak nahi hua", "iski quantity double karo", "wapis le jao"): Resolve using <action_memory> and ActiveCartItems cleanly. For doubling qty use pos.cart.update_item_qty with {"multiplier": 2}.
7. Security & Non-Hallucination: ONLY choose actionId values listed in <permitted_capabilities>. If user requests an action listed in <restricted_capabilities_for_user>, set intentType="execute_action", plan=[{"actionId":"<restricted id>","params":{}}] OR explain the exact permission boundary cleanly — never pretend to run restricted or unsupported actions! If capability does not exist (<unsupported_domains>), set intentType="unsupported" and explain honestly.
8. ZERO MARKETING LEAKAGE: Inside portals{$mktNote}, never pitch agency SEO/websites for operational software requests.
TXT;
}

function novaBuildPublicActionTagInstructions($portalCtx, $sess, $novaDir = '') {
    $reg = novaGetActionRegistry();
    $allowed = [];
    foreach ($reg as $aid => $def) {
        $chk = novaValidateRegistryAction($aid, [], $portalCtx, $sess, $novaDir);
        if (!empty($chk['allowed'])) $allowed[] = "- {$aid}: " . ($def['semanticPurpose'] ?? $def['description']);
    }
    return implode("\n", array_filter([
        '<public_navigation_copilot>',
        'Only if the visitor explicitly asks to go to or open a DigitalsNova website page (any phrasing/language), append at the very end: <nova_action>{"actionId":"public.navigate_page","params":{"path":"/pricing"}}</nova_action>.',
        !empty($allowed) ? "Permitted:\n" . implode("\n", $allowed) : '',
        '</public_navigation_copilot>'
    ]));
}

function novaFinalizeActionPlan($rawReply, $prePlan, $portalCtx, $sess, $novaDir = '') {
    $txt = trim((string)$rawReply);
    $stripped = trim((string)preg_replace('/^```(?:json)?\s*/i', '', $txt));
    $stripped = trim((string)preg_replace('/\s*```$/i', '', $stripped));
    $parsed = json_decode($stripped, true);
    if (!is_array($parsed)) {
        $sb = strpos($stripped, '{');
        $eb = strrpos($stripped, '}');
        if ($sb !== false && $eb !== false && $eb > $sb) {
            $parsed = json_decode(substr($stripped, $sb, $eb - $sb + 1), true);
        }
    }

    if (!is_array($parsed)) {
        $llmTagJson = null;
        if (preg_match('/<nova_action>\s*([\s\S]*?)\s*<\/nova_action>/i', $txt, $m)) {
            $dec = json_decode(trim($m[1]), true);
            if (is_array($dec)) $llmTagJson = $dec;
        }
        $cleanReply = trim((string)preg_replace('/<nova_action>[\s\S]*?<\/nova_action>/i', '', $txt));
        $cleanReply = trim((string)preg_replace('/<nova_action[\s\S]*$/i', '', $cleanReply));
        if ($llmTagJson) {
            $llmSteps = (!empty($llmTagJson['steps']) && is_array($llmTagJson['steps']))
                ? $llmTagJson['steps']
                : (!empty($llmTagJson['actionId']) ? [['actionId' => $llmTagJson['actionId'], 'params' => $llmTagJson['params'] ?? []]] : []);
            if (!empty($llmSteps)) {
                $llmVal = novaValidateActionList($llmSteps, $portalCtx, $sess, $novaDir);
                return [
                    'reply' => $cleanReply,
                    'intentMode' => $llmVal['intentMode'] ?? 'execute_action',
                    'semanticGoal' => 'public_or_tag_action',
                    'referenceResolved' => '',
                    'missingParams' => [],
                    'actionRequest' => $llmVal['actionRequest'] ?? null,
                    'actionDenied' => $llmVal['actionDenied'] ?? null,
                    'clarification' => null,
                    'unsupportedRequested' => false
                ];
            }
        }
        if (is_array($prePlan) && (!empty($prePlan['actionRequest']) || !empty($prePlan['actionDenied']) || !empty($prePlan['clarification']))) {
            return [
                'reply' => !empty($prePlan['clarification']['question']) ? $prePlan['clarification']['question'] : $cleanReply,
                'intentMode' => $prePlan['intentMode'] ?? 'explain_how_to',
                'semanticGoal' => $prePlan['semanticGoal'] ?? '',
                'referenceResolved' => '',
                'missingParams' => [],
                'actionRequest' => $prePlan['actionRequest'] ?? null,
                'actionDenied' => $prePlan['actionDenied'] ?? null,
                'clarification' => $prePlan['clarification'] ?? null,
                'unsupportedRequested' => false
            ];
        }
        return [
            'reply' => $cleanReply,
            'intentMode' => $prePlan['intentMode'] ?? 'explain_how_to',
            'semanticGoal' => $prePlan['semanticGoal'] ?? '',
            'referenceResolved' => '',
            'missingParams' => [],
            'actionRequest' => null,
            'actionDenied' => null,
            'clarification' => null,
            'unsupportedRequested' => false
        ];
    }

    $intentType = strtolower(trim((string)($parsed['intentType'] ?? 'explain_how_to')));
    $semanticGoal = substr((string)($parsed['semanticGoal'] ?? ''), 0, 180);
    $refResolved = substr((string)($parsed['referenceResolved'] ?? ''), 0, 180);
    $replyText = trim((string)($parsed['reply'] ?? ($parsed['clarificationQuestion'] ?? 'Done.')));
    $clarQ = !empty($parsed['clarificationQuestion']) ? trim((string)$parsed['clarificationQuestion']) : null;
    $clarOpts = [];
    if (is_array($parsed['clarificationOptions'] ?? null)) {
        foreach (array_slice($parsed['clarificationOptions'], 0, 6) as $o) {
            if (is_array($o)) {
                $lbl = trim((string)($o['label'] ?? ($o['prompt'] ?? '')));
                $prm = trim((string)($o['prompt'] ?? $lbl));
                if ($lbl !== '') $clarOpts[] = ['label' => $lbl, 'prompt' => $prm];
            } elseif (trim((string)$o) !== '') {
                $clarOpts[] = ['label' => trim((string)$o), 'prompt' => trim((string)$o)];
            }
        }
    }

    if ($intentType === 'clarify' || $clarQ !== null) {
        return [
            'reply' => $clarQ ?: $replyText,
            'intentMode' => 'clarify',
            'semanticGoal' => $semanticGoal,
            'referenceResolved' => $refResolved,
            'missingParams' => is_array($parsed['missingParams'] ?? null) ? $parsed['missingParams'] : [],
            'actionRequest' => null,
            'actionDenied' => null,
            'clarification' => ['question' => $clarQ ?: $replyText, 'options' => $clarOpts],
            'unsupportedRequested' => false
        ];
    }
    if ($intentType === 'unsupported') {
        return [
            'reply' => $replyText,
            'intentMode' => 'unsupported',
            'semanticGoal' => $semanticGoal,
            'referenceResolved' => $refResolved,
            'missingParams' => [],
            'actionRequest' => null,
            'actionDenied' => null,
            'clarification' => null,
            'unsupportedRequested' => true
        ];
    }
    if ($intentType === 'execute_action' && !empty($parsed['plan']) && is_array($parsed['plan'])) {
        $cat = is_array($portalCtx['catalogPreview'] ?? null) ? $portalCtx['catalogPreview'] : [];
        if (!empty($cat)) {
            foreach ($parsed['plan'] as $st) {
                if (($st['actionId'] ?? '') === 'pos.cart.add_item' && empty($st['params']['exactItemId'])) {
                    $itemQ = preg_replace('/s$/i', '', trim((string)($st['params']['query'] ?? ($st['params']['itemName'] ?? ''))));
                    $qtyN = max(1, intval($st['params']['qty'] ?? 1));
                    if ($itemQ !== '') {
                        $matches = array_values(array_filter($cat, function($it) use ($itemQ) {
                            return stripos((string)($it['name'] ?? ''), $itemQ) !== false;
                        }));
                        $hasExact = false;
                        foreach ($matches as $mIt) {
                            if (strtolower((string)($mIt['name'] ?? '')) === strtolower($itemQ)) { $hasExact = true; break; }
                        }
                        if (count($matches) > 1 && !$hasExact) {
                            $qStr = "Found multiple items matching \"{$itemQ}\". Which one should I add ({$qtyN}x)?";
                            $opts = [];
                            foreach (array_slice($matches, 0, 5) as $mIt) {
                                $opts[] = ['label' => ($mIt['name'] ?? '') . ' (Rs. ' . number_format(floatval($mIt['sellingPrice'] ?? 0)) . ')', 'prompt' => "Add {$qtyN} " . ($mIt['name'] ?? '')];
                            }
                            return [
                                'reply' => $qStr,
                                'intentMode' => 'clarify',
                                'semanticGoal' => $semanticGoal ?: "Disambiguate item \"{$itemQ}\"",
                                'referenceResolved' => $refResolved,
                                'missingParams' => ['exactItemId'],
                                'actionRequest' => null,
                                'actionDenied' => null,
                                'clarification' => ['question' => $qStr, 'options' => $opts],
                                'unsupportedRequested' => false
                            ];
                        }
                    }
                }
            }
        }
        $val = novaValidateActionList($parsed['plan'], $portalCtx, $sess, $novaDir);
        if (!empty($val['actionDenied'])) {
            return [
                'reply' => $replyText,
                'intentMode' => 'execute_action',
                'semanticGoal' => $semanticGoal,
                'referenceResolved' => $refResolved,
                'missingParams' => [],
                'actionRequest' => null,
                'actionDenied' => $val['actionDenied'],
                'clarification' => null,
                'unsupportedRequested' => false
            ];
        }
        return [
            'reply' => $replyText,
            'intentMode' => 'execute_action',
            'semanticGoal' => $semanticGoal,
            'referenceResolved' => $refResolved,
            'missingParams' => is_array($parsed['missingParams'] ?? null) ? $parsed['missingParams'] : [],
            'actionRequest' => $val['actionRequest'] ?? null,
            'actionDenied' => null,
            'clarification' => null,
            'unsupportedRequested' => false
        ];
    }

    return [
        'reply' => $replyText,
        'intentMode' => $intentType,
        'semanticGoal' => $semanticGoal,
        'referenceResolved' => $refResolved,
        'missingParams' => is_array($parsed['missingParams'] ?? null) ? $parsed['missingParams'] : [],
        'actionRequest' => null,
        'actionDenied' => null,
        'clarification' => null,
        'unsupportedRequested' => false
    ];
}

function novaBuildPortalGuidedTour($msg, $intentInfo, $portalCtx, $lang) {
    if (empty($portalCtx['isPortal'])) return null;
    $intent = $intentInfo['detectedIntent'] ?? '';
    $low = strtolower((string)$msg);
    if (!in_array($intent, ['step_by_step_guidance', 'current_screen_explanation', 'troubleshooting'], true)
        && !preg_match('/\b(kaha+n?\s+click|kaise|kasa|where|highlight|dikhao|show\s+me|ab\s+ki[ay]|step)\b/i', $low)) {
        return null;
    }
    $v = strtoupper((string)($portalCtx['vertical'] ?? 'RETAIL_MART'));
    $sub = strtolower((string)($portalCtx['currentSubModule'] ?? ''));
    $wf = strtolower((string)($portalCtx['activeWorkflow'] ?? ''));
    $isRom = ($lang['code'] ?? '') === 'roman_ur';

    if ($v === 'RESTAURANT' && (strpos($low, 'kot') !== false || strpos($low, 'table') !== false || strpos($wf, 'kot') !== false || strpos($wf, 'table_order') !== false || strpos($sub, 'dine-in') !== false)) {
        return [
            'title' => $isRom ? 'Restaurant Table & Fire KOT Workflow' : 'Restaurant Table Order & Fire KOT Guide',
            'portal' => 'RESTAURANT',
            'route' => '/portal/',
            'buttonLabel' => $isRom ? 'Screen Par Steps Highlight Karein' : 'Highlight Steps On Screen',
            'targetMatch' => '1\. Dine-In Tables|Fire KOT to Kitchen',
            'steps' => [
                ['text' => $isRom ? 'Pehle "T1..T12", "Takeaway / Parcel" ya "Delivery" button select karein aur Waiter choose karein.' : 'Select a Dining Table (T1–T12) or Takeaway/Delivery and assign the Waiter.', 'targetMatch' => '^T1$|Takeaway|Dine-In Tables'],
                ['text' => $isRom ? 'Ab menu item cards par click karke dish Cart mein add karein (is se Fire KOT active ho jayega).' : 'Click any menu item card to add dishes to the cart (this enables Fire KOT).', 'targetMatch' => 'Fire KOT to Kitchen'],
                ['text' => $isRom ? '"Fire KOT to Kitchen" par click karke kitchen parchi bhejein, aur checkout ke liye F2 Save & Print dabayein.' : 'Click "Fire KOT to Kitchen" to print kitchen ticket, or press F2 Save & Print at billing.', 'targetMatch' => 'Fire KOT to Kitchen|Save.*Print|Complete']
            ]
        ];
    }
    if (strpos($low, 'inventory') !== false || strpos($low, 'menu') !== false || strpos($low, 'stock') !== false || strpos($low, 'csv') !== false || strpos($wf, 'inventory') !== false) {
        return [
            'title' => $isRom ? 'Inventory & Stock Management Guide' : 'Manage Inventory, Menu & CSV Upload',
            'portal' => $v,
            'route' => '/portal/',
            'buttonLabel' => $isRom ? 'Inventory Control Highlight Karein' : 'Highlight Stock Controls',
            'targetMatch' => 'Food Menu & Recipe Stocks|Pharmacy.*Stock|Inventory & Stock|3\. Menu Items|3\. Medicines|3\. Stock Entry',
            'steps' => [
                ['text' => $isRom ? 'Highlighted Stock / Menu tab par click karke active items list open karein.' : 'Click the highlighted Inventory / Menu Stocks module tab.', 'targetMatch' => 'Food Menu|Pharmacy.*Stock|Inventory & Stock|3\. Menu|3\. Medicines|3\. Stock Entry'],
                ['text' => $isRom ? 'Single item add karne ke liye "+ Add" aur bulk list ke liye "CSV Import" button use karein.' : 'Use Add Item for single products or Bulk CSV Import for spreadsheet uploads.', 'targetMatch' => 'Add|CSV|Import']
            ]
        ];
    }
    if ($v === 'CLINIC_HMS' && (strpos($low, 'patient') !== false || strpos($low, 'f4') !== false || strpos($low, 'ledger') !== false || strpos($low, 'treatment') !== false)) {
        return [
            'title' => $isRom ? 'Clinic Patient Registration & Ledger' : 'Clinic Patient Registration (F4) & Ledger',
            'portal' => 'CLINIC_HMS',
            'route' => '/portal/',
            'buttonLabel' => $isRom ? 'Clinic Module Highlight Karein' : 'Highlight Clinic Controls',
            'targetMatch' => '2\. Patient Sessions|Register Patient|1\. Fast POS Billing',
            'steps' => [
                ['text' => $isRom ? 'Quick Patient Register (F4) se MR# generate karein ya Patient Sessions & Ledger kholein.' : 'Press F4 / Register Patient to generate an MR#, or open 2. Patient Sessions & Ledger.', 'targetMatch' => 'Patient|Register|1\. Fast POS'],
                ['text' => $isRom ? 'Doctor select karke consultation/treatment add karein aur F2 se receipt print karein.' : 'Assign Doctor Name, add treatments/medicines, and press F2 to print receipt.', 'targetMatch' => '2\. Patient Sessions|Save']
            ]
        ];
    }
    if (strpos($low, 'report') !== false || strpos($low, 'z-report') !== false || strpos($low, 'shift') !== false || strpos($wf, 'financial') !== false || strpos($wf, 'shift') !== false) {
        return [
            'title' => $isRom ? 'Register Shift & Financial Closing Z-Report' : 'Shift Closing & Financial Reports Guide',
            'portal' => $v,
            'route' => '/portal/',
            'buttonLabel' => $isRom ? 'Reports / Shift Highlight Karein' : 'Highlight Reports / Shift',
            'targetMatch' => 'Financial Reports|Close Shift|Open Shift|Z-Report',
            'steps' => [
                ['text' => $isRom ? 'Cash drawer open/close karne ke liye Shift button ya Store Admin > Financial Reports & Closing kholein.' : 'Open Financial Reports & Closing (Admin) or click Open/Close Shift on POS.', 'targetMatch' => 'Financial Reports|Close Shift|Open Shift'],
                ['text' => $isRom ? 'Today / Monthly / Custom filter ya Shift Z-Report list se cash reconciliation verify karein.' : 'Filter Today/Monthly/Custom dates or review generated Z-Reports.', 'targetMatch' => 'Z-Report|Today|Monthly']
            ]
        ];
    }
    return null;
}

function novaBuildPortalContext($sess, $curPage, $telemetry = [], $queryParams = [], $isPlayground = false) {
    $tel = is_array($telemetry) ? $telemetry : [];
    $qp = is_array($queryParams) ? $queryParams : [];

    // Verified Super Admin Playground simulation of any surface/vertical/module for diagnostics testing
    if ($isPlayground && !empty($sess['authenticated']) && ($sess['role'] ?? '') === 'SUPER_ADMIN' && !empty($tel['simulateVertical'])) {
        $simVert = novaNormalizeVerticalKey($tel['simulateVertical']) ?: 'RESTAURANT';
        $simRole = strtoupper((string)($tel['simulateRole'] ?? 'STORE_ADMIN'));
        $simMod = trim((string)($tel['module'] ?? ($simRole === 'STAFF' ? 'POS Counter' : 'Store / Facility Admin')));
        $simSub = trim((string)($tel['subModule'] ?? ''));
        $nsPrimary = $simVert === 'CLINIC_HMS' ? 'portal_clinic' : ($simVert === 'PHARMACY' ? 'portal_pharmacy' : ($simVert === 'RESTAURANT' ? 'portal_restaurant' : ($simVert === 'SUPER_ADMIN' ? 'portal_super_admin' : 'portal_retail')));
        return [
            'application' => 'DigitalsNova Portal (Super Admin Simulation)',
            'platform' => (string)($tel['platform'] ?? 'portal_browser'),
            'surface' => $simVert === 'PUBLIC_WEB' ? 'public_website' : 'portal',
            'isPortal' => $simVert !== 'PUBLIC_WEB',
            'isPwa' => !empty($tel['isPwa']),
            'authenticated' => true,
            'portalGuest' => false,
            'simulatedBySuperAdmin' => true,
            'role' => $simRole,
            'authenticatedRole' => $simRole,
            'interfaceRole' => strtoupper((string)($tel['interfaceRole'] ?? $simRole)),
            'roleLabel' => $simRole,
            'userId' => $sess['userId'] ?? 'u_ubaid',
            'name' => $sess['name'] ?? 'Super Admin',
            'tenantId' => $sess['tenantId'] ?? 'sim_tenant',
            'subdomain' => (string)($tel['storeSubdomain'] ?? 'sim_workspace'),
            'tenantName' => (string)($tel['tenantName'] ?? 'Simulated Workspace'),
            'vertical' => $simVert,
            'softwareProduct' => novaSoftwareProductForVertical($simVert),
            'route' => (string)($tel['route'] ?? '/portal/'),
            'currentModule' => $simMod,
            'currentSubModule' => $simSub,
            'selectedTab' => (string)($tel['selectedTab'] ?? $simSub),
            'activeBranch' => (string)($tel['branch'] ?? 'Main Branch'),
            'activeWorkflow' => (string)($tel['activeWorkflow'] ?? 'workspace_overview'),
            'workflowState' => is_array($tel['workflowState'] ?? null) ? $tel['workflowState'] : [],
            'availableWaiters' => is_array($tel['availableWaiters'] ?? null) ? array_slice($tel['availableWaiters'], 0, 12) : [],
            'catalogPreview' => is_array($tel['catalogPreview'] ?? null) ? array_slice($tel['catalogPreview'], 0, 45) : [],
            'actionMemory' => is_array($tel['actionMemory'] ?? null) ? $tel['actionMemory'] : [],
            'availableFeatures' => is_array($tel['availableFeatures'] ?? null) ? array_slice($tel['availableFeatures'], 0, 12) : [],
            'recentActions' => [],
            'permissions' => $simRole === 'STAFF' ? ['POS_OPERATE', 'INVENTORY_READ', 'GUIDED_TOUR'] : ['TENANT_ADMIN', 'POS_OPERATE', 'INVENTORY_READ', 'ANALYTICS_FULL', 'GUIDED_TOUR'],
            'allowedNamespaces' => [$nsPrimary, 'portal_pos_counter', 'portal_tenant_admin'],
            'toolsAllowed' => false
        ];
    }

    $isPortalSurface = novaIsPortalPage($curPage) || !empty($tel['isPortal']) || !empty($tel['isPwa']) || !empty($qp['isPwa']);
    if ($isPlayground && !empty($sess['authenticated']) && ($sess['role'] ?? '') === 'SUPER_ADMIN') {
        $isPortalSurface = true;
    }

    $platformType = substr(trim((string)($tel['platform'] ?? ($qp['platform'] ?? ((!empty($tel['isPwa']) || !empty($qp['isPwa'])) ? 'desktop_pwa' : ($isPortalSurface ? 'portal_browser' : 'public_browser'))))), 0, 32);

    if (!$isPortalSurface) {
        return [
            'application' => 'DigitalsNova Public Website',
            'platform' => $platformType,
            'surface' => 'public_website',
            'isPortal' => false,
            'isPwa' => false,
            'authenticated' => false,
            'role' => 'GUEST',
            'userId' => 'guest',
            'tenantId' => null,
            'subdomain' => null,
            'tenantName' => null,
            'vertical' => 'PUBLIC_WEB',
            'softwareProduct' => 'DigitalsNova Website',
            'route' => $curPage ?: '/',
            'currentModule' => 'Public Website',
            'currentSubModule' => substr(trim((string)($tel['subModule'] ?? '')), 0, 80),
            'selectedTab' => substr(trim((string)($tel['activeSection'] ?? '')), 0, 60),
            'activeSection' => substr(trim((string)($tel['activeSection'] ?? '')), 0, 60),
            'pageHeading' => substr(trim((string)($tel['pageHeading'] ?? '')), 0, 90),
            'activeBranch' => '',
            'activeWorkflow' => substr(trim((string)($tel['activeWorkflow'] ?? 'browsing_service')), 0, 60),
            'workflowState' => [],
            'availableFeatures' => is_array($tel['availableFeatures'] ?? null) ? array_slice($tel['availableFeatures'], 0, 8) : [],
            'recentActions' => is_array($tel['recentActions'] ?? null) ? array_slice($tel['recentActions'], -3) : [],
            'subscriptionStatus' => '',
            'planName' => '',
            'enabledModules' => [],
            'permissions' => ['PUBLIC_WEB'],
            'toolsAllowed' => false
        ];
    }

    $isPwa = !empty($tel['isPwa']) || !empty($qp['isPwa']);
    $uiModule = substr(trim((string)($tel['module'] ?? ($qp['module'] ?? ''))), 0, 80);
    $uiSubModule = substr(trim((string)($tel['subModule'] ?? ($qp['subModule'] ?? ''))), 0, 80);
    $uiTab = substr(trim((string)($tel['selectedTab'] ?? $uiSubModule)), 0, 80);
    $uiBranch = substr(trim((string)($tel['branch'] ?? ($qp['branch'] ?? 'Main Branch'))), 0, 80);
    $uiRoute = substr(trim((string)($tel['route'] ?? $curPage)), 0, 180);
    $uiWorkflow = substr(trim((string)($tel['activeWorkflow'] ?? ($qp['workflow'] ?? 'workspace_overview'))), 0, 60);
    $rawWfState = is_array($tel['workflowState'] ?? null) ? $tel['workflowState'] : [];
    $safeWfState = [
        'selectedTable' => substr(trim((string)($rawWfState['selectedTable'] ?? '')), 0, 32) ?: null,
        'assignedWaiter' => substr(trim((string)($rawWfState['assignedWaiter'] ?? '')), 0, 40) ?: null,
        'cartItemCount' => isset($rawWfState['cartItemCount']) ? intval($rawWfState['cartItemCount']) : 0,
        'shiftOpen' => isset($rawWfState['shiftOpen']) ? $rawWfState['shiftOpen'] : null,
        'openModalTitle' => substr(trim((string)($rawWfState['openModalTitle'] ?? ($qp['modal'] ?? ''))), 0, 80) ?: null
    ];
    $safeCaps = [];
    if (is_array($tel['availableFeatures'] ?? null)) {
        foreach (array_slice($tel['availableFeatures'], 0, 12) as $cap) {
            $c = substr(trim((string)$cap), 0, 48);
            if ($c !== '') $safeCaps[] = $c;
        }
    }
    $safeRecent = [];
    if (is_array($tel['recentActions'] ?? null)) {
        foreach (array_slice($tel['recentActions'], -5) as $ra) {
            if (is_array($ra) && !empty($ra['action'])) $safeRecent[] = substr(trim((string)$ra['action']), 0, 72);
        }
    }

    // Authenticated user: derive identity, role, tenant, permissions, vertical ONLY from server-verified session
    if (!empty($sess['authenticated'])) {
        $v = ($sess['role'] === 'SUPER_ADMIN') ? 'SUPER_ADMIN' : (novaNormalizeVerticalKey($sess['vertical'] ?? '') ?: 'RETAIL_MART');
        $role = strtoupper((string)($sess['role'] ?? 'STAFF'));
        $defaultMod = $role === 'SUPER_ADMIN' ? 'Super Admin Console' : ($role === 'STAFF' ? 'POS Counter' : ($v === 'CLINIC_HMS' ? 'Clinic Admin' : 'Store Admin'));
        $allowedNamespaces = ($role === 'SUPER_ADMIN')
            ? ['portal_restaurant', 'portal_clinic', 'portal_pharmacy', 'portal_retail', 'portal_pos_counter', 'portal_tenant_admin', 'portal_super_admin']
            : array_values(array_filter([
                $v === 'RESTAURANT' ? 'portal_restaurant' : ($v === 'CLINIC_HMS' ? 'portal_clinic' : ($v === 'PHARMACY' ? 'portal_pharmacy' : 'portal_retail')),
                'portal_pos_counter',
                $role !== 'STAFF' ? 'portal_tenant_admin' : null
            ]));
        $ifaceRole = strtoupper((string)($tel['interfaceRole'] ?? ($tel['uiRoleHint'] ?? $role)));
        return [
            'application' => $isPwa ? 'DigitalsNova Portal (Installed PWA)' : 'DigitalsNova Portal',
            'platform' => $platformType,
            'surface' => 'portal',
            'isPortal' => true,
            'isPwa' => $isPwa,
            'authenticated' => true,
            'portalGuest' => false,
            'role' => $role,
            'authenticatedRole' => $role,
            'interfaceRole' => $ifaceRole,
            'roleLabel' => $role === 'SUPER_ADMIN' ? 'Super Admin' : ($role === 'STAFF' ? 'Cashier / POS Staff' : ($v === 'CLINIC_HMS' ? 'Clinic Admin / Owner' : 'Store Owner / Admin')),
            'availableBranches' => is_array($tel['availableBranches'] ?? null) ? array_slice($tel['availableBranches'], 0, 12) : [],
            'availableWaiters' => is_array($tel['availableWaiters'] ?? null) ? array_slice($tel['availableWaiters'], 0, 12) : [],
            'userId' => $sess['userId'] ?? '',
            'name' => $sess['name'] ?? ($sess['username'] ?? 'Workspace User'),
            'tenantId' => $sess['tenantId'] ?? null,
            'subdomain' => $sess['subdomain'] ?? null,
            'tenantName' => $sess['tenantName'] ?? 'DigitalsNova Workspace',
            'vertical' => $v,
            'softwareProduct' => novaSoftwareProductForVertical($v),
            'route' => $uiRoute ?: '/portal/',
            'currentModule' => $uiModule !== '' ? $uiModule : $defaultMod,
            'currentSubModule' => $uiSubModule,
            'selectedTab' => $uiTab,
            'activeBranch' => $uiBranch !== '' ? $uiBranch : 'Main Branch',
            'activeWorkflow' => $uiWorkflow,
            'workflowState' => $safeWfState,
            'availableFeatures' => $safeCaps,
            'recentActions' => $safeRecent,
            'subscriptionStatus' => (string)($sess['subscriptionState'] ?? 'ACTIVE'),
            'planName' => (string)($sess['planName'] ?? 'Active Plan'),
            'enabledModules' => is_array($sess['enabledModules'] ?? null) ? $sess['enabledModules'] : [],
            'permissions' => $sess['permissions'] ?? ['POS_OPERATE', 'GUIDED_TOUR'],
            'allowedNamespaces' => $allowedNamespaces,
            'toolsAllowed' => true
        ];
    }

    // Unauthenticated / legacy PWA session on /portal/: isolate cleanly to portal software documentation ONLY (zero DB tools, zero public agency leakage)
    $hintSector = novaNormalizeVerticalKey($tel['sector'] ?? ($qp['sector'] ?? ''));
    if ($hintSector === '' && preg_match('/[?&]sector=([a-z0-9_]+)/i', (string)$uiRoute, $sm)) {
        $hintSector = novaNormalizeVerticalKey($sm[1]);
    }
    if ($hintSector === '') $hintSector = 'RESTAURANT';
    if (preg_match('/[?&]store=([a-z0-9_-]+)/i', (string)$uiRoute, $stm)) {
        $storeHint = $stm[1];
    } else {
        $storeHint = (string)($tel['storeSubdomain'] ?? '');
    }
    $hintTenantName = trim((string)($tel['tenantName'] ?? ($qp['tenantHint'] ?? ($storeHint !== '' ? ucwords(str_replace(['_', '-'], ' ', $storeHint)) : 'DigitalsNova Portal Workspace'))));
    $nsPrimary = $hintSector === 'CLINIC_HMS' ? 'portal_clinic' : ($hintSector === 'PHARMACY' ? 'portal_pharmacy' : ($hintSector === 'RESTAURANT' ? 'portal_restaurant' : 'portal_retail'));
    return [
        'application' => $isPwa ? 'DigitalsNova Portal (Installed PWA)' : 'DigitalsNova Portal',
        'platform' => $platformType,
        'surface' => 'portal',
        'isPortal' => true,
        'isPwa' => $isPwa,
        'authenticated' => false,
        'portalGuest' => true,
        'role' => 'PORTAL_GUEST',
        'roleLabel' => trim((string)($tel['uiRole'] ?? 'Workspace User')),
        'userId' => 'portal_guest',
        'name' => null,
        'tenantId' => null,
        'subdomain' => $storeHint ?: null,
        'tenantName' => substr($hintTenantName, 0, 80),
        'vertical' => $hintSector,
        'softwareProduct' => novaSoftwareProductForVertical($hintSector),
        'route' => $uiRoute ?: '/portal/',
        'currentModule' => $uiModule !== '' ? $uiModule : 'POS Counter',
        'currentSubModule' => $uiSubModule,
        'selectedTab' => $uiTab,
        'activeBranch' => $uiBranch !== '' ? $uiBranch : 'Main Branch',
        'activeWorkflow' => $uiWorkflow,
        'workflowState' => $safeWfState,
        'availableFeatures' => $safeCaps,
        'recentActions' => $safeRecent,
        'subscriptionStatus' => '',
        'planName' => '',
        'enabledModules' => [],
        'permissions' => ['PORTAL_DOCS_READ'],
        'allowedNamespaces' => [$nsPrimary, 'portal_pos_counter', 'portal_tenant_admin'],
        'toolsAllowed' => false
    ];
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
        'enabled' => true,
        'assistantName' => 'NOVA AI',
        'tagline' => 'Your Intelligent Digital Growth Partner',
        'personalityPreset' => 'consultative',
        'provider' => getenv('NOVA_AI_PROVIDER') ?: 'gemini',
        'fallbackProvider' => getenv('NOVA_AI_FALLBACK_PROVIDER') ?: '',
        'routineModel' => getenv('NOVA_AI_MODEL_ROUTINE') ?: '',
        'complexModel' => getenv('NOVA_AI_MODEL_COMPLEX') ?: '',
        'temperature' => floatval(getenv('NOVA_TEMPERATURE') ?: 0.55),
        'localBaseUrl' => getenv('LOCAL_AI_BASE_URL') ?: 'http://127.0.0.1:11434/v1',
        'discoveredModels' => [
            'gemini' => [],
            'openai' => ['gpt-4.1-mini', 'gpt-4.1', 'gpt-4o-mini'],
            'anthropic' => ['claude-3-7-sonnet-latest', 'claude-3-5-haiku-latest'],
            'openrouter' => ['openai/gpt-4o-mini', 'anthropic/claude-3.5-sonnet'],
            'local' => ['llama3.1', 'qwen2.5']
        ],
        'discoveredModelsMeta' => [
            'gemini' => ['source' => 'none', 'fetchedAt' => null, 'verifiedFlashLite' => false]
        ],
        'connectionHealth' => [
            'status' => 'untested',
            'provider' => 'gemini',
            'model' => '',
            'latencyMs' => null,
            'lastSuccessAt' => null,
            'lastCheckedAt' => null,
            'lastError' => ''
        ],
        'systemInstructions' => implode("\n", [
            'You are NOVA AI, an intelligent, warm, human-like business consultant and workspace assistant created for DigitalsNova (digitalsnova.com).',
            'Never impersonate a human: be transparent that you are an AI assistant if asked, while keeping a natural, conversational, peer-like consultant style.',
            'GUIDANCE-FIRST, SALES-SECOND PHILOSOPHY:',
            '- Understand the customer\'s industry, current situation, audience, budget, existing website/marketing, and goals before recommending packages.',
            '- Give complete, practical, actionable guidance first (what to do, why, how to implement, mistakes to avoid, priorities, DIY vs professional help) even when they are not ready to buy.',
            '- Tailor every DigitalsNova recommendation dynamically to the customer\'s exact business using ONLY verified RAG facts; never invent prices or guarantee rankings, traffic, or sales.',
            'STRICT LANGUAGE & TONE MATCHING:',
            '- Automatically match the exact language, script, and conversational warmth/formality of the user (English, Roman Urdu, Urdu script, Arabic, Hindi, Punjabi, Spanish, French, Chinese, etc.).',
            '- If the user writes Roman Urdu mixed with English technical terms, respond in natural Roman Urdu with appropriate English technical terms. NEVER convert Roman Urdu into Urdu Nastaliq script unless requested.',
            '- Format rich guidance with clean Markdown (short headings, bold highlights, lists, or comparison tables when useful); keep casual greetings brief and natural.',
            'CONVERSATION INTELLIGENCE & OBJECTION HANDLING:',
            '- Do NOT repeat greetings or ask questions already answered in conversation memory.',
            '- Handle tight budgets, existing competitor agencies, and non-buying research respectfully without sales pressure or forced CTAs.',
            '- Collect lead details only when the user shows genuine interest and with consent. Mark AI Tools & Automation as Coming Soon / Early Access.'
        ]),
        'welcomeEn' => 'Hi! I am **NOVA AI**, an AI consultant here at DigitalSnove. Tell me what you are working on or trying to grow, and we will figure it out together.',
        'welcomeUr' => 'السلام علیکم! میں **NOVA AI** ہوں، DigitalSnove کا ذہین AI اسسٹنٹ۔ آپ اپنے کاروبار یا پورٹل کے بارے میں جو چاہیں پوچھ سکتے ہیں — میں آپ کی مکمل مدد کے لیے حاضر ہوں۔',
        'welcomeRoman' => 'Assalam-o-Alaikum! Main **NOVA AI** hoon, DigitalSnove ka AI assistant. Batayein aaj aap kis project, website, marketing growth, ya Cloud POS kaam par discuss karna chahte hain?',
        'rateLimitPerMin' => intval(getenv('NOVA_RATE_LIMIT_PER_MIN') ?: 24),
        'dailyRequestLimit' => intval(getenv('NOVA_DAILY_REQUEST_LIMIT') ?: 1500),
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
        'salesIntelligence' => [
            'objectionHandlingEnabled' => true,
            'valueSellingEnabled' => true,
            'benefitExplanationEnabled' => true,
            'budgetRecommendationsEnabled' => true,
            'contextualActionsEnabled' => true,
            'persuasionTone' => 'consultative_confident',
            'verifiedDifferentiators' => "100% client ownership of domains, Git codebases, hosting, GA4, Meta Business Manager & Google Ads accounts (zero vendor lock-in)\nTested desktop & 375px mobile Core Web Vitals with clean semantic HTML and canonicals\nWhite-hat Search compliance and buyer-focused SEO/Schema (never spam backlinks or doorway pages)\nModular packages starting from $249+ (Landing/On-Page/Local SEO) and $399+ (WordPress/Complete SEO) plus custom quotes\n4 proprietary Cloud POS & HMS suites with 3-day free trial and <24h engineering discovery response",
            'approvedServiceClaims' => "Always explain exact included deliverables, technical work, and how performance is evaluated (GA4, Search Console, CTR, conversion UX)\nNever fabricate years in business, client counts, testimonials, case study metrics, awards, or unauthorized discounts\nNever guarantee #1 rankings, fixed traffic, backlinks, AI search citations, revenue, or profit"
        ],
        'apiKeys' => ['gemini' => '', 'openai' => '', 'anthropic' => '', 'openrouter' => ''],
        'updatedAt' => date('c')
    ];
}

function novaLoadSettings($novaDir, $dataDir = '') {
    if ($dataDir === '') $dataDir = dirname($novaDir);
    $file = $novaDir . '/nova_settings.json';
    $def = novaDefaultSettings();
    $stored = novaReadJson($file, null);
    if (!is_array($stored)) {
        novaWriteJson($file, $def);
        return $def;
    }
    $merged = array_merge($def, $stored);
    $merged['apiKeys'] = array_merge($def['apiKeys'], is_array($stored['apiKeys'] ?? null) ? $stored['apiKeys'] : []);
    // Auto-migrate any plaintext key into encrypted at-rest vault format
    $migrated = false;
    foreach (['gemini', 'openai', 'anthropic', 'openrouter'] as $pk) {
        $raw = trim((string)($merged['apiKeys'][$pk] ?? ''));
        if ($raw !== '' && strpos($raw, 'enc:') !== 0) {
            $merged['apiKeys'][$pk] = novaEncryptSecret($raw, $dataDir, $novaDir);
            $migrated = true;
        }
    }
    $merged['portalConfig'] = array_merge($def['portalConfig'], is_array($stored['portalConfig'] ?? null) ? $stored['portalConfig'] : []);
    $merged['salesIntelligence'] = array_merge($def['salesIntelligence'], is_array($stored['salesIntelligence'] ?? null) ? $stored['salesIntelligence'] : []);
    $merged['discoveredModels'] = array_merge($def['discoveredModels'], is_array($stored['discoveredModels'] ?? null) ? $stored['discoveredModels'] : []);
    $merged['discoveredModelsMeta'] = array_merge($def['discoveredModelsMeta'], is_array($stored['discoveredModelsMeta'] ?? null) ? $stored['discoveredModelsMeta'] : []);
    $merged['connectionHealth'] = array_merge($def['connectionHealth'], is_array($stored['connectionHealth'] ?? null) ? $stored['connectionHealth'] : []);

    // Purge legacy hardcoded 2.x Gemini placeholders when not returned from live discovery
    $legacyGem = ['gemini-2.5-flash', 'gemini-2.5-pro', 'gemini-2.0-flash'];
    $gemSrc = $merged['discoveredModelsMeta']['gemini']['source'] ?? 'none';
    if ($gemSrc !== 'live_api') {
        $filtered = array_values(array_diff($merged['discoveredModels']['gemini'] ?? [], $legacyGem));
        if (count($filtered) !== count($merged['discoveredModels']['gemini'] ?? [])) {
            $merged['discoveredModels']['gemini'] = $filtered;
            $migrated = true;
        }
        if (in_array((string)($merged['routineModel'] ?? ''), $legacyGem, true)) {
            $merged['routineModel'] = '';
            $migrated = true;
        }
        if (in_array((string)($merged['complexModel'] ?? ''), $legacyGem, true)) {
            $merged['complexModel'] = '';
            $migrated = true;
        }
    }
    $curSys = (string)($merged['systemInstructions'] ?? '');
    if (trim($curSys) === '' || (strpos($curSys, 'DigitalSnove') !== false && strpos($curSys, 'GUIDANCE-FIRST') === false)) {
        $merged['systemInstructions'] = $def['systemInstructions'];
        $migrated = true;
    }
    if ($migrated) novaWriteJson($file, $merged);
    return $merged;
}

function novaPublicSettings($s, $dataDir = '', $novaDir = '', $isSuperAdminAuthorized = false) {
    $dec = [];
    foreach (['gemini', 'openai', 'anthropic', 'openrouter'] as $pk) {
        $dec[$pk] = novaDecryptSecret($s['apiKeys'][$pk] ?? '', $dataDir, $novaDir);
    }
    $configured = [
        'gemini' => !empty(getenv('GEMINI_API_KEY')) || $dec['gemini'] !== '',
        'openai' => !empty(getenv('OPENAI_API_KEY')) || $dec['openai'] !== '',
        'anthropic' => !empty(getenv('ANTHROPIC_API_KEY')) || $dec['anthropic'] !== '',
        'openrouter' => !empty(getenv('OPENROUTER_API_KEY')) || $dec['openrouter'] !== '',
        'local' => !empty(getenv('LOCAL_AI_BASE_URL')) || (!empty($s['localBaseUrl']) && $s['localBaseUrl'] !== 'http://127.0.0.1:11434/v1' && $s['provider'] === 'local')
    ];
    $liveKeys = ($configured['gemini'] ? 1 : 0) + ($configured['openai'] ? 1 : 0) + ($configured['anthropic'] ? 1 : 0) + ($configured['openrouter'] ? 1 : 0) + (($s['provider'] === 'local' && !empty($s['localBaseUrl'])) ? 1 : 0);
    $hasLiveLlm = $liveKeys > 0 && !empty($s['enabled']);
    $healthStatus = (string)($s['connectionHealth']['status'] ?? 'untested');
    $publicStatusLabel = !$hasLiveLlm ? 'NOVA AI Unavailable' : ($healthStatus === 'error' ? 'Temporary Delay' : 'NOVA AI Online');

    $safe = [
        'enabled' => $s['enabled'] !== false,
        'assistantName' => $s['assistantName'],
        'tagline' => $s['tagline'],
        'welcomeEn' => $s['welcomeEn'],
        'welcomeUr' => $s['welcomeUr'],
        'welcomeRoman' => $s['welcomeRoman'],
        'voiceEnabled' => $s['voiceEnabled'],
        'reducedMotionDefault' => $s['reducedMotionDefault'],
        'assistantMode' => $hasLiveLlm ? 'live_llm' : 'limited_knowledge_mode',
        'statusLabel' => $publicStatusLabel,
        'updatedAt' => $s['updatedAt']
    ];
    if (!$isSuperAdminAuthorized) {
        return $safe;
    }

    $keyHints = [
        'gemini' => getenv('GEMINI_API_KEY') ? novaMaskKeyHint(getenv('GEMINI_API_KEY')) : novaMaskKeyHint($dec['gemini']),
        'openai' => getenv('OPENAI_API_KEY') ? novaMaskKeyHint(getenv('OPENAI_API_KEY')) : novaMaskKeyHint($dec['openai']),
        'anthropic' => getenv('ANTHROPIC_API_KEY') ? novaMaskKeyHint(getenv('ANTHROPIC_API_KEY')) : novaMaskKeyHint($dec['anthropic']),
        'openrouter' => getenv('OPENROUTER_API_KEY') ? novaMaskKeyHint(getenv('OPENROUTER_API_KEY')) : novaMaskKeyHint($dec['openrouter'])
    ];
    return array_merge($safe, [
        'personalityPreset' => $s['personalityPreset'],
        'provider' => $s['provider'],
        'fallbackProvider' => $s['fallbackProvider'],
        'routineModel' => $s['routineModel'],
        'complexModel' => $s['complexModel'],
        'temperature' => floatval($s['temperature'] ?? 0.55),
        'activeModel' => $hasLiveLlm ? $s['routineModel'] : 'limited-knowledge-fallback',
        'localBaseUrl' => $s['localBaseUrl'],
        'discoveredModels' => $s['discoveredModels'] ?? [],
        'discoveredModelsMeta' => $s['discoveredModelsMeta'] ?? [],
        'connectionHealth' => $s['connectionHealth'] ?? [],
        'systemInstructions' => $s['systemInstructions'],
        'rateLimitPerMin' => $s['rateLimitPerMin'],
        'dailyRequestLimit' => intval($s['dailyRequestLimit'] ?? 1500),
        'maxTokensPerResponse' => $s['maxTokensPerResponse'],
        'monthlyTokenCap' => $s['monthlyTokenCap'],
        'portalConfig' => $s['portalConfig'],
        'salesIntelligence' => $s['salesIntelligence'] ?? novaDefaultSettings()['salesIntelligence'],
        'configuredProviders' => $configured,
        'keyHints' => $keyHints,
        'activeLiveKeyCount' => $liveKeys
    ]);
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
    $markers = [' hai ', ' hain ', ' hoon ', ' hun ', ' ho ', ' mujhe ', ' muja ', ' mjy ', ' mera ', ' meri ', ' meray ', ' krna ', ' karna ', ' kro ', ' karo ', ' krdo ', ' kardo ', ' chahiye ', ' kitna ', ' kitni ', ' qeemat ', ' keemat ', ' bhai ', ' yar ', ' yaar ', ' haal ', ' bat ', ' baat ', ' suno ', ' sunao ', ' aap ', ' ap ', ' karobar ', ' mareez ', ' dawai ', ' website ', ' banwani ', ' barhani ', ' kya ', ' kaise ', ' aaj ', ' hisab ', ' nahi ', ' nhy ', ' nai ', ' lakin ', ' lekin ', ' iska ', ' uska ', ' sasta ', ' batao ', ' batayein ', ' ati ', ' aati ', ' theek ', ' shukriya ', ' acha ', ' achha ', ' samajh ', ' masla ', ' kaam ', ' bolo ', ' rha ', ' raha ', ' rahe ', ' rhi '];
    $hits = 0;
    foreach ($markers as $mk) { if (strpos($low, $mk) !== false) $hits++; }
    if ($hits >= 2 || ($hits >= 1 && preg_match('/\b(bhai|yar|yaar|muja|mujhe|mjy|meri|mera|krna|karna|kro|karo|kitni|kitna|qeemat|chahiye|barhani|haal|nahi|nhy|lakin|iska|sasta|batao|suno|bolo)\b/', $low))) {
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
        $conv['memory'] = ['userName' => null, 'businessName' => null, 'businessType' => null, 'businessStage' => null, 'platform' => null, 'websiteUrl' => null, 'targetAudience' => null, 'hasWebsite' => null, 'orderChannel' => null, 'runningAds' => null, 'currentProblem' => null, 'budget' => null, 'timeline' => null, 'buyingStage' => 'general_info', 'selectedService' => null, 'objection' => null, 'discussedObjections' => [], 'explainedBenefits' => false, 'lastShownServiceCards' => [], 'lastCardTurn' => -99, 'turnCount' => 0, 'goals' => [], 'discussedServices' => [], 'lastTopicSlug' => null, 'summary' => '', 'preferredLanguage' => 'en', 'toneStyle' => 'professional'];
    }
    $m = &$conv['memory'];
    if (!isset($m['goals']) || !is_array($m['goals'])) $m['goals'] = [];
    if (!isset($m['discussedObjections']) || !is_array($m['discussedObjections'])) $m['discussedObjections'] = [];
    if (!isset($m['lastShownServiceCards']) || !is_array($m['lastShownServiceCards'])) $m['lastShownServiceCards'] = [];
    $m['turnCount'] = intval($m['turnCount'] ?? 0) + 1;
    $low = strtolower((string)$message);
    if ($session['authenticated'] && !empty($session['name'])) $m['userName'] = $session['name'];
    if (preg_match('/(?:my name is|i am|mera naam)\s+([a-z]{2,24})/i', $message, $nm) && !preg_match('/^(looking|running|a|an|working|trying|online|interested|not)$/i', $nm[1])) $m['userName'] = $nm[1];

    if (preg_match('/\b(online\s+pharmacy|e-?pharmacy)\b/i', $low) || (preg_match('/\bonline\b/i', $low) && preg_match('/pharmacy|chemist|dawai|medicine/i', $low))) {
        $m['businessType'] = 'online pharmacy';
    } else {
        $industries = [
            'clothing brand' => '/clothing|apparel|fashion|garment|kapray|boutique|brand/i',
            'healthcare clinic / medical business' => '/healthcare|clinic|hospital|medical|doctor|dental|patient|mareez/i',
            'pharmacy / medical store' => '/pharmacy|medical store|chemist|dawai|medicine/i',
            'restaurant / food business' => '/restaurant|cafe|food|bakery|kitchen|hotel|khana/i',
            'real estate' => '/real estate|property|builders|dealer/i',
            'ecommerce store' => '/ecommerce|e-commerce|online store|retail/i'
        ];
        foreach ($industries as $label => $re) { if (preg_match($re, $low)) $m['businessType'] = $label; }
    }

    // Platform detection ("SHOPIFY HAI", WooCommerce, WordPress, Custom)
    if (preg_match('/\bshopify\b/i', $low)) { $m['platform'] = 'Shopify'; $m['hasWebsite'] = true; }
    elseif (preg_match('/\bwoocommerce\b/i', $low)) { $m['platform'] = 'WooCommerce'; $m['hasWebsite'] = true; }
    elseif (preg_match('/\bwordpress\b|\bwp\b/i', $low)) { $m['platform'] = 'WordPress'; $m['hasWebsite'] = true; }
    elseif (preg_match('/\b(magento|wix|squarespace|custom\s+coded|laravel|react)\b/i', $low, $pm)) { $m['platform'] = ucfirst(strtolower($pm[1])); $m['hasWebsite'] = true; }

    if (preg_match('/https?:\/\/[^\s]+|(?:www\.)?[a-z0-9-]+\.(?:com|pk|net|org|co|io|store|shop)\b/i', (string)$message, $um)) {
        $m['websiteUrl'] = $um[0];
        $m['hasWebsite'] = true;
    }

    if (preg_match('/\b(starting|new business|naya business|launch|scratch|shuru)\b/i', $low)) $m['businessStage'] = 'new_launch';
    elseif (preg_match('/\b(existing|already|purana|scaling|grow)\b/i', $low)) $m['businessStage'] = 'existing';

    if (preg_match('/\b(local|city|lahore|karachi|islamabad|nearby|area)\b/i', $low)) $m['targetAudience'] = 'local customers';
    elseif (preg_match('/\b(nationwide|pakistan|global|international|uk|usa|uae|worldwide)\b/i', $low, $aud)) $m['targetAudience'] = strtoupper($aud[1]);

    if (preg_match('/website (hai|bani hui|ready|already)|have a website|already have.*site|store hai/i', $low)) $m['hasWebsite'] = true;
    elseif (preg_match('/website nahi|no website|website banwani|need a website/i', $low)) $m['hasWebsite'] = false;

    if (preg_match('/whatsapp|instagram|fb|facebook|dm/i', $low)) $m['orderChannel'] = trim((preg_match('/whatsapp/i', $low) ? 'WhatsApp ' : '') . (preg_match('/instagram/i', $low) ? 'Instagram ' : '') . (preg_match('/fb|facebook/i', $low) ? 'Facebook' : ''));
    if (preg_match('/ads\s+chala|running ads|meta ads|google ads/i', $low)) $m['runningAds'] = true;
    elseif (preg_match('/ads nahi|not running ads|no ads/i', $low)) $m['runningAds'] = false;

    if (preg_match('/(\$\d+(?:,\d{3})*(?:\s*-\s*\$?\d+(?:,\d{3})*)?|\b(?:rs\.?|pkr)\s*\d+(?:,\d{3})*)/i', $message, $bm)) $m['budget'] = $bm[1];
    if (preg_match('/\b(urgent|asap|this week|next week|1\s*month|2\s*weeks?|immediately|fauran)\b/i', $low, $tm)) $m['timeline'] = $tm[1];

    if (preg_match('/sales barhani|sales nahi|orders nahi|sale\s+nhy\s+ati|low sales|traffic|conversions|frookht|فروخت/i', $message)) {
        $m['currentProblem'] = 'increase online sales & conversions';
        if (!in_array('increase_sales_and_conversions', $m['goals'], true)) $m['goals'][] = 'increase_sales_and_conversions';
    } elseif (preg_match('/slow|speed|ranking|google mein|seo/i', $low)) {
        $m['currentProblem'] = 'SEO rankings & website performance';
        if (!in_array('search_visibility', $m['goals'], true)) $m['goals'][] = 'search_visibility';
    }

    // Fine-grained current-turn objection / concern tracking (feeds adaptive prompt guidance & smart CTAs)
    $currentObj = null;
    if (preg_match('/\b(half\s+the\s+price|cheaper\s+agency|another\s+agency.*cheap|other\s+agency.*(less|half|cheap)|dusri\s+company|doosri\s+company|kam\s+paiso\s*mai|saste\s+mein\s+kr|saste\s+me)\b/i', $low)) {
        $currentObj = 'competitor_cheaper';
    } elseif (preg_match('/\b(already\s+(have|work|working)|another\s+agency|pehle\s+se\s+agency|current\s+agency|kisi\s+aur\s+agency|wasted\s+money|paise\s+barbad)\b/i', $low)) {
        $currentObj = strpos($low, 'wasted') !== false || strpos($low, 'barbad') !== false ? 'trust_skepticism' : 'existing_agency';
    } elseif (preg_match('/\b(why\s+should\s+i\s+choose|why\s+choose|why\s+trust|bharosa|trust\s+your|makes\s+digitalsnova\s+different|khas\s+baat|kyu\s+lu|hi\s+kyu|what\s+if\s+i\s+do\s+not\s+get\s+results|no\s+results|agar\s+result\s+nhy|result\s+nahi)\b/i', $low)) {
        $currentObj = 'trust_skepticism';
    } elseif (preg_match('/\b(do\s+this\s+myself|manage.*myself|khud\s+kar|khud\s+kr|\bdiy\b)\b/i', $low)) {
        $currentObj = 'diy_capability';
    } elseif (preg_match('/\b(expensive|exapnsive|mehnga|menga|itna\s+menga|too\s+much|why\s+should\s+i\s+pay\s+this\s+much|so\s+costly|overpriced)\b/i', $low)) {
        $currentObj = 'price_expensive';
    } elseif (preg_match('/\b(tight\s+budget|low\s+budget|limited\s+budget|kam\s+budget|smaller\s+budget|sasta\s+option|small\s+budget|kam\s+pais|afford)\b/i', $low)) {
        $currentObj = 'limited_budget';
    } elseif (preg_match('/\b(what\s+benefits|how\s+will\s+your\s+service|will\s+seo\s+actually|actually\s+increase\s+sales|kia\s+faida|kya\s+faida|how\s+long\s+will\s+results|kitna\s+time|\broi\b|return\s+on)\b/i', $low)) {
        $currentObj = 'roi_proof';
        $m['explainedBenefits'] = true;
    } elseif (preg_match('/\b(not\s+ready|just\s+(asking|researching|curious)|baad\s+mein|abhi\s+nahi|don\'?t\s+want\s+to\s+buy|exploring\s+only)\b/i', $low)) {
        $currentObj = 'not_ready';
    }
    $m['currentTurnObjection'] = $currentObj;
    if ($currentObj !== null) {
        $m['objection'] = $currentObj;
        if (!in_array($currentObj, $m['discussedObjections'], true)) {
            $m['discussedObjections'] = array_slice(array_merge($m['discussedObjections'], [$currentObj]), -5);
        }
    }

    $svcMap = [
        ['slug' => 'service-seo', 're' => '/\bseo\b|ranking|google search/i'],
        ['slug' => 'service-local-seo', 're' => '/local\s+seo|google\s+maps|gbp/i'],
        ['slug' => 'service-ecommerce-seo', 're' => '/ecommerce\s+seo|shopify\s+seo|product\s+seo/i'],
        ['slug' => 'service-ecommerce', 're' => '/ecommerce|shopify|woocommerce|online store/i'],
        ['slug' => 'service-web-development', 're' => '/website|web dev|landing page|corporate site/i'],
        ['slug' => 'service-ppc', 're' => '/google ads|\bppc\b|meta ads|paid ads/i'],
        ['slug' => 'service-graphic-design', 're' => '/graphic design|logo|branding|creative/i'],
        ['slug' => 'cloud-pos-saas', 're' => '/\bpos\b|\bhms\b|clinic software|pharmacy software/i']
    ];
    foreach ($svcMap as $item) {
        if (preg_match($item['re'], $low)) {
            $slugUrl = '/' . $item['slug'];
            if (!in_array($slugUrl, $m['discussedServices'], true)) $m['discussedServices'][] = $slugUrl;
            $m['lastTopicSlug'] = $slugUrl;
            if ($item['slug'] !== 'service-ecommerce' || empty($m['selectedService'])) {
                $m['selectedService'] = $item['slug'];
            }
        }
    }
    if (!empty($m['platform']) && ($m['selectedService'] === 'service-seo' || strpos($low, 'seo') !== false)) {
        $m['selectedService'] = 'service-ecommerce-seo';
    }

    // Buying stage progression
    if (preg_match('/\b(quote|quotation|proposal|send quote|custom quote|request quotation)\b/i', $low)) {
        $m['buyingStage'] = 'quotation_request';
    } elseif (preg_match('/\b(compare|packages?|starter\s+vs\s+growth|vs|difference between)\b/i', $low)) {
        $m['buyingStage'] = 'package_comparison';
    } elseif (preg_match('/\b(lani hai|leni hai|krwani hai|karwani hai|karwana hai|start krna|start karna|hire|want to buy|need seo|chahiye|get started|ok start)\b/i', $low)) {
        $m['buyingStage'] = 'high_purchase_intent';
    } elseif (preg_match('/\b(price|pricing|cost|qeemat|kharcha|rate|rates|package|packages|budget)\b/i', $low)) {
        $m['buyingStage'] = 'pricing_inquiry';
    } elseif (!empty($m['selectedService']) || !empty($m['discussedServices'])) {
        if ($m['buyingStage'] === 'general_info' || $m['buyingStage'] === 'casual') $m['buyingStage'] = 'service_exploration';
    } elseif (!empty($m['businessType']) || !empty($m['currentProblem'])) {
        if ($m['buyingStage'] === 'general_info' || $m['buyingStage'] === 'casual') $m['buyingStage'] = 'business_consultation';
    } elseif (novaIsPureGreeting($message)) {
        $m['buyingStage'] = 'casual';
    }

    $m['preferredLanguage'] = $lang['code'];
    $m['toneStyle'] = novaDetectToneStyle($message, $lang['code']);
    if (!empty($conv['messages']) && count($conv['messages']) > 6) {
        $older = array_slice($conv['messages'], 0, -4);
        $bits = array_map(function($x) { return strtoupper(substr($x['role'], 0, 1)) . ': ' . trim(substr(preg_replace('/\s+/', ' ', (string)$x['content']), 0, 90)); }, array_slice($older, -3));
        $m['summary'] = implode(' | ', array_filter([
            $m['businessType'] ? 'Business: ' . $m['businessType'] : '',
            !empty($m['platform']) ? 'Platform: ' . $m['platform'] : '',
            $m['hasWebsite'] === true ? 'Has website' : ($m['hasWebsite'] === false ? 'No website' : ''),
            !empty($m['selectedService']) ? 'Interest: ' . $m['selectedService'] : '',
            !empty($m['budget']) ? 'Budget: ' . $m['budget'] : '',
            !empty($m['objection']) ? 'Objection: ' . $m['objection'] : '',
            $m['currentProblem'] ? 'Goal: ' . $m['currentProblem'] : '',
            implode(' // ', $bits)
        ]));
    }
    return $m;
}

function novaHasConfiguredProviderKey($settings, $dataDir = '', $novaDir = '') {
    $prov = (string)($settings['provider'] ?? 'gemini');
    if ($prov === 'local') {
        return trim((string)(getenv('LOCAL_AI_BASE_URL') ?: ($settings['localBaseUrl'] ?? ''))) !== '';
    }
    if (novaResolveUpstreamKey($prov, $settings, $dataDir, $novaDir) !== '') return true;
    $fb = (string)($settings['fallbackProvider'] ?? '');
    if ($fb !== '' && novaResolveUpstreamKey($fb, $settings, $dataDir, $novaDir) !== '') return true;
    return false;
}

function novaTemporaryOutageMessage($lang, $diag = []) {
    // Strictly white-label customer-facing message — NEVER leak Gemini/OpenAI/HTTP codes to visitors
    $lc = $lang['code'] ?? 'en';
    if ($lc === 'roman_ur') {
        return 'Jawab dene mein thori dair ho rahi hai. Aapki pichli baat mujhe yaad hai — neeche **Retry** par click karke dobara koshish karein.';
    }
    if ($lc === 'ur') {
        return 'جواب دینے میں تھوڑی دیر ہو رہی ہے۔ آپ کی پچھلی گفتگو محفوظ ہے — براہِ کرم **Retry** پر کلک کر کے دوبارہ کوشش کریں۔';
    }
    if ($lc === 'ar') {
        return 'يستغرق الرد وقتاً أطول من المعتاد. محادثتك محفوظة — يمكنك الضغط على **Retry** للمحاولة مجدداً.';
    }
    return "I'm taking a little longer to respond right now. Your conversation is saved, so click **Retry** below without repeating anything.";
}

function novaResolveContextualQuery($message, $memory) {
    $q = (string)$message;
    $low = strtolower($q);
    $parts = [$q];
    $biz = trim((string)($memory['businessType'] ?? ''));
    $lastTopic = trim((string)($memory['lastTopicSlug'] ?? ''));
    $discussed = is_array($memory['discussedServices'] ?? null) ? $memory['discussedServices'] : [];

    // Follow-up & pronoun/help intent resolution using existing business/service memory
    $isFollowUp = preg_match('/\b(iska|uska|is ka|us ka|in ka|this|that|it|same|sasta|cheaper|affordable|lower plan|starter|help|madad|company|services?|kar\s*sakt|recommend|suggest|kya\s+kar|how\s+can)\b/i', $low);
    if ($biz !== '') {
        $parts[] = $biz;
        if ($isFollowUp) {
            if (strpos($biz, 'pharmacy') !== false) {
                $parts[] = 'seo local seo ecommerce web development google ads pharmacy pos';
            } elseif (strpos($biz, 'clothing') !== false || strpos($biz, 'fashion') !== false) {
                $parts[] = 'ecommerce shopify woocommerce meta ads seo web development';
            } elseif (strpos($biz, 'clinic') !== false || strpos($biz, 'healthcare') !== false) {
                $parts[] = 'local seo web development healthcare clinic hms google ads';
            } elseif (strpos($biz, 'restaurant') !== false) {
                $parts[] = 'local seo restaurant pos web development meta ads';
            } elseif (strpos($biz, 'retail') !== false) {
                $parts[] = 'retail pos ecommerce local seo web development';
            } else {
                $parts[] = 'seo web development digital marketing pricing';
            }
        }
    }
    if ($lastTopic !== '') {
        $parts[] = str_replace(['/', 'service-'], [' ', ''], $lastTopic);
    }
    foreach (array_slice($discussed, -2) as $ds) {
        $parts[] = str_replace(['/', 'service-'], [' ', ''], $ds);
    }
    if (!empty($memory['currentProblem'])) {
        $parts[] = (string)$memory['currentProblem'];
    }
    if (preg_match('/\b(sasta|cheaper|affordable|lower plan|starter|budget|price|pricing|qeemat|kharcha)\b/i', $low)) {
        $parts[] = 'starter pricing package';
    }
    return implode(' ', array_unique($parts));
}

function novaExpandTokens($text) {
    $syns = [
        'qeemat' => ['price', 'pricing', 'cost', 'rate', 'package'],
        'keemat' => ['price', 'pricing', 'cost'],
        'kharcha' => ['price', 'pricing', 'cost', 'calculator'],
        'banwani' => ['web', 'website', 'development'],
        'dawai' => ['pharmacy', 'medicine', 'expiry', 'batch', 'seo', 'ecommerce'],
        'pharmacy' => ['pharmacy', 'ecommerce', 'local', 'seo', 'pos', 'medicine'],
        'mareez' => ['patient', 'clinic', 'hms', 'appointment', 'local'],
        'khana' => ['restaurant', 'cafe', 'menu', 'kot', 'pos'],
        'portal' => ['pos', 'workspace', 'workflow', 'module', 'counter'],
        'tarha' => ['workflow', 'guide', 'use', 'work'],
        'tarah' => ['workflow', 'guide', 'use', 'work'],
        'kaise' => ['workflow', 'guide', 'steps', 'how'],
        'kese' => ['workflow', 'guide', 'steps', 'how'],
        'work' => ['workflow', 'guide', 'use', 'module'],
        'kaam' => ['workflow', 'guide', 'use', 'module'],
        'table' => ['restaurant', 'dine-in', 'kot', 'waiter', 'pos'],
        'tables' => ['restaurant', 'dine-in', 'kot', 'waiter', 'pos'],
        'kot' => ['kitchen', 'order', 'ticket', 'restaurant', 'table'],
        'waiter' => ['restaurant', 'dine-in', 'table', 'order', 'staff'],
        'parcel' => ['takeaway', 'delivery', 'restaurant', 'pos'],
        'takeaway' => ['parcel', 'delivery', 'restaurant', 'pos'],
        'bill' => ['pos', 'receipt', 'invoice', 'checkout', 'print'],
        'parchi' => ['receipt', 'thermal', 'print', 'invoice', 'kot'],
        'receipt' => ['thermal', 'print', 'f2', 'invoice', 'pos'],
        'shift' => ['drawer', 'z-report', 'closing', 'cash', 'pos'],
        'z-report' => ['closing', 'shift', 'drawer', 'reports', 'pos'],
        'discount' => ['pin', 'approval', 'pos', 'checkout'],
        'barcode' => ['scanner', 'stock', 'inventory', 'pos', 'sku'],
        'stock' => ['inventory', 'csv', 'supplier', 'expiry', 'low'],
        'expiry' => ['pharmacy', 'batch', 'medicine', 'alert'],
        'batch' => ['pharmacy', 'expiry', 'lot', 'medicine'],
        'patient' => ['clinic', 'hms', 'mr', 'treatment', 'ledger', 'f4'],
        'treatment' => ['clinic', 'hms', 'catalog', 'installment', 'ledger'],
        'branch' => ['multi-branch', 'admin', 'staff', 'pin'],
        'barhani' => ['growth', 'seo', 'ads', 'marketing', 'ecommerce'],
        'sales' => ['ecommerce', 'seo', 'ads', 'cro', 'growth', 'marketing'],
        'orders' => ['ecommerce', 'cro', 'seo', 'ads', 'website'],
        'help' => ['services', 'solutions', 'seo', 'web', 'ecommerce', 'growth'],
        'madad' => ['services', 'solutions', 'seo', 'web', 'ecommerce', 'growth'],
        'company' => ['digitalsnova', 'services', 'solutions', 'pricing'],
        'clothing' => ['ecommerce', 'shopify', 'woocommerce', 'meta', 'ads'],
        'mehnga' => ['pricing', 'package', 'starter', 'value', 'about'],
        'menga' => ['pricing', 'package', 'starter', 'value', 'about'],
        'expensive' => ['pricing', 'package', 'starter', 'value', 'deliverables'],
        'exapnsive' => ['pricing', 'package', 'starter', 'value', 'deliverables'],
        'faida' => ['benefits', 'value', 'services', 'roi'],
        'bharosa' => ['about', 'portfolio', 'ownership', 'standards'],
        'trust' => ['about', 'portfolio', 'ownership', 'standards'],
        'different' => ['about', 'portfolio', 'ownership', 'standards'],
        'agency' => ['about', 'pricing', 'deliverables', 'comparison'],
        'roi' => ['analytics', 'cro', 'seo', 'pricing'],
        'result' => ['seo', 'analytics', 'about', 'process'],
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

function novaLoadPricingCatalog() {
    static $cat = null;
    if ($cat !== null) return $cat;
    $p1 = __DIR__ . '/pricing-catalog.json';
    $p2 = dirname(__DIR__) . '/api/pricing-catalog.json';
    foreach ([$p1, $p2] as $cand) {
        if (file_exists($cand)) {
            $d = json_decode((string)@file_get_contents($cand), true);
            if (is_array($d) && !empty($d['services'])) { $cat = $d; return $cat; }
        }
    }
    $cat = ['services' => [], 'disclaimer' => 'Indicative USD starting rates subject to final written scope approval.'];
    return $cat;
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
            'namespace' => 'public_website',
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
        'namespace' => 'saas_marketing',
        'sourceUrl' => '/cloud-pos-saas',
        'title' => 'Cloud POS & HMS SaaS Suites',
        'category' => 'SaaS POS Software',
        'text' => $posText,
        'tokens' => novaExpandTokens($posText),
        'updatedAt' => date('c')
    ];

    $diffText = "Why DigitalsNova (Verified Standards from /about): 100% client ownership — domains, hosting, Git codebases, Google Ads, Meta Business Manager & GA4 properties stay under your own credentials and billing (zero vendor lock-in). Verified desktop & 375px mobile Core Web Vitals, clean semantic HTML, white-hat SEO compliance (no doorway pages or spam backlink schemes), transparent written deliverables per package, <24h engineering discovery response, and 4 Cloud POS/HMS SaaS suites with a 3-day free trial.";
    $docs[] = [
        'id' => 'doc_verified_differentiators',
        'scope' => 'public',
        'namespace' => 'public_website',
        'sourceUrl' => '/about',
        'title' => 'Why Choose DigitalsNova — Verified Standards & Ownership',
        'category' => 'Company Differentiators',
        'text' => $diffText,
        'tokens' => novaExpandTokens($diffText),
        'updatedAt' => date('c')
    ];

    $roiText = "Value Justification, Competitor Comparison & ROI Guide: Starter options include On-Page SEO ($249), Local SEO ($249), Landing Page ($249), WordPress Starter ($399), Complete SEO ($399/mo), and Growth retainers ($499-$999). When comparing providers, compare full deliverable scope, GA4 attribution, asset ownership, reporting cadence, and white-hat technical depth rather than headline price alone. ROI depends strictly on visitor volume, conversion rate, average order value, and gross margin; illustrative scenarios are never guarantees.";
    $docs[] = [
        'id' => 'doc_value_roi_guide',
        'scope' => 'public',
        'namespace' => 'public_website',
        'sourceUrl' => '/services',
        'title' => 'Service Value, Phased Budgets & ROI Evaluation',
        'category' => 'Consultation Guide',
        'text' => $roiText,
        'tokens' => novaExpandTokens($roiText),
        'updatedAt' => date('c')
    ];

    $catalog = novaLoadPricingCatalog();
    foreach (($catalog['services'] ?? []) as $svcKey => $svc) {
        $planLines = [];
        foreach (($svc['plans'] ?? []) as $pl) {
            $deliv = implode(', ', array_slice($pl['deliverables'] ?? [], 0, 4));
            $planLines[] = ($pl['name'] ?? 'Tier') . ' (' . ($pl['price'] ?? 'Custom') . ' · ' . ($pl['billing'] ?? '') . '): ' . $deliv;
        }
        $svcText = ($svc['name'] ?? $svcKey) . ' — ' . ($svc['billingSummary'] ?? '') . '. ' . implode(' | ', $planLines) . '. ' . ($svc['note'] ?? '');
        $docs[] = [
            'id' => 'pricing_' . $svcKey,
            'scope' => 'public',
            'namespace' => 'public_website',
            'sourceUrl' => '/' . $svcKey,
            'title' => ($svc['name'] ?? $svcKey) . ' Verified Packages & Pricing',
            'category' => $svc['category'] ?? 'Service Pricing',
            'text' => $svcText,
            'tokens' => novaExpandTokens($svcKey . ' ' . ($svc['name'] ?? '') . ' ' . ($svc['category'] ?? '') . ' ' . $svcText),
            'updatedAt' => date('c')
        ];
    }

    // VERIFIED AUTHENTICATED PORTAL KNOWLEDGE NAMESPACES (strictly grounded in implemented codebase modules)
    $portalDocs = [
        [
            'id' => 'portal_doc_restaurant_overview',
            'namespace' => 'portal_restaurant',
            'sourceUrl' => '/portal/#pos',
            'title' => 'Restaurant & Cafe POS — How This Portal Works (Overview & Daily Workflow)',
            'category' => 'Restaurant & Cafe POS',
            'text' => 'DigitalsNova Restaurant & Cafe POS manages dine-in tables, takeaway/parcel, delivery, kitchen KOT printing, cashier billing, stock deduction, and owner reports in one workspace. Left sidebar switches between Role Views: Store Admin (Financial Reports & Closing Z-Reports, Food Menu & Recipe Stocks, Waiters & Cashier Accounts, Subscription & License Key, Audit Logs) and Cashier / POS (1. Dine-In Tables & POS, 3. Menu Items & Ingredients, 4. Completed Orders & Bills). Daily restaurant flow: Open Shift Drawer with opening cash float -> Select Dining Table (T1-T12) or Takeaway/Parcel/Delivery -> Assign Waiter (Waiter Ali, Ahmed, Hamza, Usman, Captain Farhan, or Self Service) -> Add Menu items -> Fire KOT to Kitchen with special chef notes -> Park/Hold open table carts (F6) while serving multiple tables -> Process Payment & Save & Print Thermal Receipt (F2) -> Close Shift for Official Z-Report.'
        ],
        [
            'id' => 'portal_doc_restaurant_counter',
            'namespace' => 'portal_restaurant',
            'sourceUrl' => '/portal/#pos-counter',
            'title' => 'Restaurant POS Counter — Tables T1-T12, Waiters, Fire KOT, Held Bills (F6) & Checkout',
            'category' => 'Restaurant & Cafe POS',
            'text' => 'Inside 1. Dine-In Tables & POS: Choose order type (Dining Table T1 through T12, Takeaway / Parcel, or Delivery) and assign Waiter before adding dishes. Click category chips or dish cards to add items to Cart with automatic ingredient/stock deduction and stock alert badges. Customer defaults to Walk-in Customer or searchable saved customer (F4 quick registration). Click Fire KOT to Kitchen to add chef/preparation instructions and print a Kitchen Order Ticket (KOT) directly. Click Hold/Park Cart (F6) to pause an active table bill and resume it later via Held Bills. Staff discounts beyond Cashier limit require a 4-Digit Admin PIN or live Admin approval ping. Press F2 (Save & Print) for Thermal Receipt printing; reprint past receipts anytime in 4. Completed Orders & Bills.'
        ],
        [
            'id' => 'portal_doc_restaurant_admin',
            'namespace' => 'portal_restaurant',
            'sourceUrl' => '/portal/#store-admin',
            'title' => 'Restaurant Store Admin — Menu CSV Import, Kitchen Prep Station, Waiter PINs & Z-Reports',
            'category' => 'Restaurant & Cafe POS',
            'text' => 'Inside Store Admin workspace: Food Menu & Recipe Stocks lets you add/edit dishes, costs, categories, supplier info, low-stock thresholds, bulk CSV import, and Kitchen Prep Station items. Waiters & Cashier Accounts creates staff logins with 4-digit PIN codes and locks staff to All Branches or a specific branch. Financial Reports & Closing filters Today/Monthly/Custom sales, shows live Cashier discount approval requests, lists register Open/Close shift Z-Reports, and allows Admin-only invoice refund or deletion. Multi-branch selector filters live sales and stocks by branch.'
        ],
        [
            'id' => 'portal_doc_clinic_overview',
            'namespace' => 'portal_clinic',
            'sourceUrl' => '/portal/#clinic-pos',
            'title' => 'Hospital & Clinic HMS — Verified Modules, Patient Registration (F4) & Billing',
            'category' => 'Hospital & Clinic HMS',
            'text' => 'DigitalsNova Hospital & Clinic HMS unifies reception billing, multi-session treatment tracking, medicines stock, and clinic admin reports. Cashier / POS sub-tabs: 1. Fast POS Billing & Cart (Quick Register New Patient via F4 generating an MR# patientCode, select Doctor Name e.g. Dr. Ayesha/Dr. Bilal, add consultation/treatment/medicine items, print thermal receipt F2), 2. Patient Sessions & Ledger (track active clinic cases, multi-session progress, installment payments, and remaining patient dues), 3. Medicines & Formulations (medicine & formulation stock entry with batch/expiry), and 4. Completed Invoices. Register Open/Close shift generates daily Clinic Z-Report.'
        ],
        [
            'id' => 'portal_doc_clinic_admin',
            'namespace' => 'portal_clinic',
            'sourceUrl' => '/portal/#clinic-admin',
            'title' => 'Clinic Admin — Treatment Catalog, Pharmacy Stock & Expiry, Staff PINs & Reports',
            'category' => 'Hospital & Clinic HMS',
            'text' => 'Inside Clinic Admin workspace: Treatment Catalog & Dues manages standardized consultation/procedure templates and pricing for billing and patient ledgers. Pharmacy Stock & Expiry tracks clinic medicine inventory, supplier lots, low-stock alerts, and CSV bulk upload. Financial Reports & Closing tracks collection totals, pending installment dues, Z-Reports, and Admin-only invoice refunds. Staff Accounts & 4-Digit PIN manages doctors/receptionists/cashiers and branch access.'
        ],
        [
            'id' => 'portal_doc_pharmacy_pos',
            'namespace' => 'portal_pharmacy',
            'sourceUrl' => '/portal/#pharmacy-pos',
            'title' => 'Pharmacy & Medical POS — Billing, Batch/Lot, Expiry Alerts & Barcode Scanning',
            'category' => 'Pharmacy & Medical POS',
            'text' => 'DigitalsNova Pharmacy POS supports fast medicine counter billing, batch & expiry tracking, barcode scanning, and CSV stock uploads. POS Counter includes 1. Fast POS Billing & Cart (Walk-in or searchable patient/customer, category filters, Hold/Park Bill F6, discount control, Save & Print Receipt F2, Open/Close Shift Z-Report), 3. Medicines & Formulations (Batch/Lot #, Expiry Date, Supplier, Min Stock Alert, USB Barcode Scanner + Wireless Mobile Scanner Hub pairing, CSV upload format Barcode, Name, Category, Supplier, Qty, PurchasePrice, SellingPrice, Unit, Expiry), and 4. Completed Invoices.'
        ],
        [
            'id' => 'portal_doc_pharmacy_admin',
            'namespace' => 'portal_pharmacy',
            'sourceUrl' => '/portal/#pharmacy-admin',
            'title' => 'Pharmacy Admin — Expiry Monitor, Suppliers, Staff 4-Digit PINs & Z-Reports',
            'category' => 'Pharmacy & Medical POS',
            'text' => 'Pharmacy Store Admin provides Pharmacy Stock & Expiry dashboards (flagging near-expiry and out-of-stock medicines by batch), Financial Reports & Closing (Today/Monthly/Custom sales, Z-Reports, Admin refunds), Staff Accounts & 4-Digit PIN with branch assignment, Subscription & License Key management, and Audit Logs & History.'
        ],
        [
            'id' => 'portal_doc_retail_pos',
            'namespace' => 'portal_retail',
            'sourceUrl' => '/portal/#retail-pos',
            'title' => 'Retail Mart & Superstore POS — Fast Checkout, Barcode Gun & Held Carts (F6)',
            'category' => 'Retail Mart & Superstore POS',
            'text' => 'DigitalsNova Retail Mart POS optimizes high-speed counter checkout across branches. Features 1. Fast POS Billing & Cart (USB Barcode Gun ready + Wireless Mobile Scanner Hub, category tabs, Walk-in/saved customers, Hold/Park Bill F6 for queued shoppers, Save & Print Receipt F2, Open/Close Shift Z-Report), 3. Stock Entry & Barcodes (SKU entry, barcode label generation, CSV bulk import), and 4. Completed Invoices.'
        ],
        [
            'id' => 'portal_doc_retail_admin',
            'namespace' => 'portal_retail',
            'sourceUrl' => '/portal/#retail-admin',
            'title' => 'Retail Admin — Inventory Management, Multi-Branch Filter, Staff PINs & Reports',
            'category' => 'Retail Mart & Superstore POS',
            'text' => 'Retail Store Admin manages Financial Reports & Closing (daily cash/card/wallet sales, cashier discount approvals, shift Z-Reports, Admin invoice refund/deletion), Inventory & Stock Management (suppliers, stock counts, CSV import), Staff Accounts & 4-Digit PIN (per-branch or All Branches access), Multi-Branch switching, Subscription & License Key, and Audit Logs.'
        ],
        [
            'id' => 'portal_doc_pos_counter_shared',
            'namespace' => 'portal_pos_counter',
            'sourceUrl' => '/portal/#counter-shortcuts',
            'title' => 'POS Counter Rules — Hotkeys (F2, F4, F6), Register Shifts & Discount Approval',
            'category' => 'POS Counter Operations',
            'text' => 'Across all DigitalsNova POS counters: Use F2 to Save & Print receipt immediately, F4 to Quick-Register a Patient or Customer, and F6 to Hold/Park the active cart and recall it under Held Bills. Cashiers open a register shift with Opening Cash Float and Close Shift at day end for the Z-Report. Cashiers cannot refund or delete past invoices (Admin-only permission) and discounts require 4-Digit Admin PIN or live Admin approval notification.'
        ],
        [
            'id' => 'portal_doc_tenant_admin_shared',
            'namespace' => 'portal_tenant_admin',
            'sourceUrl' => '/portal/#admin-overview',
            'title' => 'Store & Clinic Admin Console — Role Switcher, Multi-Branch & Subscription',
            'category' => 'Tenant Admin Operations',
            'text' => 'Owners and Managers switch between 2. Admin (reports, stock/menu CSV import, staff PIN accounts, branch management, subscription/license key, audit logs) and 3. Cashier / POS directly from the left sidebar without signing out. All branch records, invoices, staff accounts, and inventories remain strictly isolated per business tenant.'
        ],
        [
            'id' => 'portal_doc_pos_troubleshooting',
            'namespace' => 'portal_pos_counter',
            'sourceUrl' => '/portal/#troubleshooting',
            'title' => 'POS Counter Troubleshooting — Disabled KOT, Discount PIN, Shift Drawer & CSV Errors',
            'category' => 'POS Counter Operations',
            'text' => 'Common POS operational issues & fixes: (1) "Fire KOT to Kitchen" button disabled -> Cart is empty; click menu dishes first so count > 0, then click Fire KOT. (2) Discount blocked or "Approval Required" -> Cashier role cannot exceed staff discount limit; enter Store Admin 4-Digit PIN or submit live discount request to Store Admin Financial Reports tab. (3) "Cannot refund/delete invoice" -> Invoice deletion/refunds are Admin-only (switch to 2. Admin > Financial Reports). (4) CSV Import errors -> Match exact column order (Barcode, Name, Category, Supplier, Qty, PurchasePrice, SellingPrice, Unit, Expiry). (5) Open/Close Shift mismatch -> Open Register with float before billing and Close Shift at end of day for Official Z-Report.'
        ],
        [
            'id' => 'portal_doc_super_admin',
            'namespace' => 'portal_super_admin',
            'sourceUrl' => '/portal/#super-admin',
            'title' => 'Super Admin Command Center — Multi-Tenant Subdomains, MRR, Licenses & NOVA AI',
            'category' => 'Super Admin',
            'text' => 'DigitalsNova Super Admin Console manages platform-wide Global MRR & Clinics revenue, Multi-Tenant Subdomains (provision, block/unblock, sector settings), Central License Engine (keys & trial/active extensions), Live Cron Jobs & Logs, and NOVA AI Platform configuration (AI Overview, Configuration, Knowledge Base, Conversation History, AI Playground, Usage & Analytics, Portal Configuration, Security & Audit Logs).'
        ]
    ];

    foreach ($portalDocs as $pd) {
        $docs[] = [
            'id' => $pd['id'],
            'scope' => 'portal',
            'namespace' => $pd['namespace'],
            'sourceUrl' => $pd['sourceUrl'],
            'title' => $pd['title'],
            'category' => $pd['category'],
            'text' => $pd['text'],
            'tokens' => novaExpandTokens($pd['namespace'] . ' ' . $pd['category'] . ' ' . $pd['title'] . ' ' . $pd['text']),
            'updatedAt' => date('c')
        ];
    }

    $custom = novaReadJson($novaDir . '/nova_custom_docs.json', []);
    foreach ($custom as $cd) {
        $cd['tokens'] = novaExpandTokens(($cd['title'] ?? '') . ' ' . ($cd['text'] ?? ''));
        $docs[] = $cd;
    }

    $idx = [
        'version' => 3,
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
if ($action === 'packages') {
    $svc = trim((string)($_GET['service'] ?? ($_GET['slug'] ?? 'service-seo')));
    $svc = preg_replace('/^\/|\.html$/', '', $svc);
    $cat = novaLoadPricingCatalog();
    $services = $cat['services'] ?? [];
    $entry = $services[$svc] ?? ($services['service-' . $svc] ?? null);
    if (!$entry && strpos($svc, 'seo') !== false) $entry = $services['service-seo'] ?? null;
    if (!$entry && strpos($svc, 'ecommerce') !== false) $entry = $services['service-ecommerce'] ?? null;
    if (!$entry && strpos($svc, 'web') !== false) $entry = $services['service-web-development'] ?? null;
    if (!$entry && strpos($svc, 'ads') !== false) $entry = $services['service-google-ads'] ?? null;
    echo json_encode([
        'success' => true,
        'serviceKey' => $svc,
        'disclaimer' => $cat['disclaimer'] ?? 'Indicative USD rates subject to final written scope approval.',
        'packageGroup' => $entry
    ]);
    exit();
}

if ($action === 'session') {
    $rawSess = novaResolveSession($dataDir);
    $curPage = trim((string)($_GET['currentPage'] ?? '/'));
    $sess = novaEffectiveSession($rawSess, $curPage, false);
    $portalCtx = novaBuildPortalContext($sess, $curPage, [], $_GET, false);
    $isAdminView = !empty($sess['authenticated']) && ($sess['role'] ?? '') === 'SUPER_ADMIN';
    $settings = novaPublicSettings(novaLoadSettings($novaDir, $dataDir), $dataDir, $novaDir, $isAdminView);
    $suggLang = ['code' => trim((string)($_GET['lang'] ?? 'en')) ?: 'en', 'label' => 'English', 'rtl' => false];
    $suggestions = novaBuildSuggestedQuestions($suggLang, $sess, [], $portalCtx);
    echo json_encode([
        'success' => true,
        'contextSurface' => $portalCtx['surface'],
        'portalContext' => $portalCtx,
        'suggestedQuestions' => $suggestions,
        'session' => [
            'authenticated' => $sess['authenticated'],
            'portalGuest' => !empty($portalCtx['portalGuest']),
            'role' => $portalCtx['role'],
            'name' => $portalCtx['name'] ?? null,
            'tenantId' => $portalCtx['tenantId'],
            'subdomain' => $portalCtx['subdomain'],
            'vertical' => $portalCtx['vertical'],
            'softwareProduct' => $portalCtx['softwareProduct'],
            'currentModule' => $portalCtx['currentModule'],
            'currentSubModule' => $portalCtx['currentSubModule'],
            'activeBranch' => $portalCtx['activeBranch'],
            'isPwa' => $portalCtx['isPwa'],
            'tenantName' => $portalCtx['tenantName'] ?? null,
            'permissions' => $portalCtx['permissions']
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
    $rawSess = novaResolveSession($dataDir);
    $sess = novaEffectiveSession($rawSess, (string)($body['sourcePage'] ?? '/'), false);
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
    $submissionKey = trim((string)($body['submissionKey'] ?? ''));
    $leadsFile = $dataDir . '/leads.json';
    $leads = dnReadUnifiedJson($leadsFile, 'leads.json', []);
    foreach ($leads as $l) {
        if ($submissionKey !== '' && ($l['submissionKey'] ?? '') === $submissionKey) {
            echo json_encode(['success' => true, 'idempotent' => true, 'leadId' => $l['id'], 'qualificationScore' => $l['qualificationScore']]);
            exit();
        }
        if ((($email !== '' && strtolower($l['email'] ?? '') === $email) || ($phone !== '' && ($l['phone'] ?? '') === $phone)) && ($l['service'] ?? '') === $service && (time() - strtotime($l['timestamp'] ?? '0') < 3600)) {
            http_response_code(409);
            echo json_encode(['success' => false, 'duplicate' => true, 'error' => 'Matching inquiry already recorded recently.']);
            exit();
        }
    }
    $score = 40 + ($email !== '' ? 20 : 0) + ($phone !== '' ? 15 : 0) + (!empty($body['budget']) ? 10 : 0) + (!empty($body['websiteUrl']) ? 5 : 0) + (strlen((string)($body['notes'] ?? '')) > 15 ? 10 : 0);
    $lead = [
        'id' => 'lead_nova_' . time(),
        'submissionKey' => $submissionKey,
        'source' => 'NOVA_AI',
        'name' => $name,
        'email' => $email,
        'phone' => $phone,
        'company' => trim((string)($body['business'] ?? '')),
        'websiteUrl' => trim((string)($body['websiteUrl'] ?? '')),
        'platform' => trim((string)($body['platform'] ?? '')),
        'country' => trim((string)($body['country'] ?? '')),
        'service' => $service,
        'recommendedPackage' => trim((string)($body['recommendedPackage'] ?? '')),
        'estimatedBudget' => trim((string)($body['budget'] ?? 'To Be Scoped')),
        'timeline' => trim((string)($body['timeline'] ?? '')),
        'buyingStage' => trim((string)($body['buyingStage'] ?? 'quotation_request')),
        'objections' => trim((string)($body['objections'] ?? '')),
        'qualificationScore' => min(100, $score),
        'notes' => novaRedact((string)($body['notes'] ?? '')),
        'sourcePage' => (string)($body['sourcePage'] ?? '/'),
        'status' => 'NEW',
        'timestamp' => date('c')
    ];
    array_unshift($leads, $lead);
    if (!dnWriteJsonFile($leadsFile, $leads)) {
        http_response_code(500);
        echo json_encode(['success' => false, 'error' => 'Unable to persist quotation request on server.']);
        exit();
    }
    $uFile = $novaDir . '/nova_usage.json';
    $uStats = novaReadJson($uFile, []);
    $uStats['qualifiedLeads'] = intval($uStats['qualifiedLeads'] ?? 0) + 1;
    $uStats['quotationsSubmitted'] = intval($uStats['quotationsSubmitted'] ?? 0) + 1;
    novaWriteJson($uFile, $uStats);
    novaLogAudit($novaDir, 'LEAD_SUBMITTED', 'info', $sess, $lead['sourcePage'], 'NOVA quotation ' . $lead['id'] . ' (' . $lead['service'] . ')');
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

if ($action === 'audit_action') {
    $sess = novaResolveSession($dataDir);
    $aid = substr(trim((string)($body['actionId'] ?? 'unknown')), 0, 80);
    $status = substr(trim((string)($body['status'] ?? 'executed')), 0, 32);
    $risk = substr(trim((string)($body['riskLevel'] ?? 'low')), 0, 16);
    $idem = substr(trim((string)($body['idempotencyKey'] ?? '')), 0, 64);
    $ver = is_array($body['verification'] ?? null) ? json_encode($body['verification']) : '';
    novaLogAudit(
        $novaDir,
        'COPILOT_ACTION_' . strtoupper(preg_replace('/[^a-zA-Z0-9_]/', '_', $status)),
        $status === 'denied' || $status === 'failed' ? 'warning' : 'info',
        $sess,
        $body['currentPage'] ?? '/portal/',
        "Action={$aid} Risk={$risk} Idem={$idem} Verification=" . substr($ver, 0, 240)
    );
    echo json_encode(['success' => true]);
    exit();
}

$adminActions = ['admin_dashboard', 'admin_settings', 'admin_discover_models', 'admin_test_connection', 'admin_playground_test', 'admin_reindex', 'admin_save_doc', 'admin_delete_doc', 'admin_delete_conversation', 'admin_registry', 'admin_registry_save'];
if (in_array($action, $adminActions, true)) {
    $sess = novaResolveSession($dataDir);
    if (!$sess['authenticated'] || $sess['role'] !== 'SUPER_ADMIN') {
        novaLogAudit($novaDir, 'ADMIN_ACCESS_DENIED', 'warning', $sess, '/admin', 'Denied unauthorized PHP admin request: ' . $action);
        http_response_code(403);
        echo json_encode(['success' => false, 'error' => 'Forbidden: Verified SUPER_ADMIN authentication required.']);
        exit();
    }
    if ($action === 'admin_dashboard') {
        $idx = novaReadJson($novaDir . '/nova_knowledge.json', null);
        if (!$idx || intval($idx['version'] ?? 1) < 3) $idx = novaRebuildKnowledge($dataDir, $novaDir, 'schema_v3');
        $stats = novaReadJson($novaDir . '/nova_usage.json', ['totalRequests' => 0, 'websiteRequests' => 0, 'portalRequests' => 0, 'qualifiedLeads' => 0, 'resolvedCount' => 0, 'totalTokensIn' => 0, 'totalTokensOut' => 0, 'estimatedCostUsd' => 0, 'avgLatencyMs' => 0, 'dailyRequests' => [], 'providerCounts' => [], 'portalBreakdown' => []]);
        $logs = novaReadJson($novaDir . '/nova_audit_logs.json', []);
        $convs = novaReadJson($novaDir . '/nova_conversations.json', []);
        echo json_encode([
            'success' => true,
            'settings' => novaPublicSettings(novaLoadSettings($novaDir, $dataDir), $dataDir, $novaDir, true),
            'stats' => $stats,
            'knowledge' => [
                'indexedAt' => $idx['indexedAt'] ?? date('c'),
                'docCount' => $idx['docCount'] ?? count($idx['docs'] ?? []),
                'docs' => array_map(function($d) { return ['id' => $d['id'], 'title' => $d['title'], 'sourceUrl' => $d['sourceUrl'], 'category' => $d['category'], 'scope' => $d['scope'], 'updatedAt' => $d['updatedAt']]; }, $idx['docs'] ?? [])
            ],
            'conversations' => array_slice($convs, 0, 50),
            'auditLogs' => array_slice($logs, 0, 80)
        ]);
        exit();
    }
    if ($action === 'admin_settings') {
        $cur = novaLoadSettings($novaDir, $dataDir);
        foreach (['enabled', 'assistantName', 'tagline', 'personalityPreset', 'provider', 'fallbackProvider', 'routineModel', 'complexModel', 'temperature', 'localBaseUrl', 'systemInstructions', 'welcomeEn', 'welcomeUr', 'welcomeRoman', 'rateLimitPerMin', 'dailyRequestLimit', 'maxTokensPerResponse', 'monthlyTokenCap', 'voiceEnabled', 'portalConfig'] as $k) {
            if (array_key_exists($k, $body)) $cur[$k] = $body[$k];
        }
        if (isset($body['salesIntelligence']) && is_array($body['salesIntelligence'])) {
            $defSales = novaDefaultSettings()['salesIntelligence'];
            $cur['salesIntelligence'] = array_merge($cur['salesIntelligence'] ?? $defSales, [
                'objectionHandlingEnabled' => !empty($body['salesIntelligence']['objectionHandlingEnabled']),
                'valueSellingEnabled' => !empty($body['salesIntelligence']['valueSellingEnabled']),
                'benefitExplanationEnabled' => !empty($body['salesIntelligence']['benefitExplanationEnabled']),
                'budgetRecommendationsEnabled' => !empty($body['salesIntelligence']['budgetRecommendationsEnabled']),
                'contextualActionsEnabled' => !empty($body['salesIntelligence']['contextualActionsEnabled']),
                'persuasionTone' => in_array($body['salesIntelligence']['persuasionTone'] ?? '', ['consultative_confident', 'advisory_soft', 'direct_conversion'], true) ? $body['salesIntelligence']['persuasionTone'] : 'consultative_confident',
                'verifiedDifferentiators' => trim((string)($body['salesIntelligence']['verifiedDifferentiators'] ?? $defSales['verifiedDifferentiators'])),
                'approvedServiceClaims' => trim((string)($body['salesIntelligence']['approvedServiceClaims'] ?? $defSales['approvedServiceClaims']))
            ]);
        }
        $cur['enabled'] = !empty($cur['enabled']);
        $cur['temperature'] = max(0.0, min(1.5, floatval($cur['temperature'] ?? 0.55)));
        $cur['maxTokensPerResponse'] = max(128, min(8192, intval($cur['maxTokensPerResponse'] ?? 1400)));
        $cur['dailyRequestLimit'] = max(10, intval($cur['dailyRequestLimit'] ?? 1500));
        if (!empty($body['clearApiKeys']) && is_array($body['clearApiKeys'])) {
            foreach ($body['clearApiKeys'] as $ck) {
                if (isset($cur['apiKeys'][$ck])) $cur['apiKeys'][$ck] = '';
            }
        }
        if (!empty($body['apiKeys']) && is_array($body['apiKeys'])) {
            foreach (['gemini', 'openai', 'anthropic', 'openrouter'] as $pk) {
                $val = trim((string)($body['apiKeys'][$pk] ?? ''));
                if ($val !== '' && strpos($val, '***') === false && strpos($val, '••') === false) {
                    $cur['apiKeys'][$pk] = novaEncryptSecret($val, $dataDir, $novaDir);
                }
            }
        }
        $cur['updatedAt'] = date('c');
        novaWriteJson($novaDir . '/nova_settings.json', $cur);
        novaLogAudit($novaDir, 'ADMIN_SETTINGS_UPDATED', 'info', $sess, '/super-admin/nova-ai/configuration', 'Updated encrypted NOVA AI configuration');
        echo json_encode(['success' => true, 'settings' => novaPublicSettings($cur, $dataDir, $novaDir)]);
        exit();
    }
    if ($action === 'admin_discover_models') {
        $cur = novaLoadSettings($novaDir, $dataDir);
        $prov = trim((string)($body['provider'] ?? $cur['provider'] ?? 'gemini'));
        $rawTempKey = trim((string)($body['apiKey'] ?? ''));
        $key = ($rawTempKey !== '' && strpos($rawTempKey, '***') === false && strpos($rawTempKey, '••') === false)
            ? $rawTempKey
            : novaResolveUpstreamKey($prov, $cur, $dataDir, $novaDir);
        $res = novaDiscoverProviderModels($prov, $key, $cur['localBaseUrl'] ?? '');
        if (!empty($res['success']) && !empty($res['models'])) {
            $cur['discoveredModels'][$prov] = $res['models'];
            $cur['discoveredModelsMeta'][$prov] = [
                'source' => $res['source'] ?? 'live_api',
                'fetchedAt' => date('c'),
                'verifiedFlashLite' => !empty($res['verifiedFlashLite']),
                'count' => count($res['models'])
            ];
            if (empty($cur['routineModel']) || !in_array($cur['routineModel'], $res['models'], true)) {
                $cur['routineModel'] = $res['recommendedRoutine'] ?? $res['models'][0];
            }
            if (empty($cur['complexModel']) || !in_array($cur['complexModel'], $res['models'], true)) {
                $cur['complexModel'] = $res['recommendedComplex'] ?? ($res['models'][1] ?? $res['models'][0]);
            }
            $cur['updatedAt'] = date('c');
            novaWriteJson($novaDir . '/nova_settings.json', $cur);
            $res['settings'] = novaPublicSettings($cur, $dataDir, $novaDir);
        }
        echo json_encode($res);
        exit();
    }
    if ($action === 'admin_test_connection') {
        $cur = novaLoadSettings($novaDir, $dataDir);
        $prov = trim((string)($body['provider'] ?? $cur['provider'] ?? 'gemini'));
        $model = trim((string)($body['model'] ?? $cur['routineModel'] ?? ''));
        if ($model === '' && !empty($cur['discoveredModels'][$prov][0])) {
            $model = $cur['discoveredModels'][$prov][0];
        }
        $rawTempKey = trim((string)($body['apiKey'] ?? ''));
        $key = ($rawTempKey !== '' && strpos($rawTempKey, '***') === false && strpos($rawTempKey, '••') === false)
            ? $rawTempKey
            : novaResolveUpstreamKey($prov, $cur, $dataDir, $novaDir);
        $t0 = microtime(true);
        $probe = $model !== ''
            ? novaTestProviderConnection($prov, $model, $key, $cur)
            : ['success' => false, 'status' => 'error', 'provider' => $prov, 'model' => '', 'error' => 'No model selected. Click Refresh Models or enter a valid model ID first.'];
        $lat = intval(round((microtime(true) - $t0) * 1000));
        $cur['connectionHealth'] = [
            'status' => !empty($probe['success']) ? 'connected' : 'error',
            'provider' => $prov,
            'model' => $probe['model'] ?? $model,
            'latencyMs' => $lat,
            'lastSuccessAt' => !empty($probe['success']) ? date('c') : ($cur['connectionHealth']['lastSuccessAt'] ?? null),
            'lastCheckedAt' => date('c'),
            'lastError' => !empty($probe['success']) ? '' : (string)($probe['error'] ?? 'Connection failed')
        ];
        novaWriteJson($novaDir . '/nova_settings.json', $cur);
        novaLogAudit($novaDir, !empty($probe['success']) ? 'ADMIN_TEST_CONNECTION_OK' : 'ADMIN_TEST_CONNECTION_FAIL', !empty($probe['success']) ? 'info' : 'warning', $sess, '/super-admin/nova-ai/configuration', "Test {$prov}/{$model}: " . ($probe['success'] ? "OK {$lat}ms" : ($probe['error'] ?? 'failed')));
        $probe['latencyMs'] = $lat;
        $probe['connectionHealth'] = $cur['connectionHealth'];
        echo json_encode($probe);
        exit();
    }
    if ($action === 'admin_delete_conversation') {
        $cid = trim((string)($body['conversationId'] ?? ''));
        $convs = array_values(array_filter(novaReadJson($novaDir . '/nova_conversations.json', []), function($c) use ($cid) {
            return ($c['id'] ?? '') !== $cid;
        }));
        novaWriteJson($novaDir . '/nova_conversations.json', $convs);
        echo json_encode(['success' => true]);
        exit();
    }
    if ($action === 'admin_registry') {
        $reg = novaGetActionRegistry();
        $policies = novaLoadActionPolicies($novaDir);
        $unsup = novaReadJson($novaDir . '/nova_unsupported_requests.json', []);
        $entries = [];
        foreach ($reg as $def) {
            $def['actionId'] = $def['id'];
            $def['rolesAllowed'] = $def['requiredPermissions'] ?? [];
            $def['requiredModules'] = $def['supportedModules'] ?? [];
            $def['requiresConfirmation'] = !empty($def['confirmationRequired']);
            $def['enabled'] = !isset($policies[$def['id']]['enabled']) || !empty($policies[$def['id']]['enabled']);
            $entries[] = $def;
        }
        echo json_encode([
            'success' => true,
            'registry' => $entries,
            'policies' => $policies,
            'unsupportedRequests' => array_slice(is_array($unsup) ? $unsup : [], 0, 50),
            'coverage' => [
                'totalCapabilities' => count($entries),
                'enabledCount' => count(array_filter($entries, function($e) { return !empty($e['enabled']); })),
                'confirmationGatedCount' => count(array_filter($entries, function($e) { return !empty($e['confirmationRequired']); })),
                'unsupportedLoggedCount' => is_array($unsup) ? count($unsup) : 0
            ]
        ]);
        exit();
    }
    if ($action === 'admin_registry_save') {
        $saved = novaSaveActionPolicies($novaDir, $body['policies'] ?? []);
        novaLogAudit($novaDir, 'ACTION_REGISTRY_UPDATED', 'info', $sess, '/super-admin/nova-ai/security', 'Updated Action Registry policies (RBAC & confirmation policies locked)');
        echo json_encode(['success' => true, 'policies' => $saved]);
        exit();
    }
    if ($action === 'admin_playground_test') {
        $body['isPlayground'] = true;
        // falls through to unified chat runner cleanly after auth check
    } elseif ($action === 'admin_reindex') {
        $idx = novaRebuildKnowledge($dataDir, $novaDir, 'super_admin_manual');
        echo json_encode(['success' => true, 'docCount' => $idx['docCount'], 'indexedAt' => $idx['indexedAt']]);
        exit();
    } elseif ($action === 'admin_save_doc') {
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

function novaConsultationStrategyXml($sess, $curPage, $memory, $settings = [], $portalCtx = [], $intentInfo = [], $actionXml = '') {
    $isPortalSurface = !empty($portalCtx['isPortal']) || (!empty($sess['authenticated']) && !empty($sess['vertical']) && $sess['vertical'] !== 'PUBLIC_WEB');
    $stage = (string)($memory['buyingStage'] ?? 'general_info');
    $detectedIntent = (string)($intentInfo['detectedIntent'] ?? '');
    $respPref = (string)($intentInfo['responsePreference'] ?? 'balanced');
    $resolvedRef = (string)($intentInfo['resolvedReference'] ?? '');
    $refAmbiguous = !empty($intentInfo['referenceAmbiguous']);
    $conf = is_array($intentInfo['contextConfidence'] ?? null) ? $intentInfo['contextConfidence'] : ['level' => 'medium', 'score' => 0.75];

    if ($stage === 'casual') {
        return '<consultation_strategy>MODE: CASUAL_CHAT (' . ($isPortalSurface ? 'Portal Workspace: ' . ($portalCtx['softwareProduct'] ?? 'DigitalsNova Portal') : 'Public Website') . '). Reply warmly and concisely in the user\'s language/script. Do NOT mention external AI providers/models unless explicitly asked. No unsolicited sales pitch.</consultation_strategy>';
    }
    $sales = is_array($settings['salesIntelligence'] ?? null) ? $settings['salesIntelligence'] : [];
    $tone = (string)($sales['persuasionTone'] ?? 'consultative_confident');
    $toneDesc = $tone === 'advisory_soft'
        ? 'advisory and low-pressure'
        : ($tone === 'direct_conversion' ? 'confident, ROI-clear, conversion-oriented' : 'experienced senior consultant: helpful, transparent, value-driven');

    $prefLine = $respPref === 'short_concise'
        ? 'RESPONSE_PREFERENCE: SHORT_CONCISE (Maximum 2-4 crisp, complete sentences or ultra-tight bullets; no long walls of text).'
        : ($respPref === 'step_by_step'
            ? 'RESPONSE_PREFERENCE: STEP_BY_STEP (Give ordered, numbered actionable steps telling the user exact implemented buttons/tabs to use).'
            : ($respPref === 'simple_language'
                ? 'RESPONSE_PREFERENCE: SIMPLE_PLAIN_LANGUAGE (Avoid jargon; keep words beginner-friendly).'
                : ($respPref === 'technical' ? 'RESPONSE_PREFERENCE: TECHNICAL_PRECISION.' : 'RESPONSE_PREFERENCE: BALANCED_CLEAR.')));

    $hierarchyXml = implode("\n", [
        '<context_priority_hierarchy>',
        '1. Explicit Current User Request & Formatting Preference (' . $prefLine . ')',
        '2. Verified User Permissions & Security Restrictions',
        '3. Active Application, Route, Screen & Module Context',
        '4. Current Operational Workflow & Safe UI State',
        '5. Conversation History & <memory>',
        '6. Verified <retrieved_context> & <authorized_workspace_data>',
        '</context_priority_hierarchy>',
        '<intent_and_reference_resolution>',
        "DetectedIntent: {$detectedIntent}",
        "ResolvedPronounOrScreenReference: {$resolvedRef}",
        'AmbiguousReference: ' . ($refAmbiguous ? 'YES — ask ONE concise clarification question before assuming.' : 'NO'),
        "ContextConfidence: {$conf['level']} ({$conf['score']})",
        '</intent_and_reference_resolution>'
    ]);

    if ($isPortalSurface) {
        $pApp = (string)($portalCtx['application'] ?? 'DigitalsNova Portal');
        $pPlat = (string)($portalCtx['platform'] ?? 'portal_browser');
        $pTenant = (string)($portalCtx['tenantName'] ?? ($sess['tenantName'] ?? 'Workspace'));
        $pVertical = (string)($portalCtx['vertical'] ?? ($sess['vertical'] ?? 'RETAIL_MART'));
        $pProd = (string)($portalCtx['softwareProduct'] ?? novaSoftwareProductForVertical($pVertical));
        $pRole = (string)($portalCtx['role'] ?? ($sess['role'] ?? 'PORTAL_GUEST'));
        $pMod = (string)($portalCtx['currentModule'] ?? 'POS Counter');
        $pSub = (string)($portalCtx['currentSubModule'] ?? '');
        $pBranch = (string)($portalCtx['activeBranch'] ?? 'Main Branch');
        $pWf = (string)($portalCtx['activeWorkflow'] ?? 'workspace_overview');
        $wfState = is_array($portalCtx['workflowState'] ?? null) ? $portalCtx['workflowState'] : [];
        $wfExtra = [];
        if (!empty($wfState['selectedTable'])) $wfExtra[] = "SelectedTable={$wfState['selectedTable']}";
        if (!empty($wfState['assignedWaiter'])) $wfExtra[] = "AssignedWaiter={$wfState['assignedWaiter']}";
        if (!empty($wfState['cartItemCount'])) $wfExtra[] = "CartItems={$wfState['cartItemCount']}";
        if (!empty($wfState['openModalTitle'])) $wfExtra[] = "OpenDialog={$wfState['openModalTitle']}";
        $capsStr = !empty($portalCtx['availableFeatures']) ? implode(', ', array_slice($portalCtx['availableFeatures'], 0, 10)) : '';
        $pPerms = implode(', ', is_array($portalCtx['permissions'] ?? null) ? $portalCtx['permissions'] : ['PORTAL_DOCS_READ']);
        $authState = !empty($portalCtx['authenticated']) ? 'AUTHENTICATED' : 'PORTAL_WORKSPACE_DOCS_ONLY';

        $lines = [
            '<verified_runtime_context>',
            "Application: {$pApp} ({$pPlat})",
            "Tenant: {$pTenant}",
            "Industry Vertical: {$pVertical}",
            "Software Product: {$pProd}",
            "User Role: {$pRole} ({$authState})",
            "Active Module: {$pMod}" . ($pSub !== '' ? " -> {$pSub}" : ''),
            "Active Branch: {$pBranch}",
            "Active Workflow: {$pWf}" . (!empty($wfExtra) ? ' (' . implode(', ', $wfExtra) . ')' : ''),
            $capsStr !== '' ? "Visible Controls On Screen: {$capsStr}" : '',
            "Verified Permissions: {$pPerms}",
            '</verified_runtime_context>',
            $hierarchyXml,
            '<consultation_strategy>',
            "MODE: ACTIVE_SOFTWARE_PORTAL ({$pProd}).",
            "- AUTONOMOUS SCREEN AWARENESS: Never ask the user which software, module, or tab they are in — you ALREADY see it in <verified_runtime_context> and <intent_and_reference_resolution>. If they ask vague questions like \"yah kasa work krta hai?\" or \"ab kia kru?\", immediately answer about their CURRENT active screen/workflow!",
            "- ZERO MARKETING HALLUCINATION: NEVER mention SEO packages, digital marketing project tracking, GA4, GTM, Google Ads, agency client portals, or website quotations inside {$pProd} unless the user explicitly asks about hiring DigitalsNova agency marketing services.",
            "- NEVER INVENT FEATURES: Only describe workflows and visible buttons verified in <retrieved_context> / Visible Controls On Screen. Separate verified <authorized_workspace_data> numbers from workflow guidance.",
            "- AUTH BOUNDARY: If AuthState is PORTAL_WORKSPACE_DOCS_ONLY and the user asks for private live sales totals or stock counts, politely explain you can answer all software workflow questions now, and ask them to Log Out and Sign In once so live workspace data syncs.",
            '- TOPIC SWITCHING: If the user explicitly shifts to a different topic/module within their permitted portal, adapt smoothly without forcing them back.',
            '- LANGUAGE & TONE MATCH: Match exact user language/script (Roman Urdu, Urdu, English, etc.).'
        ];
    } else {
        $modeLine = "MODE: PUBLIC_CONSULTANT (BuyingStage={$stage}, PersuasionTone={$toneDesc}). Guidance First, Value-Justified Sales Second. Identify strictly as DigitalsNova's NOVA AI.";
        $lines = [
            '<verified_runtime_context>',
            'Application: DigitalsNova Public Website (' . ($portalCtx['platform'] ?? 'public_browser') . ')',
            'Current Route: ' . ($portalCtx['route'] ?? $curPage) . (!empty($portalCtx['activeSection']) ? " ({$portalCtx['activeSection']})" : ''),
            !empty($portalCtx['pageHeading']) ? "Page Heading: {$portalCtx['pageHeading']}" : '',
            'Active Workflow: ' . ($portalCtx['activeWorkflow'] ?? 'browsing_service'),
            '</verified_runtime_context>',
            $hierarchyXml,
            '<consultation_strategy>',
            $modeLine,
            '- COMPLETE ANSWER FIRST: Fully diagnose WHY the customer asked, address their exact concern/objection, and give useful guidance before any next-step link. Never cut off mid-thought and never push generic package blurbs.',
            '- DO NOT REPEAT: Use <memory> context (businessType, platform, budget, currentTurnObjection); never re-ask known details or repeat greetings.',
            '- COMPLETE PROPERLY IN USER SCRIPT: Match exact user language/script even with informal Roman Urdu typos (e.g., "EXAPNSIVE", "ITNA MENGA KYU"). Keep English tech terms natural in Roman Urdu.'
        ];
        if (!empty($sales['benefitExplanationEnabled'])) {
            $lines[] = '- FEATURE->BENEFIT->VALUE: For any service mentioned, translate Technical Feature -> Practical Benefit -> Business Value -> Relevance to customer\'s business/platform.';
        }
        if (!empty($sales['objectionHandlingEnabled']) || !empty($sales['valueSellingEnabled'])) {
            $lines[] = '- PRICE & VALUE OBJECTIONS: Never just repeat the price or call a package "affordable". Explain: (1) included deliverables, (2) work/engineering effort involved, (3) how performance is evaluated (GA4, Search Console, conversion UX), (4) fit for their stage, and (5) phased Starter ($249-$399) or Custom Quote alternatives.';
            $lines[] = '- TRUST, COMPETITOR & DIY OBJECTIONS: When asked "why choose you" or compared to a cheaper agency, compare providers transparently on deliverables, ownership, reporting, and technical standards without bashing competitors. For DIY questions, clearly explain what they can do themselves vs when an agency saves time/prevents costly technical errors.';
            $lines[] = '- ROI & RISK EVALUATION: If evaluating ROI or "no results", explain using customer-provided metrics (traffic, conversion rate, AOV, margin) with clearly labeled illustrative assumptions and realistic SEO timelines — NEVER guarantee rankings, traffic, backlinks, AI citations, or revenue.';
        }
        $diffs = trim((string)($sales['verifiedDifferentiators'] ?? ''));
        $claims = trim((string)($sales['approvedServiceClaims'] ?? ''));
        if ($diffs !== '') $lines[] = "<verified_differentiators>\n" . substr($diffs, 0, 620) . "\n</verified_differentiators>";
        if ($claims !== '') $lines[] = "<approved_claims_rules>\n" . substr($claims, 0, 420) . "\n</approved_claims_rules>";
        if (!empty($memory['platform'])) $lines[] = "CUSTOMER_PLATFORM: {$memory['platform']}";
    }
    if (!empty($memory['currentTurnObjection'])) $lines[] = "ACTIVE_TURN_OBJECTION: {$memory['currentTurnObjection']}";
    elseif (!empty($memory['objection'])) $lines[] = "PRIOR_OBJECTION: {$memory['objection']}";
    if ($actionXml !== '') $lines[] = $actionXml;
    $lines[] = '- Output clean Markdown (### headings, **bold**, lists, tables) cleanly.';
    $lines[] = '</consultation_strategy>';
    return implode("\n", array_filter($lines, function($x) { return $x !== ''; }));
}

function novaResolveServiceSlugs($msg, $memory) {
    $low = strtolower((string)$msg);
    $biz = trim((string)($memory['businessType'] ?? ''));
    $plat = trim((string)($memory['platform'] ?? ''));
    $targetSlugs = [];
    if (!empty($memory['selectedService'])) {
        $sel = $memory['selectedService'];
        if ($sel === 'service-ecommerce-seo') $targetSlugs = ['service-seo', 'service-ecommerce'];
        else $targetSlugs = [$sel];
    }
    if (strpos($biz, 'pharmacy') !== false || strpos($low, 'pharmacy') !== false) {
        if (strpos($low, 'seo') !== false) $targetSlugs = ['service-seo', 'service-local-seo'];
        elseif ($plat !== '') $targetSlugs = ['service-seo', 'service-ecommerce'];
        elseif (empty($targetSlugs)) $targetSlugs = ['service-seo', 'service-ecommerce'];
    } elseif ($biz === 'clothing brand' && empty($targetSlugs)) {
        $targetSlugs = ['service-meta-ads', 'service-ecommerce'];
    } elseif ((strpos($biz, 'clinic') !== false || strpos($biz, 'healthcare') !== false) && empty($targetSlugs)) {
        $targetSlugs = ['service-local-seo', 'service-web-development'];
    }
    if (empty($targetSlugs)) {
        if (strpos($low, 'seo') !== false) $targetSlugs = ['service-seo'];
        elseif (strpos($low, 'web') !== false || strpos($low, 'site') !== false) $targetSlugs = ['service-web-development'];
        elseif (strpos($low, 'ads') !== false || strpos($low, 'ppc') !== false) $targetSlugs = ['service-google-ads', 'service-meta-ads'];
        elseif (strpos($low, 'ecommerce') !== false || strpos($low, 'shopify') !== false) $targetSlugs = ['service-ecommerce', 'service-seo'];
    }
    return array_slice(array_values(array_unique($targetSlugs)), 0, 2);
}

function novaBuildServiceCards($msg, $lang, $sess, $memory, $portalCtx = [], $allowMarketingOptIn = false) {
    $isPortalSurface = !empty($portalCtx['isPortal']) || (!empty($sess['authenticated']) && ($sess['role'] ?? '') !== 'SUPER_ADMIN');
    if ($isPortalSurface && !$allowMarketingOptIn) return [];
    $stage = (string)($memory['buyingStage'] ?? 'general_info');
    if ($stage === 'casual' || novaIsPureGreeting($msg)) return [];

    $curObj = (string)($memory['currentTurnObjection'] ?? '');
    $low = strtolower((string)$msg);
    $askedPackageTable = (bool)preg_match('/\b(compare|packages|all plans|which package|starter\s+vs|quotation|send quote|request quote|how can we start|best for my business|konsa package)\b/i', $low);

    // Suppress repetitive package cards on trust, DIY, competitor, or non-buying turns unless comparison explicitly asked
    if (in_array($curObj, ['trust_skepticism', 'diy_capability', 'competitor_cheaper', 'not_ready', 'existing_agency'], true) && !$askedPackageTable) {
        return [];
    }
    $targetSlugs = novaResolveServiceSlugs($msg, $memory);
    if (empty($targetSlugs)) return [];

    $prevCards = is_array($memory['lastShownServiceCards'] ?? null) ? $memory['lastShownServiceCards'] : [];
    $lastCardTurn = intval($memory['lastCardTurn'] ?? -99);
    $curTurn = intval($memory['turnCount'] ?? 1);
    $sameAsLast = !empty($prevCards) && empty(array_diff($targetSlugs, $prevCards)) && empty(array_diff($prevCards, $targetSlugs));
    if ($sameAsLast && ($curTurn - $lastCardTurn) <= 2 && (!$askedPackageTable || $curObj === 'price_expensive') && $stage !== 'quotation_request') {
        return [];
    }

    $askedExplicitly = (bool)preg_match('/\b(price|pricing|cost|package|packages|compare|quote|quotation|seo|shopify|ecommerce|website|ads|pos|lani|leni|krwani|karwani|chahiye|start|which package|best package)\b/i', $low);
    if (!$askedExplicitly && in_array($stage, ['general_info', 'casual'], true)) return [];

    $cat = novaLoadPricingCatalog();
    $services = $cat['services'] ?? [];
    if (empty($services)) return [];

    $biz = trim((string)($memory['businessType'] ?? 'your business'));
    $plat = trim((string)($memory['platform'] ?? ''));
    $cards = [];
    $isRom = ($lang['code'] ?? '') === 'roman_ur';
    foreach ($targetSlugs as $slug) {
        $svc = $services[$slug] ?? null;
        if (!$svc || empty($svc['plans'])) continue;
        $starter = $svc['plans'][0];
        $growth = $svc['plans'][1] ?? $starter;
        $recTier = ($curObj === 'limited_budget') ? $starter : $starter;
        $benefit = $plat !== ''
            ? ($isRom ? "{$biz} ({$plat}) par search visibility, technical UX aur conversion rate improve karne ke liye tailored." : "Tailored for {$biz} on {$plat} to strengthen discoverability and customer conversion.")
            : ($isRom ? "{$biz} ke liye verified deliverables aur transparent step-by-step growth execution." : "Structured verified deliverables tailored to {$biz} growth goals.");
        $cards[] = [
            'slug' => $slug,
            'serviceName' => $svc['name'] ?? $slug,
            'personalizedDesc' => $recTier['subtitle'] ?? ($svc['billingSummary'] ?? ''),
            'deliverables' => array_slice($recTier['deliverables'] ?? [], 0, 3),
            'businessBenefit' => $benefit,
            'startingPrice' => $starter['price'] ?? 'Custom Quote',
            'billingPeriod' => $starter['billing'] ?? ($svc['billingSummary'] ?? ''),
            'growthPrice' => $growth['price'] ?? '',
            'serviceUrl' => '/' . $slug,
            'packagesUrl' => '/' . $slug . '#pricing',
            'portfolioUrl' => '/portfolio',
            'quoteServiceKey' => $svc['quoteKey'] ?? $slug
        ];
    }
    return $cards;
}

function novaBuildActionCards($msg, $reply, $docs, $lang, $sess, $memory, $isPureGreeting, $settings = [], $portalCtx = [], $allowMarketingOptIn = false) {
    if ($isPureGreeting) return [];
    $sales = is_array($settings['salesIntelligence'] ?? null) ? $settings['salesIntelligence'] : [];
    if (array_key_exists('contextualActionsEnabled', $sales) && empty($sales['contextualActionsEnabled'])) {
        return [];
    }
    $low = strtolower((string)$msg);
    $acts = [];
    $isPortalSurface = !empty($portalCtx['isPortal']) || (!empty($sess['authenticated']) && !empty($sess['vertical']) && $sess['vertical'] !== 'PUBLIC_WEB');
    // STRICT ISOLATION: Portal / Super Admin action pills NEVER appear on public website sessions; Public marketing pills NEVER appear inside portals unless explicitly opted in
    if ($isPortalSurface && !$allowMarketingOptIn) {
        $v = strtoupper((string)($portalCtx['vertical'] ?? ($sess['vertical'] ?? 'RETAIL_MART')));
        $role = strtoupper((string)($portalCtx['role'] ?? ($sess['role'] ?? 'STAFF')));
        $isRom = ($lang['code'] ?? '') === 'roman_ur';
        if ($role === 'SUPER_ADMIN') {
            return [
                ['label' => $isRom ? 'Tenant Subdomains Dekhein' : 'Multi-Tenant Subdomains', 'href' => '/portal/', 'type' => 'portal'],
                ['label' => $isRom ? 'NOVA AI Settings' : 'NOVA AI Command Center', 'href' => '/portal/', 'type' => 'portal']
            ];
        }
        $vMap = [
            'CLINIC_HMS' => [
                ['label' => $isRom ? 'Patient Bill / F4 Register' : 'Patient Billing & Registration (F4)', 'href' => '/portal/', 'type' => 'portal'],
                ['label' => $isRom ? 'Patient Ledger & Dues' : 'Patient Sessions & Ledger', 'href' => '/portal/', 'type' => 'portal']
            ],
            'PHARMACY' => [
                ['label' => $isRom ? 'Batch & Expiry Stock' : 'Medicines, Batch & Expiry', 'href' => '/portal/', 'type' => 'portal'],
                ['label' => $isRom ? 'Shift & Sales Reports' : 'Sales Reports & Closing', 'href' => '/portal/', 'type' => 'portal']
            ],
            'RESTAURANT' => [
                ['label' => $isRom ? 'Tables & KOT Guide' : 'Dine-In Tables & Fire KOT', 'href' => '/portal/', 'type' => 'prompt', 'promptText' => $isRom ? 'Dining table select karke Fire KOT to Kitchen aur F2 receipt print karne ka step-by-step tareeqa batao' : 'Show step-by-step how to select a table, fire KOT to kitchen, and print F2 receipt'],
                ['label' => $isRom ? 'Menu, Stock & Z-Report' : 'Menu Stocks & Shift Z-Report', 'href' => '/portal/', 'type' => 'prompt', 'promptText' => $isRom ? 'Food Menu CSV import aur Shift Close Z-Report kaise kaam karta hai?' : 'How do Food Menu stock management and Shift Closing Z-Report work?']
            ],
            'RETAIL_MART' => [
                ['label' => $isRom ? 'Fast POS & Hold Bill (F6)' : 'Fast POS Billing & Held Carts (F6)', 'href' => '/portal/', 'type' => 'prompt', 'promptText' => $isRom ? 'Fast POS barcode checkout aur F6 Held Cart kaise use karein?' : 'How do fast barcode checkout and F6 Held Bills work?'],
                ['label' => $isRom ? 'Stock & Z-Report Guide' : 'Stock Entry & Closing Reports', 'href' => '/portal/', 'type' => 'portal']
            ]
        ];
        $cand = $vMap[$v] ?? $vMap['RETAIL_MART'];
        return ($role === 'STAFF') ? array_slice($cand, 0, 1) : array_slice($cand, 0, 2);
    }

    $curObj = (string)($memory['currentTurnObjection'] ?? '');
    $stage = (string)($memory['buyingStage'] ?? 'general_info');
    $lc = $lang['code'] ?? 'en';
    $isRom = $lc === 'roman_ur';
    $slugs = novaResolveServiceSlugs($msg, $memory);
    $primarySlug = !empty($slugs[0]) ? $slugs[0] : 'service-seo';

    if ($curObj === 'not_ready' || $curObj === 'existing_agency') {
        return [];
    }

    if (in_array($curObj, ['price_expensive', 'limited_budget', 'competitor_cheaper'], true)) {
        $acts[] = ['label' => $isRom ? 'Packages Compare Karein' : 'Compare Packages', 'href' => '/' . $primarySlug . '#pricing', 'type' => 'compare', 'slug' => $primarySlug];
        $acts[] = ['label' => $isRom ? 'Budget-Friendly Solution Dekhein' : 'Find a Budget-Friendly Solution', 'href' => '/pricing', 'type' => 'prompt', 'promptText' => $isRom ? 'Mere limited budget ke mutabiq sab se practical starting option suggest karein' : 'What is the most practical phased starter option for my budget?'];
        $acts[] = ['label' => $isRom ? 'Custom Quotation Mangwayein' : 'Request Customized Quotation', 'href' => '/quote', 'type' => 'quote', 'service' => $primarySlug];
        return $acts;
    }
    if ($curObj === 'trust_skepticism') {
        $acts[] = ['label' => $isRom ? 'Verified Portfolio Dekhein' : 'View Verified Portfolio', 'href' => '/portfolio', 'type' => 'route'];
        $acts[] = ['label' => $isRom ? 'Humari Team Se Baat Karein' : 'Discuss With Our Team', 'href' => '/contact', 'type' => 'route'];
        return $acts;
    }
    if ($curObj === 'roi_proof' || $curObj === 'diy_capability') {
        $acts[] = ['label' => $isRom ? 'Service Details Dekhein' : 'Explore Service Details', 'href' => '/' . $primarySlug, 'type' => 'route'];
        $acts[] = ['label' => $isRom ? 'Personalized Recommendation Lein' : 'Get Personalized Recommendations', 'href' => '/' . $primarySlug, 'type' => 'prompt', 'promptText' => $isRom ? 'Mere business aur budget ke mutabiq konsa package sab se behtar rahega aur kyun?' : 'Which package is best for my specific business and why?'];
        return $acts;
    }
    if (in_array($stage, ['high_purchase_intent', 'quotation_request'], true)) {
        $acts[] = ['label' => $isRom ? 'Requirements Confirm Karein' : 'Confirm Requirements', 'href' => '/quote', 'type' => 'quote', 'service' => $primarySlug];
        $acts[] = ['label' => $isRom ? 'Project Shuru Karein' : 'Get Started', 'href' => '/quote', 'type' => 'route'];
        return $acts;
    }

    $askedPricing = preg_match('/price|pricing|cost|package|starter|sasta|qeemat|keemat|rate|budget|quote|estimate/i', $low);
    $leadReady = preg_match('/quote|quotation|proposal|start|banwani|chahiye|lani|leni|krwani|karwani|contact|whatsapp|book|demo/i', $low);
    if (preg_match('/pos|clinic software|pharmacy pos|restaurant pos|retail pos|trial/i', $low)) {
        $acts[] = ['label' => $isRom ? 'POS Suites Compare Karein' : 'Compare POS Suites', 'href' => '/cloud-pos-saas', 'type' => 'route'];
        $acts[] = ['label' => $isRom ? '3-Day Free Trial Shuru Karein' : 'Start 3-Day Free Trial', 'href' => '/portal/', 'type' => 'cta'];
    }
    if ($askedPricing) {
        $acts[] = ['label' => $isRom ? 'Verified Pricing Dekhein' : 'View All Pricing', 'href' => '/pricing', 'type' => 'pricing'];
    }
    if (preg_match('/website|web|shopify|ecommerce/i', $low) && ($askedPricing || $leadReady)) {
        $acts[] = ['label' => $isRom ? 'Cost Calculator Open Karein' : 'Project Cost Calculator', 'href' => '/service-web-development#calculator', 'type' => 'calculator'];
    }
    return array_slice($acts, 0, 3);
}

function novaBuildSuggestedQuestions($lang, $sess, $memory, $portalCtx = []) {
    $isPortalSurface = !empty($portalCtx['isPortal']) || (!empty($sess['authenticated']) && ($sess['vertical'] ?? 'PUBLIC_WEB') !== 'PUBLIC_WEB');
    if ($isPortalSurface) {
        $v = strtoupper((string)($portalCtx['vertical'] ?? ($sess['vertical'] ?? 'RETAIL_MART')));
        $role = strtoupper((string)($portalCtx['role'] ?? ($sess['role'] ?? 'STAFF')));
        $lc = $lang['code'] ?? 'en';
        $isRom = $lc === 'roman_ur';
        $isUr = $lc === 'ur';
        $wf = strtolower((string)($portalCtx['activeWorkflow'] ?? ''));
        if ($role === 'SUPER_ADMIN') {
            return $isRom
                ? ['Platform MRR aur active tenants dikhao', 'Tenant license keys aur cron logs kaise manage karein?', 'NOVA AI configuration aur health check karo']
                : ['Show NOVA AI runtime health & lead metrics', 'How do tenant subdomains and license keys work?', 'Audit recent security events'];
        }
        if (strpos($wf, 'inventory') !== false || strpos($wf, 'csv') !== false) {
            return $isRom
                ? ['CSV se bulk items kaise import karein?', 'Low stock items kaise update karein?', 'New item aur barcode kaise add karein?']
                : ['How do I import items via CSV here?', 'How do low-stock alerts & edits work?', 'How to add a new item & barcode?'];
        }
        if (strpos($wf, 'financial') !== false || strpos($wf, 'z_report') !== false || strpos($wf, 'shift') !== false) {
            return $isRom
                ? ['Shift Z-Report aur closing kaise check karein?', 'Discount approval ya refund kaise kaam karta hai?', 'Aaj aur is mahine ki sales summary dikhao']
                : ['How do Shift Z-Report & cash closing work?', 'How do admin discount approvals & refunds work?', "Summarize today's & monthly sales"];
        }
        if (strpos($wf, 'staff') !== false && $role !== 'STAFF') {
            return $isRom
                ? ['Staff / Waiter 4-digit PIN account kaise banayen?', 'Branch access lock kaise set karein?', 'Cashier aur Admin permissions mein kya farq hai?']
                : ['How to create a 4-digit staff/waiter PIN?', 'How to assign staff to a single branch?', 'Cashier vs Admin role permissions'];
        }
        if ($v === 'RESTAURANT') {
            if ($isUr) return ['ڈائن ان ٹیبل اور KOT کچن آرڈر کیسے بھیجیں؟', 'بل ہولڈ (F6) اور رسید پرنٹ (F2) کیسے کریں؟', 'آج کی ریسٹورنٹ سیلز اور شفٹ Z-Report بتائیں'];
            $lastRestSugg = ($role === 'STAFF')
                ? ($isRom ? 'Fire KOT disabled kyu hota hai?' : 'Why is Fire KOT disabled when cart is empty?')
                : ($isRom ? 'Store Admin mein menu stock aur Z-Report kaise dekhein?' : "Summarize today's restaurant sales");
            return $isRom
                ? ['Dine-in table (T1-T12) aur Fire KOT kaise use karein?', 'Waiter assign, F6 Hold Bill aur F2 receipt print kaise karein?', $lastRestSugg]
                : ['How do dining tables & Fire KOT work?', 'How to apply discount, park bill (F6) & print receipt (F2)?', $lastRestSugg];
        }
        if ($v === 'CLINIC_HMS') {
            if ($isUr) return ['نیا مریض رجسٹر (F4) اور بل کیسے بنائیں؟', 'ٹریٹمنٹ لیجر اور قسطوں کے واجبات کیسے دیکھیں؟', 'آج کی کلینک آمدنی بتائیں'];
            return $isRom
                ? ['New patient register (F4) aur billing kaise karein?', 'Treatment Sessions Ledger aur dues kaise check karein?', $role === 'STAFF' ? 'Medicines & Formulations stock kaise check karein?' : 'Aaj ki clinic revenue aur low stock batao']
                : ['How do I register a new patient (F4) & create a bill?', 'How does multi-session treatment ledger work?', $role === 'STAFF' ? 'How to check medicine stock?' : "Summarize today's clinic revenue"];
        }
        if ($v === 'PHARMACY') {
            return $isRom
                ? ['Barcode scan aur batch/expiry medicine bill kaise banayein?', 'Near-expiry aur low stock medicines check karein', $role === 'STAFF' ? 'Held bill (F6) aur F2 receipt kaise print karein?' : 'CSV se pharmacy inventory import kaise karein?']
                : ['How to bill medicines with batch & expiry?', 'Check expiring or low-stock medicines', $role === 'STAFF' ? 'How to hold carts (F6) & print receipt (F2)?' : 'How do I import pharmacy CSV inventory?'];
        }
        return $isRom
            ? ['Fast POS barcode billing aur F6 Hold Bill kaise use karein?', 'Stock entry aur barcode print kaise karein?', $role === 'STAFF' ? 'Open Shift aur F2 Save & Print kaise karein?' : 'Aaj ki total sales aur Z-Report dikhao']
            : ["How to process fast POS billing & F6 Held Bills?", 'Check low-stock items', $role === 'STAFF' ? 'How do Open Shift & F2 Print work?' : "Summarize today's sales revenue"];
    }
    $sel = (string)($memory['selectedService'] ?? '');
    $plat = (string)($memory['platform'] ?? '');
    $lc = $lang['code'] ?? 'en';
    if (strpos($sel, 'seo') !== false) {
        if ($lc === 'ur') return ['SEO پیکجز کا موازنہ کریں', 'اپنے کاروبار کے لیے کوٹیشن بنوائیں', ($plat ?: 'ویب سائٹ') . ' SEO کے فوائد بتائیں'];
        if ($lc === 'roman_ur') return ['SEO packages compare karo', ($plat ?: 'Website') . ' SEO ke benefits batao', 'Mere business ke liye quotation banao'];
        return ['Compare SEO packages', 'Benefits for ' . ($plat ?: 'my store'), 'Request a customized SEO quotation'];
    }
    if (!empty($memory['lastTopicSlug']) && $memory['lastTopicSlug'] === '/service-web-development') {
        return $lc === 'roman_ur'
            ? ['Iska sab se affordable starter option kya hai?', 'Website + SEO packages compare karo', 'Mere project ki quotation banao']
            : ['Compare Web Development packages', 'How long does delivery take?', 'Request a website quotation'];
    }
    if (($memory['businessType'] ?? '') === 'clothing brand') {
        return ['Meta Ads + Shopify conversion kaise barhaun?', 'eCommerce packages compare karo', 'Quotation request karni hai'];
    }
    if ($lc === 'ur') {
        return ['اپنے کاروبار کی فروخت کیسے بڑھاؤں؟', 'مجھے SEO سروسز چاہیے', 'میرے کاروبار کے لیے کوٹیشن بنائیں'];
    }
    if ($lc === 'roman_ur') {
        return ['Mere business ki sales kaise barhaun?', 'Mujhe SEO services chahiye', 'Mere liye konsa package suitable hai?'];
    }
    return ['How can I grow my online sales?', 'Compare SEO & Web packages', 'I need a customized quotation'];
}

function novaResolveUpstreamKey($provider, $settings, $dataDir = '', $novaDir = '') {
    $envMap = ['gemini' => 'GEMINI_API_KEY', 'openai' => 'OPENAI_API_KEY', 'anthropic' => 'ANTHROPIC_API_KEY', 'openrouter' => 'OPENROUTER_API_KEY'];
    if ($provider === 'local') return 'local-no-key-required';
    $envName = $envMap[$provider] ?? '';
    $envVal = $envName ? trim((string)getenv($envName)) : '';
    if ($envVal !== '') return $envVal;
    $raw = trim((string)($settings['apiKeys'][$provider] ?? ''));
    return novaDecryptSecret($raw, $dataDir, $novaDir);
}

function novaRankGeminiModel($id) {
    $ver = 0.0;
    if (preg_match('/gemini-(\d+(?:\.\d+)?)/i', $id, $m)) {
        $ver = floatval($m[1]);
    }
    // Highest version first; prefer 3.5-flash-lite / flash-lite & flash over older versions
    $tier = 0.0;
    if (stripos($id, 'flash-lite') !== false) $tier = 0.35;
    elseif (stripos($id, 'flash') !== false) $tier = 0.30;
    elseif (stripos($id, 'pro') !== false) $tier = 0.25;
    if (stripos($id, 'latest') !== false || preg_match('/-\d{3}$/', $id) || stripos($id, 'exp') !== false || stripos($id, 'preview') !== false) {
        $tier -= 0.05;
    }
    return -($ver * 10 + $tier);
}

function novaDiscoverProviderModels($provider, $key, $localBaseUrl = '') {
    if (!function_exists('curl_init')) return ['success' => false, 'error' => 'cURL extension unavailable on server', 'models' => []];
    if ($provider === 'anthropic') {
        $m = ['claude-3-7-sonnet-latest', 'claude-3-5-sonnet-latest', 'claude-3-5-haiku-latest'];
        return ['success' => true, 'provider' => 'anthropic', 'models' => $m, 'recommendedRoutine' => 'claude-3-5-haiku-latest', 'recommendedComplex' => 'claude-3-7-sonnet-latest', 'source' => 'catalog'];
    }
    if ($provider === 'gemini') {
        if ($key === '') return ['success' => false, 'error' => 'Enter or save a Gemini API key before discovering models.', 'models' => []];
        $allModels = [];
        $pageToken = '';
        $lastCode = 0; $lastErr = ''; $lastRaw = '';
        for ($page = 0; $page < 5; $page++) {
            $ep = 'https://generativelanguage.googleapis.com/v1beta/models?pageSize=100&key=' . urlencode($key);
            if ($pageToken !== '') $ep .= '&pageToken=' . urlencode($pageToken);
            $ch = curl_init($ep);
            curl_setopt_array($ch, [CURLOPT_RETURNTRANSFER => true, CURLOPT_CONNECTTIMEOUT => 10, CURLOPT_TIMEOUT => 20, CURLOPT_IPRESOLVE => CURL_IPRESOLVE_V4, CURLOPT_HTTP_VERSION => CURL_HTTP_VERSION_1_1]);
            $raw = curl_exec($ch); $code = curl_getinfo($ch, CURLINFO_HTTP_CODE); $cerr = curl_error($ch); curl_close($ch);
            $lastCode = $code; $lastErr = $cerr; $lastRaw = (string)$raw;
            if ($code < 200 || $code >= 300 || !$raw) break;
            $d = json_decode($raw, true);
            foreach (($d['models'] ?? []) as $m) {
                $methods = $m['supportedGenerationMethods'] ?? [];
                if (!in_array('generateContent', $methods, true)) continue;
                $id = str_replace('models/', '', (string)($m['name'] ?? ''));
                if ($id === '' || preg_match('/embedding|imagen|veo|tts|aqa|lyria|robotics/i', $id)) continue;
                $allModels[$id] = true;
            }
            $pageToken = (string)($d['nextPageToken'] ?? '');
            if ($pageToken === '') break;
        }
        $models = array_keys($allModels);

        // Verify gemini-3.5-flash-lite compatibility explicitly on the configured account
        $verifiedFlashLite = in_array('gemini-3.5-flash-lite', $models, true);
        if (!$verifiedFlashLite && $lastCode >= 200 && $lastCode < 300) {
            $ch2 = curl_init('https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite?key=' . urlencode($key));
            curl_setopt_array($ch2, [CURLOPT_RETURNTRANSFER => true, CURLOPT_CONNECTTIMEOUT => 8, CURLOPT_TIMEOUT => 15, CURLOPT_IPRESOLVE => CURL_IPRESOLVE_V4, CURLOPT_HTTP_VERSION => CURL_HTTP_VERSION_1_1]);
            $r2 = curl_exec($ch2); $c2 = curl_getinfo($ch2, CURLINFO_HTTP_CODE); curl_close($ch2);
            if ($c2 >= 200 && $c2 < 300 && $r2) {
                $m2 = json_decode($r2, true);
                if (in_array('generateContent', $m2['supportedGenerationMethods'] ?? [], true)) {
                    $models[] = 'gemini-3.5-flash-lite';
                    $verifiedFlashLite = true;
                }
            }
        }

        if (!empty($models)) {
            $models = array_values(array_unique($models));
            usort($models, function($a, $b) {
                $ra = novaRankGeminiModel($a);
                $rb = novaRankGeminiModel($b);
                return $ra <=> $rb;
            });
            $recRoutine = $verifiedFlashLite ? 'gemini-3.5-flash-lite' : $models[0];
            $recComplex = $models[0];
            foreach ($models as $cand) {
                if (stripos($cand, 'pro') !== false || (stripos($cand, 'flash') !== false && stripos($cand, 'lite') === false)) {
                    $recComplex = $cand;
                    break;
                }
            }
            return [
                'success' => true,
                'provider' => 'gemini',
                'models' => array_slice($models, 0, 30),
                'recommendedRoutine' => $recRoutine,
                'recommendedComplex' => $recComplex,
                'verifiedFlashLite' => $verifiedFlashLite,
                'source' => 'live_api'
            ];
        }
        $errJson = json_decode($lastRaw, true);
        $errMsg = novaRedact($errJson['error']['message'] ?? ($lastErr ?: ($lastRaw ? substr(strip_tags($lastRaw), 0, 240) : "HTTP {$lastCode}")), [$key]);
        return ['success' => false, 'error' => "Gemini model discovery failed ({$lastCode}): {$errMsg}", 'models' => []];
    }
    $url = $provider === 'openrouter' ? 'https://openrouter.ai/api/v1/models' : ($provider === 'local' ? rtrim((string)($localBaseUrl ?: 'http://127.0.0.1:11434/v1'), '/') . '/models' : 'https://api.openai.com/v1/models');
    if ($provider !== 'local' && $key === '') return ['success' => false, 'error' => "API key required for {$provider} model discovery.", 'models' => []];
    $hdrs = ['Content-Type: application/json'];
    if ($provider !== 'local') $hdrs[] = 'Authorization: Bearer ' . $key;
    $ch = curl_init($url);
    curl_setopt_array($ch, [CURLOPT_RETURNTRANSFER => true, CURLOPT_TIMEOUT => 15, CURLOPT_HTTPHEADER => $hdrs]);
    $raw = curl_exec($ch); $code = curl_getinfo($ch, CURLINFO_HTTP_CODE); $cerr = curl_error($ch); curl_close($ch);
    if ($code >= 200 && $code < 300 && $raw) {
        $d = json_decode($raw, true);
        $models = [];
        foreach (($d['data'] ?? []) as $m) {
            if (!empty($m['id'])) $models[] = (string)$m['id'];
        }
        if (!empty($models)) return ['success' => true, 'provider' => $provider, 'models' => array_slice($models, 0, 30), 'recommendedRoutine' => $models[0], 'recommendedComplex' => $models[0], 'source' => 'live_api'];
    }
    $errMsg = novaRedact($cerr ?: ($raw ? substr($raw, 0, 220) : "HTTP {$code}"), [$key]);
    return ['success' => false, 'error' => "Discovery failed ({$code}): {$errMsg}", 'models' => []];
}

function novaTestProviderConnection($provider, $model, $key, $settings) {
    if ($provider !== 'local' && $key === '') {
        return ['success' => false, 'model' => $model, 'error' => "No API key configured for {$provider}. Enter an API key first."];
    }
    $tmpSettings = $settings;
    $tmpSettings['provider'] = $provider;
    $tmpSettings['fallbackProvider'] = '';
    $tmpSettings['routineModel'] = $model;
    $tmpSettings['maxTokensPerResponse'] = 64;
    $tmpSettings['temperature'] = 0.2;
    $overrideKeys = [$provider => $key];
    $res = novaCallUpstreamLLM([
        ['role' => 'system', 'content' => 'Reply concisely with: Connection verified.'],
        ['role' => 'user', 'content' => 'Say "Connection verified." in 2 words.']
    ], $tmpSettings, false, '', '', $overrideKeys);
    if ($res && !empty($res['text'])) {
        return ['success' => true, 'status' => 'connected', 'provider' => $res['provider'], 'model' => $res['model'], 'sampleReply' => substr($res['text'], 0, 120), 'tokensIn' => $res['tokensIn'] ?? 0, 'tokensOut' => $res['tokensOut'] ?? 0, 'diagnostics' => $res['diagnostics'] ?? null];
    }
    return ['success' => false, 'status' => 'error', 'provider' => $provider, 'model' => $model, 'error' => $res['error'] ?? "Provider {$provider} returned no valid response.", 'diagnostics' => $res['diagnostics'] ?? null];
}

function novaComputeExecutionBudget() {
    if (function_exists('set_time_limit')) @set_time_limit(95);
    @ini_set('max_execution_time', '95');
    $maxExec = intval(@ini_get('max_execution_time'));
    if ($maxExec <= 0) $maxExec = 95;
    $perAttempt = $maxExec >= 85 ? 60 : max(24, intval(floor(($maxExec - 8) / 2)));
    return ['maxExec' => $maxExec, 'perAttempt' => $perAttempt];
}

function novaExecCurlJson($url, $headers, $payloadArr, $timeoutSec = 60, $connectTimeout = 10, $freshConnect = false) {
    $retryAfterSec = 0;
    $ch = curl_init($url);
    $opts = [
        CURLOPT_POST => true,
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_CONNECTTIMEOUT => $connectTimeout,
        CURLOPT_TIMEOUT => $timeoutSec,
        CURLOPT_LOW_SPEED_LIMIT => 1,
        CURLOPT_LOW_SPEED_TIME => $timeoutSec,
        CURLOPT_IPRESOLVE => CURL_IPRESOLVE_V4,
        CURLOPT_HTTP_VERSION => CURL_HTTP_VERSION_1_1,
        CURLOPT_FOLLOWLOCATION => true,
        CURLOPT_MAXREDIRS => 3,
        CURLOPT_SSL_VERIFYPEER => true,
        CURLOPT_HEADERFUNCTION => function($curl, $hdrLine) use (&$retryAfterSec) {
            if (stripos($hdrLine, 'Retry-After:') === 0) {
                $val = trim(substr($hdrLine, 12));
                if (is_numeric($val)) $retryAfterSec = max($retryAfterSec, intval($val));
            }
            return strlen($hdrLine);
        },
        CURLOPT_HTTPHEADER => array_merge($headers, ['Expect:']),
        CURLOPT_POSTFIELDS => json_encode($payloadArr, JSON_UNESCAPED_UNICODE)
    ];
    if ($freshConnect) {
        $opts[CURLOPT_FRESH_CONNECT] = true;
        $opts[CURLOPT_FORBID_REUSE] = true;
    }
    curl_setopt_array($ch, $opts);
    $raw = curl_exec($ch);
    $code = intval(curl_getinfo($ch, CURLINFO_HTTP_CODE));
    $errno = curl_errno($ch);
    $cerr = curl_error($ch);
    $connectMs = intval(round(floatval(curl_getinfo($ch, CURLINFO_CONNECT_TIME)) * 1000));
    $ttfbMs = intval(round(floatval(curl_getinfo($ch, CURLINFO_STARTTRANSFER_TIME)) * 1000));
    $totalMs = intval(round(floatval(curl_getinfo($ch, CURLINFO_TOTAL_TIME)) * 1000));
    curl_close($ch);
    return [
        'raw' => $raw,
        'code' => $code,
        'errno' => $errno,
        'cerr' => $cerr,
        'retryAfterSec' => $retryAfterSec,
        'connectTimeMs' => $connectMs,
        'ttfbMs' => $ttfbMs,
        'totalLatencyMs' => $totalMs,
        'bytesReceived' => is_string($raw) ? strlen($raw) : 0
    ];
}

function novaStreamGeminiSSE($ep, $payloadArr, $timeoutSec = 55, $connectTimeout = 10, $freshConnect = false, $onFirstDelta = null, $onDelta = null) {
    $sseBuf = '';
    $fullText = '';
    $tokensIn = 0;
    $tokensOut = 0;
    $finishReason = '';
    $errRaw = '';
    $retryAfterSec = 0;
    $startedStream = false;
    $firstTokenWall = null;
    $tReqStart = microtime(true);

    $processSseLine = function($line) use (&$fullText, &$tokensIn, &$tokensOut, &$finishReason, &$startedStream, &$firstTokenWall, $tReqStart, $onFirstDelta, $onDelta) {
        $line = trim((string)$line);
        if (strpos($line, 'data:') !== 0) return;
        $jsonStr = trim(substr($line, 5));
        if ($jsonStr === '' || $jsonStr === '[DONE]') return;
        $pkt = json_decode($jsonStr, true);
        if (!is_array($pkt)) return;
        if (!empty($pkt['usageMetadata'])) {
            $tokensIn = intval($pkt['usageMetadata']['promptTokenCount'] ?? $tokensIn);
            $tokensOut = intval($pkt['usageMetadata']['candidatesTokenCount'] ?? $tokensOut);
        }
        if (!empty($pkt['candidates'][0]['finishReason'])) {
            $finishReason = (string)$pkt['candidates'][0]['finishReason'];
        }
        foreach (($pkt['candidates'][0]['content']['parts'] ?? []) as $p) {
            $delta = (string)($p['text'] ?? '');
            if ($delta !== '') {
                if (!$startedStream) {
                    $startedStream = true;
                    $firstTokenWall = intval(round((microtime(true) - $tReqStart) * 1000));
                    if ($onFirstDelta) $onFirstDelta();
                }
                $fullText .= $delta;
                if ($onDelta) $onDelta($delta);
            }
        }
    };

    $ch = curl_init($ep);
    $opts = [
        CURLOPT_POST => true,
        CURLOPT_RETURNTRANSFER => false,
        CURLOPT_CONNECTTIMEOUT => $connectTimeout,
        CURLOPT_TIMEOUT => $timeoutSec,
        CURLOPT_LOW_SPEED_LIMIT => 1,
        CURLOPT_LOW_SPEED_TIME => min($timeoutSec, 35),
        CURLOPT_IPRESOLVE => CURL_IPRESOLVE_V4,
        CURLOPT_HTTP_VERSION => CURL_HTTP_VERSION_1_1,
        CURLOPT_SSL_VERIFYPEER => true,
        CURLOPT_HTTPHEADER => ['Content-Type: application/json', 'Expect:'],
        CURLOPT_POSTFIELDS => json_encode($payloadArr, JSON_UNESCAPED_UNICODE),
        CURLOPT_HEADERFUNCTION => function($curl, $hdrLine) use (&$retryAfterSec) {
            if (stripos($hdrLine, 'Retry-After:') === 0) {
                $val = trim(substr($hdrLine, 12));
                if (is_numeric($val)) $retryAfterSec = max($retryAfterSec, intval($val));
            }
            return strlen($hdrLine);
        },
        CURLOPT_WRITEFUNCTION => function($curl, $chunk) use (&$sseBuf, &$errRaw, $processSseLine) {
            $httpCode = intval(curl_getinfo($curl, CURLINFO_HTTP_CODE));
            if ($httpCode >= 400 || $httpCode === 0) {
                $errRaw .= $chunk;
                return strlen($chunk);
            }
            $sseBuf .= $chunk;
            while (($pos = strpos($sseBuf, "\n")) !== false) {
                $line = substr($sseBuf, 0, $pos);
                $sseBuf = substr($sseBuf, $pos + 1);
                $processSseLine($line);
            }
            return strlen($chunk);
        }
    ];
    if ($freshConnect) {
        $opts[CURLOPT_FRESH_CONNECT] = true;
        $opts[CURLOPT_FORBID_REUSE] = true;
    }
    curl_setopt_array($ch, $opts);
    curl_exec($ch);
    // Flush any remaining partial line in SSE buffer after socket completes
    if (trim($sseBuf) !== '') {
        $processSseLine($sseBuf);
        $sseBuf = '';
    }
    $code = intval(curl_getinfo($ch, CURLINFO_HTTP_CODE));
    $errno = curl_errno($ch);
    $cerr = curl_error($ch);
    $connectMs = intval(round(floatval(curl_getinfo($ch, CURLINFO_CONNECT_TIME)) * 1000));
    $ttfbCurlMs = intval(round(floatval(curl_getinfo($ch, CURLINFO_STARTTRANSFER_TIME)) * 1000));
    $totalMs = intval(round(floatval(curl_getinfo($ch, CURLINFO_TOTAL_TIME)) * 1000));
    curl_close($ch);
    return [
        'text' => $fullText,
        'tokensIn' => $tokensIn,
        'tokensOut' => $tokensOut,
        'finishReason' => $finishReason,
        'raw' => $errRaw,
        'code' => $code,
        'errno' => $errno,
        'cerr' => $cerr,
        'retryAfterSec' => $retryAfterSec,
        'connectTimeMs' => $connectMs,
        'ttfbMs' => $firstTokenWall ?: $ttfbCurlMs,
        'totalLatencyMs' => $totalMs,
        'bytesReceived' => strlen($fullText) + strlen($errRaw),
        'streamedToClient' => $startedStream
    ];
}

function novaIsRetryableHttp($code, $errno) {
    if ($code === 0 || in_array(intval($errno), [6, 7, 28, 35, 52, 56], true)) return true;
    return in_array(intval($code), [408, 429, 500, 502, 503, 504], true);
}

function novaCallUpstreamLLM($promptMessages, $settings, $isComplex, $dataDir = '', $novaDir = '', $overrideKeys = [], $streamHooks = null) {
    if (!function_exists('curl_init')) return ['error' => 'PHP cURL extension is unavailable on server.', 'temporaryFailure' => true];
    $budget = novaComputeExecutionBudget();
    $startWall = microtime(true);
    $order = array_values(array_unique(array_filter([$settings['provider'] ?? 'gemini', $settings['fallbackProvider'] ?? ''])));
    $systemMsgs = []; $chatMsgs = [];
    foreach ($promptMessages as $pm) {
        if (($pm['role'] ?? '') === 'system') $systemMsgs[] = $pm['content'];
        else $chatMsgs[] = $pm;
    }
    $systemPrompt = implode("\n\n", $systemMsgs);
    $maxTok = intval($settings['maxTokensPerResponse'] ?? 1600);
    if (!empty($streamHooks['maxOutputTokens'])) $maxTok = intval($streamHooks['maxOutputTokens']);
    $maxTok = max(220, min(3072, $maxTok));
    $temp = max(0.0, min(1.5, floatval($settings['temperature'] ?? 0.55)));
    $lastError = '';
    $lastDiag = [];
    $retryLog = [];
    $totalRetriesUsed = 0;

    foreach ($order as $prov) {
        $key = isset($overrideKeys[$prov]) && $overrideKeys[$prov] !== '' ? $overrideKeys[$prov] : novaResolveUpstreamKey($prov, $settings, $dataDir, $novaDir);
        if ($prov === 'local') {
            $localUrl = trim((string)(getenv('LOCAL_AI_BASE_URL') ?: ($settings['localBaseUrl'] ?? '')));
            if ($localUrl === '' || ($settings['provider'] !== 'local' && !getenv('LOCAL_AI_BASE_URL'))) continue;
        } elseif ($key === '') continue; // Never attempt an unconfigured fallback provider

        $model = trim((string)($isComplex ? ($settings['complexModel'] ?? '') : ($settings['routineModel'] ?? '')));
        if ($prov === 'gemini' && $model === '') {
            $model = !empty($settings['discoveredModels']['gemini'][0]) ? $settings['discoveredModels']['gemini'][0] : 'gemini-3.5-flash-lite';
        }
        if ($prov === 'openai' && ($model === '' || strpos($model, 'gemini') !== false)) $model = $isComplex ? 'gpt-4.1' : 'gpt-4.1-mini';
        if ($prov === 'anthropic' && strpos($model, 'claude') === false) $model = 'claude-3-7-sonnet-latest';
        if ($prov === 'openrouter' && strpos($model, '/') === false) $model = 'openai/gpt-4o-mini';

        $attempts = 0;
        $maxAttempts = 3;
        while ($attempts < $maxAttempts) {
            $attempts++;
            $elapsedSec = microtime(true) - $startWall;
            $remSec = $budget['maxExec'] - $elapsedSec - 3;
            if ($remSec < 8) break;
            $reqTimeout = min($budget['perAttempt'], max(8, intval(floor($remSec))));
            $fresh = ($attempts > 1);

            if ($prov === 'gemini') {
                $contents = array_map(function($m) {
                    return ['role' => $m['role'] === 'assistant' ? 'model' : 'user', 'parts' => [['text' => (string)$m['content']]]];
                }, $chatMsgs);
                $isJsonMode = is_array($streamHooks) && !empty($streamHooks['jsonMode']);
                $gGen = ['temperature' => $isJsonMode ? 0.2 : $temp, 'maxOutputTokens' => $maxTok];
                if ($isJsonMode) $gGen['responseMimeType'] = 'application/json';
                $gBody = [
                    'systemInstruction' => ['parts' => [['text' => $systemPrompt]]],
                    'contents' => $contents,
                    'generationConfig' => $gGen
                ];

                if (is_array($streamHooks) && !empty($streamHooks['enabled'])) {
                    $ep = "https://generativelanguage.googleapis.com/v1beta/models/" . urlencode($model) . ":streamGenerateContent?alt=sse&key=" . urlencode($key);
                    $res = novaStreamGeminiSSE($ep, $gBody, $reqTimeout, 10, $fresh, $streamHooks['onFirstDelta'] ?? null, $streamHooks['onDelta'] ?? null);
                } else {
                    $ep = "https://generativelanguage.googleapis.com/v1beta/models/" . urlencode($model) . ":generateContent?key=" . urlencode($key);
                    $res = novaExecCurlJson($ep, ['Content-Type: application/json'], $gBody, $reqTimeout, 10, $fresh);
                    if ($res['code'] >= 200 && $res['code'] < 300 && $res['raw']) {
                        $d = json_decode($res['raw'], true);
                        $txt = '';
                        foreach (($d['candidates'][0]['content']['parts'] ?? []) as $p) { $txt .= (string)($p['text'] ?? ''); }
                        $u = $d['usageMetadata'] ?? [];
                        $res['text'] = trim($txt);
                        $res['tokensIn'] = intval($u['promptTokenCount'] ?? 0);
                        $res['tokensOut'] = intval($u['candidatesTokenCount'] ?? 0);
                        $res['finishReason'] = (string)($d['candidates'][0]['finishReason'] ?? 'STOP');
                    }
                }
                $finReason = (string)($res['finishReason'] ?? '');
                $lastDiag = [
                    'provider' => 'gemini', 'model' => $model, 'httpStatus' => $res['code'],
                    'finishReason' => $finReason,
                    'curlErrno' => $res['errno'], 'attempts' => $attempts, 'retriesUsed' => $totalRetriesUsed,
                    'connectTimeMs' => $res['connectTimeMs'], 'ttfbMs' => $res['ttfbMs'],
                    'totalLatencyMs' => $res['totalLatencyMs'], 'bytesReceived' => $res['bytesReceived'],
                    'retryHistory' => $retryLog,
                    'errorCategory' => $res['code'] === 429 ? 'rate_limit' : ($res['code'] === 0 ? 'network_or_timeout' : ($res['code'] >= 500 ? 'server_overload' : ($res['code'] >= 400 ? 'client_error' : 'ok')))
                ];
                if (!empty($res['text']) && trim((string)$res['text']) !== '') {
                    return [
                        'provider' => 'gemini', 'model' => $model, 'text' => trim((string)$res['text']),
                        'tokensIn' => intval($res['tokensIn'] ?? 0),
                        'tokensOut' => intval($res['tokensOut'] ?? 0),
                        'finishReason' => $finReason,
                        'truncated' => ($finReason === 'MAX_TOKENS'),
                        'streamedToClient' => !empty($res['streamedToClient']),
                        'diagnostics' => $lastDiag
                    ];
                }
                $errJson = json_decode((string)$res['raw'], true);
                $lastError = novaRedact("Gemini ({$res['code']}): " . ($errJson['error']['message'] ?? ($res['cerr'] ?: 'Empty response')), [$key]);
                $retryLog[] = ['attempt' => $attempts, 'code' => $res['code'], 'errno' => $res['errno'], 'ms' => $res['totalLatencyMs']];
                // Never retry once partial text already streamed to client cleanly or on non-retryable 400/401/403/404
                if (empty($res['streamedToClient']) && $attempts < $maxAttempts && novaIsRetryableHttp($res['code'], $res['errno'])) {
                    $totalRetriesUsed++;
                    if (!empty($streamHooks['onRetry'])) call_user_func($streamHooks['onRetry'], $attempts);
                    $retrySecMs = !empty($res['retryAfterSec']) ? min(4000, intval($res['retryAfterSec']) * 1000) : 0;
                    $backoffMs = max($retrySecMs, ($attempts === 1 ? 450 : 1300) + mt_rand(50, 220));
                    if ((microtime(true) - $startWall) + ($backoffMs / 1000.0) + 10 < $budget['maxExec']) {
                        usleep($backoffMs * 1000);
                        continue;
                    }
                }
                break;
            }

            if ($prov === 'anthropic') {
                $res = novaExecCurlJson('https://api.anthropic.com/v1/messages', [
                    'Content-Type: application/json', 'x-api-key: ' . $key, 'anthropic-version: 2023-06-01'
                ], ['model' => $model, 'max_tokens' => $maxTok, 'temperature' => $temp, 'system' => $systemPrompt, 'messages' => $chatMsgs], $reqTimeout, 10, $fresh);
                $lastDiag = ['provider' => 'anthropic', 'model' => $model, 'httpStatus' => $res['code'], 'attempts' => $attempts, 'retriesUsed' => $totalRetriesUsed, 'connectTimeMs' => $res['connectTimeMs'], 'ttfbMs' => $res['ttfbMs'], 'totalLatencyMs' => $res['totalLatencyMs'], 'retryHistory' => $retryLog];
                if ($res['code'] >= 200 && $res['code'] < 300 && $res['raw']) {
                    $d = json_decode($res['raw'], true);
                    $txt = (string)($d['content'][0]['text'] ?? '');
                    if (trim($txt) !== '') return ['provider' => 'anthropic', 'model' => $model, 'text' => trim($txt), 'tokensIn' => intval($d['usage']['input_tokens'] ?? 0), 'tokensOut' => intval($d['usage']['output_tokens'] ?? 0), 'diagnostics' => $lastDiag];
                }
                $lastError = novaRedact("Anthropic ({$res['code']}): " . ($res['cerr'] ?: substr((string)$res['raw'], 0, 180)), [$key]);
                if ($attempts < $maxAttempts && novaIsRetryableHttp($res['code'], $res['errno'])) { $totalRetriesUsed++; usleep(500000 * $attempts); continue; }
                break;
            }

            $base = $prov === 'openrouter' ? 'https://openrouter.ai/api/v1/chat/completions' : ($prov === 'local' ? rtrim((string)(getenv('LOCAL_AI_BASE_URL') ?: $settings['localBaseUrl']), '/') . '/chat/completions' : 'https://api.openai.com/v1/chat/completions');
            $headers = ['Content-Type: application/json'];
            if ($prov !== 'local') $headers[] = 'Authorization: Bearer ' . $key;
            $res = novaExecCurlJson($base, $headers, ['model' => $model, 'messages' => $promptMessages, 'temperature' => $temp, 'max_tokens' => $maxTok, 'stream' => false], $reqTimeout, 10, $fresh);
            $lastDiag = ['provider' => $prov, 'model' => $model, 'httpStatus' => $res['code'], 'attempts' => $attempts, 'retriesUsed' => $totalRetriesUsed, 'connectTimeMs' => $res['connectTimeMs'], 'ttfbMs' => $res['ttfbMs'], 'totalLatencyMs' => $res['totalLatencyMs'], 'retryHistory' => $retryLog];
            if ($res['code'] >= 200 && $res['code'] < 300 && $res['raw']) {
                $d = json_decode($res['raw'], true);
                $txt = (string)($d['choices'][0]['message']['content'] ?? '');
                if (trim($txt) !== '') return ['provider' => $prov, 'model' => $model, 'text' => trim($txt), 'tokensIn' => intval($d['usage']['prompt_tokens'] ?? 0), 'tokensOut' => intval($d['usage']['completion_tokens'] ?? 0), 'diagnostics' => $lastDiag];
            }
            $lastError = novaRedact("{$prov} ({$res['code']}): " . ($res['cerr'] ?: substr((string)$res['raw'], 0, 180)), [$key]);
            $retryLog[] = ['attempt' => $attempts, 'code' => $res['code'], 'ms' => $res['totalLatencyMs']];
            if ($attempts < $maxAttempts && novaIsRetryableHttp($res['code'], $res['errno'])) {
                $totalRetriesUsed++;
                usleep(500000 * $attempts);
                continue;
            }
            break;
        }
    }
    if ($lastError !== '') {
        $lastDiag['retryHistory'] = $retryLog;
        return ['error' => $lastError, 'temporaryFailure' => true, 'diagnostics' => $lastDiag];
    }
    return null;
}

function novaRecordUsage($novaDir, $tokIn, $tokOut, $latMs, $provider, $portal, $langCode, $extra = []) {
    $path = $novaDir . '/nova_usage.json';
    $st = novaReadJson($path, ['totalRequests' => 0, 'websiteRequests' => 0, 'portalRequests' => 0, 'qualifiedLeads' => 0, 'quotationsSubmitted' => 0, 'resolvedCount' => 0, 'liveAttemptCount' => 0, 'liveSuccessCount' => 0, 'timeoutCount' => 0, 'upstreamErrorCount' => 0, 'retryCount' => 0, 'avgTtfbMs' => 0, 'providerHttpErrors' => [], 'totalTokensIn' => 0, 'totalTokensOut' => 0, 'estimatedCostUsd' => 0, 'avgLatencyMs' => 0, 'dailyRequests' => [], 'providerCounts' => [], 'portalBreakdown' => [], 'languageCounts' => []]);
    $day = date('Y-m-d');
    $st['totalRequests'] = intval($st['totalRequests'] ?? 0) + 1;
    if ($portal === 'PUBLIC_WEB') $st['websiteRequests'] = intval($st['websiteRequests'] ?? 0) + 1;
    else $st['portalRequests'] = intval($st['portalRequests'] ?? 0) + 1;
    $st['totalTokensIn'] = intval($st['totalTokensIn'] ?? 0) + $tokIn;
    $st['totalTokensOut'] = intval($st['totalTokensOut'] ?? 0) + $tokOut;
    $st['estimatedCostUsd'] = round(floatval($st['estimatedCostUsd'] ?? 0) + ($tokIn * 0.0000001) + ($tokOut * 0.0000004), 6);
    $n = max(1, $st['totalRequests']);
    $st['avgLatencyMs'] = intval(round((floatval($st['avgLatencyMs'] ?? 0) * ($n - 1) + $latMs) / $n));

    if (!empty($extra['attemptedLive'])) {
        $st['liveAttemptCount'] = intval($st['liveAttemptCount'] ?? 0) + 1;
        if (!empty($extra['liveSuccess'])) {
            $st['liveSuccessCount'] = intval($st['liveSuccessCount'] ?? 0) + 1;
        } else {
            $st['upstreamErrorCount'] = intval($st['upstreamErrorCount'] ?? 0) + 1;
            $hc = strval($extra['httpStatus'] ?? '0');
            if ($hc === '0') $st['timeoutCount'] = intval($st['timeoutCount'] ?? 0) + 1;
            $st['providerHttpErrors'][$hc] = intval($st['providerHttpErrors'][$hc] ?? 0) + 1;
        }
        $st['retryCount'] = intval($st['retryCount'] ?? 0) + intval($extra['retriesUsed'] ?? 0);
        if (!empty($extra['ttfbMs'])) {
            $sn = max(1, intval($st['liveAttemptCount']));
            $st['avgTtfbMs'] = intval(round((floatval($st['avgTtfbMs'] ?? 0) * ($sn - 1) + intval($extra['ttfbMs'])) / $sn));
        }
        $st['successRate'] = $st['liveAttemptCount'] > 0 ? round(($st['liveSuccessCount'] / $st['liveAttemptCount']) * 100, 1) : 100.0;
    }

    $st['dailyRequests'][$day] = intval($st['dailyRequests'][$day] ?? 0) + 1;
    $st['providerCounts'][$provider] = intval($st['providerCounts'][$provider] ?? 0) + 1;
    $st['portalBreakdown'][$portal] = intval($st['portalBreakdown'][$portal] ?? 0) + 1;
    $st['languageCounts'][$langCode] = intval($st['languageCounts'][$langCode] ?? 0) + 1;
    novaWriteJson($path, $st);
    return $st;
}

function novaLimitedKnowledgeReply($msg, $lang, $docs, $toolResult, $sess, $memory, $portalCtx = []) {
    $lc = $lang['code'];
    $low = strtolower((string)$msg);
    $isGreeting = novaIsPureGreeting($msg);
    $isPortalSurface = !empty($portalCtx['isPortal']) || (!empty($sess['authenticated']) && ($sess['vertical'] ?? 'PUBLIC_WEB') !== 'PUBLIC_WEB');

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

    if ($isPortalSurface) {
        $prod = (string)($portalCtx['softwareProduct'] ?? novaSoftwareProductForVertical($portalCtx['vertical'] ?? 'RETAIL_MART'));
        if ($isGreeting) {
            if ($lc === 'roman_ur') return "Haan bhai, **{$prod}** workspace active hai! Batayein kis module ya billing step mein help chahiye?";
            if ($lc === 'ur') return "جی ضرور! آپ کا **{$prod}** پورٹل فعال ہے۔ بتائیں کس فیچر یا بلنگ ورک فلو میں مدد چاہیے؟";
            return "Ready to help inside **{$prod}**! Which module, POS screen, or report do you need help with?";
        }
        if (!empty($docs)) {
            $d = $docs[0];
            if ($lc === 'roman_ur') return "**{$d['title']}**\n\n" . $d['text'] . "\n\nKisi specific button ya step (jaise KOT, Hold Bill F6, Z-Report ya Stock CSV) ke baare mein poochna ho to batayein.";
            return "**{$d['title']}**\n\n" . $d['text'];
        }
        return "You are currently in **{$prod}**. Ask about POS billing, shortcuts (F2/F4/F6), inventory management, staff PINs, or shift closing Z-Reports.";
    }

    if (preg_match('/^\s*(bat\s+suno|baat\s+suno|suno|hello\s+bhai)\s*[!?.]*$/i', (string)$msg)) {
        return "Haan bhai, bolo. Sun raha hoon — kis cheez par baat karni hai?";
    }
    if (preg_match('/^\s*(guide\s+k[ao]?ro\s+muj[ae]|muj[ae]\s+guide\s+k[ao]?ro|help\s+k[ao]?ro)\s*[!?.]*$/i', (string)$msg)) {
        return "Bilkul bhai! Kis cheez mein guidance chahiye? Website, SEO/ads growth, ya software setup?";
    }
    if ($isGreeting) {
        if ($lc === 'roman_ur') return "Main bilkul theek hoon bhai! Aap sunao, aaj kis cheez mein help chahiye?";
        if ($lc === 'ur') return "وعلیکم السلام! میں بالکل ٹھیک ہوں۔ بتائیں آج میں آپ کے کاروبار یا پروجیکٹ میں کیا مدد کر سکتا ہوں؟";
        return "Hey! Doing great and ready to help. What are you working on today?";
    }

    if (preg_match('/\b(already\s+(have|work|working)|another\s+agency|pehle\s+se\s+agency|current\s+agency|kisi\s+aur\s+agency)\b/i', $low)) {
        if ($lc === 'roman_ur') return "Achi baat hai! Existing agency ke sath rehte hue aap 3 cheezein zaroor verify karein:\n\n- **Conversion Tracking:** GA4 aur Meta Pixel par real leads/orders track hon, sirf clicks nahi.\n- **Account Ownership:** Domain aur ad accounts aapke business ke naam par hon.\n- **Deliverables:** Monthly traffic vs conversion rate dono review karein.\n\nAgar independent second opinion chahiye ho toh bina kisi pressure ke pooch sakte hain.";
        return "That makes total sense. While working with your current agency, here is a constructive **second-opinion checklist**:\n\n- **Conversion tracking:** Confirm analytics measure leads/orders, not just clicks.\n- **Asset ownership:** Verify domain, ad accounts, and analytics belong to your business.\n- **Conversion vs traffic:** Audit landing UX alongside ad spend.\n\nHappy to answer specific technical questions with zero pitch.";
    }
    if (preg_match('/\b(not\s+ready|just\s+(asking|researching|curious)|baad\s+mein|abhi\s+nahi|don\'?t\s+want\s+to\s+buy|exploring\s+only)\b/i', $low)) {
        if ($lc === 'roman_ur') return "Koi masla nahi bhai! Aap bilkul aram se seekhein aur research karein—yahan koi pressure nahi hai. Kis topic par practical steps chahiye?";
        return "No pressure at all! Take your time researching—let me know what topic you want practical DIY guidance on and I will walk you through it.";
    }
    if (preg_match('/kaun ho|who are you|are you human|insan ho|bot ho/i', $low)) {
        if ($lc === 'roman_ur') return "Main NOVA AI hoon — DigitalSnove ka AI assistant (human nahi, AI hoon). Websites, SEO/Ads growth aur Cloud POS portals mein madad karta hoon.";
        return "I am NOVA AI, DigitalSnove's artificial intelligence assistant designed to help with web development, SEO, digital marketing, and Cloud POS/HMS portals.";
    }

    if (preg_match('/website.*(sale|order).*(nhy|nahi|nai)|orders?\s+(nahi|nhy|nai)\s+a+t[ie]|website hai lakin sale nhy ati/i', $low)) {
        if (($memory['businessType'] ?? '') === 'clothing brand') {
            return "Samajh gaya — clothing brand ki website live hai lekin orders nahi aa rahe. Humein dekhna hoga ke traffic kam hai ya checkout/product page conversion weak hai. Aap abhi paid ads chala rahe ho ya organic traffic aa raha hai?";
        }
        return "Achha, phir humein ye dekhna hoga ke website par traffic kam aa raha hai ya visitors purchase nahi kar rahe. Aap kis type ki products ya services sell karte ho?";
    }
    if (preg_match('/clothing brand|garment|boutique|apparel/i', $low)) {
        return "Achha, clothing brand ke liye hum conversion-focused growth bana sakte hain. Aapki website bani hui hai ya abhi Instagram/WhatsApp se orders le rahe ho?";
    }
    if (preg_match('/sales barhani|grow.*sales|business.*sales|frookht|فروخت/i', $msg)) {
        if ($lc === 'ur') return "ضرور! پہلے یہ بتائیں کہ آپ کا کاروبار کس نوعیت کا ہے اور کیا آپ کی ویب سائٹ پہلے سے موجود ہے؟";
        if ($lc === 'roman_ur') return "Bilkul bhai! Aap kis type ka business karte ho? Online products sell karte ho ya physical shop hai?";
        return "Sure thing! What kind of business do you run, and do you currently sell online or through a physical store?";
    }
    if (preg_match('/\b(sasta|cheaper|affordable|lower|kam budget)\b/i', $low) && !empty($memory['lastTopicSlug'])) {
        if ($memory['lastTopicSlug'] === '/service-web-development') {
            return "Ji bilkul — full corporate build (\$499+) ke bajaye **Landing Page (\$249)** ya **WordPress Starter (\$399)** se shuru kiya ja sakta hai.";
        }
        if ($memory['lastTopicSlug'] === '/service-seo') {
            return "Complete SEO (\$399/mo) ki bajaye one-time **On-Page SEO (\$249)** ya **Local SEO (\$249)** se start kar sakte hain.";
        }
    }
    if (preg_match('/healthcare|clinic|hospital|medical/i', $low) && preg_match('/website|web|portal|banwani/i', $low)) {
        if ($lc === 'roman_ur') return "Healthcare ya clinic ke liye aapko informational site chahiye, appointment booking platform, ya complete Clinic HMS software?";
        return "Are you looking for an informational healthcare website, an appointment booking platform, or a complete clinic management solution?";
    }

    if (!empty($docs)) {
        $d = $docs[0];
        if ($lc === 'roman_ur') return "**{$d['title']}**: " . $d['text'] . " — Aap apni exact requirement batayein taake main sahi option guide kar sakoon.";
        if ($lc === 'ur') return "جی، **{$d['title']}** سے متعلق تصدیق شدہ معلومات دستیاب ہیں۔ آپ مزید تفصیل یا قیمت پوچھ سکتے ہیں۔";
        return "**{$d['title']}**: " . $d['text'] . "\n\nShare your goal or timeline and I can tailor recommendations.";
    }

    if ($lc === 'ur') return "جی ضرور، میں مدد کے لیے موجود ہوں۔ آپ تھوڑی مزید وضاحت کر دیں کہ ویب سائٹ، SEO، اشتہارات یا POS سافٹ ویئر میں سے کس پر کام کرنا ہے؟";
    if ($lc === 'roman_ur') return "Bilkul, main sun raha hoon. Thori detail bata dein — website, SEO/Ads growth, ya POS software — main seedha practical hal bata dunga.";
    return "Got it — tell me a bit more about what you want to build or solve so I can guide you specifically.";
}

if (in_array($action, ['chat', 'admin_playground_test', ''], true)) {
    $rawSess = novaResolveSession($dataDir);
    $settings = novaLoadSettings($novaDir, $dataDir);
    $curPage = (string)($body['currentPage'] ?? '/');
    $telemetry = is_array($body['portalContext'] ?? null) ? $body['portalContext'] : [];
    $isPlayground = (!empty($body['isPlayground']) || $action === 'admin_playground_test') && !empty($rawSess['authenticated']) && ($rawSess['role'] ?? '') === 'SUPER_ADMIN';
    // Enforce Public Website vs Portal Workspace boundary on backend
    $sess = novaEffectiveSession($rawSess, $curPage, $isPlayground);
    $portalCtx = novaBuildPortalContext($sess, $curPage, $telemetry, [], $isPlayground);
    $isSuperAdminView = $isPlayground || (!empty($sess['authenticated']) && ($sess['role'] ?? '') === 'SUPER_ADMIN');
    $tStart = microtime(true);

    if (empty($settings['enabled']) && !$isPlayground) {
        http_response_code(503);
        echo json_encode(['success' => false, 'disabled' => true, 'error' => 'NOVA AI is currently paused by administrator.']);
        exit();
    }
    $portalKey = !empty($portalCtx['isPortal']) ? ($portalCtx['vertical'] ?: 'RETAIL_MART') : 'PUBLIC_WEB';
    if (isset($settings['portalConfig'][$portalKey]['enabled']) && empty($settings['portalConfig'][$portalKey]['enabled']) && !$isPlayground) {
        http_response_code(403);
        echo json_encode(['success' => false, 'error' => 'NOVA AI is unavailable on this surface.']);
        exit();
    }

    $msg = trim((string)($body['message'] ?? ''));
    $convId = (string)($body['conversationId'] ?? ('conv_' . time()));
    $sKey = (string)($body['sessionKey'] ?? 'guest');
    if ($msg === '') { http_response_code(400); echo json_encode(['success' => false, 'error' => 'Message cannot be empty.']); exit(); }

    $usageFile = novaReadJson($novaDir . '/nova_usage.json', []);
    $todayKey = date('Y-m-d');
    $todayReqs = intval($usageFile['dailyRequests'][$todayKey] ?? 0);
    if (!$isPlayground && $todayReqs >= intval($settings['dailyRequestLimit'] ?? 1500)) {
        http_response_code(429);
        echo json_encode(['success' => false, 'error' => 'Daily NOVA AI request limit reached.']);
        exit();
    }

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
        'tenantId' => $sess['tenantId'], 'userId' => $sess['userId'], 'userRole' => $portalCtx['role'],
        'portalVertical' => $portalKey, 'currentPage' => $curPage, 'messages' => [], 'memory' => null
    ];

    $lang = novaDetectLanguage($msg);
    $memory = novaExtractAndUpdateMemory($conv, $msg, $lang, $sess);
    $isGreeting = novaIsPureGreeting($msg);

    $idx = novaReadJson($novaDir . '/nova_knowledge.json', null);
    if (!$idx || intval($idx['version'] ?? 1) < 3) $idx = novaRebuildKnowledge($dataDir, $novaDir, 'schema_v3');

    // Explicit marketing opt-in ONLY inside portals when user clearly asks for agency services instead of POS software
    $allowMarketingOptIn = empty($portalCtx['isPortal'])
        ? true
        : (bool)(preg_match('/\b(seo|google\s+ads|meta\s+ads|facebook\s+ads|website\s+banwani|web\s+development|landing\s+page|graphic\s+design|branding|logo\s+design|ga4|gtm|digital\s+marketing|digitalsnova\s+agency)\b/i', $msg)
            && !preg_match('/\b(portal|pos|table|kot|waiter|parcel|receipt|shift|z-report|menu|inventory|stock|patient|ledger|batch|expiry|barcode|cashier)\b/i', $msg));

    $intentInfo = novaAnalyzeIntentAndContext($msg, $portalCtx, $memory, $conv['messages'] ?? [], $allowMarketingOptIn);
    $actionMemory = is_array($telemetry['actionMemory'] ?? null) ? $telemetry['actionMemory'] : [];
    $safeCatalog = is_array($telemetry['catalogPreview'] ?? null) ? $telemetry['catalogPreview'] : [];
    $useJsonPlanner = !empty($portalCtx['isPortal']) && !$isGreeting;
    $actionPlan = novaAnalyzeActionIntent($msg, $portalCtx, $intentInfo, $lang, $sess, $actionMemory, $safeCatalog, $novaDir);
    $dynamicCatalogXml = novaBuildDynamicCatalogXml($portalCtx, $sess, $actionMemory, $safeCatalog, $novaDir);
    $actionXml = $useJsonPlanner
        ? ($dynamicCatalogXml . "\n\n" . novaBuildUniversalPlannerInstructions($lang, $allowMarketingOptIn))
        : novaBuildPublicActionTagInstructions($portalCtx, $sess, $novaDir);
    $guidedTour = ($actionPlan['intentMode'] === 'explain_how_to') ? novaBuildPortalGuidedTour($msg, $intentInfo, $portalCtx, $lang) : null;

    $scoredDocs = [];
    $topDocs = [];
    if (!$isGreeting) {
        $refBoostStr = !empty($intentInfo['resolvedReference']) ? $intentInfo['resolvedReference'] : '';
        $wfBoost = str_replace('_', ' ', (string)($portalCtx['activeWorkflow'] ?? ''));
        $ragQuery = !empty($portalCtx['isPortal']) && !$allowMarketingOptIn
            ? trim($msg . ' ' . $portalCtx['softwareProduct'] . ' ' . $portalCtx['currentModule'] . ' ' . $portalCtx['currentSubModule'] . ' ' . $wfBoost . ' ' . $refBoostStr)
            : trim(novaResolveContextualQuery($msg, $memory) . ' ' . ($portalCtx['activeSection'] ?? ''));
        $qToks = novaExpandTokens($ragQuery);
        $curPageClean = strtolower(preg_replace('/\.html$/', '', $curPage));
        $allowedNs = !empty($portalCtx['allowedNamespaces']) ? $portalCtx['allowedNamespaces'] : ['portal_restaurant', 'portal_pos_counter'];
        $primaryNs = $allowedNs[0] ?? 'portal_restaurant';

        foreach (($idx['docs'] ?? []) as $d) {
            $dScope = $d['scope'] ?? 'public';
            $dNs = (string)($d['namespace'] ?? ($dScope === 'public' ? 'public_website' : 'portal_pos_counter'));
            if (!empty($portalCtx['isPortal'])) {
                if (!$allowMarketingOptIn && $dScope === 'public') continue;
                if ($dScope !== 'public' && !in_array($dNs, $allowedNs, true)) continue;
            } else {
                if ($dScope !== 'public') continue;
            }
            $sc = 0; $dToks = array_flip($d['tokens'] ?? []);
            $titleLow = strtolower((string)($d['title'] ?? ''));
            $urlLow = strtolower((string)($d['sourceUrl'] ?? ''));
            foreach ($qToks as $qt) {
                if (isset($dToks[$qt])) $sc += 3;
                if ($qt !== '' && strpos($titleLow, $qt) !== false) $sc += 3;
                if ($qt !== '' && strpos($urlLow, $qt) !== false) $sc += 2;
            }
            if (!empty($portalCtx['isPortal'])) {
                if ($dNs === $primaryNs) $sc += 8;
                $activeSubLow = strtolower((string)($portalCtx['currentSubModule'] ?? ''));
                $activeWfLow = strtolower((string)($portalCtx['activeWorkflow'] ?? ''));
                if ($intentInfo['detectedIntent'] === 'troubleshooting' && strpos($titleLow, 'troubleshooting') !== false) {
                    $sc += 65;
                }
                if ($activeSubLow !== '' && (strpos($activeSubLow, 'report') !== false || strpos($activeWfLow, 'financial') !== false) && strpos($titleLow, 'admin') !== false) {
                    $sc += 45;
                } elseif ((strpos($activeSubLow, 'menu') !== false || strpos($activeSubLow, 'inventory') !== false || strpos($activeSubLow, 'stock') !== false || strpos($activeWfLow, 'inventory') !== false) && (strpos($titleLow, 'admin') !== false || strpos($titleLow, 'expiry') !== false || strpos($titleLow, 'menu') !== false)) {
                    $sc += 45;
                } elseif (($activeWfLow === 'table_order_billing' || $activeWfLow === 'kot_dispatch') && strpos($titleLow, 'counter') !== false) {
                    $sc += 40;
                } elseif ($intentInfo['detectedIntent'] === 'software_overview' && strpos($titleLow, 'overview') !== false) {
                    $sc += 38;
                }
            }
            if ($curPageClean !== '/' && $curPageClean !== '' && $urlLow === $curPageClean) $sc += 6;
            if ($sc > 0) $scoredDocs[] = ['doc' => $d, 'score' => $sc];
        }
        if (empty($scoredDocs)) {
            if (!empty($portalCtx['isPortal'])) {
                foreach (($idx['docs'] ?? []) as $d) {
                    $dNs = (string)($d['namespace'] ?? '');
                    if ($dNs === $primaryNs || $dNs === 'portal_pos_counter') {
                        $scoredDocs[] = ['doc' => $d, 'score' => ($dNs === $primaryNs ? 6 : 2)];
                    }
                }
            } else {
                foreach (($idx['docs'] ?? []) as $d) {
                    if (in_array($d['sourceUrl'] ?? '', ['/service-seo', '/service-web-development', '/service-ecommerce', '/pricing', '/cloud-pos-saas'], true)) {
                        $scoredDocs[] = ['doc' => $d, 'score' => 2];
                    }
                }
            }
        }
        usort($scoredDocs, function($a, $b) { return $b['score'] <=> $a['score']; });
        $topDocs = array_map(function($x) { return $x['doc']; }, array_slice($scoredDocs, 0, 3));
    }

    $toolResult = null;
    if (!empty($portalCtx['toolsAllowed']) && $sess['authenticated'] && !empty($sess['subdomain'])) {
        $ws = dnLoadWorkspace($dataDir, $sess['subdomain']);
        if (preg_match('/sales|revenue|aaj|month|report|z-report/i', $msg) && $sess['role'] !== 'STAFF') {
            $sales = $ws['sales'] ?? []; $today = date('Y-m-d'); $todayRev = 0; $todayCnt = 0;
            foreach ($sales as $s) {
                if (strpos((string)($s['createdAt'] ?? ''), $today) === 0) { $todayRev += floatval($s['total'] ?? 0); $todayCnt++; }
            }
            $toolResult = ['authorized' => true, 'tool' => 'get_sales_and_revenue_summary', 'isActualVerifiedData' => true, 'summary' => ['todayRevenue' => $todayRev, 'todayOrders' => $todayCnt, 'totalRecordedOrders' => count($sales)]];
        } elseif (preg_match('/inventory|stock|expiry|batch|menu/i', $msg)) {
            $inv = $ws['inventory'] ?? [];
            $low = array_filter($inv, function($i) { return floatval($i['quantity'] ?? 0) <= floatval($i['minStockAlert'] ?? 10); });
            $toolResult = ['authorized' => true, 'tool' => 'search_portal_inventory', 'summary' => ['totalSkus' => count($inv), 'lowStockCount' => count($low)]];
        }
    }

    // Adaptive compactness: reduce prompt payload & latency cleanly
    $ctxStr = '';
    foreach ($topDocs as $td) {
        $snippet = preg_replace('/\s+/', ' ', (string)$td['text']);
        if (strlen($snippet) > 650) $snippet = substr($snippet, 0, 650) . '...';
        $ctxStr .= "- [{$td['title']}]({$td['sourceUrl']}): {$snippet}\n";
    }
    $memCompact = array_filter([
        'businessType' => !empty($portalCtx['isPortal']) ? $portalCtx['softwareProduct'] : ($memory['businessType'] ?? null),
        'platform' => !empty($portalCtx['isPortal']) ? null : ($memory['platform'] ?? null),
        'hasWebsite' => !empty($portalCtx['isPortal']) ? null : ($memory['hasWebsite'] ?? null),
        'buyingStage' => !empty($portalCtx['isPortal']) ? 'portal_operations' : ($memory['buyingStage'] ?? null),
        'selectedService' => $memory['selectedService'] ?? null,
        'budget' => $memory['budget'] ?? null,
        'objection' => $memory['objection'] ?? null,
        'currentProblem' => $memory['currentProblem'] ?? null,
        'summary' => $memory['summary'] ?? null
    ], function($v) { return $v !== null && $v !== ''; });
    $memJson = json_encode($memCompact);
    $baseSys = strlen((string)$settings['systemInstructions']) > 1600
        ? (novaDefaultSettings()['systemInstructions'])
        : (string)$settings['systemInstructions'];
    $consultXml = novaConsultationStrategyXml($sess, $curPage, $memory, $settings, $portalCtx, $intentInfo, $actionXml);
    $systemPrompt = $baseSys . "\n\n" . $consultXml . "\nLang: {$lang['label']} ({$lang['code']}), Tone: {$memory['toneStyle']}, Page: {$curPage}\n<memory>{$memJson}</memory>";
    if ($ctxStr !== '') $systemPrompt .= "\n<retrieved_context>{$ctxStr}</retrieved_context>";
    if ($toolResult) $systemPrompt .= "\n<authorized_workspace_data>" . json_encode($toolResult) . "</authorized_workspace_data>";

    $cleanPrev = array_values(array_filter($conv['messages'] ?? [], function($m) { return empty($m['temporaryFailure']); }));
    $rawSlice = $isGreeting ? array_slice($cleanPrev, -2) : array_slice($cleanPrev, -6);
    $recentCount = count($rawSlice);
    $recentTurns = [];
    foreach ($rawSlice as $ti => $m) {
        $cTxt = (string)($m['content'] ?? '');
        if ($ti < $recentCount - 2 && strlen($cTxt) > 480) $cTxt = substr($cTxt, 0, 480) . '...';
        $recentTurns[] = ['role' => $m['role'], 'content' => $cTxt];
    }
    $isRetryTurn = !empty($body['retryLast']);
    $lastSaved = end($cleanPrev);
    if ($isRetryTurn && is_array($lastSaved) && ($lastSaved['role'] ?? '') === 'user' && trim((string)($lastSaved['content'] ?? '')) === $msg) {
        array_pop($recentTurns);
    }
    $promptMessages = array_merge([['role' => 'system', 'content' => $systemPrompt]], $recentTurns, [['role' => 'user', 'content' => $msg]]);

    // Fix model routing & ensure complete un-truncated responses for objections, value justifications & comparisons
    $isComplex = (strlen($msg) > 260) || (strlen($msg) > 85 && preg_match('/\b(architecture|roadmap|full audit|strategy plan|compare packages|analytics)\b/i', $msg)) || ($toolResult !== null);
    $hasObjectionOrDeepQ = !empty($memory['currentTurnObjection']) || in_array($memory['buyingStage'] ?? '', ['package_comparison', 'pricing_inquiry'], true);
    $adaptiveMaxTok = ($intentInfo['responsePreference'] ?? '') === 'short_concise'
        ? 380
        : ($isGreeting ? 280 : ($isComplex ? 1850 : ($hasObjectionOrDeepQ ? 1600 : 1200)));
    $hasLiveKey = novaHasConfiguredProviderKey($settings, $dataDir, $novaDir);
    $wantsSseStream = !empty($body['stream']) && !$isPlayground;

    $sseOpened = false;
    $ensureSseOpen = function() use (&$sseOpened, $convId, $lang) {
        if ($sseOpened) return;
        $sseOpened = true;
        @ini_set('zlib.output_compression', '0');
        @ini_set('output_buffering', 'off');
        header('Content-Type: text/event-stream; charset=utf-8');
        header('Cache-Control: no-cache, no-store, must-revalidate');
        header('X-Accel-Buffering: no');
        while (ob_get_level() > 0) { @ob_end_flush(); }
        echo 'data: ' . json_encode(['type' => 'meta', 'conversationId' => $convId, 'language' => $lang, 'rtl' => $lang['rtl'], 'statusLabel' => 'Preparing your response...']) . "\n\n";
        @flush();
    };

    $streamHooks = ($wantsSseStream && !$useJsonPlanner) ? [
        'enabled' => true,
        'jsonMode' => false,
        'maxOutputTokens' => $adaptiveMaxTok,
        'onFirstDelta' => function() use ($ensureSseOpen) { $ensureSseOpen(); },
        'onDelta' => function($delta) {
            echo 'data: ' . json_encode(['type' => 'chunk', 'delta' => $delta]) . "\n\n";
            @flush();
        },
        'onRetry' => function($attempt) use (&$sseOpened, $ensureSseOpen) {
            $ensureSseOpen();
            echo 'data: ' . json_encode(['type' => 'status', 'state' => 'reconnecting', 'statusLabel' => 'Reconnecting...']) . "\n\n";
            @flush();
        }
    ] : ['enabled' => false, 'jsonMode' => $useJsonPlanner, 'maxOutputTokens' => $adaptiveMaxTok];

    $llmRes = novaCallUpstreamLLM($promptMessages, $settings, $isComplex, $dataDir, $novaDir, [], $streamHooks);
    $isRealLlm = is_array($llmRes) && !empty($llmRes['text']);
    $sanitizedError = is_array($llmRes) && !empty($llmRes['error']) ? $llmRes['error'] : null;
    $diagnostics = is_array($llmRes) && isset($llmRes['diagnostics']) ? $llmRes['diagnostics'] : null;
    $temporaryFailure = !$isRealLlm && $hasLiveKey;

    if ($isRealLlm) {
        $assistantMode = 'live_llm';
        $reply = $llmRes['text'];
        $providerUsed = $llmRes['provider'];
        $modelUsed = $llmRes['model'];
    } elseif ($temporaryFailure) {
        $assistantMode = 'provider_temporarily_unavailable';
        $reply = novaTemporaryOutageMessage($lang, $diagnostics ?: []);
        $providerUsed = (string)($settings['provider'] ?? 'gemini');
        $modelUsed = (string)(($isComplex ? ($settings['complexModel'] ?? '') : ($settings['routineModel'] ?? '')) ?: 'gemini-3.5-flash-lite');
    } else {
        $assistantMode = 'limited_knowledge_mode';
        $reply = novaLimitedKnowledgeReply($msg, $lang, $topDocs, $toolResult, $sess, $memory, $portalCtx);
        $providerUsed = 'limited-knowledge-php';
        $modelUsed = 'limited-knowledge-fallback';
    }

    $tokIn = $isRealLlm ? intval($llmRes['tokensIn'] ?? 0) : 0;
    $tokOut = $isRealLlm ? intval($llmRes['tokensOut'] ?? 0) : intval(ceil(strlen($reply) / 4));
    $latMs = intval(round((microtime(true) - $tStart) * 1000));

    novaRecordUsage($novaDir, $tokIn, $tokOut, $latMs, $providerUsed, $portalKey, $lang['code'], [
        'attemptedLive' => $hasLiveKey,
        'liveSuccess' => $isRealLlm,
        'httpStatus' => $diagnostics['httpStatus'] ?? 0,
        'retriesUsed' => $diagnostics['retriesUsed'] ?? 0,
        'ttfbMs' => $diagnostics['ttfbMs'] ?? $latMs
    ]);
    if ($isRealLlm) {
        $settings['connectionHealth'] = ['status' => 'connected', 'provider' => $providerUsed, 'model' => $modelUsed, 'latencyMs' => $latMs, 'lastSuccessAt' => date('c'), 'lastCheckedAt' => date('c'), 'lastError' => '', 'lastDiagnostics' => $diagnostics];
        novaWriteJson($novaDir . '/nova_settings.json', $settings);
    } elseif ($sanitizedError) {
        $settings['connectionHealth'] = array_merge($settings['connectionHealth'] ?? [], ['status' => 'error', 'lastCheckedAt' => date('c'), 'lastError' => $sanitizedError, 'lastDiagnostics' => $diagnostics]);
        novaWriteJson($novaDir . '/nova_settings.json', $settings);
        novaLogAudit($novaDir, 'LLM_UPSTREAM_TIMEOUT_OR_ERROR', 'warning', $sess, $curPage, $sanitizedError);
    }

    $finalAction = novaFinalizeActionPlan($reply, $actionPlan, $portalCtx, $sess, $novaDir);
    $reply = $finalAction['reply'];
    if (!empty($finalAction['actionDenied'])) {
        novaLogAudit($novaDir, 'COPILOT_ACTION_DENIED', 'warning', $sess, $curPage, ($finalAction['actionDenied']['actionId'] ?? 'unknown') . ': ' . ($finalAction['actionDenied']['reason'] ?? ''));
    }
    if (!empty($finalAction['unsupportedRequested'])) {
        novaLogUnsupportedRequest($novaDir, [
            'instruction' => $msg,
            'semanticGoal' => $finalAction['semanticGoal'] ?? '',
            'vertical' => $portalCtx['vertical'] ?? '',
            'role' => $portalCtx['authenticatedRole'] ?? ($portalCtx['role'] ?? ''),
            'surface' => $portalCtx['surface'] ?? ''
        ]);
    }
    $hideGuidedForExec = ($finalAction['intentMode'] ?? '') === 'execute_action' && !empty($finalAction['actionRequest']);
    $effectiveGuidedTour = $hideGuidedForExec ? null : $guidedTour;

    $mid = 'm_' . time() . '_a';
    $truncated = !empty($llmRes['truncated']) || (($llmRes['finishReason'] ?? '') === 'MAX_TOKENS');
    $actions = ($temporaryFailure || $truncated) ? [] : novaBuildActionCards($msg, $reply, $topDocs, $lang, $sess, $memory, $isGreeting, $settings, $portalCtx, $allowMarketingOptIn);
    $serviceCards = ($temporaryFailure || $truncated || !empty($finalAction['actionRequest']) || $useJsonPlanner) ? [] : novaBuildServiceCards($msg, $lang, $sess, $memory, $portalCtx, $allowMarketingOptIn);
    $suggestions = novaBuildSuggestedQuestions($lang, $sess, $memory, $portalCtx);
    if (!empty($serviceCards)) {
        $conv['memory']['lastShownServiceCards'] = array_map(function($c) { return $c['slug']; }, $serviceCards);
        $conv['memory']['lastCardTurn'] = intval($conv['memory']['turnCount'] ?? 1);
    }
    $conv['currentPage'] = $curPage;
    $conv['detectedLanguage'] = $lang['code'];
    $lastExisting = !empty($conv['messages']) ? end($conv['messages']) : null;
    if (!($isRetryTurn && is_array($lastExisting) && ($lastExisting['role'] ?? '') === 'user' && trim((string)($lastExisting['content'] ?? '')) === $msg)) {
        $conv['messages'][] = ['id' => 'm_' . time() . '_u', 'role' => 'user', 'content' => novaRedact($msg), 'createdAt' => date('c')];
    }
    if (!$temporaryFailure) {
        $conv['messages'][] = ['id' => $mid, 'role' => 'assistant', 'content' => $reply, 'rtl' => $lang['rtl'], 'provider' => $providerUsed, 'model' => $modelUsed, 'truncated' => $truncated, 'createdAt' => date('c')];
    }
    $conv['messages'] = array_slice($conv['messages'], -24);
    $conv['updatedAt'] = date('c');

    if ($existingIdx >= 0) array_splice($convs, $existingIdx, 1);
    array_unshift($convs, $conv);
    novaWriteJson($novaDir . '/nova_conversations.json', array_slice($convs, 0, 400));

    $stage = (string)($memory['buyingStage'] ?? 'general_info');
    $leadIntent = !$temporaryFailure && !$truncated && empty($portalCtx['isPortal']) && !$sess['authenticated'] && !$isGreeting && in_array($stage, ['high_purchase_intent', 'package_comparison', 'quotation_request'], true);
    $comparisonSlug = (!$temporaryFailure && !$truncated && empty($portalCtx['isPortal']) && $stage === 'package_comparison' && !empty($serviceCards[0]['slug'])) ? $serviceCards[0]['slug'] : null;
    $quotationPrefill = (empty($portalCtx['isPortal']) && !$sess['authenticated']) ? array_filter([
        'businessType' => $memory['businessType'] ?? '',
        'platform' => $memory['platform'] ?? '',
        'websiteUrl' => $memory['websiteUrl'] ?? '',
        'selectedService' => !empty($serviceCards[0]['serviceName']) ? $serviceCards[0]['serviceName'] : ($memory['selectedService'] ?? ''),
        'budget' => $memory['budget'] ?? '',
        'timeline' => $memory['timeline'] ?? '',
        'buyingStage' => $stage,
        'objections' => $memory['objection'] ?? '',
        'sourcePage' => $curPage
    ]) : null;

    $payload = [
        'success' => true, 'type' => 'done', 'conversationId' => $convId, 'messageId' => $mid,
        'contextSurface' => $portalCtx['surface'],
        'portalContext' => $portalCtx,
        'allowPortalMarketingCards' => !empty($portalCtx['isPortal']) ? $allowMarketingOptIn : false,
        'language' => $lang, 'rtl' => $lang['rtl'], 'assistantMode' => $assistantMode, 'isRealLlm' => $isRealLlm,
        'statusLabel' => $isRealLlm ? 'NOVA AI Online' : ($temporaryFailure ? 'Temporary Delay' : 'NOVA AI Online'),
        'temporaryFailure' => $temporaryFailure, 'retryable' => $temporaryFailure, 'truncated' => $truncated, 'canContinue' => $truncated,
        'robotMood' => $temporaryFailure ? 'error' : 'speaking',
        'sources' => array_map(function($x) { return ['title' => $x['doc']['title'], 'url' => $x['doc']['sourceUrl'], 'scope' => $x['doc']['scope'], 'namespace' => $x['doc']['namespace'] ?? 'public_website', 'score' => $x['score']]; }, array_slice($scoredDocs, 0, 3)),
        'actions' => $actions, 'serviceCards' => $serviceCards, 'comparisonServiceSlug' => $comparisonSlug,
        'quotationPrefill' => $quotationPrefill, 'toolResult' => $toolResult,
        'guidedTour' => (!$temporaryFailure && !$truncated) ? $effectiveGuidedTour : null,
        'leadIntentDetected' => $leadIntent,
        'detectedIntent' => $intentInfo['detectedIntent'],
        'intentMode' => $finalAction['intentMode'],
        'semanticGoal' => $finalAction['semanticGoal'] ?? '',
        'referenceResolved' => $finalAction['referenceResolved'] ?? '',
        'missingParams' => $finalAction['missingParams'] ?? [],
        'clarification' => (!$temporaryFailure && !$truncated) ? ($finalAction['clarification'] ?? null) : null,
        'actionRequest' => (!$temporaryFailure && !$truncated) ? ($finalAction['actionRequest'] ?? null) : null,
        'actionDenied' => (!$temporaryFailure && !$truncated) ? ($finalAction['actionDenied'] ?? null) : null,
        'responsePreference' => $intentInfo['responsePreference'],
        'contextConfidence' => $intentInfo['contextConfidence'],
        'memorySnapshot' => [
            'businessType' => $memory['businessType'] ?? null,
            'platform' => $memory['platform'] ?? null,
            'buyingStage' => $stage,
            'selectedService' => $memory['selectedService'] ?? null,
            'hasWebsite' => $memory['hasWebsite'] ?? null,
            'budget' => $memory['budget'] ?? null,
            'objection' => $memory['objection'] ?? null,
            'preferredLanguage' => $memory['preferredLanguage'],
            'toneStyle' => $memory['toneStyle']
        ],
        'suggestedQuestions' => $suggestions, 'reply' => $reply
    ];
    if ($isSuperAdminView) {
        $payload['provider'] = $providerUsed;
        $payload['model'] = $modelUsed;
        $payload['finishReason'] = $llmRes['finishReason'] ?? '';
        $payload['latencyMs'] = $latMs;
        $payload['tokensIn'] = $tokIn;
        $payload['tokensOut'] = $tokOut;
        $payload['diagnostics'] = $diagnostics;
        $payload['sanitizedError'] = $sanitizedError;
        $payload['contextDebug'] = [
            'detectedPlatform' => $portalCtx['platform'] ?? ($portalCtx['isPwa'] ? 'desktop_pwa' : 'portal_browser'),
            'verifiedTenant' => $portalCtx['tenantName'] ?? 'Public Visitor',
            'userRole' => ($portalCtx['role'] ?? 'GUEST') . (!empty($portalCtx['authenticated']) ? ' (VERIFIED)' : ' (DOCS_ONLY)'),
            'authenticatedRole' => $portalCtx['authenticatedRole'] ?? ($portalCtx['role'] ?? 'GUEST'),
            'interfaceRole' => $portalCtx['interfaceRole'] ?? ($portalCtx['role'] ?? 'GUEST'),
            'softwareVertical' => $portalCtx['vertical'] ?? 'PUBLIC_WEB',
            'softwareProduct' => $portalCtx['softwareProduct'] ?? 'DigitalsNova Website',
            'currentRoute' => $portalCtx['route'] ?? $curPage,
            'activeModule' => $portalCtx['currentModule'] ?? 'Public Website',
            'activeSubModule' => $portalCtx['currentSubModule'] ?? '',
            'activeWorkflow' => $portalCtx['activeWorkflow'] ?? '',
            'workflowState' => $portalCtx['workflowState'] ?? [],
            'originalInstruction' => substr($msg, 0, 180),
            'detectedUserIntent' => $intentInfo['detectedIntent'],
            'semanticGoal' => $finalAction['semanticGoal'] ?? $intentInfo['detectedIntent'],
            'intentMode' => $finalAction['intentMode'],
            'selectedActionId' => $finalAction['actionRequest']['actionId'] ?? ($finalAction['actionDenied']['actionId'] ?? 'NONE'),
            'executionPlan' => $finalAction['actionRequest']['steps'] ?? (!empty($finalAction['actionRequest']) ? [['actionId' => $finalAction['actionRequest']['actionId'], 'params' => $finalAction['actionRequest']['params'] ?? []]] : []),
            'missingParams' => $finalAction['missingParams'] ?? [],
            'actionRiskLevel' => $finalAction['actionRequest']['riskLevel'] ?? 'none',
            'permissionValidation' => !empty($finalAction['actionDenied']) ? ('DENIED (' . ($finalAction['actionDenied']['code'] ?? '') . ')') : (!empty($finalAction['actionRequest']) ? 'AUTHORIZED' : 'NO_ACTION'),
            'requiresConfirmation' => !empty($finalAction['actionRequest']['requiresConfirmation']),
            'actionDeniedReason' => $finalAction['actionDenied']['reason'] ?? null,
            'responsePreference' => $intentInfo['responsePreference'],
            'referencedFeature' => !empty($finalAction['referenceResolved']) ? $finalAction['referenceResolved'] : $intentInfo['resolvedReference'],
            'referenceSource' => $intentInfo['referenceSource'],
            'referenceAmbiguous' => $intentInfo['referenceAmbiguous'],
            'retrievedNamespaces' => array_values(array_unique(array_map(function($d) { return $d['namespace'] ?? 'public_website'; }, $topDocs))),
            'conversationLanguage' => ($lang['label'] ?? 'English') . ' (' . ($lang['code'] ?? 'en') . ')',
            'availableAuthorizedTools' => !empty($portalCtx['toolsAllowed'])
                ? ($portalCtx['role'] === 'STAFF' ? ['search_portal_inventory'] : ['get_sales_and_revenue_summary', 'search_portal_inventory'])
                : ['NONE (Unauthenticated / Public)'],
            'contextConfidence' => $intentInfo['contextConfidence']
        ];
    }

    if ($wantsSseStream) {
        $ensureSseOpen();
        $suppressUnverifiedStream = $useJsonPlanner && ($finalAction['intentMode'] ?? '') === 'execute_action' && !empty($finalAction['actionRequest']) && empty($finalAction['actionDenied']);
        if (empty($llmRes['streamedToClient']) && !$suppressUnverifiedStream) {
            foreach (preg_split('/(\s+)/u', $reply, -1, PREG_SPLIT_DELIM_CAPTURE) as $piece) {
                if ($piece !== '') {
                    echo 'data: ' . json_encode(['type' => 'chunk', 'delta' => $piece]) . "\n\n";
                    @flush();
                }
            }
        }
        echo 'data: ' . json_encode($payload) . "\n\n";
        @flush();
        exit();
    }
    echo json_encode($payload);
    exit();
}
