<?php
// RankPulse AI — Centralized Google Search Central Knowledge Engine (PHP Loader)

function rpLoadKnowledgeEngine(): array {
    static $cache = null;
    if ($cache !== null) return $cache;
    $candidates = [
        __DIR__ . '/google_seo_rules.json',
        dirname(__DIR__, 2) . '/rankpulse-backend/knowledge/google_seo_rules.json',
    ];
    foreach ($candidates as $path) {
        if (is_file($path)) {
            $decoded = json_decode((string)@file_get_contents($path), true);
            if (is_array($decoded) && !empty($decoded['rules'])) {
                $cache = $decoded;
                return $cache;
            }
        }
    }
    return ['schemaVersion' => '2.0.0', 'categories' => [], 'rules' => [], 'disclaimer' => ''];
}

function rpGetRuleMap(): array {
    $eng = rpLoadKnowledgeEngine();
    $map = [];
    foreach ($eng['rules'] ?? [] as $r) {
        if (!empty($r['ruleId'])) {
            $map[$r['ruleId']] = $r;
        }
    }
    return $map;
}

function rpBuildFinding(string $ruleId, string $state, string $evidence, ?string $customFix = null, ?int $weightOverride = null): array {
    $rules = rpGetRuleMap();
    $rule = $rules[$ruleId] ?? [
        'ruleId' => $ruleId, 'category' => 'Technical SEO', 'name' => $ruleId,
        'classification' => 'recommended_best_practice', 'description' => '',
        'detectionMethod' => '', 'severity' => 'medium', 'applicablePageTypes' => ['all'],
        'officialSourceUrl' => 'https://developers.google.com/search/docs/essentials',
        'lastVerifiedDate' => '2026-12-17', 'confidenceLevel' => 'medium',
        'verificationMode' => 'automated', 'recommendedSolution' => '', 'weight' => 1
    ];
    return [
        'ruleId' => $rule['ruleId'],
        'group' => $rule['category'],
        'category' => $rule['category'],
        'name' => $rule['name'],
        'classification' => $rule['classification'],
        'description' => $rule['description'],
        'detectionMethod' => $rule['detectionMethod'],
        'severity' => $rule['severity'],
        'applicablePageTypes' => $rule['applicablePageTypes'],
        'officialSourceUrl' => $rule['officialSourceUrl'],
        'source' => $rule['officialSourceUrl'],
        'lastVerifiedDate' => $rule['lastVerifiedDate'],
        'confidenceLevel' => $rule['confidenceLevel'],
        'verificationMode' => $rule['verificationMode'],
        'state' => $state,
        'evidence' => $evidence,
        'fix' => $customFix ?? $rule['recommendedSolution'],
        'weight' => $weightOverride ?? intval($rule['weight'] ?? 1),
    ];
}
