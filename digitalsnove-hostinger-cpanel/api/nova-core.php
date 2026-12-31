<?php
/**
 * NOVA AI Shared Core Primitives (Vault, Provider Settings, LLM Streaming, Language Detection)
 * Shared by both internal POS/HMS Copilot (api/nova-ai.php) and Commercial SaaS (api/nova-saas.php).
 * Strictly contains NO tenant business logic, NO POS/HMS actions, and NO direct HTTP routing.
 */

if (!function_exists('novaReadJson')) {
    function novaReadJson($path, $default = []) {
        return dnReadJsonFile($path, $default);
    }
}

if (!function_exists('novaWriteJson')) {
    function novaWriteJson($path, $data) {
        return dnWriteJsonFile($path, $data);
    }
}

if (!function_exists('novaGetVaultSecret')) {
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
}

if (!function_exists('novaEncryptSecret')) {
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
}

if (!function_exists('novaDecryptSecret')) {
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
}

if (!function_exists('novaMaskKeyHint')) {
    function novaMaskKeyHint($plain) {
        $s = trim((string)$plain);
        if ($s === '') return '';
        if (strlen($s) <= 8) return '••••' . substr($s, -2);
        return substr($s, 0, 4) . '••••••••' . substr($s, -4);
    }
}

if (!function_exists('novaRedact')) {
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
}

if (!function_exists('novaDefaultSettings')) {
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
                '- Collect lead details only when the user shows genuine interest and with consent. Mark AI Tools & Automation custom enterprise pods separately from launched NOVA AI for Business SaaS.'
            ]),
            'welcomeEn' => 'Hi! I am **NOVA AI**, an AI consultant here at DigitalsNova. Tell me what you are working on or trying to grow, and we will figure it out together.',
            'welcomeUr' => 'السلام علیکم! میں **NOVA AI** ہوں، DigitalsNova کا ذہین AI اسسٹنٹ۔ آپ اپنے کاروبار یا پورٹل کے بارے میں جو چاہیں پوچھ سکتے ہیں — میں آپ کی مکمل مدد کے لیے حاضر ہوں۔',
            'welcomeRoman' => 'Assalam-o-Alaikum! Main **NOVA AI** hoon, DigitalsNova ka AI assistant. Batayein aaj aap kis project, website, marketing growth, ya Cloud POS kaam par discuss karna chahte hain?',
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
                'verifiedDifferentiators' => "100% client ownership of domains, Git codebases, hosting, GA4, Meta Business Manager & Google Ads accounts (zero vendor lock-in)\nTested desktop & 375px mobile Core Web Vitals with clean semantic HTML and canonicals\nWhite-hat Search compliance and buyer-focused SEO/Schema (never spam backlinks or doorway pages)\nModular packages starting from $249+ (Landing/On-Page/Local SEO) and $399+ (WordPress/Complete SEO) plus custom quotes\n4 proprietary Cloud POS & HMS suites with 14-day free trial and <24h engineering discovery response",
                'approvedServiceClaims' => "Always explain exact included deliverables, technical work, and how performance is evaluated (GA4, Search Console, CTR, conversion UX)\nNever fabricate years in business, client counts, testimonials, case study metrics, awards, or unauthorized discounts\nNever guarantee #1 rankings, fixed traffic, backlinks, AI search citations, revenue, or profit"
            ],
            'apiKeys' => ['gemini' => '', 'openai' => '', 'anthropic' => '', 'openrouter' => ''],
            'updatedAt' => date('c')
        ];
    }
}

if (!function_exists('novaLoadSettings')) {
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
        if (trim($curSys) === '' || (strpos($curSys, 'DigitalsNova') !== false && strpos($curSys, 'GUIDANCE-FIRST') === false)) {
            $merged['systemInstructions'] = $def['systemInstructions'];
            $migrated = true;
        }
        if ($migrated) novaWriteJson($file, $merged);
        return $merged;
    }
}

if (!function_exists('novaDetectLanguage')) {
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
}

if (!function_exists('novaDetectToneStyle')) {
    function novaDetectToneStyle($text, $langCode) {
        $low = strtolower((string)$text);
        if (preg_match('/\b(bhai|yaar|bro|boss|scene|kya haal|salam|hi+|hello|hey)\b/', $low)) return 'casual';
        if ($langCode === 'roman_ur' && strlen($low) < 90 && strpos($low, 'aap') === false) return 'casual';
        return 'professional';
    }
}

if (!function_exists('novaIsPureGreeting')) {
    function novaIsPureGreeting($text) {
        $cleaned = trim(strtolower(preg_replace('/[!?.،؟,\s]+/u', ' ', (string)$text)));
        if ($cleaned === '' || strlen($cleaned) > 60) return false;
        return (bool)preg_match('/^(hi|hello|hey|assalam o alaikum|assalamualaikum|salam|aoa|bhai kya haal hai|kya haal hai|kaise ho|how are you|good morning|good evening|good afternoon|kia hal hai|kya scene hai)$/i', $cleaned);
    }
}

if (!function_exists('novaResolveUpstreamKey')) {
    function novaResolveUpstreamKey($provider, $settings, $dataDir = '', $novaDir = '') {
        $envMap = ['gemini' => 'GEMINI_API_KEY', 'openai' => 'OPENAI_API_KEY', 'anthropic' => 'ANTHROPIC_API_KEY', 'openrouter' => 'OPENROUTER_API_KEY'];
        if ($provider === 'local') return 'local-no-key-required';
        $envName = $envMap[$provider] ?? '';
        $envVal = $envName ? trim((string)getenv($envName)) : '';
        if ($envVal !== '') return $envVal;
        $raw = trim((string)($settings['apiKeys'][$provider] ?? ''));
        return novaDecryptSecret($raw, $dataDir, $novaDir);
    }
}

if (!function_exists('novaRankGeminiModel')) {
    function novaRankGeminiModel($id) {
        $ver = 0.0;
        if (preg_match('/gemini-(\d+(?:\.\d+)?)/i', $id, $m)) {
            $ver = floatval($m[1]);
        }
        $tier = 0.0;
        if (stripos($id, 'flash-lite') !== false) $tier = 0.35;
        elseif (stripos($id, 'flash') !== false) $tier = 0.30;
        elseif (stripos($id, 'pro') !== false) $tier = 0.25;
        if (stripos($id, 'latest') !== false || preg_match('/-\d{3}$/', $id) || stripos($id, 'exp') !== false || stripos($id, 'preview') !== false) {
            $tier -= 0.05;
        }
        return -($ver * 10 + $tier);
    }
}

if (!function_exists('novaComputeExecutionBudget')) {
    function novaComputeExecutionBudget() {
        if (function_exists('set_time_limit')) @set_time_limit(95);
        @ini_set('max_execution_time', '95');
        $maxExec = intval(@ini_get('max_execution_time'));
        if ($maxExec <= 0) $maxExec = 95;
        $perAttempt = $maxExec >= 85 ? 60 : max(24, intval(floor(($maxExec - 8) / 2)));
        return ['maxExec' => $maxExec, 'perAttempt' => $perAttempt];
    }
}

if (!function_exists('novaExecCurlJson')) {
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
}

if (!function_exists('novaStreamGeminiSSE')) {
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
}

if (!function_exists('novaIsRetryableHttp')) {
    function novaIsRetryableHttp($code, $errno) {
        if ($code === 0 || in_array(intval($errno), [6, 7, 28, 35, 52, 56], true)) return true;
        return in_array(intval($code), [408, 429, 500, 502, 503, 504], true);
    }
}

if (!function_exists('novaCallUpstreamLLM')) {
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
            } elseif ($key === '') continue;

            $primaryModel = trim((string)($isComplex ? ($settings['complexModel'] ?? '') : ($settings['routineModel'] ?? '')));
            $routineModel = trim((string)($settings['routineModel'] ?? ''));
            if ($prov === 'gemini') {
                if ($primaryModel === '') {
                    $primaryModel = !empty($settings['discoveredModels']['gemini'][0]) ? $settings['discoveredModels']['gemini'][0] : 'gemini-3.5-flash-lite';
                }
                if ($routineModel === '') $routineModel = 'gemini-3.5-flash-lite';
            }
            if ($prov === 'openai' && ($primaryModel === '' || strpos($primaryModel, 'gemini') !== false)) $primaryModel = $isComplex ? 'gpt-4.1' : 'gpt-4.1-mini';
            if ($prov === 'anthropic' && strpos($primaryModel, 'claude') === false) $primaryModel = 'claude-3-7-sonnet-latest';
            if ($prov === 'openrouter' && strpos($primaryModel, '/') === false) $primaryModel = 'openai/gpt-4o-mini';

            $modelCandidates = [$primaryModel];
            if ($prov === 'gemini' && $routineModel !== '' && $routineModel !== $primaryModel) {
                $modelCandidates[] = $routineModel;
            }

            foreach ($modelCandidates as $candIdx => $model) {
            $attempts = 0;
            $maxAttempts = ($candIdx === 0 && count($modelCandidates) > 1) ? 2 : 3;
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
                    $retryLog[] = ['attempt' => $attempts, 'model' => $model, 'code' => $res['code'], 'errno' => $res['errno'], 'ms' => $res['totalLatencyMs']];
                    // If quota exceeded (429) or model unavailable (404) and another fallback model exists, failover immediately
                    if (intval($res['code']) === 429 && ($candIdx + 1) < count($modelCandidates)) {
                        $totalRetriesUsed++;
                        break;
                    }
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
        }
        if ($lastError !== '') {
            $lastDiag['retryHistory'] = $retryLog;
            return ['error' => $lastError, 'temporaryFailure' => true, 'diagnostics' => $lastDiag];
        }
        return null;
    }
}
