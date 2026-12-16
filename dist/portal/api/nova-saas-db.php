<?php
/**
 * NOVA AI for Business — Multi-Tenant SaaS Data Layer
 * Supports versioned SQLite PDO schema migrations with automatic JSON atomic fallback
 * when pdo_sqlite is unavailable in shared hosting. Strictly isolated from POS/HMS tenant stores.
 */

if (!function_exists('novaSaasDefaultPlans')) {
    function novaSaasDefaultPlans() {
        return [
            'trial' => [
                'id' => 'trial',
                'name' => 'Free Trial',
                'priceUsd' => 0,
                'annualPriceUsd' => 0,
                'billingLabel' => '14-Day Free Sandbox',
                'maxAssistants' => 1,
                'monthlyMessages' => 50,
                'maxCrawlPages' => 10,
                'kbLimitMb' => 5,
                'removeBranding' => false,
                'syncFrequency' => 'manual',
                'features' => ['1 AI Assistant', '50 trial messages', 'Up to 10 crawled pages', '5 MB Knowledge Base', 'Live Playground & Website Embed']
            ],
            'starter' => [
                'id' => 'starter',
                'name' => 'Starter',
                'priceUsd' => 19,
                'annualPriceUsd' => 180,
                'billingLabel' => '/month',
                'maxAssistants' => 1,
                'monthlyMessages' => 1000,
                'maxCrawlPages' => 50,
                'kbLimitMb' => 25,
                'removeBranding' => false,
                'syncFrequency' => 'weekly',
                'features' => ['1 AI Assistant', '1,000 messages/month', 'Up to 50 pages auto-crawled', '25 MB Docs (PDF/DOCX/CSV)', 'Lead Capture & CSV Export']
            ],
            'pro' => [
                'id' => 'pro',
                'name' => 'Professional',
                'priceUsd' => 49,
                'annualPriceUsd' => 468,
                'billingLabel' => '/month',
                'maxAssistants' => 3,
                'monthlyMessages' => 5000,
                'maxCrawlPages' => 500,
                'kbLimitMb' => 100,
                'removeBranding' => true,
                'syncFrequency' => 'daily',
                'features' => ['3 AI Assistants', '5,000 messages/month', 'Up to 500 pages auto-crawled', 'White-label Branding Option', 'CRM / Shopify / Webhook Actions & Human Handoff']
            ],
            'business' => [
                'id' => 'business',
                'name' => 'Business',
                'priceUsd' => 99,
                'annualPriceUsd' => 948,
                'billingLabel' => '/month',
                'maxAssistants' => 5,
                'monthlyMessages' => 15000,
                'maxCrawlPages' => 2000,
                'kbLimitMb' => 250,
                'removeBranding' => true,
                'syncFrequency' => 'hourly',
                'features' => ['5 AI Assistants', '15,000 messages/month', 'Up to 2,000 pages auto-crawled', 'Dedicated Team Seats & RBAC', 'Priority Sync, Multi-Channel & API Integrations']
            ]
        ];
    }
}

class NovaSaasStore {
    public $saasDir;
    public $dataDir;
    public $pdo = null;
    public $driver = 'json';
    private $storePath;
    private $tables = [
        'ai_organizations', 'ai_users', 'ai_assistants', 'assistant_configurations',
        'verified_domains', 'website_sources', 'crawl_jobs', 'knowledge_documents',
        'knowledge_chunks', 'widget_installations', 'conversations', 'messages',
        'leads', 'subscriptions', 'usage_events', 'integration_connections',
        'action_audit_logs', 'team_members', 'billing_invoices',
        'manual_payment_claims', 'financial_transactions', 'operating_expenses',
        'admin_notifications', 'support_tickets',
        'saas_licenses', 'saas_vouchers', 'voucher_redemptions',
        'account_invitations', 'sa_support_sessions', 'structured_products'
    ];

    public function __construct($dataDir) {
        $this->dataDir = rtrim((string)$dataDir, "/\\");
        $this->saasDir = $this->dataDir . '/nova_saas';
        if (!is_dir($this->saasDir)) @mkdir($this->saasDir, 0755, true);
        $this->storePath = $this->saasDir . '/saas_db.json';
        $this->initDriver();
    }

    private function initDriver() {
        $isProdHost = (DIRECTORY_SEPARATOR === '/' && !preg_match('/^(localhost|127\.0\.0\.1)/i', (string)($_SERVER['HTTP_HOST'] ?? '')));
        if (class_exists('PDO') && in_array('sqlite', PDO::getAvailableDrivers(), true)) {
            try {
                $dbFile = $this->saasDir . '/nova_saas.sqlite';
                $this->pdo = new PDO('sqlite:' . $dbFile, null, null, [
                    PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
                    PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC
                ]);
                $this->pdo->exec('PRAGMA busy_timeout = 5000; PRAGMA journal_mode = WAL; PRAGMA synchronous = NORMAL; PRAGMA foreign_keys = ON;');
                $this->runMigrations();
                $this->driver = 'sqlite';
                return;
            } catch (Throwable $e) {
                $this->pdo = null;
                if ($isProdHost) {
                    throw new RuntimeException('Primary transactional SQLite database unavailable in production.');
                }
            }
        } elseif ($isProdHost) {
            throw new RuntimeException('PDO SQLite driver is required for multi-tenant production runtime.');
        }
        $this->driver = 'json';
        $this->bootstrapJsonDb();
    }

    private function runMigrations() {
        $this->pdo->exec("CREATE TABLE IF NOT EXISTS schema_migrations (version TEXT PRIMARY KEY, applied_at TEXT NOT NULL)");
        $applied = [];
        foreach ($this->pdo->query("SELECT version FROM schema_migrations") as $r) {
            $applied[$r['version']] = true;
        }
        if (empty($applied['v001_initial_saas_schema'])) {
            $sql = <<<'SQL'
CREATE TABLE IF NOT EXISTS ai_organizations (
    id TEXT PRIMARY KEY, name TEXT NOT NULL, primary_domain TEXT DEFAULT '', status TEXT DEFAULT 'active',
    plan_id TEXT DEFAULT 'trial', kill_switched INTEGER DEFAULT 0, created_at TEXT NOT NULL, updated_at TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS ai_users (
    id TEXT PRIMARY KEY, organization_id TEXT NOT NULL, email TEXT UNIQUE NOT NULL, name TEXT NOT NULL,
    password_hash TEXT NOT NULL, role TEXT DEFAULT 'owner', created_at TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS ai_assistants (
    id TEXT PRIMARY KEY, organization_id TEXT NOT NULL, widget_id TEXT UNIQUE NOT NULL, name TEXT NOT NULL,
    website_url TEXT DEFAULT '', primary_domain TEXT DEFAULT '', domain_verified INTEGER DEFAULT 0,
    status TEXT DEFAULT 'sandbox', onboarding_step INTEGER DEFAULT 1, business_profile_json TEXT DEFAULT '{}',
    created_at TEXT NOT NULL, updated_at TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS assistant_configurations (
    assistant_id TEXT PRIMARY KEY, theme_json TEXT DEFAULT '{}', behavior_json TEXT DEFAULT '{}',
    system_instructions TEXT DEFAULT '', branding_enabled INTEGER DEFAULT 1,
    lead_capture_json TEXT DEFAULT '{}', escalation_json TEXT DEFAULT '{}', updated_at TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS verified_domains (
    id TEXT PRIMARY KEY, organization_id TEXT NOT NULL, assistant_id TEXT NOT NULL, domain TEXT NOT NULL,
    method TEXT NOT NULL, token TEXT NOT NULL, verified INTEGER DEFAULT 0, verified_at TEXT DEFAULT '', created_at TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS website_sources (
    id TEXT PRIMARY KEY, assistant_id TEXT NOT NULL, url TEXT NOT NULL, canonical_url TEXT DEFAULT '',
    page_title TEXT DEFAULT '', content_hash TEXT DEFAULT '', status TEXT DEFAULT 'indexed',
    requires_js_worker INTEGER DEFAULT 0, last_crawled_at TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS crawl_jobs (
    id TEXT PRIMARY KEY, assistant_id TEXT NOT NULL, status TEXT NOT NULL, mode TEXT DEFAULT 'http',
    pages_found INTEGER DEFAULT 0, pages_indexed INTEGER DEFAULT 0, pages_changed INTEGER DEFAULT 0,
    pages_removed INTEGER DEFAULT 0, error_message TEXT DEFAULT '', started_at TEXT NOT NULL, finished_at TEXT DEFAULT ''
);
CREATE TABLE IF NOT EXISTS knowledge_documents (
    id TEXT PRIMARY KEY, assistant_id TEXT NOT NULL, source_type TEXT NOT NULL, title TEXT NOT NULL,
    source_url TEXT DEFAULT '', version INTEGER DEFAULT 1, content_hash TEXT DEFAULT '', status TEXT DEFAULT 'active',
    raw_meta_json TEXT DEFAULT '{}', created_at TEXT NOT NULL, updated_at TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS knowledge_chunks (
    id TEXT PRIMARY KEY, document_id TEXT NOT NULL, assistant_id TEXT NOT NULL, chunk_index INTEGER DEFAULT 0,
    title TEXT DEFAULT '', content TEXT NOT NULL, tokens_json TEXT DEFAULT '[]', source_url TEXT DEFAULT '',
    version INTEGER DEFAULT 1, created_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_chunks_asst ON knowledge_chunks(assistant_id);
CREATE TABLE IF NOT EXISTS widget_installations (
    id TEXT PRIMARY KEY, assistant_id TEXT NOT NULL, platform TEXT DEFAULT 'html', installed_domain TEXT DEFAULT '',
    last_ping_at TEXT DEFAULT '', ping_status TEXT DEFAULT 'pending', user_agent_sample TEXT DEFAULT ''
);
CREATE TABLE IF NOT EXISTS conversations (
    id TEXT PRIMARY KEY, assistant_id TEXT NOT NULL, organization_id TEXT NOT NULL, visitor_token_hash TEXT NOT NULL,
    visitor_name TEXT DEFAULT '', visitor_email TEXT DEFAULT '', visitor_phone TEXT DEFAULT '',
    channel TEXT DEFAULT 'web_widget', status TEXT DEFAULT 'ai_active', assigned_human_name TEXT DEFAULT '',
    page_url TEXT DEFAULT '', page_title TEXT DEFAULT '', lang TEXT DEFAULT 'en', memory_json TEXT DEFAULT '{}',
    created_at TEXT NOT NULL, updated_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_conv_asst ON conversations(assistant_id);
CREATE TABLE IF NOT EXISTS messages (
    id TEXT PRIMARY KEY, conversation_id TEXT NOT NULL, assistant_id TEXT NOT NULL, role TEXT NOT NULL,
    content TEXT NOT NULL, sources_json TEXT DEFAULT '[]', action_json TEXT DEFAULT '{}',
    tokens_in INTEGER DEFAULT 0, tokens_out INTEGER DEFAULT 0, cost_usd REAL DEFAULT 0, latency_ms INTEGER DEFAULT 0,
    created_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_msg_conv ON messages(conversation_id);
CREATE TABLE IF NOT EXISTS leads (
    id TEXT PRIMARY KEY, organization_id TEXT NOT NULL, assistant_id TEXT NOT NULL, conversation_id TEXT DEFAULT '',
    name TEXT DEFAULT '', email TEXT DEFAULT '', phone TEXT DEFAULT '', company TEXT DEFAULT '',
    intent_summary TEXT DEFAULT '', source_url TEXT DEFAULT '', consent_given INTEGER DEFAULT 1,
    status TEXT DEFAULT 'new', webhook_status TEXT DEFAULT 'none', created_at TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS subscriptions (
    id TEXT PRIMARY KEY, organization_id TEXT UNIQUE NOT NULL, plan_id TEXT NOT NULL, billing_cycle TEXT DEFAULT 'monthly',
    status TEXT NOT NULL, mode TEXT DEFAULT 'sandbox', stripe_customer_id TEXT DEFAULT '', stripe_sub_id TEXT DEFAULT '',
    current_period_start TEXT NOT NULL, current_period_end TEXT NOT NULL,
    msg_limit INTEGER DEFAULT 50, bot_limit INTEGER DEFAULT 1, page_limit INTEGER DEFAULT 10, kb_mb_limit INTEGER DEFAULT 5,
    created_at TEXT NOT NULL, updated_at TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS usage_events (
    id TEXT PRIMARY KEY, organization_id TEXT NOT NULL, assistant_id TEXT NOT NULL, month_key TEXT NOT NULL,
    event_type TEXT NOT NULL, messages_delta INTEGER DEFAULT 0, tokens_in INTEGER DEFAULT 0, tokens_out INTEGER DEFAULT 0,
    cost_usd REAL DEFAULT 0, latency_ms INTEGER DEFAULT 0, created_at TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS integration_connections (
    id TEXT PRIMARY KEY, organization_id TEXT NOT NULL, assistant_id TEXT NOT NULL, provider TEXT NOT NULL,
    status TEXT DEFAULT 'disconnected', config_enc TEXT DEFAULT '', allowed_actions_json TEXT DEFAULT '[]',
    last_tested_at TEXT DEFAULT '', created_at TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS action_audit_logs (
    id TEXT PRIMARY KEY, organization_id TEXT NOT NULL, assistant_id TEXT DEFAULT '', actor_id TEXT DEFAULT '',
    event_type TEXT NOT NULL, target TEXT DEFAULT '', status TEXT DEFAULT 'ok', detail_json TEXT DEFAULT '{}',
    ip TEXT DEFAULT '', created_at TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS team_members (
    id TEXT PRIMARY KEY, organization_id TEXT NOT NULL, user_id TEXT DEFAULT '', email TEXT NOT NULL,
    name TEXT DEFAULT '', role TEXT DEFAULT 'viewer', status TEXT DEFAULT 'active', invited_at TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS billing_invoices (
    id TEXT PRIMARY KEY, organization_id TEXT NOT NULL, subscription_id TEXT NOT NULL, plan_id TEXT NOT NULL,
    amount_usd REAL DEFAULT 0, currency TEXT DEFAULT 'USD', status TEXT DEFAULT 'paid', mode TEXT DEFAULT 'sandbox',
    stripe_event_id TEXT DEFAULT '', created_at TEXT NOT NULL
);
SQL;
            $this->pdo->exec($sql);
            $stmt = $this->pdo->prepare("INSERT OR REPLACE INTO schema_migrations(version, applied_at) VALUES(?, ?)");
            $stmt->execute(['v001_initial_saas_schema', date('c')]);
        }
        if (empty($applied['v002_integrations_usage_audit'])) {
            $stmt = $this->pdo->prepare("INSERT OR REPLACE INTO schema_migrations(version, applied_at) VALUES(?, ?)");
            $stmt->execute(['v002_integrations_usage_audit', date('c')]);
        }
        if (empty($applied['v003_commercial_admin'])) {
            $sql3 = <<<'SQL'
CREATE TABLE IF NOT EXISTS manual_payment_claims (
    id TEXT PRIMARY KEY, organization_id TEXT NOT NULL, user_id TEXT DEFAULT '',
    plan_id TEXT NOT NULL, billing_cycle TEXT DEFAULT 'monthly',
    amount_usd REAL NOT NULL DEFAULT 0, amount_pkr REAL DEFAULT 0,
    payment_method TEXT NOT NULL, reference_id TEXT NOT NULL, proof_note TEXT DEFAULT '',
    status TEXT DEFAULT 'pending', reviewed_by TEXT DEFAULT '', review_note TEXT DEFAULT '',
    reviewed_at TEXT DEFAULT '', created_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_mpc_org ON manual_payment_claims(organization_id);
CREATE TABLE IF NOT EXISTS financial_transactions (
    id TEXT PRIMARY KEY, organization_id TEXT NOT NULL, subscription_id TEXT DEFAULT '',
    invoice_id TEXT DEFAULT '', type TEXT NOT NULL, payment_method TEXT DEFAULT 'card',
    amount_usd REAL NOT NULL DEFAULT 0, currency TEXT DEFAULT 'USD',
    status TEXT NOT NULL, mode TEXT DEFAULT 'sandbox', reference TEXT DEFAULT '',
    created_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_ft_org ON financial_transactions(organization_id);
CREATE TABLE IF NOT EXISTS operating_expenses (
    id TEXT PRIMARY KEY, title TEXT NOT NULL, category TEXT NOT NULL,
    amount_usd REAL NOT NULL DEFAULT 0, month_key TEXT NOT NULL, notes TEXT DEFAULT '',
    created_by TEXT DEFAULT '', created_at TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS admin_notifications (
    id TEXT PRIMARY KEY, event_type TEXT NOT NULL, severity TEXT DEFAULT 'info',
    title TEXT NOT NULL, message TEXT NOT NULL, organization_id TEXT DEFAULT '',
    assistant_id TEXT DEFAULT '', target_module TEXT DEFAULT 'overview',
    is_read INTEGER DEFAULT 0, meta_json TEXT DEFAULT '{}', created_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_an_read ON admin_notifications(is_read);
CREATE TABLE IF NOT EXISTS support_tickets (
    id TEXT PRIMARY KEY, organization_id TEXT NOT NULL, user_email TEXT DEFAULT '',
    subject TEXT NOT NULL, message TEXT NOT NULL, priority TEXT DEFAULT 'normal',
    status TEXT DEFAULT 'open', admin_reply TEXT DEFAULT '',
    created_at TEXT NOT NULL, updated_at TEXT NOT NULL
);
SQL;
            $this->pdo->exec($sql3);
            $stmt = $this->pdo->prepare("INSERT OR REPLACE INTO schema_migrations(version, applied_at) VALUES(?, ?)");
            $stmt->execute(['v003_commercial_admin', date('c')]);
        }
        if (empty($applied['v004_platform_owner_control'])) {
            $ensureCol = function($tbl, $col, $defSql) {
                $exists = false;
                foreach ($this->pdo->query("PRAGMA table_info(\"{$tbl}\")") as $ci) {
                    if (strcasecmp((string)($ci['name'] ?? ''), $col) === 0) { $exists = true; break; }
                }
                if (!$exists) {
                    $this->pdo->exec("ALTER TABLE \"{$tbl}\" ADD COLUMN \"{$col}\" {$defSql}");
                }
            };
            $ensureCol('ai_organizations', 'phone', "TEXT DEFAULT ''");
            $ensureCol('ai_organizations', 'country', "TEXT DEFAULT ''");
            $ensureCol('ai_organizations', 'detected_industry', "TEXT DEFAULT ''");
            $ensureCol('ai_organizations', 'registration_source', "TEXT DEFAULT 'self_registered'");
            $ensureCol('ai_organizations', 'account_type', "TEXT DEFAULT 'trial'");
            $ensureCol('ai_organizations', 'daily_request_cap', "INTEGER DEFAULT 500");
            $ensureCol('ai_organizations', 'monthly_usd_cap', "REAL DEFAULT 25.0");

            $ensureCol('ai_users', 'username', "TEXT DEFAULT ''");
            $ensureCol('ai_users', 'email_verified', "INTEGER DEFAULT 0");
            $ensureCol('ai_users', 'must_change_password', "INTEGER DEFAULT 0");
            $ensureCol('ai_users', 'locked', "INTEGER DEFAULT 0");
            $ensureCol('ai_users', 'last_login_at', "TEXT DEFAULT ''");
            $ensureCol('ai_users', 'token_version', "INTEGER DEFAULT 1");

            $ensureCol('subscriptions', 'access_type', "TEXT DEFAULT 'free_trial'");
            $ensureCol('subscriptions', 'is_lifetime', "INTEGER DEFAULT 0");
            $ensureCol('subscriptions', 'is_complimentary', "INTEGER DEFAULT 0");
            $ensureCol('subscriptions', 'custom_monthly_price_usd', "REAL DEFAULT 0");
            $ensureCol('subscriptions', 'custom_annual_price_usd', "REAL DEFAULT 0");
            $ensureCol('subscriptions', 'currency', "TEXT DEFAULT 'USD'");
            $ensureCol('subscriptions', 'token_limit', "INTEGER DEFAULT 250000");
            $ensureCol('subscriptions', 'product_limit', "INTEGER DEFAULT 100");
            $ensureCol('subscriptions', 'team_limit', "INTEGER DEFAULT 1");
            $ensureCol('subscriptions', 'integrations_allowed', "INTEGER DEFAULT 0");
            $ensureCol('subscriptions', 'sync_frequency', "TEXT DEFAULT 'weekly'");
            $ensureCol('subscriptions', 'spend_cap_usd', "REAL DEFAULT 25.0");
            $ensureCol('subscriptions', 'daily_limit', "INTEGER DEFAULT 500");
            $ensureCol('subscriptions', 'allowed_domains_json', "TEXT DEFAULT '[]'");

            $sql4 = <<<'SQL'
CREATE TABLE IF NOT EXISTS saas_licenses (
    id TEXT PRIMARY KEY,
    license_code_hash TEXT UNIQUE NOT NULL,
    masked_code TEXT NOT NULL,
    organization_id TEXT DEFAULT '',
    user_id TEXT DEFAULT '',
    plan_id TEXT NOT NULL,
    access_type TEXT DEFAULT 'complimentary_lifetime',
    status TEXT DEFAULT 'active',
    is_lifetime INTEGER DEFAULT 0,
    activation_date TEXT DEFAULT '',
    expiry_date TEXT DEFAULT '',
    allowed_domains_json TEXT DEFAULT '[]',
    max_assistants INTEGER DEFAULT 5,
    monthly_messages INTEGER DEFAULT 15000,
    token_limit INTEGER DEFAULT 2000000,
    max_crawl_pages INTEGER DEFAULT 2000,
    kb_mb_limit INTEGER DEFAULT 250,
    spend_cap_usd REAL DEFAULT 25.0,
    entitlements_json TEXT DEFAULT '{}',
    assigned_by TEXT DEFAULT '',
    activated_at TEXT DEFAULT '',
    history_json TEXT DEFAULT '[]',
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_lic_org ON saas_licenses(organization_id);
CREATE TABLE IF NOT EXISTS saas_vouchers (
    id TEXT PRIMARY KEY,
    code TEXT UNIQUE NOT NULL,
    voucher_type TEXT NOT NULL,
    plan_id TEXT DEFAULT 'business',
    access_type TEXT DEFAULT 'complimentary_monthly',
    duration_days INTEGER DEFAULT 30,
    is_lifetime INTEGER DEFAULT 0,
    discount_percent REAL DEFAULT 0,
    discount_amount_usd REAL DEFAULT 0,
    max_redemptions INTEGER DEFAULT 1,
    redemption_count INTEGER DEFAULT 0,
    target_org_id TEXT DEFAULT '',
    allowed_domain TEXT DEFAULT '',
    expires_at TEXT DEFAULT '',
    entitlements_json TEXT DEFAULT '{}',
    status TEXT DEFAULT 'active',
    created_by TEXT DEFAULT '',
    created_at TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS voucher_redemptions (
    id TEXT PRIMARY KEY,
    voucher_id TEXT NOT NULL,
    organization_id TEXT NOT NULL,
    user_id TEXT DEFAULT '',
    code TEXT NOT NULL,
    redeemed_at TEXT NOT NULL
);
CREATE UNIQUE INDEX IF NOT EXISTS idx_vr_unique ON voucher_redemptions(voucher_id, organization_id);
CREATE TABLE IF NOT EXISTS account_invitations (
    id TEXT PRIMARY KEY,
    organization_id TEXT NOT NULL,
    user_id TEXT NOT NULL,
    token_hash TEXT UNIQUE NOT NULL,
    email TEXT NOT NULL,
    expires_at TEXT NOT NULL,
    used_at TEXT DEFAULT '',
    created_by TEXT DEFAULT '',
    created_at TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS sa_support_sessions (
    id TEXT PRIMARY KEY,
    admin_uid TEXT NOT NULL,
    admin_name TEXT NOT NULL,
    organization_id TEXT NOT NULL,
    reason TEXT DEFAULT '',
    read_only INTEGER DEFAULT 1,
    token_hash TEXT UNIQUE NOT NULL,
    expires_at TEXT NOT NULL,
    ended_at TEXT DEFAULT '',
    created_at TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS structured_products (
    id TEXT PRIMARY KEY,
    assistant_id TEXT NOT NULL,
    organization_id TEXT DEFAULT '',
    name TEXT NOT NULL,
    category TEXT DEFAULT '',
    price TEXT DEFAULT '',
    currency TEXT DEFAULT '',
    description TEXT DEFAULT '',
    specs_json TEXT DEFAULT '{}',
    source_url TEXT DEFAULT '',
    in_stock INTEGER DEFAULT 1,
    created_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_sprod_asst ON structured_products(assistant_id);
SQL;
            $this->pdo->exec($sql4);
            $stmt = $this->pdo->prepare("INSERT OR REPLACE INTO schema_migrations(version, applied_at) VALUES(?, ?)");
            $stmt->execute(['v004_platform_owner_control', date('c')]);
        }
        if (empty($applied['v005_install_render_diagnostics'])) {
            $ensureCol = function($tbl, $col, $defSql) {
                $exists = false;
                foreach ($this->pdo->query("PRAGMA table_info(\"{$tbl}\")") as $ci) {
                    if (strcasecmp((string)($ci['name'] ?? ''), $col) === 0) { $exists = true; break; }
                }
                if (!$exists) {
                    $this->pdo->exec("ALTER TABLE \"{$tbl}\" ADD COLUMN \"{$col}\" {$defSql}");
                }
            };
            $ensureCol('widget_installations', 'diagnostics_json', "TEXT DEFAULT '{}'");
            $ensureCol('widget_installations', 'ai_verified_at', "TEXT DEFAULT ''");
            $stmt = $this->pdo->prepare("INSERT OR REPLACE INTO schema_migrations(version, applied_at) VALUES(?, ?)");
            $stmt->execute(['v005_install_render_diagnostics', date('c')]);
        }
        if (empty($applied['v006_draft_theme_column'])) {
            $exists = false;
            foreach ($this->pdo->query('PRAGMA table_info("assistant_configurations")') as $ci) {
                if (strcasecmp((string)($ci['name'] ?? ''), 'draft_theme_json') === 0) { $exists = true; break; }
            }
            if (!$exists) {
                $this->pdo->exec('ALTER TABLE "assistant_configurations" ADD COLUMN "draft_theme_json" TEXT DEFAULT \'\'');
            }
            $stmt = $this->pdo->prepare("INSERT OR REPLACE INTO schema_migrations(version, applied_at) VALUES(?, ?)");
            $stmt->execute(['v006_draft_theme_column', date('c')]);
        }
        if (empty($applied['v007_domain_aliases_and_env_installs'])) {
            $ensureCol = function($tbl, $col, $defSql) {
                $exists = false;
                foreach ($this->pdo->query("PRAGMA table_info(\"{$tbl}\")") as $ci) {
                    if (strcasecmp((string)($ci['name'] ?? ''), $col) === 0) { $exists = true; break; }
                }
                if (!$exists) {
                    $this->pdo->exec("ALTER TABLE \"{$tbl}\" ADD COLUMN \"{$col}\" {$defSql}");
                }
            };
            $ensureCol('ai_assistants', 'domain_aliases_json', "TEXT DEFAULT '[]'");
            $ensureCol('widget_installations', 'environment', "TEXT DEFAULT 'live_storefront'");
            $ensureCol('widget_installations', 'is_live_storefront', "INTEGER DEFAULT 1");
            $ensureCol('widget_installations', 'last_verified_at', "TEXT DEFAULT ''");
            $stmt = $this->pdo->prepare("INSERT OR REPLACE INTO schema_migrations(version, applied_at) VALUES(?, ?)");
            $stmt->execute(['v007_domain_aliases_and_env_installs', date('c')]);
        }
        if (empty($applied['v008_cleanup_env_and_rogue_rows'])) {
            $this->pdo->exec("UPDATE widget_installations SET environment = 'shopify_theme_editor', is_live_storefront = 0, ping_status = 'hidden_viewport' WHERE diagnostics_json LIKE '%\"viewport\":{\"width\":0,\"height\":0}%' OR diagnostics_json LIKE '%\"shopifyDesignMode\":true%'");
            $this->pdo->exec("DELETE FROM widget_installations WHERE installed_domain IN ('rogue-unverified-shop.myshopify.com', 'rogue-unverified.myshopify.com')");
            $stmt = $this->pdo->prepare("INSERT OR REPLACE INTO schema_migrations(version, applied_at) VALUES(?, ?)");
            $stmt->execute(['v008_cleanup_env_and_rogue_rows', date('c')]);
        }
    }

    private function bootstrapJsonDb() {
        if (!file_exists($this->storePath)) {
            $init = ['schemaVersion' => 'v002_integrations_usage_audit'];
            foreach ($this->tables as $t) $init[$t] = [];
            dnWriteJsonFile($this->storePath, $init);
        }
    }

    private function readJsonDb() {
        $db = dnReadJsonFile($this->storePath, []);
        foreach ($this->tables as $t) {
            if (!isset($db[$t]) || !is_array($db[$t])) $db[$t] = [];
        }
        return $db;
    }

    private function writeJsonDb($db) {
        return dnWriteJsonFile($this->storePath, $db);
    }

    public function insert($table, $row) {
        if ($this->driver === 'sqlite') {
            $cols = array_keys($row);
            $place = implode(',', array_fill(0, count($cols), '?'));
            $colSql = implode(',', array_map(fn($c) => '"' . preg_replace('/[^a-zA-Z0-9_]/', '', $c) . '"', $cols));
            $stmt = $this->pdo->prepare("INSERT INTO \"{$table}\" ({$colSql}) VALUES ({$place})");
            $stmt->execute(array_values($row));
            return $row;
        }
        $db = $this->readJsonDb();
        $db[$table][] = $row;
        $this->writeJsonDb($db);
        return $row;
    }

    public function upsert($table, $keyCol, $row) {
        if ($this->driver === 'sqlite') {
            $cols = array_keys($row);
            $place = implode(',', array_fill(0, count($cols), '?'));
            $colSql = implode(',', array_map(fn($c) => '"' . preg_replace('/[^a-zA-Z0-9_]/', '', $c) . '"', $cols));
            $updates = implode(',', array_map(fn($c) => "\"{$c}\"=excluded.\"{$c}\"", $cols));
            $stmt = $this->pdo->prepare("INSERT INTO \"{$table}\" ({$colSql}) VALUES ({$place}) ON CONFLICT(\"{$keyCol}\") DO UPDATE SET {$updates}");
            $stmt->execute(array_values($row));
            return $row;
        }
        $db = $this->readJsonDb();
        $found = false;
        foreach ($db[$table] as $i => $existing) {
            if (($existing[$keyCol] ?? null) === ($row[$keyCol] ?? '__never__')) {
                $db[$table][$i] = array_merge($existing, $row);
                $found = true;
                break;
            }
        }
        if (!$found) $db[$table][] = $row;
        $this->writeJsonDb($db);
        return $row;
    }

    public function updateWhere($table, $where, $fields) {
        if ($this->driver === 'sqlite') {
            $setParts = []; $vals = [];
            foreach ($fields as $k => $v) {
                $setParts[] = '"' . preg_replace('/[^a-zA-Z0-9_]/', '', $k) . '" = ?';
                $vals[] = $v;
            }
            $wParts = [];
            foreach ($where as $k => $v) {
                $wParts[] = '"' . preg_replace('/[^a-zA-Z0-9_]/', '', $k) . '" = ?';
                $vals[] = $v;
            }
            $stmt = $this->pdo->prepare("UPDATE \"{$table}\" SET " . implode(', ', $setParts) . " WHERE " . implode(' AND ', $wParts));
            $stmt->execute($vals);
            return $stmt->rowCount();
        }
        $db = $this->readJsonDb();
        $cnt = 0;
        foreach ($db[$table] as $i => $r) {
            $match = true;
            foreach ($where as $wk => $wv) {
                if (($r[$wk] ?? null) != $wv) { $match = false; break; }
            }
            if ($match) {
                $db[$table][$i] = array_merge($r, $fields);
                $cnt++;
            }
        }
        if ($cnt > 0) $this->writeJsonDb($db);
        return $cnt;
    }

    public function deleteWhere($table, $where) {
        if ($this->driver === 'sqlite') {
            $wParts = []; $vals = [];
            foreach ($where as $k => $v) {
                $wParts[] = '"' . preg_replace('/[^a-zA-Z0-9_]/', '', $k) . '" = ?';
                $vals[] = $v;
            }
            $stmt = $this->pdo->prepare("DELETE FROM \"{$table}\" WHERE " . implode(' AND ', $wParts));
            $stmt->execute($vals);
            return $stmt->rowCount();
        }
        $db = $this->readJsonDb();
        $before = count($db[$table]);
        $db[$table] = array_values(array_filter($db[$table], function($r) use ($where) {
            foreach ($where as $wk => $wv) {
                if (($r[$wk] ?? null) != $wv) return true;
            }
            return false;
        }));
        $removed = $before - count($db[$table]);
        if ($removed > 0) $this->writeJsonDb($db);
        return $removed;
    }

    public function findAll($table, $where = [], $orderBy = '', $limit = 500) {
        if ($this->driver === 'sqlite') {
            $sql = "SELECT * FROM \"{$table}\"";
            $vals = [];
            if (!empty($where)) {
                $wParts = [];
                foreach ($where as $k => $v) {
                    $wParts[] = '"' . preg_replace('/[^a-zA-Z0-9_]/', '', $k) . '" = ?';
                    $vals[] = $v;
                }
                $sql .= ' WHERE ' . implode(' AND ', $wParts);
            }
            if ($orderBy !== '') {
                $cleanOrder = preg_replace('/[^a-zA-Z0-9_ ,]/', '', $orderBy);
                $sql .= ' ORDER BY ' . $cleanOrder;
            }
            $sql .= ' LIMIT ' . max(1, intval($limit));
            $stmt = $this->pdo->prepare($sql);
            $stmt->execute($vals);
            return $stmt->fetchAll();
        }
        $db = $this->readJsonDb();
        $rows = array_values(array_filter($db[$table], function($r) use ($where) {
            foreach ($where as $wk => $wv) {
                if (($r[$wk] ?? null) != $wv) return false;
            }
            return true;
        }));
        if ($orderBy !== '') {
            $parts = preg_split('/\s+/', trim($orderBy));
            $col = $parts[0] ?? '';
            $desc = strtoupper($parts[1] ?? 'ASC') === 'DESC';
            usort($rows, function($a, $b) use ($col, $desc) {
                $va = $a[$col] ?? '';
                $vb = $b[$col] ?? '';
                $cmp = $va <=> $vb;
                return $desc ? -$cmp : $cmp;
            });
        }
        return array_slice($rows, 0, max(1, intval($limit)));
    }

    public function findOne($table, $where) {
        $rows = $this->findAll($table, $where, '', 1);
        return $rows[0] ?? null;
    }

    public function loadSaasSettings() {
        $file = $this->saasDir . '/saas_settings.json';
        $def = [
            'plans' => novaSaasDefaultPlans(),
            'globalKillSwitch' => false,
            'jsWorkerUrl' => trim((string)(getenv('NOVA_JS_WORKER_URL') ?: '')),
            'jsWorkerSecret' => trim((string)(getenv('NOVA_JS_WORKER_SECRET') ?: '')),
            'stripeWebhookSecret' => trim((string)(getenv('STRIPE_WEBHOOK_SECRET') ?: '')),
            'maxMonthlyPlatformUsdCap' => floatval(getenv('NOVA_SAAS_MAX_USD_CAP') ?: 250.0),
            'updatedAt' => date('c')
        ];
        $cur = dnReadJsonFile($file, []);
        return array_merge($def, is_array($cur) ? $cur : []);
    }

    public function saveSaasSettings($incoming) {
        $cur = $this->loadSaasSettings();
        $next = array_merge($cur, is_array($incoming) ? $incoming : []);
        $next['updatedAt'] = date('c');
        dnWriteJsonFile($this->saasDir . '/saas_settings.json', $next);
        return $next;
    }

    public function getOrgUsageDay($orgId, $dayPrefix = '') {
        if ($dayPrefix === '') $dayPrefix = date('Y-m-d');
        $events = $this->findAll('usage_events', ['organization_id' => $orgId], 'created_at DESC', 1500);
        $msgs = 0;
        foreach ($events as $e) {
            if (substr((string)($e['created_at'] ?? ''), 0, 10) === $dayPrefix) {
                $msgs += intval($e['messages_delta'] ?? 0);
            }
        }
        return $msgs;
    }

    public function getOrgUsageMonth($orgId, $monthKey = '') {
        if ($monthKey === '') $monthKey = date('Y-m');
        $events = $this->findAll('usage_events', ['organization_id' => $orgId, 'month_key' => $monthKey], '', 5000);
        $msgs = 0; $tokIn = 0; $tokOut = 0; $cost = 0.0;
        foreach ($events as $e) {
            $msgs += intval($e['messages_delta'] ?? 0);
            $tokIn += intval($e['tokens_in'] ?? 0);
            $tokOut += intval($e['tokens_out'] ?? 0);
            $cost += floatval($e['cost_usd'] ?? 0);
        }
        return ['month' => $monthKey, 'messages' => $msgs, 'tokensIn' => $tokIn, 'tokensOut' => $tokOut, 'costUsd' => round($cost, 6)];
    }

    public function recordUsageEvent($orgId, $assistantId, $eventType, $msgsDelta, $tokIn, $tokOut, $latencyMs) {
        $cost = ($tokIn * 0.0000001) + ($tokOut * 0.0000004);
        return $this->insert('usage_events', [
            'id' => 'ue_' . bin2hex(random_bytes(6)),
            'organization_id' => $orgId,
            'assistant_id' => $assistantId,
            'month_key' => date('Y-m'),
            'event_type' => $eventType,
            'messages_delta' => intval($msgsDelta),
            'tokens_in' => intval($tokIn),
            'tokens_out' => intval($tokOut),
            'cost_usd' => round($cost, 6),
            'latency_ms' => intval($latencyMs),
            'created_at' => date('c')
        ]);
    }

    public function logAudit($orgId, $assistantId, $actorId, $eventType, $target, $status, $detail = []) {
        $ip = $_SERVER['HTTP_X_FORWARDED_FOR'] ?? ($_SERVER['REMOTE_ADDR'] ?? '0.0.0.0');
        return $this->insert('action_audit_logs', [
            'id' => 'aud_' . bin2hex(random_bytes(6)),
            'organization_id' => (string)$orgId,
            'assistant_id' => (string)$assistantId,
            'actor_id' => (string)$actorId,
            'event_type' => (string)$eventType,
            'target' => (string)$target,
            'status' => (string)$status,
            'detail_json' => json_encode($detail, JSON_UNESCAPED_UNICODE),
            'ip' => substr((string)$ip, 0, 64),
            'created_at' => date('c')
        ]);
    }

    public function exportOrganizationData($orgId) {
        return [
            'exportedAt' => date('c'),
            'organization' => $this->findOne('ai_organizations', ['id' => $orgId]),
            'assistants' => $this->findAll('ai_assistants', ['organization_id' => $orgId]),
            'verifiedDomains' => $this->findAll('verified_domains', ['organization_id' => $orgId]),
            'leads' => $this->findAll('leads', ['organization_id' => $orgId], 'created_at DESC', 5000),
            'conversations' => $this->findAll('conversations', ['organization_id' => $orgId], 'updated_at DESC', 2000),
            'subscription' => $this->findOne('subscriptions', ['organization_id' => $orgId]),
            'invoices' => $this->findAll('billing_invoices', ['organization_id' => $orgId], 'created_at DESC', 200)
        ];
    }

    public function purgeOrganizationData($orgId) {
        $assistants = $this->findAll('ai_assistants', ['organization_id' => $orgId]);
        foreach ($assistants as $a) {
            $aid = $a['id'];
            $this->deleteWhere('assistant_configurations', ['assistant_id' => $aid]);
            $this->deleteWhere('website_sources', ['assistant_id' => $aid]);
            $this->deleteWhere('crawl_jobs', ['assistant_id' => $aid]);
            $this->deleteWhere('knowledge_documents', ['assistant_id' => $aid]);
            $this->deleteWhere('knowledge_chunks', ['assistant_id' => $aid]);
            $this->deleteWhere('widget_installations', ['assistant_id' => $aid]);
            $this->deleteWhere('messages', ['assistant_id' => $aid]);
            $this->deleteWhere('structured_products', ['assistant_id' => $aid]);
        }
        foreach (['verified_domains', 'conversations', 'leads', 'usage_events', 'integration_connections', 'billing_invoices', 'manual_payment_claims', 'financial_transactions', 'support_tickets', 'admin_notifications', 'team_members', 'saas_licenses', 'voucher_redemptions', 'account_invitations', 'sa_support_sessions', 'structured_products', 'subscriptions', 'ai_assistants', 'ai_users', 'ai_organizations'] as $tbl) {
            $col = ($tbl === 'ai_organizations') ? 'id' : 'organization_id';
            $this->deleteWhere($tbl, [$col => $orgId]);
        }
        return true;
    }

    public function pushAdminNotification($eventType, $title, $message, $orgId = '', $assistantId = '', $targetModule = 'overview', $severity = 'info', $meta = []) {
        return $this->insert('admin_notifications', [
            'id' => 'notif_' . bin2hex(random_bytes(6)),
            'event_type' => substr((string)$eventType, 0, 60),
            'severity' => substr((string)$severity, 0, 20),
            'title' => substr((string)$title, 0, 140),
            'message' => substr((string)$message, 0, 500),
            'organization_id' => (string)$orgId,
            'assistant_id' => (string)$assistantId,
            'target_module' => substr((string)$targetModule, 0, 40),
            'is_read' => 0,
            'meta_json' => json_encode($meta, JSON_UNESCAPED_UNICODE),
            'created_at' => date('c')
        ]);
    }

    public function computeCommercialMetrics($filters = []) {
        $from = trim((string)($filters['from'] ?? ''));
        $to = trim((string)($filters['to'] ?? ''));
        $inRange = function($iso) use ($from, $to) {
            $d = substr((string)$iso, 0, 10);
            if ($from !== '' && $d !== '' && $d < $from) return false;
            if ($to !== '' && $d !== '' && $d > $to) return false;
            return true;
        };

        $orgs = $this->findAll('ai_organizations', [], 'created_at DESC', 2000);
        $subs = $this->findAll('subscriptions', [], 'updated_at DESC', 2000);
        $assts = $this->findAll('ai_assistants', [], 'created_at DESC', 3000);
        $installs = $this->findAll('widget_installations', [], 'last_ping_at DESC', 3000);
        $invoices = $this->findAll('billing_invoices', [], 'created_at DESC', 3000);
        $claims = $this->findAll('manual_payment_claims', [], 'created_at DESC', 2000);
        $txns = $this->findAll('financial_transactions', [], 'created_at DESC', 3000);
        $events = $this->findAll('usage_events', [], 'created_at DESC', 5000);
        $expenses = $this->findAll('operating_expenses', [], 'created_at DESC', 1000);
        $notifs = $this->findAll('admin_notifications', [], 'created_at DESC', 500);
        $licenses = $this->findAll('saas_licenses', [], 'created_at DESC', 2000);
        $vouchers = $this->findAll('saas_vouchers', [], 'created_at DESC', 1000);
        $plans = $this->loadSaasSettings()['plans'];

        $today = date('Y-m-d');
        $monthPrefix = date('Y-m');
        $nowIso = date('c');

        $newCustomersToday = 0;
        $orgsInRange = 0;
        $manualCreatedCustomers = 0;
        foreach ($orgs as $o) {
            if (substr((string)($o['created_at'] ?? ''), 0, 10) === $today) $newCustomersToday++;
            if ($inRange($o['created_at'] ?? '')) $orgsInRange++;
            if (($o['registration_source'] ?? '') === 'manual_super_admin') $manualCreatedCustomers++;
        }

        $activePaid = 0;
        $activeSandboxPaid = 0;
        $freeTrials = 0;
        $complimentaryCustomers = 0;
        $complimentaryLifetimeCustomers = 0;
        $partnerCustomers = 0;
        $demoCustomers = 0;
        $expiredSubs = 0;
        $cancelledSubs = 0;
        $mrrUsd = 0.0;
        $compOrgIds = [];

        foreach ($subs as $s) {
            $st = strtolower((string)($s['status'] ?? 'trialing'));
            $pid = strtolower((string)($s['plan_id'] ?? 'trial'));
            $mode = strtolower((string)($s['mode'] ?? 'sandbox'));
            $accType = strtolower((string)($s['access_type'] ?? ''));
            $isLifetime = !empty($s['is_lifetime']) || $accType === 'complimentary_lifetime';
            $isComp = !empty($s['is_complimentary']) || strpos($accType, 'complimentary') !== false || in_array($mode, ['complimentary', 'free', 'demo', 'internal', 'voucher'], true);
            $end = (string)($s['current_period_end'] ?? '');
            $isExpiredByDate = (!$isLifetime && $end !== '' && $end < $nowIso && $st !== 'canceled');
            if ($st === 'canceled' || $st === 'cancelled') {
                $cancelledSubs++;
            } elseif ($st === 'expired' || $isExpiredByDate) {
                $expiredSubs++;
            } elseif ($accType === 'partner') {
                $partnerCustomers++;
                if ($isComp) $compOrgIds[$s['organization_id']] = true;
            } elseif ($accType === 'demo') {
                $demoCustomers++;
                $compOrgIds[$s['organization_id']] = true;
            } elseif ($isComp) {
                $complimentaryCustomers++;
                if ($isLifetime) $complimentaryLifetimeCustomers++;
                $compOrgIds[$s['organization_id']] = true;
            } elseif ($pid === 'trial' || $st === 'trialing') {
                $freeTrials++;
                $compOrgIds[$s['organization_id']] = true;
            } elseif ($st === 'active') {
                if ($mode === 'sandbox') {
                    $activeSandboxPaid++;
                } else {
                    $activePaid++;
                    $pl = $plans[$pid] ?? null;
                    $cyc = strtolower((string)($s['billing_cycle'] ?? 'monthly'));
                    $customMonthly = floatval($s['custom_monthly_price_usd'] ?? 0);
                    $customAnnual = floatval($s['custom_annual_price_usd'] ?? 0);
                    if ($customMonthly > 0 || $customAnnual > 0) {
                        $mrrUsd += ($cyc === 'annual' && $customAnnual > 0) ? ($customAnnual / 12.0) : $customMonthly;
                    } elseif ($pl) {
                        $mrrUsd += ($cyc === 'annual')
                            ? (floatval($pl['annualPriceUsd'] ?? ($pl['priceUsd'] * 12)) / 12.0)
                            : floatval($pl['priceUsd'] ?? 0);
                    }
                }
            }
        }

        $activeAssistants = 0;
        foreach ($assts as $a) {
            if (strtolower((string)($a['status'] ?? 'sandbox')) === 'active') $activeAssistants++;
        }
        $verifiedInstalls = 0;
        $verifiedAsstSet = [];
        $installedDomainSet = [];
        foreach ($installs as $i) {
            if (strtolower((string)($i['ping_status'] ?? '')) === 'verified') {
                $aidKey = (string)($i['assistant_id'] ?? '');
                if ($aidKey !== '' && !isset($verifiedAsstSet[$aidKey])) {
                    $verifiedAsstSet[$aidKey] = true;
                    $verifiedInstalls++;
                }
                $dom = strtolower(trim((string)($i['installed_domain'] ?? '')));
                if ($dom !== '') $installedDomainSet[$dom] = true;
            }
        }

        $todaysPurchases = 0;
        $monthlyPurchases = 0;
        $todaysSandboxPurchases = 0;
        $collectedRev = 0.0;
        $sandboxVol = 0.0;
        $refundsUsd = 0.0;
        $refundsCount = 0;
        $dailyMap = [];

        foreach ($invoices as $inv) {
            if (!$inRange($inv['created_at'] ?? '')) continue;
            $st = strtolower((string)($inv['status'] ?? ''));
            $mode = strtolower((string)($inv['mode'] ?? 'sandbox'));
            $amt = floatval($inv['amount_usd'] ?? 0);
            $day = substr((string)($inv['created_at'] ?? ''), 0, 10);
            if ($day !== '' && !isset($dailyMap[$day])) {
                $dailyMap[$day] = ['date' => $day, 'revenueUsd' => 0.0, 'sandboxUsd' => 0.0, 'costUsd' => 0.0];
            }
            if ($st === 'refunded') {
                $refundsCount++;
                if ($mode !== 'sandbox') $refundsUsd += $amt;
                continue;
            }
            if ($st !== 'paid') continue;
            if ($mode === 'sandbox') {
                $sandboxVol += $amt;
                if ($day === $today) $todaysSandboxPurchases++;
                if ($day !== '') $dailyMap[$day]['sandboxUsd'] += $amt;
            } else {
                // Strictly real collected revenue (live gateway or admin-verified manual payment)
                $collectedRev += $amt;
                if ($day === $today) $todaysPurchases++;
                if (substr($day, 0, 7) === $monthPrefix) $monthlyPurchases++;
                if ($day !== '') $dailyMap[$day]['revenueUsd'] += $amt;
            }
        }

        // Also include explicit refunded rows in financial_transactions not duplicated on invoices
        foreach ($txns as $tx) {
            if (!$inRange($tx['created_at'] ?? '')) continue;
            if (strtolower((string)($tx['type'] ?? '')) === 'refund' && strtolower((string)($tx['mode'] ?? '')) !== 'sandbox' && empty($tx['invoice_id'])) {
                $refundsCount++;
                $refundsUsd += floatval($tx['amount_usd'] ?? 0);
            }
        }

        $pendingUsd = 0.0;
        $pendingCount = 0;
        foreach ($claims as $cl) {
            if (strtolower((string)($cl['status'] ?? 'pending')) === 'pending') {
                $pendingCount++;
                $pendingUsd += floatval($cl['amount_usd'] ?? 0);
            }
        }

        $aiCostUsd = 0.0;
        $totalMessages = 0;
        $compCostUsd = 0.0;
        $compMessages = 0;
        $compTokIn = 0;
        $compTokOut = 0;
        foreach ($events as $e) {
            if (!$inRange($e['created_at'] ?? '')) continue;
            $c = floatval($e['cost_usd'] ?? 0);
            $mDelta = intval($e['messages_delta'] ?? 0);
            $aiCostUsd += $c;
            $totalMessages += $mDelta;
            if (!empty($compOrgIds[$e['organization_id'] ?? ''])) {
                $compCostUsd += $c;
                $compMessages += $mDelta;
                $compTokIn += intval($e['tokens_in'] ?? 0);
                $compTokOut += intval($e['tokens_out'] ?? 0);
            }
            $day = substr((string)($e['created_at'] ?? ''), 0, 10);
            if ($day !== '') {
                if (!isset($dailyMap[$day])) $dailyMap[$day] = ['date' => $day, 'revenueUsd' => 0.0, 'sandboxUsd' => 0.0, 'costUsd' => 0.0];
                $dailyMap[$day]['costUsd'] += $c;
            }
        }

        $activeLicenses = 0;
        $expiredLicenses = 0;
        foreach ($licenses as $lic) {
            $lst = strtolower((string)($lic['status'] ?? 'active'));
            $lexp = (string)($lic['expiry_date'] ?? '');
            if ($lst === 'active' && (empty($lic['is_lifetime']) && $lexp !== '' && $lexp < $nowIso)) {
                $expiredLicenses++;
            } elseif ($lst === 'expired') {
                $expiredLicenses++;
            } elseif ($lst === 'active') {
                $activeLicenses++;
            }
        }
        $activeVouchers = 0;
        foreach ($vouchers as $vc) {
            if (strtolower((string)($vc['status'] ?? '')) === 'active') $activeVouchers++;
        }

        $opExpUsd = 0.0;
        foreach ($expenses as $ex) {
            if ($from !== '' && substr((string)($ex['created_at'] ?? ''), 0, 10) < $from) continue;
            if ($to !== '' && substr((string)($ex['created_at'] ?? ''), 0, 10) > $to) continue;
            $opExpUsd += floatval($ex['amount_usd'] ?? 0);
        }

        ksort($dailyMap);
        $unreadNotifs = 0;
        foreach ($notifs as $nf) {
            if (intval($nf['is_read'] ?? 0) === 0) $unreadNotifs++;
        }

        $mrrRounded = round($mrrUsd, 2);
        $grossContribution = round($collectedRev - $refundsUsd - $aiCostUsd - $opExpUsd, 2);

        return [
            'totalCustomers' => count($orgs),
            'filteredCustomers' => $orgsInRange,
            'newCustomersToday' => $newCustomersToday,
            'activePaidCustomers' => $activePaid,
            'activeSandboxPaidCustomers' => $activeSandboxPaid,
            'complimentaryCustomers' => $complimentaryCustomers,
            'complimentaryLifetimeCustomers' => $complimentaryLifetimeCustomers,
            'partnerCustomers' => $partnerCustomers,
            'demoCustomers' => $demoCustomers,
            'manualCreatedCustomers' => $manualCreatedCustomers,
            'freeTrialCustomers' => $freeTrials,
            'expiredSubscriptions' => $expiredSubs,
            'cancelledSubscriptions' => $cancelledSubs,
            'activeLicensesCount' => $activeLicenses,
            'expiredLicensesCount' => $expiredLicenses,
            'activeVouchersCount' => $activeVouchers,
            'complimentaryUsage' => [
                'orgsCount' => count($compOrgIds),
                'messages' => $compMessages,
                'tokensIn' => $compTokIn,
                'tokensOut' => $compTokOut,
                'aiCostUsd' => round($compCostUsd, 5)
            ],
            'activeAssistants' => $activeAssistants,
            'totalAssistants' => count($assts),
            'verifiedInstallations' => $verifiedInstalls,
            'verifiedDomainsCount' => count($installedDomainSet) ?: $verifiedInstalls,
            'todaysPurchases' => $todaysPurchases,
            'todaysSandboxPurchases' => $todaysSandboxPurchases,
            'monthlyPurchases' => $monthlyPurchases,
            'collectedRevenueUsd' => round($collectedRev, 2),
            'sandboxVolumeUsd' => round($sandboxVol, 2),
            'mrrUsd' => $mrrRounded,
            'arrUsd' => round($mrrRounded * 12, 2),
            'pendingPaymentsCount' => $pendingCount,
            'pendingPaymentsUsd' => round($pendingUsd, 2),
            'refundsCount' => $refundsCount,
            'refundsUsd' => round($refundsUsd, 2),
            'aiProviderCostUsd' => round($aiCostUsd, 5),
            'totalMessages' => $totalMessages,
            'recordedOperatingExpensesUsd' => round($opExpUsd, 2),
            'grossContributionUsd' => $grossContribution,
            'unreadNotifications' => $unreadNotifs,
            'chartSeries' => array_slice(array_values($dailyMap), -30)
        ];
    }
}
