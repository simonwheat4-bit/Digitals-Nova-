<?php
// ==============================================================================
// DigitalsNova Cloud SaaS — Shared Bootstrap, Storage, Security & Mailer Core
// ==============================================================================

function dnLoadDotEnvOnce($extraDir = '') {
    static $loadedFiles = [];
    $candidates = [
        dirname(__DIR__) . '/.env',
        dirname(__DIR__, 2) . '/.env',
        dirname(__DIR__, 3) . '/.env',
    ];
    $customEnv = getenv('DIGITALSNOVA_ENV_FILE');
    if ($customEnv && trim($customEnv) !== '') {
        array_unshift($candidates, trim($customEnv));
    }
    if ($extraDir !== '') {
        array_unshift($candidates, rtrim($extraDir, "/\\") . '/.env');
    }
    foreach ($candidates as $envFile) {
        if (!$envFile || isset($loadedFiles[$envFile])) continue;
        $loadedFiles[$envFile] = true;
        if (!@is_file($envFile) || !@is_readable($envFile)) continue;
        $lines = @file($envFile, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES);
        if (!is_array($lines)) continue;
        foreach ($lines as $line) {
            $trim = trim((string)$line);
            if ($trim === '' || $trim[0] === '#' || strpos($trim, '=') === false) continue;
            $parts = explode('=', $trim, 2);
            $k = trim($parts[0]);
            $v = trim($parts[1], " \t\n\r\0\x0B\"'");
            if ($k !== '' && preg_match('/^[A-Z0-9_]+$/', $k) && getenv($k) === false) {
                @putenv("{$k}={$v}");
                $_ENV[$k] = $v;
            }
        }
    }
}

dnLoadDotEnvOnce();

function dnSendApiHeaders($allowMethods = 'GET, POST, PUT, PATCH, DELETE, OPTIONS') {
    if (php_sapi_name() === 'cli' || headers_sent()) {
        return;
    }
    header('Access-Control-Allow-Origin: *');
    header('Access-Control-Allow-Methods: ' . $allowMethods);
    header('Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With, X-Tenant-Subdomain');
    header('Content-Type: application/json; charset=utf-8');
    header('Cache-Control: no-cache, no-store, must-revalidate, max-age=0');
}

function dnHandleCorsPreflight() {
    if (php_sapi_name() !== 'cli' && ($_SERVER['REQUEST_METHOD'] ?? '') === 'OPTIONS') {
        http_response_code(200);
        exit();
    }
}

function dnReadJsonFile($path, $default = []) {
    if (!file_exists($path)) {
        return $default;
    }
    $content = @file_get_contents($path);
    if ($content === false || trim($content) === '') {
        return $default;
    }
    $decoded = json_decode($content, true);
    return is_array($decoded) ? $decoded : $default;
}

function dnWriteJsonFile($path, $data) {
    $dir = dirname($path);
    if (!is_dir($dir)) {
        @mkdir($dir, 0755, true);
        if (!is_dir($dir)) {
            @mkdir($dir, 0777, true);
        }
    }
    return @file_put_contents($path, json_encode($data, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE), LOCK_EX) !== false;
}

if (!function_exists('readJsonFile')) {
    function readJsonFile($path, $default = []) {
        return dnReadJsonFile($path, $default);
    }
}

if (!function_exists('writeJsonFile')) {
    function writeJsonFile($path, $data) {
        return dnWriteJsonFile($path, $data);
    }
}

function dnReadUnifiedJson($primaryPath, $filename, $default = []) {
    if (file_exists($primaryPath)) {
        return dnReadJsonFile($primaryPath, $default);
    }
    $candidates = [
        __DIR__ . '/data/' . $filename,
        dirname(__DIR__) . '/portal/api/data/' . $filename
    ];
    foreach ($candidates as $cand) {
        if ($cand !== $primaryPath && file_exists($cand)) {
            return dnReadJsonFile($cand, $default);
        }
    }
    return $default;
}

if (!function_exists('readUnifiedJson')) {
    function readUnifiedJson($primaryPath, $filename, $default = []) {
        return dnReadUnifiedJson($primaryPath, $filename, $default);
    }
}

function dnResolveDataDir() {
    static $resolved = null;
    if ($resolved !== null) {
        return $resolved;
    }

    $envDir = getenv('DIGITALSNOVA_DATA_DIR');
    if ($envDir && trim($envDir) !== '') {
        $target = rtrim(trim($envDir), "/\\");
        if (!is_dir($target)) {
            @mkdir($target, 0755, true);
        }
        if (is_dir($target) && is_writable($target)) {
            $resolved = realpath($target) ?: $target;
            dnEnsureInitialData($resolved);
            dnSyncShippedRemoteConfig($resolved);
            return $resolved;
        }
    }

    // Production Unix/Hostinger: store runtime state above public_html so `lftp --delete` never wipes live client data
    $docRoot = rtrim((string)($_SERVER['DOCUMENT_ROOT'] ?? ''), "/\\");
    if (DIRECTORY_SEPARATOR === '/' && $docRoot !== '' && preg_match('#/(public_html|htdocs|www)$#i', $docRoot)) {
        $parentDir = dirname($docRoot);
        if (is_dir($parentDir) && is_writable($parentDir)) {
            $outsideDir = $parentDir . '/.digitalsnova_data';
            if (!is_dir($outsideDir)) {
                @mkdir($outsideDir, 0755, true);
            }
            if (is_dir($outsideDir) && is_writable($outsideDir)) {
                $resolved = realpath($outsideDir) ?: $outsideDir;
                dnEnsureInitialData($resolved);
                dnSyncShippedRemoteConfig($resolved);
                return $resolved;
            }
        }
    }

    $fallback = __DIR__ . '/data';
    if (!is_dir($fallback)) {
        @mkdir($fallback, 0755, true);
        if (!is_dir($fallback)) {
            @mkdir($fallback, 0777, true);
        }
    }
    $resolved = realpath($fallback) ?: $fallback;
    dnEnsureInitialData($resolved);
    dnSyncShippedRemoteConfig($resolved);
    return $resolved;
}

function dnEnsureInitialData($dataDir) {
    $flagFile = $dataDir . '/.migrated.flag';
    if (file_exists($flagFile)) {
        return;
    }
    $seedDirs = [
        __DIR__ . '/data',
        dirname(__DIR__) . '/portal/api/data'
    ];
    $jsonFiles = [
        'pricing_plans.json',
        'tenants.json',
        'notifications.json',
        'staff.json',
        'deleted_staff.json',
        'deleted_tenants.json',
        'payments.json',
        'license_keys.json',
        'deleted_license_keys.json',
        'platform_brand.json',
        'password_resets.json',
        'cron_logs.json',
        'remote_config.json',
        'payment_gateway_settings.json',
        'transactional_email_queue.json',
        'email_verifications.json'
    ];
    foreach ($seedDirs as $sd) {
        if (!is_dir($sd) || realpath($sd) === $dataDir) {
            continue;
        }
        foreach ($jsonFiles as $fname) {
            $src = $sd . '/' . $fname;
            $dst = $dataDir . '/' . $fname;
            if (file_exists($src) && !file_exists($dst)) {
                $parsed = dnReadJsonFile($src, null);
                if ($parsed !== null) {
                    dnWriteJsonFile($dst, $parsed);
                }
            }
        }
        if (file_exists($sd . '/notifications.json')) {
            @file_put_contents($dataDir . '/.notifs_seeded.flag', date('c'));
        }
    }
    @file_put_contents($flagFile, date('c'));
}

function dnSyncShippedRemoteConfig($dataDir) {
    $shippedPath = __DIR__ . '/data/remote_config.json';
    $storedPath = $dataDir . '/remote_config.json';
    $defaults = dnGetDefaultRemoteConfig();
    $shipped = file_exists($shippedPath) ? array_merge($defaults, dnReadJsonFile($shippedPath, [])) : $defaults;
    $stored = file_exists($storedPath) ? dnReadJsonFile($storedPath, []) : [];

    $shippedBuild = trim((string)($shipped['buildId'] ?? $shipped['appVersion'] ?? ''));
    $storedBuild = trim((string)($stored['buildId'] ?? ''));

    if (empty($stored)) {
        $initial = array_merge($defaults, $shipped);
        dnWriteJsonFile($storedPath, $initial);
        return;
    }

    if ($shippedBuild !== '' && $shippedBuild !== $storedBuild) {
        $merged = array_merge($defaults, $stored);
        $merged['buildId'] = $shippedBuild;
        $merged['appVersion'] = !empty($shipped['appVersion']) ? $shipped['appVersion'] : $shippedBuild;
        $merged['forceReloadAt'] = intval(round(microtime(true) * 1000));
        $merged['updatedAt'] = date('c');
        dnWriteJsonFile($storedPath, $merged);
    }
}

function dnSyncToSecondaryDataDirs($filename, $data, $activeDataDir = '') {
    // Skip syncing sensitive auth/token files into web docroot when using external storage
    $sensitive = ['super_admin.json', 'otp_tokens.json', 'leads.json'];
    if (in_array($filename, $sensitive, true)) {
        return;
    }
    $rootData = realpath(__DIR__ . '/data') ?: (__DIR__ . '/data');
    $portalData = realpath(dirname(__DIR__) . '/portal/api/data') ?: (dirname(__DIR__) . '/portal/api/data');
    // Only mirror between root api/data and portal/api/data when running directly in docroot fallback mode
    if ($activeDataDir !== '' && realpath($activeDataDir) !== $rootData && realpath($activeDataDir) !== $portalData) {
        return;
    }
    foreach ([$portalData . '/' . $filename, $rootData . '/' . $filename] as $sec) {
        if ($activeDataDir !== '' && dirname($sec) === realpath($activeDataDir)) {
            continue;
        }
        $secDir = dirname($sec);
        if (is_dir($secDir) && is_writable($secDir)) {
            dnWriteJsonFile($sec, $data);
        }
    }
}

function dnSanitizeSubdomain($sub) {
    $clean = strtolower(trim((string)$sub));
    $clean = preg_replace('/[^a-z0-9\-]/', '', $clean);
    return trim($clean, '-');
}

function dnIsReservedName($name) {
    $clean = dnSanitizeSubdomain($name);
    $reserved = ['hq', 'admin', 'superadmin', 'api', 'portal', 'www', 'root', 'system', 'null', 'undefined', 'default', 'support', 'billing'];
    return $clean === '' || in_array($clean, $reserved, true);
}

function dnGetCanonicalPricingDefaults() {
    return [
        'pricingVersion' => 2,
        'monthlyFee' => 7999,
        'yearlyFee' => 79990,
        'threeYearFee' => 229000,
        'trialDays' => 14,
        'currency' => 'Rs.',
        'retailMonthly' => 4999,
        'retailYearly' => 49990,
        'retailThreeYear' => 139000,
        'pharmacyMonthly' => 5999,
        'pharmacyYearly' => 59990,
        'pharmacyThreeYear' => 169000,
        'restaurantMonthly' => 6999,
        'restaurantYearly' => 69990,
        'restaurantThreeYear' => 199000,
        'clinicMonthly' => 7999,
        'clinicYearly' => 79990,
        'clinicThreeYear' => 229000,
        'retail' => ['title' => 'Retail Marts & General Stores', 'monthly' => 4999, 'yearly' => 49990, 'threeYear' => 139000],
        'pharmacy' => ['title' => 'Pharmacies & Medical Stores', 'monthly' => 5999, 'yearly' => 59990, 'threeYear' => 169000],
        'restaurant' => ['title' => 'Restaurants, Cafes & Food Outlets', 'monthly' => 6999, 'yearly' => 69990, 'threeYear' => 199000],
        'clinic' => ['title' => 'Clinics & Hospitals (HMS)', 'monthly' => 7999, 'yearly' => 79990, 'threeYear' => 229000]
    ];
}

function dnGetEffectivePricingPlans($dataDir) {
    $pricingFile = $dataDir . '/pricing_plans.json';
    $defaultPlans = dnGetCanonicalPricingDefaults();
    $stored = dnReadUnifiedJson($pricingFile, 'pricing_plans.json', []);
    if (empty($stored) || !is_array($stored)) {
        return $defaultPlans;
    }
    if (empty($stored['pricingVersion'])) {
        if (isset($stored['yearlyFee']) && intval($stored['yearlyFee']) === 76790) $stored['yearlyFee'] = 79990;
        if (isset($stored['retailThreeYear']) && intval($stored['retailThreeYear']) === 129000) $stored['retailThreeYear'] = 139000;
        if (isset($stored['pharmacyThreeYear']) && intval($stored['pharmacyThreeYear']) === 159000) $stored['pharmacyThreeYear'] = 169000;
        if (isset($stored['restaurantThreeYear']) && intval($stored['restaurantThreeYear']) === 189000) $stored['restaurantThreeYear'] = 199000;
    }
    $merged = array_merge($defaultPlans, $stored);
    $merged['retail'] = ['title' => 'Retail Marts & General Stores', 'monthly' => intval($merged['retailMonthly']), 'yearly' => intval($merged['retailYearly']), 'threeYear' => intval($merged['retailThreeYear'])];
    $merged['pharmacy'] = ['title' => 'Pharmacies & Medical Stores', 'monthly' => intval($merged['pharmacyMonthly']), 'yearly' => intval($merged['pharmacyYearly']), 'threeYear' => intval($merged['pharmacyThreeYear'])];
    $merged['restaurant'] = ['title' => 'Restaurants, Cafes & Food Outlets', 'monthly' => intval($merged['restaurantMonthly']), 'yearly' => intval($merged['restaurantYearly']), 'threeYear' => intval($merged['restaurantThreeYear'])];
    $merged['clinic'] = ['title' => 'Clinics & Hospitals (HMS)', 'monthly' => intval($merged['clinicMonthly']), 'yearly' => intval($merged['clinicYearly']), 'threeYear' => intval($merged['clinicThreeYear'])];
    return $merged;
}

function dnNormalizeSectorCode($raw) {
    $s = strtoupper(trim((string)$raw));
    if (strpos($s, 'REST') !== false || strpos($s, 'FOOD') !== false || strpos($s, 'CAFE') !== false) return 'RESTAURANT';
    if (strpos($s, 'PHARM') !== false || strpos($s, 'MED') !== false) return 'PHARMACY';
    if (strpos($s, 'CLIN') !== false || strpos($s, 'HOSP') !== false || strpos($s, 'DENT') !== false) return 'CLINIC_HMS';
    if (strpos($s, 'RETAIL') !== false || strpos($s, 'MART') !== false || strpos($s, 'STORE') !== false) return 'RETAIL_MART';
    return 'RETAIL_MART';
}

function dnResolveSectorPlanPricing($vertical, $planType, $plans) {
    $v = dnNormalizeSectorCode($vertical);
    $pUpper = strtoupper(trim((string)($planType ?: 'TRIAL_14_DAYS')));
    $secKey = ($v === 'RESTAURANT') ? 'restaurant' : (($v === 'PHARMACY') ? 'pharmacy' : (($v === 'CLINIC_HMS') ? 'clinic' : 'retail'));
    $secLabel = ($v === 'RESTAURANT') ? 'Restaurant & Cafe POS' : (($v === 'PHARMACY') ? 'Pharmacy & Medical POS' : (($v === 'CLINIC_HMS') ? 'Clinic & HMS Portal' : 'Retail Mart POS'));

    $monthly = intval($plans[$secKey . 'Monthly'] ?? 4999);
    $yearly = intval($plans[$secKey . 'Yearly'] ?? ($monthly * 10));
    $threeYear = intval($plans[$secKey . 'ThreeYear'] ?? 139000);

    if ($pUpper === 'TRIAL_14_DAYS' || $pUpper === 'TRIAL') {
        $trialD = max(14, intval($plans['trialDays'] ?? 14));
        return ['planType' => 'TRIAL_14_DAYS', 'fee' => 0, 'days' => $trialD, 'planName' => $secLabel . ' (14-Day Trial)'];
    }
    if ($pUpper === 'TRIAL_3_DAYS') {
        return ['planType' => 'TRIAL_3_DAYS', 'fee' => 0, 'days' => 3, 'planName' => $secLabel . ' (3-Day Trial)'];
    }
    if ($pUpper === 'YEARLY' || $pUpper === '1_YEAR' || $pUpper === 'ONE_YEAR' || $pUpper === 'ANNUAL') {
        return ['planType' => 'YEARLY', 'fee' => $yearly, 'days' => 365, 'planName' => $secLabel . ' (Annual)'];
    }
    if ($pUpper === '3_YEARS' || $pUpper === '3_YEAR' || $pUpper === 'THREE_YEAR' || $pUpper === 'THREE_YEARS') {
        return ['planType' => '3_YEARS', 'fee' => $threeYear, 'days' => 1095, 'planName' => $secLabel . ' (3-Year Enterprise)'];
    }
    return ['planType' => 'MONTHLY', 'fee' => $monthly, 'days' => 30, 'planName' => $secLabel . ' (Monthly)'];
}

function dnGetDefaultPlatformBrand() {
    return [
        'name' => 'DigitalsNova Portal',
        'logoUrl' => '',
        'tagline' => 'Enterprise Multi-Tenant Cloud POS & SaaS Platform',
        'address' => 'DigitalsNova Karachi HQ',
        'phone' => '+92 349 2116670',
        'updatedAt' => ''
    ];
}

function dnGetDefaultRemoteConfig() {
    return [
        'appVersion' => '20261111v21',
        'buildId' => '20261111v21',
        'forceReloadAt' => 0,
        'maintenanceMode' => false,
        'maintenanceMessage' => 'Scheduled platform upgrade is underway. Please wait a few minutes and refresh.',
        'globalNotice' => '',
        'globalNoticeType' => 'INFO',
        'globalNoticeActive' => false,
        'updatedAt' => ''
    ];
}

function dnGetDefaultPaymentGatewaySettings() {
    return [
        'cardGateway' => [
            'provider' => 'STRIPE',
            'mode' => 'TEST',
            'publishableKey' => 'pk_test_51O9Xv7DigitalsNovaLiveKeyDemo001',
            'secretKey' => 'sk_test_51O9Xv7DigitalsNovaSecretDemo001',
            'webhookSecret' => 'whsec_digitalsnova_demo_secret_2026'
        ],
        'localAccounts' => [
            'bankName' => 'Meezan Bank Ltd',
            'accountTitle' => 'DigitalsNova / Ubaid Ur Rehman',
            'accountNumber' => '01080105286455',
            'iban' => 'PK62MEZN0001080105286455',
            'jazzCash' => '0313-1094557',
            'jazzCashTitle' => 'Ubaid Ur Rehman',
            'easyPaisa' => '0313-1094557',
            'easyPaisaTitle' => 'Ubaid Ur Rehman',
            'whatsappNumber' => '+92 313 1094557',
            'customMethods' => [
                [
                    'id' => 'pm_meezan',
                    'name' => 'Meezan Bank Ltd',
                    'title' => 'DigitalsNova / Ubaid Ur Rehman',
                    'number' => '01080105286455',
                    'iban' => 'PK62MEZN0001080105286455',
                    'note' => '24/7 Instant Online Transfer (IBFT)'
                ],
                [
                    'id' => 'pm_jazzcash',
                    'name' => 'JazzCash',
                    'title' => 'Ubaid Ur Rehman',
                    'number' => '0313-1094557',
                    'iban' => '',
                    'note' => 'Instant Mobile Wallet Transfer'
                ],
                [
                    'id' => 'pm_easypaisa',
                    'name' => 'EasyPaisa',
                    'title' => 'Ubaid Ur Rehman',
                    'number' => '0313-1094557',
                    'iban' => '',
                    'note' => 'Instant Mobile Wallet Transfer'
                ]
            ]
        ],
        'updatedAt' => date('c')
    ];
}

function dnGetPaymentGatewaySettings($dataDir) {
    $filePath = $dataDir . '/payment_gateway_settings.json';
    $settings = dnReadUnifiedJson($filePath, 'payment_gateway_settings.json', null);
    $defaults = dnGetDefaultPaymentGatewaySettings();
    if (!is_array($settings)) {
        return $defaults;
    }
    $local = array_merge($defaults['localAccounts'], is_array($settings['localAccounts'] ?? null) ? $settings['localAccounts'] : []);
    if (isset($settings['localAccounts']['customMethods']) && is_array($settings['localAccounts']['customMethods'])) {
        $local['customMethods'] = $settings['localAccounts']['customMethods'];
    } elseif (empty($local['customMethods'])) {
        $local['customMethods'] = $defaults['localAccounts']['customMethods'];
    }
    return [
        'cardGateway' => array_merge($defaults['cardGateway'], is_array($settings['cardGateway'] ?? null) ? $settings['cardGateway'] : []),
        'localAccounts' => $local,
        'updatedAt' => $settings['updatedAt'] ?? date('c')
    ];
}

function dnSavePaymentGatewaySettings($dataDir, $settings) {
    $filePath = $dataDir . '/payment_gateway_settings.json';
    $current = dnGetPaymentGatewaySettings($dataDir);
    $incomingLocal = is_array($settings['localAccounts'] ?? null) ? $settings['localAccounts'] : [];
    $mergedLocal = array_merge($current['localAccounts'], $incomingLocal);
    if (isset($incomingLocal['customMethods']) && is_array($incomingLocal['customMethods'])) {
        $mergedLocal['customMethods'] = $incomingLocal['customMethods'];
    }
    $merged = [
        'cardGateway' => array_merge($current['cardGateway'], is_array($settings['cardGateway'] ?? null) ? $settings['cardGateway'] : []),
        'localAccounts' => $mergedLocal,
        'updatedAt' => date('c')
    ];
    dnWriteJsonFile($filePath, $merged);
    dnSyncToSecondaryDataDirs('payment_gateway_settings.json', $merged, $dataDir);
    return $merged;
}

function dnGetSuperAdmin($dataDir) {
    $path = $dataDir . '/super_admin.json';
    $default = [
        'id' => 'u_ubaid',
        'name' => 'Ubaid Ur Rehman (Platform Owner)',
        'username' => 'ubaid',
        'aliases' => ['ubaid', 'superadmin'],
        'email' => 'ubaidurrehman2200230@gmail.com',
        'passwordHash' => password_hash('2200230', PASSWORD_DEFAULT),
        'updatedAt' => ''
    ];
    if (!file_exists($path)) {
        dnWriteJsonFile($path, $default);
        return $default;
    }
    $stored = dnReadJsonFile($path, []);
    if (empty($stored) || empty($stored['passwordHash'])) {
        $merged = array_merge($default, $stored);
        dnWriteJsonFile($path, $merged);
        return $merged;
    }
    return array_merge($default, $stored);
}

function dnSaveSuperAdmin($dataDir, $sa) {
    return dnWriteJsonFile($dataDir . '/super_admin.json', $sa);
}

function dnVerifySuperAdminLogin($dataDir, $identifier, $password) {
    $sa = dnGetSuperAdmin($dataDir);
    $idL = strtolower(trim((string)$identifier));
    $aliases = array_map('strtolower', is_array($sa['aliases'] ?? null) ? $sa['aliases'] : ['ubaid', 'superadmin']);
    $uL = strtolower(trim((string)($sa['username'] ?? 'ubaid')));
    $eL = strtolower(trim((string)($sa['email'] ?? '')));

    $matchesUser = ($idL === $uL || in_array($idL, $aliases, true) || ($eL !== '' && $idL === $eL));
    if (!$matchesUser) {
        return ['matched' => false];
    }
    $ok = !empty($sa['passwordHash']) && password_verify((string)$password, $sa['passwordHash']);
    return ['matched' => true, 'ok' => $ok, 'sa' => $sa];
}

function dnNormalizeTenantState(&$t, $effectivePlans) {
    $dirty = false;
    $tName = $t['name'] ?? ($t['businessName'] ?? '');
    if (empty($t['name']) && !empty($tName)) { $t['name'] = $tName; $dirty = true; }
    if (empty($t['businessName']) && !empty($t['name'])) { $t['businessName'] = $t['name']; $dirty = true; }

    $tSub = strtolower($t['subdomain'] ?? '');
    $explicitVert = strtoupper($t['vertical'] ?? ($t['sector'] ?? ($t['storeType'] ?? '')));
    if (in_array($explicitVert, ['RESTAURANT', 'PHARMACY', 'CLINIC_HMS', 'RETAIL_MART'], true)) {
        $vert = $explicitVert;
    } else {
        $isRest = (stripos($tName, 'Resturent') !== false || stripos($tName, 'Restaurant') !== false || stripos($tSub, 'resturent') !== false || stripos($tSub, 'restaurant') !== false || (isset($t['businessType']) && stripos($t['businessType'], 'Restaurant') !== false));
        $isPharm = (stripos($tName, 'Pharmacy') !== false || stripos($tSub, 'pharmacy') !== false || (isset($t['businessType']) && stripos($t['businessType'], 'Pharmacy') !== false));
        $isClinic = ($tSub === 'clinic' || stripos($tName, 'Clinic') !== false || stripos($tName, 'Hospital') !== false || (isset($t['businessType']) && stripos($t['businessType'], 'Clinic') !== false));
        $vert = $isRest ? 'RESTAURANT' : ($isPharm ? 'PHARMACY' : ($isClinic ? 'CLINIC_HMS' : 'RETAIL_MART'));
    }

    $bTypeMap = [
        'RESTAURANT' => 'Restaurants, Cafes & Food Outlets',
        'PHARMACY' => 'Pharmacy & Medical Store',
        'CLINIC_HMS' => 'Clinic / Hospital',
        'RETAIL_MART' => 'Retail Mart / General Store'
    ];
    if (($t['vertical'] ?? '') !== $vert || ($t['businessType'] ?? '') !== $bTypeMap[$vert]) {
        $t['vertical'] = $vert;
        $t['sector'] = $vert;
        $t['storeType'] = $vert;
        $t['businessType'] = $bTypeMap[$vert];
        $t['business_type'] = $bTypeMap[$vert];
        $dirty = true;
    }

    $curPlanType = strtoupper($t['planType'] ?? ($t['subscription']['plan'] ?? 'MONTHLY'));
    $resolved = dnResolveSectorPlanPricing($vert, $curPlanType, $effectivePlans);
    if (empty($t['planName']) || stripos($t['planName'], 'undefined') !== false) {
        $t['planName'] = $resolved['planName'];
        $dirty = true;
    }
    if (!isset($t['cycleDays']) || !is_numeric($t['cycleDays']) || intval($t['cycleDays']) <= 0) {
        $t['cycleDays'] = $resolved['days'];
        $dirty = true;
    }
    if (!in_array($curPlanType, ['TRIAL_3_DAYS', 'TRIAL_14_DAYS'], true) && (!isset($t['monthlyFee']) || !is_numeric($t['monthlyFee']) || floatval($t['monthlyFee']) <= 0)) {
        $t['monthlyFee'] = $resolved['fee'];
        $dirty = true;
    } elseif (!isset($t['monthlyFee']) || !is_numeric($t['monthlyFee'])) {
        $t['monthlyFee'] = $resolved['fee'];
        $dirty = true;
    }
    $t['monthly_fee'] = $t['monthlyFee'];

    if (!isset($t['enabledModules']) || !is_array($t['enabledModules'])) {
        $t['enabledModules'] = [
            'pos' => true,
            'inventory' => true,
            'patientsLedger' => ($vert === 'CLINIC_HMS'),
            'tableManagement' => ($vert === 'RESTAURANT'),
            'expiryBatch' => ($vert === 'PHARMACY')
        ];
        $dirty = true;
    } else {
        if (!isset($t['enabledModules']['pos'])) { $t['enabledModules']['pos'] = true; $dirty = true; }
        if (!isset($t['enabledModules']['inventory'])) { $t['enabledModules']['inventory'] = true; $dirty = true; }
        if (!isset($t['enabledModules']['patientsLedger'])) { $t['enabledModules']['patientsLedger'] = ($vert === 'CLINIC_HMS'); $dirty = true; }
    }

    $uName = $t['adminName'] ?? ($t['adminUser']['name'] ?? (($t['name'] ?? 'Store') . ' Admin'));
    $uUser = $t['adminUsername'] ?? ($t['adminUser']['username'] ?? ('admin.' . $tSub));
    $uPass = $t['adminPassword'] ?? ($t['adminUser']['password'] ?? '123');
    $uRole = $t['adminUser']['role'] ?? ($vert === 'CLINIC_HMS' ? 'CLINIC_ADMIN' : 'STORE_ADMIN');
    $t['adminName'] = $uName;
    $t['adminUsername'] = $uUser;
    $t['adminPassword'] = $uPass;
    $t['adminPin'] = $t['adminPin'] ?? '1234';
    if (!isset($t['adminUser']) || !is_array($t['adminUser'])) $t['adminUser'] = [];
    $t['adminUser']['name'] = $uName;
    $t['adminUser']['username'] = $uUser;
    $t['adminUser']['password'] = $uPass;
    $t['adminUser']['role'] = $uRole;
    if (!empty($t['email'])) $t['adminUser']['email'] = $t['email'];
    if (!empty($t['phone'])) $t['adminUser']['phone'] = $t['phone'];

    $totalDays = intval($t['cycleDays'] ?? 30);
    if ($totalDays <= 0) $totalDays = 30;

    $isTrial = ($curPlanType === 'TRIAL_3_DAYS' || $curPlanType === 'TRIAL_14_DAYS' || stripos($curPlanType, 'TRIAL') !== false || stripos($t['planName'] ?? '', 'Trial') !== false);
    if ($isTrial && $curPlanType === 'TRIAL_3_DAYS' && $totalDays > 7) {
        $totalDays = 3;
        $t['cycleDays'] = 3;
        $dirty = true;
    } elseif ($isTrial && $totalDays > 30) {
        $totalDays = 14;
        $t['cycleDays'] = 14;
        $dirty = true;
    }

    // Determine start timestamp
    $startTs = !empty($t['lastPaymentDate']) ? strtotime($t['lastPaymentDate']) : (!empty($t['createdAt']) ? strtotime($t['createdAt']) : time());
    if ($startTs === false || $startTs <= 0) {
        $startTs = time();
    }

    // Determine expiry timestamp
    if (!empty($t['subscriptionExpiry'])) {
        $expTs = strtotime($t['subscriptionExpiry']);
        if ($expTs === false) {
            $expTs = $startTs + ($totalDays * 86400);
            $t['subscriptionExpiry'] = date('c', $expTs);
            $dirty = true;
        }
    } else {
        $expTs = $startTs + ($totalDays * 86400);
        $t['subscriptionExpiry'] = date('c', $expTs);
        $dirty = true;
    }

    // Dynamic elapsed day calculation (real-time elapsed billing day)
    $now = time();
    $elapsedSecs = max(0, $now - $startTs);
    $dynamicCycleDay = intval(floor($elapsedSecs / 86400)) + 1;
    $storedCycleDay = intval($t['billingCycleDay'] ?? ($t['subscription']['billingCycleDay'] ?? 1));
    $cycleDay = max($dynamicCycleDay, $storedCycleDay);

    $isManualBlocked = !empty($t['manualBlocked']) || strtoupper((string)($t['status'] ?? '')) === 'BLOCKED';

    if ($isManualBlocked) {
        $subState = 'LOCKED';
        $t['manualBlocked'] = true;
        $t['status'] = 'BLOCKED';
        $graceRem = 0;
        $daysRem = 0;
        $bannerMsg = 'Access manually suspended by DigitalsNova Super Admin.';
    } elseif ($isTrial) {
        // TRIAL LOGIC: ZERO GRACE PERIOD! If time() >= expTs or cycleDay > totalDays, LOCK IMMEDIATELY!
        if ($now >= $expTs || $cycleDay > $totalDays) {
            $subState = 'LOCKED';
            $t['manualBlocked'] = false;
            $t['status'] = 'LOCKED';
            $graceRem = 0;
            $daysRem = 0;
            $cycleDay = max($cycleDay, $totalDays + 1);
            $bannerMsg = 'Free Trial expired on ' . date('d M Y, h:i A', $expTs) . '. Please subscribe to a plan to continue access.';
        } else {
            $subState = 'ACTIVE';
            $t['manualBlocked'] = false;
            $t['status'] = 'ACTIVE';
            $graceRem = 0;
            $daysRem = max(0, ceil(($expTs - $now) / 86400));
            $bannerMsg = "Free Trial active ({$daysRem} day" . ($daysRem === 1 ? '' : 's') . " remaining).";
        }
    } else {
        // REGULAR PAID PLAN LOGIC: 3-Day Grace Period
        $graceEndTs = $expTs + (3 * 86400);
        if ($now >= $graceEndTs || $cycleDay > ($totalDays + 3)) {
            $subState = 'LOCKED';
            $t['manualBlocked'] = false;
            $t['status'] = 'LOCKED';
            $graceRem = 0;
            $daysRem = 0;
            $cycleDay = max($cycleDay, $totalDays + 4);
            $bannerMsg = 'Subscription expired after Day ' . ($totalDays + 3) . " (Billing Day {$cycleDay}).";
        } elseif ($now >= $expTs || $cycleDay > $totalDays) {
            $subState = 'GRACE_PERIOD';
            $t['manualBlocked'] = false;
            $t['status'] = 'ACTIVE';
            $graceRem = max(1, ceil(($graceEndTs - $now) / 86400));
            $daysRem = 0;
            $bannerMsg = "Grace Period Active (Day {$cycleDay}/" . ($totalDays + 3) . "). Renew within {$graceRem} day(s).";
        } else {
            $subState = 'ACTIVE';
            $t['manualBlocked'] = false;
            $t['status'] = 'ACTIVE';
            $graceRem = 3;
            $daysRem = max(0, ceil(($expTs - $now) / 86400));
            $bannerMsg = '';
        }
    }

    if (($t['billingCycleDay'] ?? 0) !== $cycleDay) {
        $t['billingCycleDay'] = $cycleDay;
        $dirty = true;
    }
    if (!isset($t['subscription']) || !is_array($t['subscription'])) $t['subscription'] = [];
    if (($t['subscription']['state'] ?? '') !== $subState) { $t['subscription']['state'] = $subState; $dirty = true; }
    if (($t['subscription']['plan'] ?? '') !== $curPlanType) { $t['subscription']['plan'] = $curPlanType; $dirty = true; }
    if (($t['subscription']['planName'] ?? '') !== $t['planName']) { $t['subscription']['planName'] = $t['planName']; $dirty = true; }
    if (($t['subscription']['billingCycleDay'] ?? 0) !== $cycleDay) { $t['subscription']['billingCycleDay'] = $cycleDay; $dirty = true; }
    if (($t['subscription']['totalDays'] ?? 0) !== $totalDays) { $t['subscription']['totalDays'] = $totalDays; $dirty = true; }
    if (($t['subscription']['graceDaysRemaining'] ?? -1) !== $graceRem) { $t['subscription']['graceDaysRemaining'] = $graceRem; $dirty = true; }
    if (($t['subscription']['daysRemainingInCycle'] ?? -1) !== $daysRem) { $t['subscription']['daysRemainingInCycle'] = $daysRem; $dirty = true; }
    if (($t['subscription']['monthlyFee'] ?? null) !== floatval($t['monthlyFee'])) { $t['subscription']['monthlyFee'] = floatval($t['monthlyFee']); $dirty = true; }
    if (!empty($bannerMsg)) {
        if (($t['subscription']['bannerMessage'] ?? '') !== $bannerMsg) { $t['subscription']['bannerMessage'] = $bannerMsg; $dirty = true; }
    } else {
        if (isset($t['subscription']['bannerMessage'])) { unset($t['subscription']['bannerMessage']); $dirty = true; }
    }
    if (empty($t['subscription']['validUntil']) || $t['subscription']['validUntil'] !== date('c', $expTs)) {
        $t['subscription']['validUntil'] = date('c', $expTs);
        $t['subscription']['validUntilFormatted'] = date('d M Y, h:i A', $expTs);
        $dirty = true;
    }
    return $dirty;
}

function dnGetUnifiedTenants($dataDir) {
    $primaryPath = $dataDir . '/tenants.json';
    $tenants = dnReadJsonFile($primaryPath, []);
    $otherPaths = [
        __DIR__ . '/data/tenants.json',
        dirname(__DIR__) . '/portal/api/data/tenants.json'
    ];
    $dirty = false;
    foreach ($otherPaths as $op) {
        if (realpath($op) !== realpath($primaryPath) && file_exists($op)) {
            $other = dnReadJsonFile($op, []);
            foreach ($other as $ot) {
                $oSub = strtolower($ot['subdomain'] ?? '');
                $oId = $ot['id'] ?? '';
                $exists = false;
                foreach ($tenants as $t) {
                    if ((!empty($oSub) && strtolower($t['subdomain'] ?? '') === $oSub) || (!empty($oId) && ($t['id'] ?? '') === $oId)) {
                        $exists = true;
                        break;
                    }
                }
                if (!$exists) {
                    $tenants[] = $ot;
                    $dirty = true;
                }
            }
        }
    }

    $deletedLookup = [];
    foreach (dnReadUnifiedJson($dataDir . '/deleted_tenants.json', 'deleted_tenants.json', []) as $dt) {
        if (!empty($dt['id'])) $deletedLookup[strtolower($dt['id'])] = true;
        if (!empty($dt['subdomain'])) $deletedLookup[strtolower($dt['subdomain'])] = true;
    }

    $filtered = [];
    foreach ($tenants as $t) {
        $tSub = strtolower($t['subdomain'] ?? '');
        $tId = strtolower($t['id'] ?? '');
        if ((!empty($tSub) && isset($deletedLookup[$tSub])) || (!empty($tId) && isset($deletedLookup[$tId]))) {
            $dirty = true;
            continue;
        }
        $filtered[] = $t;
    }

    if ($dirty) {
        dnWriteJsonFile($primaryPath, $filtered);
        dnSyncToSecondaryDataDirs('tenants.json', $filtered, $dataDir);
    }
    return $filtered;
}

function dnWorkspacePath($dataDir, $subdomain) {
    $safe = dnSanitizeSubdomain($subdomain);
    if ($safe === '') $safe = 'default';
    return $dataDir . '/workspaces/' . $safe . '.json';
}

function dnEmptyWorkspace() {
    return [
        'branches' => [],
        'patients' => [],
        'treatments' => [],
        'treatmentCatalog' => [],
        'inventory' => [],
        'sales' => [],
        'parkedSales' => [],
        'activeShift' => null,
        'closedShifts' => [],
        'discountRequests' => [],
        'auditLogs' => [],
        'smsLogs' => []
    ];
}

function dnLoadWorkspace($dataDir, $subdomain) {
    $base = dnEmptyWorkspace();
    $raw = dnReadJsonFile(dnWorkspacePath($dataDir, $subdomain), []);
    if (!is_array($raw)) return $base;
    foreach ($base as $k => $v) {
        if (array_key_exists($k, $raw)) {
            $base[$k] = ($k === 'activeShift')
                ? (is_array($raw[$k]) ? $raw[$k] : null)
                : (is_array($raw[$k]) ? $raw[$k] : []);
        }
    }
    if (empty($base['branches'])) {
        $base['branches'] = [[
            'id' => 'branch_main',
            'name' => 'Main Branch',
            'code' => 'MAIN',
            'address' => 'Primary Location',
            'phone' => '',
            'status' => 'ACTIVE',
            'isDefault' => true
        ]];
    }
    return $base;
}

function dnSaveWorkspace($dataDir, $subdomain, $ws) {
    return dnWriteJsonFile(dnWorkspacePath($dataDir, $subdomain), $ws);
}

function dnDeleteWorkspace($dataDir, $subdomain) {
    $p = dnWorkspacePath($dataDir, $subdomain);
    if (file_exists($p)) @unlink($p);
}

function dnGetBrandContactConfig(): array {
    return [
        'brandName' => 'DigitalsNova',
        'email' => 'digitalsnovaofficial@gmail.com',
        'ownerNotificationEmail' => 'digitalsnovaofficial@gmail.com',
        'phoneLocal' => '03492116670',
        'phoneDisplay' => '+92 349 2116670',
        'phoneE164' => '+923492116670',
        'telHref' => 'tel:+923492116670',
        'mailtoHref' => 'mailto:digitalsnovaofficial@gmail.com',
        'whatsappVerified' => false,
        'supportHours' => 'Mon - Sat, 10:00 AM - 8:00 PM PKT',
    ];
}

function dnGetSmtpCredentials(): array {
    dnLoadDotEnvOnce();
    if (function_exists('dnResolveDataDir')) {
        $dDir = @dnResolveDataDir();
        if (is_string($dDir) && $dDir !== '') {
            dnLoadDotEnvOnce($dDir);
        }
    }
    $smtpHost = trim((string)(getenv('DIGITALSNOVA_SMTP_HOST') ?: 'ssl://smtp.gmail.com'));
    $smtpPort = intval(getenv('DIGITALSNOVA_SMTP_PORT') ?: 465);
    $smtpUser = trim((string)(getenv('DIGITALSNOVA_SMTP_USER') ?: 'digitalsnovaofficial@gmail.com'));
    $smtpPass = trim((string)(getenv('DIGITALSNOVA_SMTP_PASS') ?: (getenv('SMTP_PASS') ?: '')));
    $fromEnv = trim((string)(getenv('DIGITALSNOVA_SMTP_FROM') ?: ''));
    $fromEmail = ($fromEnv !== '' && filter_var($fromEnv, FILTER_VALIDATE_EMAIL)) ? $fromEnv : $smtpUser;
    $fromDomain = strtolower(substr(strrchr($fromEmail, '@') ?: '@digitalsnova.com', 1));
    $userDomain = strtolower(substr(strrchr($smtpUser, '@') ?: '@gmail.com', 1));
    // Align From domain to authenticated SMTP user domain if mismatched so DMARC/SPF passes
    if ($userDomain !== '' && $fromDomain !== $userDomain && $userDomain === 'gmail.com') {
        $fromEmail = $smtpUser;
        $fromDomain = $userDomain;
    }
    $provider = stripos($smtpHost, 'hostinger') !== false || $fromDomain === 'digitalsnova.com'
        ? 'hostinger_custom_domain'
        : (stripos($smtpHost, 'gmail') !== false ? 'gmail_smtp' : 'custom_smtp');

    return [
        'host' => $smtpHost,
        'port' => $smtpPort,
        'user' => $smtpUser,
        'pass' => $smtpPass,
        'fromEmail' => $fromEmail,
        'fromDomain' => $fromDomain ?: 'digitalsnova.com',
        'provider' => $provider,
        'configured' => ($smtpHost !== '' && $smtpPort > 0 && $smtpUser !== '' && $smtpPass !== ''),
    ];
}

function dnIsSmtpConfigured(): bool {
    $cfg = dnGetSmtpCredentials();
    return !empty($cfg['configured']);
}

function dnBuildTransactionalEmailHtml(string $title, string $greeting, array $bodyLines, array $details = [], ?array $cta = null, string $footerNote = ''): string {
    $rowsHtml = '';
    if (!empty($details)) {
        $rowsHtml .= '<table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;margin:20px 0;">';
        foreach ($details as $label => $value) {
            $rowsHtml .= '<tr>'
                . '<td style="padding:10px 14px;border-bottom:1px solid #e2e8f0;font-size:12px;font-weight:700;color:#475569;width:38%;vertical-align:top;">' . htmlspecialchars((string)$label) . '</td>'
                . '<td style="padding:10px 14px;border-bottom:1px solid #e2e8f0;font-size:13px;font-weight:600;color:#0f172a;word-break:break-word;">' . htmlspecialchars((string)$value) . '</td>'
                . '</tr>';
        }
        $rowsHtml .= '</table>';
    }
    $paragraphsHtml = '';
    foreach ($bodyLines as $line) {
        $paragraphsHtml .= '<p style="margin:0 0 12px 0;color:#334155;font-size:14px;line-height:1.65;">' . htmlspecialchars((string)$line) . '</p>';
    }
    $ctaHtml = '';
    if (!empty($cta['url']) && !empty($cta['label'])) {
        $ctaHtml = '<div style="margin:24px 0 12px 0;text-align:left;">'
            . '<a href="' . htmlspecialchars((string)$cta['url']) . '" style="display:inline-block;background:#435ac2;color:#ffffff;font-weight:700;font-size:14px;padding:12px 24px;border-radius:8px;text-decoration:none;">' . htmlspecialchars((string)$cta['label']) . '</a>'
            . '</div>';
    }
    $secondaryHtml = '';
    if (!empty($cta['secondaryUrl']) && !empty($cta['secondaryLabel'])) {
        $secondaryHtml = '<p style="margin:10px 0 0 0;font-size:12px;color:#64748b;">Or open: <a href="' . htmlspecialchars((string)$cta['secondaryUrl']) . '" style="color:#435ac2;text-decoration:underline;">' . htmlspecialchars((string)$cta['secondaryLabel']) . '</a></p>';
    }
    $footer = $footerNote !== '' ? $footerNote : 'Need help? Reply to this email or contact digitalsnovaofficial@gmail.com | +92 349 2116670';

    return '<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1.0"></head>'
        . '<body style="margin:0;padding:24px 12px;background:#f5f7fb;font-family:-apple-system,BlinkMacSystemFont,\'Segoe UI\',Roboto,Arial,sans-serif;color:#111b2e;">'
        . '<table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="max-width:600px;margin:0 auto;background:#ffffff;border:1px solid #e3e8f1;border-radius:14px;overflow:hidden;">'
        . '<tr><td style="background:#101d34;padding:22px 28px;">'
        . '<div style="font-size:11px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:#93c5fd;margin-bottom:4px;">DigitalsNova Cloud Platform</div>'
        . '<h1 style="margin:0;font-size:20px;font-weight:700;color:#ffffff;">' . htmlspecialchars($title) . '</h1>'
        . '</td></tr>'
        . '<tr><td style="padding:28px;">'
        . '<h2 style="margin:0 0 14px 0;font-size:16px;font-weight:700;color:#111b2e;">' . htmlspecialchars($greeting) . '</h2>'
        . $paragraphsHtml
        . $rowsHtml
        . $ctaHtml
        . $secondaryHtml
        . '</td></tr>'
        . '<tr><td style="background:#f8fafc;border-top:1px solid #e3e8f1;padding:16px 28px;font-size:11px;color:#64748b;line-height:1.5;">'
        . htmlspecialchars($footer) . '<br>&copy; ' . date('Y') . ' DigitalsNova &bull; <a href="https://digitalsnova.com" style="color:#435ac2;text-decoration:none;">digitalsnova.com</a>'
        . '</td></tr></table></body></html>';
}

function dnSendGmailSmtp($toEmail, $subject, $htmlBody, $senderName = 'DigitalsNova', $replyToEmail = '', $replyToName = '') {
    $GLOBALS['dn_last_smtp_error'] = '';
    if (getenv('DIGITALSNOVA_SKIP_SMTP') === '1') {
        return true;
    }
    $smtp = dnGetSmtpCredentials();
    $smtpHost = $smtp['host'];
    $smtpPort = $smtp['port'];
    $smtpUser = $smtp['user'];
    $smtpPass = $smtp['pass'];
    $fromEmail = $smtp['fromEmail'] ?: $smtpUser;
    $fromDomain = $smtp['fromDomain'] ?: 'digitalsnova.com';

    if ($smtpPass === '') {
        $GLOBALS['dn_last_smtp_error'] = 'SMTP_PASS_NOT_CONFIGURED';
        return false;
    }
    if (!filter_var($toEmail, FILTER_VALIDATE_EMAIL)) {
        $GLOBALS['dn_last_smtp_error'] = 'INVALID_RECIPIENT_EMAIL';
        return false;
    }

    $cleanHeaderVal = function ($s) {
        return trim(str_replace(["\r", "\n"], '', (string)$s));
    };
    $safeReplyTo = ($replyToEmail !== '' && filter_var($replyToEmail, FILTER_VALIDATE_EMAIL))
        ? $cleanHeaderVal($replyToEmail)
        : 'digitalsnovaofficial@gmail.com';
    $safeReplyName = $replyToName !== '' ? $cleanHeaderVal($replyToName) : $cleanHeaderVal($senderName);

    $cleanPlainText = strip_tags(preg_replace([
        '/<style[^>]*>.*?<\/style>/is',
        '/<script[^>]*>.*?<\/script>/is',
        '/<br\s*\/?>/i',
        '/<\/p>/i',
        '/<\/tr>/i',
        '/<\/div>/i',
        '/<a[^>]+href=["\']([^"\']+)["\'][^>]*>(.*?)<\/a>/i'
    ], [
        '',
        '',
        "\r\n",
        "\r\n\r\n",
        "\r\n",
        "\r\n",
        '$2 ($1)'
    ], $htmlBody));
    $cleanPlainText = trim(html_entity_decode($cleanPlainText, ENT_QUOTES | ENT_HTML5, 'UTF-8'));
    if ($cleanPlainText === '') {
        $cleanPlainText = $subject . "\r\nPlease view this email in an HTML-compatible client.";
    }

    $boundary = "==_DigitalsNova_MIME_Boundary_" . md5(uniqid((string)time(), true));
    $encodedSubject = '=?UTF-8?B?' . base64_encode($cleanHeaderVal($subject)) . '?=';
    $encodedSender = '=?UTF-8?B?' . base64_encode($cleanHeaderVal($senderName)) . '?=';
    $encodedReplySender = '=?UTF-8?B?' . base64_encode($safeReplyName) . '?=';
    $messageId = '<' . time() . '.' . bin2hex(random_bytes(8)) . '@' . $fromDomain . '>';
    $dateHeader = date('r');

    $headers = [
        'MIME-Version: 1.0',
        'From: ' . $encodedSender . ' <' . $fromEmail . '>',
        'Reply-To: ' . $encodedReplySender . ' <' . $safeReplyTo . '>',
        'Return-Path: <' . $fromEmail . '>',
        'Sender: <' . $fromEmail . '>',
        'To: <' . $cleanHeaderVal($toEmail) . '>',
        'Date: ' . $dateHeader,
        'Subject: ' . $encodedSubject,
        'Message-ID: ' . $messageId,
        'X-Mailer: DigitalsNova-Cloud-Engine/3.0',
        'Content-Type: multipart/alternative; boundary="' . $boundary . '"'
    ];

    $bodyParts = [];
    $bodyParts[] = "--" . $boundary;
    $bodyParts[] = "Content-Type: text/plain; charset=UTF-8";
    $bodyParts[] = "Content-Transfer-Encoding: 8bit\r\n";
    $bodyParts[] = $cleanPlainText . "\r\n";
    $bodyParts[] = "--" . $boundary;
    $bodyParts[] = "Content-Type: text/html; charset=UTF-8";
    $bodyParts[] = "Content-Transfer-Encoding: 8bit\r\n";
    $bodyParts[] = $htmlBody . "\r\n";
    $bodyParts[] = "--" . $boundary . "--";

    $multipartPayload = implode("\r\n", $bodyParts);

    $context = stream_context_create([
        'ssl' => [
            'verify_peer' => true,
            'verify_peer_name' => true,
            'allow_self_signed' => false
        ]
    ]);

    $targetHost = $smtpHost;
    $needsStartTls = false;
    if (!preg_match('#^(ssl|tls|tcp)://#i', $targetHost)) {
        $targetHost = ($smtpPort === 465 ? 'ssl://' : 'tcp://') . $targetHost;
    }
    if ($smtpPort === 587 && stripos($targetHost, 'tcp://') === 0) {
        $needsStartTls = true;
    }

    $socket = @stream_socket_client($targetHost . ':' . $smtpPort, $errno, $errstr, 12, STREAM_CLIENT_CONNECT, $context);
    if (!$socket) {
        $GLOBALS['dn_last_smtp_error'] = 'SMTP_SOCKET_FAILED_' . intval($errno);
        return false;
    }

    stream_set_timeout($socket, 12);
    $read = function($sock, $expectedCode) {
        $response = '';
        while ($line = fgets($sock, 515)) {
            $response .= $line;
            if (substr($line, 3, 1) === ' ') break;
        }
        $code = intval(substr($response, 0, 3));
        return ($code === $expectedCode || ($expectedCode === 250 && ($code === 250 || $code === 251)));
    };
    $send = function($sock, $cmd) {
        fputs($sock, $cmd . "\r\n");
    };

    $ehloHost = preg_replace('/[^a-zA-Z0-9\.-]/', '', (string)($_SERVER['SERVER_NAME'] ?? 'digitalsnova.com')) ?: 'digitalsnova.com';
    if (!$read($socket, 220)) { fclose($socket); $GLOBALS['dn_last_smtp_error'] = 'SMTP_GREETING_FAILED'; return false; }
    $send($socket, 'EHLO ' . $ehloHost);
    if (!$read($socket, 250)) { fclose($socket); $GLOBALS['dn_last_smtp_error'] = 'SMTP_EHLO_FAILED'; return false; }

    if ($needsStartTls) {
        $send($socket, 'STARTTLS');
        if (!$read($socket, 220)) { fclose($socket); $GLOBALS['dn_last_smtp_error'] = 'SMTP_STARTTLS_FAILED'; return false; }
        if (!@stream_socket_enable_crypto($socket, true, STREAM_CRYPTO_METHOD_TLSv1_2_CLIENT)) {
            fclose($socket);
            $GLOBALS['dn_last_smtp_error'] = 'SMTP_TLS_NEGOTIATION_FAILED';
            return false;
        }
        $send($socket, 'EHLO ' . $ehloHost);
        if (!$read($socket, 250)) { fclose($socket); $GLOBALS['dn_last_smtp_error'] = 'SMTP_POST_TLS_EHLO_FAILED'; return false; }
    }

    $send($socket, 'AUTH LOGIN');
    if (!$read($socket, 334)) { fclose($socket); $GLOBALS['dn_last_smtp_error'] = 'SMTP_AUTH_INIT_FAILED'; return false; }
    $send($socket, base64_encode($smtpUser));
    if (!$read($socket, 334)) { fclose($socket); $GLOBALS['dn_last_smtp_error'] = 'SMTP_AUTH_USER_REJECTED'; return false; }
    $send($socket, base64_encode($smtpPass));
    if (!$read($socket, 235)) { fclose($socket); $GLOBALS['dn_last_smtp_error'] = 'SMTP_AUTH_CREDENTIALS_REJECTED'; return false; }
    $send($socket, 'MAIL FROM:<' . $fromEmail . '>');
    if (!$read($socket, 250)) { fclose($socket); $GLOBALS['dn_last_smtp_error'] = 'SMTP_MAIL_FROM_FAILED'; return false; }
    $send($socket, 'RCPT TO:<' . $cleanHeaderVal($toEmail) . '>');
    if (!$read($socket, 250)) { fclose($socket); $GLOBALS['dn_last_smtp_error'] = 'SMTP_RCPT_TO_FAILED'; return false; }
    $send($socket, 'DATA');
    if (!$read($socket, 354)) { fclose($socket); $GLOBALS['dn_last_smtp_error'] = 'SMTP_DATA_INIT_FAILED'; return false; }

    $payload = implode("\r\n", $headers) . "\r\n\r\n" . $multipartPayload . "\r\n.";
    $send($socket, $payload);
    $sent = $read($socket, 250);
    if (!$sent) {
        $GLOBALS['dn_last_smtp_error'] = 'SMTP_DATA_REJECTED';
    }
    $send($socket, 'QUIT');
    fclose($socket);
    return $sent;
}

function dnSendTransactionalEmail(string $dataDir, string $eventType, string $toEmail, string $subject, string $htmlBody, array $meta = [], string $senderName = 'DigitalsNova'): array {
    $recipient = strtolower(trim($toEmail));
    $queuePath = rtrim($dataDir, "/\\") . '/transactional_email_queue.json';
    $queue = dnReadJsonFile($queuePath, []);
    if (!is_array($queue)) $queue = [];

    if (!filter_var($recipient, FILTER_VALIDATE_EMAIL)) {
        return ['id' => '', 'status' => 'skipped', 'delivered' => false, 'lastError' => 'INVALID_RECIPIENT_EMAIL', 'recipient' => $recipient];
    }

    $dedupSig = hash('sha256', $eventType . '|' . $recipient . '|' . $subject);
    $nowTs = time();
    foreach (array_slice($queue, 0, 25) as $recent) {
        if (($recent['dedupSig'] ?? '') === $dedupSig && !empty($recent['createdAt']) && ($nowTs - strtotime((string)$recent['createdAt'])) < 120) {
            return [
                'id' => (string)($recent['id'] ?? ''),
                'status' => (string)($recent['status'] ?? 'deduplicated'),
                'delivered' => ($recent['status'] ?? '') === 'sent',
                'deduplicated' => true,
                'lastError' => (string)($recent['lastError'] ?? ''),
                'recipient' => $recipient,
            ];
        }
    }

    $safeMeta = [];
    foreach ($meta as $k => $v) {
        if (preg_match('/pass|secret|token|pin|clinical|medical|transcript/i', (string)$k)) continue;
        if (is_scalar($v) || $v === null) {
            $safeMeta[$k] = substr((string)$v, 0, 220);
        }
    }

    $replyEmail = (string)($meta['replyToEmail'] ?? 'digitalsnovaofficial@gmail.com');
    $replyName = (string)($meta['replyToName'] ?? 'DigitalsNova Support');
    $sent = false;
    $lastErr = '';
    try {
        $sent = (bool)dnSendGmailSmtp($recipient, $subject, $htmlBody, $senderName, $replyEmail, $replyName);
        if (!$sent) {
            $lastErr = (string)($GLOBALS['dn_last_smtp_error'] ?? 'SMTP_DELIVERY_FAILED');
        }
    } catch (Throwable $e) {
        $sent = false;
        $lastErr = 'SMTP_EXCEPTION';
    }

    $smtpInfo = dnGetSmtpCredentials();
    $entry = [
        'id' => 'teq_' . time() . '_' . substr(bin2hex(random_bytes(3)), 0, 6),
        'eventType' => substr($eventType, 0, 60),
        'recipient' => $recipient,
        'fromEmail' => $smtpInfo['fromEmail'],
        'provider' => $smtpInfo['provider'],
        'subject' => substr($subject, 0, 180),
        'status' => $sent ? 'sent' : 'failed',
        'lastError' => $sent ? '' : $lastErr,
        'attempts' => 1,
        'dedupSig' => $dedupSig,
        'meta' => $safeMeta,
        'createdAt' => date('c'),
        'lastAttemptAt' => date('c'),
    ];
    if (!$sent) {
        $entry['htmlBody'] = substr($htmlBody, 0, 16000);
    }

    array_unshift($queue, $entry);
    dnWriteJsonFile($queuePath, array_slice($queue, 0, 400));
    return [
        'id' => $entry['id'],
        'status' => $entry['status'],
        'delivered' => $sent,
        'lastError' => $entry['lastError'],
        'recipient' => $recipient,
        'provider' => $smtpInfo['provider'],
    ];
}

function dnRetryTransactionalEmailQueue(string $dataDir, int $maxRetries = 15): array {
    $queuePath = rtrim($dataDir, "/\\") . '/transactional_email_queue.json';
    $queue = dnReadJsonFile($queuePath, []);
    if (!is_array($queue)) return ['retried' => 0, 'delivered' => 0];
    $retried = 0;
    $delivered = 0;
    foreach ($queue as &$item) {
        if (($item['status'] ?? '') !== 'failed' || empty($item['htmlBody'])) continue;
        if ($retried >= $maxRetries) break;
        $retried++;
        $item['attempts'] = intval($item['attempts'] ?? 1) + 1;
        $item['lastAttemptAt'] = date('c');
        $ok = dnSendGmailSmtp(
            (string)($item['recipient'] ?? ''),
            (string)($item['subject'] ?? 'DigitalsNova Notification'),
            (string)$item['htmlBody'],
            'DigitalsNova',
            (string)($item['meta']['replyToEmail'] ?? 'digitalsnovaofficial@gmail.com'),
            (string)($item['meta']['replyToName'] ?? 'DigitalsNova Support')
        );
        if ($ok) {
            $item['status'] = 'sent';
            $item['lastError'] = '';
            unset($item['htmlBody']);
            $delivered++;
        } else {
            $item['lastError'] = (string)($GLOBALS['dn_last_smtp_error'] ?? 'SMTP_RETRY_FAILED');
        }
    }
    dnWriteJsonFile($queuePath, $queue);
    return ['retried' => $retried, 'delivered' => $delivered, 'smtpConfigured' => dnIsSmtpConfigured()];
}

function dnCreateEmailVerificationToken(string $dataDir, string $scope, string $recordId, string $email, string $name = ''): string {
    $emailClean = strtolower(trim($email));
    if (!filter_var($emailClean, FILTER_VALIDATE_EMAIL)) return '';
    $path = rtrim($dataDir, "/\\") . '/email_verifications.json';
    $list = dnReadJsonFile($path, []);
    if (!is_array($list)) $list = [];
    $now = time();
    $list = array_values(array_filter($list, function($row) use ($now, $emailClean, $scope) {
        return intval($row['expiresAt'] ?? 0) > $now && !(strtolower((string)($row['email'] ?? '')) === $emailClean && ($row['scope'] ?? '') === $scope);
    }));
    $rawToken = bin2hex(random_bytes(24));
    $list[] = [
        'tokenHash' => hash('sha256', $rawToken),
        'scope' => $scope,
        'recordId' => $recordId,
        'email' => $emailClean,
        'name' => substr($name, 0, 120),
        'createdAt' => $now,
        'expiresAt' => $now + 86400,
    ];
    dnWriteJsonFile($path, array_slice($list, -500));
    return $rawToken;
}

function dnVerifyEmailToken(string $dataDir, string $rawToken): array {
    $tok = trim($rawToken);
    if (strlen($tok) < 20) return ['ok' => false, 'error' => 'Invalid verification token format.'];
    $path = rtrim($dataDir, "/\\") . '/email_verifications.json';
    $list = dnReadJsonFile($path, []);
    if (!is_array($list)) return ['ok' => false, 'error' => 'Verification token expired or not found.'];
    $targetHash = hash('sha256', $tok);
    $now = time();
    $found = null;
    $remaining = [];
    foreach ($list as $row) {
        if (hash_equals((string)($row['tokenHash'] ?? ''), $targetHash)) {
            if (intval($row['expiresAt'] ?? 0) >= $now) {
                $found = $row;
            }
            continue;
        }
        if (intval($row['expiresAt'] ?? 0) >= $now) {
            $remaining[] = $row;
        }
    }
    dnWriteJsonFile($path, $remaining);
    if (!$found) return ['ok' => false, 'error' => 'Verification link is invalid or has expired.'];
    return [
        'ok' => true,
        'scope' => (string)($found['scope'] ?? ''),
        'recordId' => (string)($found['recordId'] ?? ''),
        'email' => (string)($found['email'] ?? ''),
        'name' => (string)($found['name'] ?? ''),
    ];
}

function dnNotifyOwnerSafely(string $dataDir, string $eventType, string $subject, string $htmlBody, array $meta = []): array {
    $cfg = dnGetBrandContactConfig();
    $toEmail = $cfg['ownerNotificationEmail'];
    $queuePath = rtrim($dataDir, "/\\") . '/owner_email_queue.json';
    $queue = dnReadJsonFile($queuePath, []);
    if (!is_array($queue)) $queue = [];

    $safeMeta = [];
    foreach ($meta as $k => $v) {
        if (preg_match('/pass|secret|token|pin|clinical|medical|transcript/i', (string)$k)) continue;
        if (is_scalar($v) || $v === null) {
            $safeMeta[$k] = substr((string)$v, 0, 220);
        }
    }

    $replyEmail = (string)($meta['replyToEmail'] ?? '');
    $replyName = (string)($meta['replyToName'] ?? '');
    $sent = false;
    $lastErr = '';
    try {
        $sent = (bool)dnSendGmailSmtp($toEmail, $subject, $htmlBody, 'DigitalsNova Alerts', $replyEmail, $replyName);
        if (!$sent) {
            $lastErr = (string)($GLOBALS['dn_last_smtp_error'] ?? 'SMTP_DELIVERY_FAILED');
        }
    } catch (Throwable $e) {
        $sent = false;
        $lastErr = 'SMTP_EXCEPTION';
    }

    $smtpInfo = dnGetSmtpCredentials();
    $entry = [
        'id' => 'omq_' . time() . '_' . substr(bin2hex(random_bytes(3)), 0, 6),
        'eventType' => substr($eventType, 0, 60),
        'recipient' => $toEmail,
        'fromEmail' => $smtpInfo['fromEmail'],
        'provider' => $smtpInfo['provider'],
        'subject' => substr($subject, 0, 180),
        'status' => $sent ? 'sent' : 'failed',
        'lastError' => $sent ? '' : $lastErr,
        'attempts' => 1,
        'meta' => $safeMeta,
        'createdAt' => date('c'),
        'lastAttemptAt' => date('c'),
    ];
    if (!$sent) {
        $entry['htmlBody'] = substr($htmlBody, 0, 12000);
    }

    array_unshift($queue, $entry);
    dnWriteJsonFile($queuePath, array_slice($queue, 0, 300));
    return [
        'id' => $entry['id'],
        'status' => $entry['status'],
        'delivered' => $sent,
        'lastError' => $entry['lastError'],
        'recipient' => $toEmail,
        'provider' => $smtpInfo['provider'],
    ];
}

function dnRetryOwnerEmailQueue(string $dataDir, int $maxRetries = 10): array {
    $queuePath = rtrim($dataDir, "/\\") . '/owner_email_queue.json';
    $queue = dnReadJsonFile($queuePath, []);
    if (!is_array($queue)) return ['retried' => 0, 'delivered' => 0];
    $retried = 0;
    $delivered = 0;
    foreach ($queue as &$item) {
        if (($item['status'] ?? '') !== 'failed' || empty($item['htmlBody'])) continue;
        if ($retried >= $maxRetries) break;
        $retried++;
        $item['attempts'] = intval($item['attempts'] ?? 1) + 1;
        $item['lastAttemptAt'] = date('c');
        $ok = dnSendGmailSmtp(
            (string)($item['recipient'] ?? 'digitalsnovaofficial@gmail.com'),
            (string)($item['subject'] ?? 'DigitalsNova Notification'),
            (string)$item['htmlBody'],
            'DigitalsNova Alerts',
            (string)($item['meta']['replyToEmail'] ?? ''),
            (string)($item['meta']['replyToName'] ?? '')
        );
        if ($ok) {
            $item['status'] = 'sent';
            $item['lastError'] = '';
            unset($item['htmlBody']);
            $delivered++;
        } else {
            $item['lastError'] = (string)($GLOBALS['dn_last_smtp_error'] ?? 'SMTP_RETRY_FAILED');
        }
    }
    dnWriteJsonFile($queuePath, $queue);
    $txRetry = dnRetryTransactionalEmailQueue($dataDir, $maxRetries);
    return [
        'retried' => $retried + ($txRetry['retried'] ?? 0),
        'delivered' => $delivered + ($txRetry['delivered'] ?? 0),
        'ownerRetried' => $retried,
        'ownerDelivered' => $delivered,
        'transactionalRetried' => $txRetry['retried'] ?? 0,
        'transactionalDelivered' => $txRetry['delivered'] ?? 0,
        'smtpConfigured' => dnIsSmtpConfigured()
    ];
}

// ==============================================================================
// NOVA AI — Cryptographic Server-Side Auth Tokens (Zero-Trust Identity)
// ==============================================================================
function dnGetNovaAuthSecret($dataDir) {
    $envSecret = getenv('NOVA_AUTH_SECRET');
    if ($envSecret && strlen(trim($envSecret)) >= 24) {
        return trim($envSecret);
    }
    $secretFile = rtrim($dataDir, "/\\") . '/nova_auth_secret.key';
    if (file_exists($secretFile)) {
        $k = trim((string)@file_get_contents($secretFile));
        if (strlen($k) >= 32) return $k;
    }
    $generated = bin2hex(random_bytes(32));
    dnWriteJsonFile($secretFile, $generated);
    // Write raw hex safely as string
    @file_put_contents($secretFile, $generated, LOCK_EX);
    return $generated;
}

function dnBase64UrlEncode($str) {
    return rtrim(strtr(base64_encode($str), '+/', '-_'), '=');
}

function dnBase64UrlDecode($str) {
    $pad = strlen($str) % 4;
    if ($pad) $str .= str_repeat('=', 4 - $pad);
    return base64_decode(strtr($str, '-_', '+/'));
}

function dnIssueNovaAuthToken($user, $dataDir, $ttlSeconds = 0) {
    $now = time();
    $roleUpper = strtoupper((string)($user['role'] ?? 'STAFF'));
    if ($ttlSeconds <= 0) {
        $ttlSeconds = ($roleUpper === 'SUPER_ADMIN') ? 43200 : 604800;
    }
    $payload = [
        'uid' => (string)($user['id'] ?? ''),
        'role' => $roleUpper,
        'tenantId' => (string)($user['tenantId'] ?? ''),
        'subdomain' => dnSanitizeSubdomain((string)($user['subdomain'] ?? '')),
        'vertical' => strtoupper((string)($user['vertical'] ?? '')),
        'branchId' => (string)($user['branchId'] ?? 'ALL'),
        'username' => (string)($user['username'] ?? ''),
        'name' => (string)($user['name'] ?? ''),
        'iat' => $now,
        'exp' => $now + $ttlSeconds
    ];
    $h = dnBase64UrlEncode(json_encode(['alg' => 'HS256', 'typ' => 'NOVA']));
    $p = dnBase64UrlEncode(json_encode($payload));
    $sig = dnBase64UrlEncode(hash_hmac('sha256', $h . '.' . $p, dnGetNovaAuthSecret($dataDir), true));
    return $h . '.' . $p . '.' . $sig;
}

function dnVerifyNovaAuthToken($token, $dataDir) {
    if (!is_string($token) || substr_count($token, '.') !== 2) {
        return null;
    }
    [$h, $p, $sig] = explode('.', trim($token), 3);
    $expectedSig = dnBase64UrlEncode(hash_hmac('sha256', $h . '.' . $p, dnGetNovaAuthSecret($dataDir), true));
    if (!hash_equals($expectedSig, $sig)) {
        return null;
    }
    $decoded = json_decode((string)dnBase64UrlDecode($p), true);
    if (!is_array($decoded) || empty($decoded['role']) || intval($decoded['exp'] ?? 0) < time()) {
        return null;
    }
    return $decoded;
}

function dnSetNovaAuthCookie($token, $ttlSeconds = 604800) {
    if (php_sapi_name() === 'cli' || headers_sent()) return;
    $isHttps = (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off') || (($_SERVER['SERVER_PORT'] ?? '') == 443);
    @setcookie('dn_nova_token', $token, [
        'expires' => time() + $ttlSeconds,
        'path' => '/',
        'secure' => $isHttps,
        'httponly' => true,
        'samesite' => 'Lax'
    ]);
}

function dnClearNovaAuthCookie() {
    if (php_sapi_name() === 'cli' || headers_sent()) return;
    $isHttps = (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off') || (($_SERVER['SERVER_PORT'] ?? '') == 443);
    @setcookie('dn_nova_token', '', [
        'expires' => time() - 3600,
        'path' => '/',
        'secure' => $isHttps,
        'httponly' => true,
        'samesite' => 'Lax'
    ]);
}

function dnExtractNovaAuthToken() {
    $authHeader = $_SERVER['HTTP_AUTHORIZATION'] ?? ($_SERVER['REDIRECT_HTTP_AUTHORIZATION'] ?? '');
    if (preg_match('/Bearer\s+([A-Za-z0-9\-_\.]+)/i', $authHeader, $m)) {
        return $m[1];
    }
    if (!empty($_COOKIE['dn_nova_token'])) {
        return (string)$_COOKIE['dn_nova_token'];
    }
    return '';
}


