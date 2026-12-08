-- ==============================================================================
-- Migration 001: NOVA AI Centralized Intelligence, RAG & Audit Schema
-- Compatible with MySQL 8.0+ / MariaDB 10.6+ (and portable to PostgreSQL)
-- Keeps public knowledge strictly isolated from multi-tenant portal memory/logs.
-- ==============================================================================

CREATE TABLE IF NOT EXISTS nova_settings (
  id TINYINT UNSIGNED PRIMARY KEY DEFAULT 1,
  assistant_name VARCHAR(64) NOT NULL DEFAULT 'NOVA AI',
  tagline VARCHAR(128) NOT NULL DEFAULT 'Your Intelligent Digital Growth Partner',
  personality_preset VARCHAR(32) NOT NULL DEFAULT 'consultative',
  provider VARCHAR(32) NOT NULL DEFAULT 'gemini',
  fallback_provider VARCHAR(32) NOT NULL DEFAULT 'openrouter',
  routine_model VARCHAR(96) NOT NULL DEFAULT 'gemini-2.5-flash',
  complex_model VARCHAR(96) NOT NULL DEFAULT 'gemini-2.5-pro',
  embedding_model VARCHAR(96) NOT NULL DEFAULT 'text-embedding-004',
  system_instructions TEXT NULL,
  welcome_en TEXT NOT NULL,
  welcome_ur TEXT NOT NULL,
  welcome_roman TEXT NOT NULL,
  rate_limit_per_min INT NOT NULL DEFAULT 24,
  max_tokens_per_response INT NOT NULL DEFAULT 1400,
  monthly_token_cap BIGINT NOT NULL DEFAULT 5000000,
  voice_enabled TINYINT(1) NOT NULL DEFAULT 1,
  reduced_motion_default TINYINT(1) NOT NULL DEFAULT 0,
  portal_config_json JSON NOT NULL,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS nova_knowledge_docs (
  id VARCHAR(64) PRIMARY KEY,
  scope ENUM('public', 'tenant', 'portal_manual') NOT NULL DEFAULT 'public',
  tenant_id VARCHAR(64) NULL,
  portal_vertical VARCHAR(32) NULL,
  source_url VARCHAR(255) NOT NULL,
  title VARCHAR(255) NOT NULL,
  category VARCHAR(64) NOT NULL,
  content_hash CHAR(64) NOT NULL,
  version INT UNSIGNED NOT NULL DEFAULT 1,
  status ENUM('indexed', 'draft', 'archived') NOT NULL DEFAULT 'indexed',
  raw_text MEDIUMTEXT NOT NULL,
  metadata_json JSON NULL,
  indexed_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_nova_docs_scope_tenant (scope, tenant_id),
  INDEX idx_nova_docs_category (category)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS nova_knowledge_chunks (
  id VARCHAR(80) PRIMARY KEY,
  doc_id VARCHAR(64) NOT NULL,
  scope ENUM('public', 'tenant', 'portal_manual') NOT NULL DEFAULT 'public',
  tenant_id VARCHAR(64) NULL,
  chunk_index INT UNSIGNED NOT NULL DEFAULT 0,
  chunk_text TEXT NOT NULL,
  keywords_text TEXT NULL,
  embedding_json JSON NULL,
  token_estimate INT UNSIGNED NOT NULL DEFAULT 0,
  FOREIGN KEY (doc_id) REFERENCES nova_knowledge_docs(id) ON DELETE CASCADE,
  INDEX idx_nova_chunks_scope (scope, tenant_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS nova_conversations (
  id VARCHAR(64) PRIMARY KEY,
  session_key VARCHAR(128) NOT NULL,
  scope ENUM('public', 'portal') NOT NULL DEFAULT 'public',
  tenant_id VARCHAR(64) NULL,
  user_id VARCHAR(64) NULL,
  user_role VARCHAR(32) NOT NULL DEFAULT 'GUEST',
  portal_vertical VARCHAR(32) NOT NULL DEFAULT 'PUBLIC_WEB',
  current_page VARCHAR(255) NOT NULL DEFAULT '/',
  detected_language VARCHAR(24) NOT NULL DEFAULT 'en',
  preferred_language VARCHAR(24) NULL,
  status ENUM('active', 'escalated', 'resolved', 'archived') NOT NULL DEFAULT 'active',
  memory_summary TEXT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_nova_conv_tenant_user (tenant_id, user_id),
  INDEX idx_nova_conv_status (status, updated_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS nova_messages (
  id VARCHAR(64) PRIMARY KEY,
  conversation_id VARCHAR(64) NOT NULL,
  role ENUM('user', 'assistant', 'tool', 'system') NOT NULL,
  content MEDIUMTEXT NOT NULL,
  language VARCHAR(24) NOT NULL DEFAULT 'en',
  provider VARCHAR(32) NULL,
  model VARCHAR(64) NULL,
  tokens_in INT UNSIGNED NOT NULL DEFAULT 0,
  tokens_out INT UNSIGNED NOT NULL DEFAULT 0,
  estimated_cost_usd DECIMAL(10, 6) NOT NULL DEFAULT 0.000000,
  latency_ms INT UNSIGNED NOT NULL DEFAULT 0,
  sources_json JSON NULL,
  actions_json JSON NULL,
  feedback ENUM('none', 'up', 'down') NOT NULL DEFAULT 'none',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (conversation_id) REFERENCES nova_conversations(id) ON DELETE CASCADE,
  INDEX idx_nova_msg_conv (conversation_id, created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS nova_audit_logs (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  event_type VARCHAR(48) NOT NULL,
  severity ENUM('info', 'warning', 'critical') NOT NULL DEFAULT 'info',
  tenant_id VARCHAR(64) NULL,
  user_id VARCHAR(64) NULL,
  user_role VARCHAR(32) NOT NULL DEFAULT 'GUEST',
  ip_hash CHAR(64) NULL,
  source_page VARCHAR(255) NULL,
  detail TEXT NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_nova_audit_type_time (event_type, created_at),
  INDEX idx_nova_audit_tenant (tenant_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
