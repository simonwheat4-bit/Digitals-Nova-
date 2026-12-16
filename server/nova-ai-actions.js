import crypto from 'crypto';
import fs from 'fs';
import path from 'path';

/**
 * ============================================================================
 * NOVA AI — Dynamic Universal Capability Catalog & Semantic Action Engine
 * Capability-driven architecture: extend NOVA_ACTION_REGISTRY once and NOVA AI
 * automatically learns semantic purpose, parameters, RBAC, dependencies,
 * verification rules, and failure recovery without hardcoded phrase lists.
 * ============================================================================
 */
export const NOVA_ACTION_REGISTRY = Object.freeze({
  'nav.open_admin_panel': {
    id: 'nav.open_admin_panel',
    title: 'Open Store / Clinic Admin Panel',
    category: 'navigation',
    semanticPurpose: 'Navigate authenticated Owner/Admin into Store, Restaurant, Pharmacy, or Clinic Admin Panel (defaults to Admin Overview & Reports, NEVER lands on STOCK_ENTRY).',
    description: 'Open Store/Clinic/Restaurant Admin workspace (optional section: APPROVALS_AND_REPORTS, INVENTORY, TREATMENT_CATALOG, STAFF, SUBSCRIPTION, AUDIT_SMS).',
    supportedVerticals: ['RESTAURANT', 'CLINIC_HMS', 'PHARMACY', 'RETAIL_MART', 'SUPER_ADMIN'],
    supportedModules: ['ANY_PORTAL'],
    requiredPermissions: ['CLINIC_ADMIN', 'STORE_ADMIN', 'SUPER_ADMIN'],
    requiredSubscriptionFeatures: [],
    parametersSchema: { section: 'string' },
    requiredState: 'Authenticated Owner/Admin portal session',
    expectedResult: 'Interface switches to CLINIC_ADMIN and mounts selected Admin section (default APPROVALS_AND_REPORTS)',
    dependencies: [],
    riskLevel: 'low',
    confirmationRequired: false,
    requiresServerAuth: true,
    verificationMethod: 'admin_role_and_section_match',
    failureRecovery: 'Re-verify Admin permission flag and retry role transition if bridge was still mounting',
    auditType: 'ACTION_NAVIGATE_ADMIN_PANEL',
    idempotent: true
  },
  'nav.open_pos_counter': {
    id: 'nav.open_pos_counter',
    title: 'Open POS Counter',
    category: 'navigation',
    semanticPurpose: 'Navigate workspace to active Cashier / POS Counter billing screen.',
    description: 'Switch workspace directly to Cashier / POS Counter billing screen.',
    supportedVerticals: ['RESTAURANT', 'CLINIC_HMS', 'PHARMACY', 'RETAIL_MART', 'SUPER_ADMIN'],
    supportedModules: ['ANY_PORTAL'],
    requiredPermissions: ['STAFF', 'CLINIC_ADMIN', 'STORE_ADMIN', 'SUPER_ADMIN', 'PORTAL_GUEST'],
    requiredSubscriptionFeatures: ['pos'],
    parametersSchema: {},
    requiredState: 'POS module enabled',
    expectedResult: 'Interface switches to STAFF view with POS sub-tab active',
    dependencies: [],
    riskLevel: 'low',
    confirmationRequired: false,
    requiresServerAuth: false,
    verificationMethod: 'state_route_match',
    failureRecovery: 'Verify POS module flag and retry navigation',
    auditType: 'ACTION_NAVIGATE',
    idempotent: true
  },
  'nav.open_recent_sales': {
    id: 'nav.open_recent_sales',
    title: 'Open Completed Bills / Recent Sales',
    category: 'navigation',
    semanticPurpose: 'View completed POS invoices and order receipts list.',
    description: 'Open Completed POS Invoices / Recent Sales tab inside POS.',
    supportedVerticals: ['RESTAURANT', 'CLINIC_HMS', 'PHARMACY', 'RETAIL_MART', 'SUPER_ADMIN'],
    supportedModules: ['ANY_PORTAL'],
    requiredPermissions: ['STAFF', 'CLINIC_ADMIN', 'STORE_ADMIN', 'SUPER_ADMIN', 'PORTAL_GUEST'],
    requiredSubscriptionFeatures: ['pos'],
    parametersSchema: {},
    requiredState: 'POS enabled',
    expectedResult: 'POS Counter mounts RECENT_SALES tab',
    dependencies: ['nav.open_pos_counter'],
    riskLevel: 'low',
    confirmationRequired: false,
    requiresServerAuth: false,
    verificationMethod: 'state_route_match',
    failureRecovery: 'Switch to POS role first then open RECENT_SALES',
    auditType: 'ACTION_NAVIGATE',
    idempotent: true
  },
  'nav.open_stock_entry': {
    id: 'nav.open_stock_entry',
    title: 'Open POS Quick Stock / Menu Entry',
    category: 'navigation',
    semanticPurpose: 'Open Staff-level Quick Stock Entry tab inside POS Counter (NOT full Admin Panel).',
    description: 'Open POS Stock Entry / Quick Menu Item tab.',
    supportedVerticals: ['RESTAURANT', 'CLINIC_HMS', 'PHARMACY', 'RETAIL_MART', 'SUPER_ADMIN'],
    supportedModules: ['ANY_PORTAL'],
    requiredPermissions: ['STAFF', 'CLINIC_ADMIN', 'STORE_ADMIN', 'SUPER_ADMIN', 'PORTAL_GUEST'],
    requiredSubscriptionFeatures: ['inventory'],
    parametersSchema: {},
    requiredState: 'Inventory module enabled',
    expectedResult: 'POS Counter mounts STOCK_ENTRY tab',
    dependencies: ['nav.open_pos_counter'],
    riskLevel: 'low',
    confirmationRequired: false,
    requiresServerAuth: false,
    verificationMethod: 'state_route_match',
    failureRecovery: 'Check inventory permission flag',
    auditType: 'ACTION_NAVIGATE',
    idempotent: true
  },
  'nav.open_patients_ledger': {
    id: 'nav.open_patients_ledger',
    title: 'Open Clinic Patient Sessions & Ledger',
    category: 'navigation',
    semanticPurpose: 'Open Clinic HMS patient accounts, treatment sessions, and installment payment ledger.',
    description: 'Open Clinic HMS Patient Sessions & Ledger tab.',
    supportedVerticals: ['CLINIC_HMS', 'SUPER_ADMIN'],
    supportedModules: ['ANY_PORTAL'],
    requiredPermissions: ['STAFF', 'CLINIC_ADMIN', 'STORE_ADMIN', 'SUPER_ADMIN', 'PORTAL_GUEST'],
    requiredSubscriptionFeatures: ['patientsLedger'],
    parametersSchema: {},
    requiredState: 'Clinic HMS portal with patientsLedger module',
    expectedResult: 'POS Counter mounts PATIENTS_LEDGER tab',
    dependencies: [],
    riskLevel: 'low',
    confirmationRequired: false,
    requiresServerAuth: false,
    verificationMethod: 'state_route_match',
    failureRecovery: 'Confirm portal vertical is CLINIC_HMS',
    auditType: 'ACTION_NAVIGATE',
    idempotent: true
  },
  'nav.open_admin_reports': {
    id: 'nav.open_admin_reports',
    title: 'Open Financial Reports & Closing',
    category: 'navigation',
    semanticPurpose: 'Navigate to Store/Clinic Admin Financial Reports & Closing dashboard (daily/monthly revenue, cash drawer, discount approvals).',
    description: 'Open Store/Clinic Admin Financial Reports & Closing dashboard.',
    supportedVerticals: ['RESTAURANT', 'CLINIC_HMS', 'PHARMACY', 'RETAIL_MART', 'SUPER_ADMIN'],
    supportedModules: ['ANY_PORTAL'],
    requiredPermissions: ['CLINIC_ADMIN', 'STORE_ADMIN', 'SUPER_ADMIN'],
    requiredSubscriptionFeatures: [],
    parametersSchema: { datePreset: 'string', customDate: 'string', customMonth: 'string' },
    requiredState: 'Authenticated Owner/Admin role',
    expectedResult: 'Admin panel opens with APPROVALS_AND_REPORTS section active',
    dependencies: [],
    riskLevel: 'low',
    confirmationRequired: false,
    requiresServerAuth: true,
    verificationMethod: 'admin_role_and_section_match',
    failureRecovery: 'Check Admin authorization and retry',
    auditType: 'ACTION_NAVIGATE',
    idempotent: true
  },
  'nav.open_inventory_control': {
    id: 'nav.open_inventory_control',
    title: 'Open Admin Inventory / Food Menu / Medicine Control',
    category: 'navigation',
    semanticPurpose: 'Open Admin full inventory, food menu, pricing, supplier, stock alerts, and expiry management.',
    description: 'Open Admin Inventory & Stock / Food Menu Control section.',
    supportedVerticals: ['RESTAURANT', 'CLINIC_HMS', 'PHARMACY', 'RETAIL_MART', 'SUPER_ADMIN'],
    supportedModules: ['ANY_PORTAL'],
    requiredPermissions: ['CLINIC_ADMIN', 'STORE_ADMIN', 'SUPER_ADMIN'],
    requiredSubscriptionFeatures: ['inventory'],
    parametersSchema: {},
    requiredState: 'Authenticated Owner/Admin role + Inventory module',
    expectedResult: 'Admin panel opens with INVENTORY section active',
    dependencies: [],
    riskLevel: 'low',
    confirmationRequired: false,
    requiresServerAuth: true,
    verificationMethod: 'admin_role_and_section_match',
    failureRecovery: 'Check Admin role & inventory feature flag',
    auditType: 'ACTION_NAVIGATE',
    idempotent: true
  },
  'nav.open_treatment_catalog': {
    id: 'nav.open_treatment_catalog',
    title: 'Open Clinic Treatment Packages Catalog',
    category: 'navigation',
    semanticPurpose: 'Manage clinical procedure templates & multi-session treatment packages in Clinic HMS.',
    description: 'Open Clinic HMS Treatment Catalog in Admin.',
    supportedVerticals: ['CLINIC_HMS', 'SUPER_ADMIN'],
    supportedModules: ['ANY_PORTAL'],
    requiredPermissions: ['CLINIC_ADMIN', 'STORE_ADMIN', 'SUPER_ADMIN'],
    requiredSubscriptionFeatures: ['patientsLedger'],
    parametersSchema: {},
    requiredState: 'Clinic HMS Owner/Admin',
    expectedResult: 'Admin panel opens with TREATMENT_CATALOG section active',
    dependencies: [],
    riskLevel: 'low',
    confirmationRequired: false,
    requiresServerAuth: true,
    verificationMethod: 'admin_role_and_section_match',
    failureRecovery: 'Verify Clinic HMS vertical',
    auditType: 'ACTION_NAVIGATE',
    idempotent: true
  },
  'nav.open_staff_management': {
    id: 'nav.open_staff_management',
    title: 'Open Cashiers, Waiters & Staff Management',
    category: 'navigation',
    semanticPurpose: 'Manage cashier logins, waiters, branch staff assignments, and Admin PIN settings.',
    description: 'Open Admin Staff & Cashiers Management module.',
    supportedVerticals: ['RESTAURANT', 'CLINIC_HMS', 'PHARMACY', 'RETAIL_MART', 'SUPER_ADMIN'],
    supportedModules: ['ANY_PORTAL'],
    requiredPermissions: ['CLINIC_ADMIN', 'STORE_ADMIN', 'SUPER_ADMIN'],
    requiredSubscriptionFeatures: [],
    parametersSchema: {},
    requiredState: 'Authenticated Owner/Admin',
    expectedResult: 'Admin panel opens with STAFF section active',
    dependencies: [],
    riskLevel: 'low',
    confirmationRequired: false,
    requiresServerAuth: true,
    verificationMethod: 'admin_role_and_section_match',
    failureRecovery: 'Verify Admin authorization',
    auditType: 'ACTION_NAVIGATE',
    idempotent: true
  },
  'nav.open_subscription_billing': {
    id: 'nav.open_subscription_billing',
    title: 'Open Subscription, License Key & Billing',
    category: 'navigation',
    semanticPurpose: 'View active plan, license key activation, renewal status, and invoices.',
    description: 'Open Admin Subscription, License Key & Plan Invoices.',
    supportedVerticals: ['RESTAURANT', 'CLINIC_HMS', 'PHARMACY', 'RETAIL_MART', 'SUPER_ADMIN'],
    supportedModules: ['ANY_PORTAL'],
    requiredPermissions: ['CLINIC_ADMIN', 'STORE_ADMIN', 'SUPER_ADMIN'],
    requiredSubscriptionFeatures: [],
    parametersSchema: {},
    requiredState: 'Authenticated Owner/Admin',
    expectedResult: 'Admin panel opens with SUBSCRIPTION section active',
    dependencies: [],
    riskLevel: 'low',
    confirmationRequired: false,
    requiresServerAuth: true,
    verificationMethod: 'admin_role_and_section_match',
    failureRecovery: 'Verify Admin authorization',
    auditType: 'ACTION_NAVIGATE',
    idempotent: true
  },
  'nav.open_audit_logs': {
    id: 'nav.open_audit_logs',
    title: 'Open Security Audit & SMS Logs',
    category: 'navigation',
    semanticPurpose: 'Inspect workspace security audit trail, refunds, price edits, and SMS dispatch logs.',
    description: 'Open Admin Audit & SMS Activity Logs.',
    supportedVerticals: ['RESTAURANT', 'CLINIC_HMS', 'PHARMACY', 'RETAIL_MART', 'SUPER_ADMIN'],
    supportedModules: ['ANY_PORTAL'],
    requiredPermissions: ['CLINIC_ADMIN', 'STORE_ADMIN', 'SUPER_ADMIN'],
    requiredSubscriptionFeatures: [],
    parametersSchema: {},
    requiredState: 'Authenticated Owner/Admin',
    expectedResult: 'Admin panel opens with AUDIT_SMS section active',
    dependencies: [],
    riskLevel: 'low',
    confirmationRequired: false,
    requiresServerAuth: true,
    verificationMethod: 'admin_role_and_section_match',
    failureRecovery: 'Verify Admin authorization',
    auditType: 'ACTION_NAVIGATE',
    idempotent: true
  },
  'nav.open_super_admin_section': {
    id: 'nav.open_super_admin_section',
    title: 'Open Enterprise Super Admin Section',
    category: 'navigation',
    semanticPurpose: 'Open any Enterprise Super Admin workspace page: Platform Overview (overview), POS & HMS businesses (stores, restaurant, clinic, pharmacy, retail, pricing, licenses/keys), dedicated Software Preview workspace (software-preview / preview), Finance gateway & expenses (gateway, expenses), NOVA AI Intelligence (nova_overview, configuration, knowledge, playground, registry / Universal Action Registry, analytics), or Platform Management (notifications, security, cron, settings / System Settings). For Commercial AI SaaS revenue, customers, subscriptions, purchases, installations, or manual payments use nav.open_saas_management instead.',
    description: 'Open Enterprise Super Admin section: overview, stores, restaurant, clinic, pharmacy, retail, pricing, licenses, software-preview, gateway, expenses, configuration, knowledge, playground, registry, analytics, notifications, security, cron, settings. For Commercial AI SaaS use nav.open_saas_management.',
    supportedVerticals: ['SUPER_ADMIN', 'RESTAURANT', 'CLINIC_HMS', 'PHARMACY', 'RETAIL_MART'],
    supportedModules: ['ANY_PORTAL'],
    requiredPermissions: ['SUPER_ADMIN'],
    requiredSubscriptionFeatures: [],
    parametersSchema: { section: 'string' },
    requiredState: 'Web SUPER_ADMIN session (blocked in standalone PWA)',
    expectedResult: 'Super Admin view switches to target console section or NOVA AI subpage',
    dependencies: [],
    riskLevel: 'low',
    confirmationRequired: false,
    requiresServerAuth: true,
    verificationMethod: 'state_route_match',
    failureRecovery: 'Confirm web SUPER_ADMIN login',
    auditType: 'ACTION_NAVIGATE_SUPER_ADMIN',
    idempotent: true
  },
  'workspace.switch_branch': {
    id: 'workspace.switch_branch',
    title: 'Switch Active Store / Clinic Branch',
    category: 'workspace',
    semanticPurpose: 'Change active multi-branch filter to a specific branch or ALL branches.',
    description: 'Switch active workspace branch filter by branch name or ID.',
    supportedVerticals: ['RESTAURANT', 'CLINIC_HMS', 'PHARMACY', 'RETAIL_MART', 'SUPER_ADMIN'],
    supportedModules: ['ANY_PORTAL'],
    requiredPermissions: ['CLINIC_ADMIN', 'STORE_ADMIN', 'SUPER_ADMIN'],
    requiredSubscriptionFeatures: [],
    parametersSchema: { branchQuery: 'string' },
    requiredState: 'Tenant has branches configured',
    expectedResult: 'Active branch changes and workspace lists filter to target branch',
    dependencies: [],
    riskLevel: 'low',
    confirmationRequired: false,
    requiresServerAuth: true,
    verificationMethod: 'branch_state_match',
    failureRecovery: 'List valid branch names if target branch not found',
    auditType: 'ACTION_BRANCH_SWITCH',
    idempotent: true
  },
  'workspace.export_csv': {
    id: 'workspace.export_csv',
    title: 'Export Workspace Data CSV',
    category: 'admin_reports',
    semanticPurpose: 'Download verified CSV report spreadsheet for sales invoices, patient/customer dues, or stock valuation.',
    description: 'Download CSV export (exportType: sales | patients | inventory) from Admin Panel.',
    supportedVerticals: ['RESTAURANT', 'CLINIC_HMS', 'PHARMACY', 'RETAIL_MART', 'SUPER_ADMIN'],
    supportedModules: ['ANY_PORTAL'],
    requiredPermissions: ['CLINIC_ADMIN', 'STORE_ADMIN', 'SUPER_ADMIN'],
    requiredSubscriptionFeatures: [],
    parametersSchema: { exportType: 'string' },
    requiredState: 'Authenticated Owner/Admin',
    expectedResult: 'CSV download triggered from authorized Admin Panel handler',
    dependencies: ['nav.open_admin_panel'],
    riskLevel: 'low',
    confirmationRequired: false,
    requiresServerAuth: true,
    verificationMethod: 'export_triggered',
    failureRecovery: 'Ensure Admin Panel is mounted and retry export',
    auditType: 'ACTION_EXPORT_CSV',
    idempotent: true
  },
  'workspace.get_live_sales_data': {
    id: 'workspace.get_live_sales_data',
    title: 'Retrieve Verified Live Sales & Revenue Metrics',
    category: 'data_retrieval',
    semanticPurpose: 'Fetch verified real today, monthly, and total sales revenue numbers when Owner/Admin asks how much business or sales happened (data answer, not just opening UI).',
    description: 'Retrieve verified sales revenue, order count, and top products for authenticated Owner/Admin.',
    supportedVerticals: ['RESTAURANT', 'CLINIC_HMS', 'PHARMACY', 'RETAIL_MART', 'SUPER_ADMIN'],
    supportedModules: ['ANY_PORTAL'],
    requiredPermissions: ['CLINIC_ADMIN', 'STORE_ADMIN', 'SUPER_ADMIN'],
    requiredSubscriptionFeatures: [],
    parametersSchema: { timeframe: 'string' },
    requiredState: 'Authenticated Owner/Admin',
    expectedResult: 'Authorized live sales summary displayed cleanly without inventing numbers',
    dependencies: [],
    riskLevel: 'low',
    confirmationRequired: false,
    requiresServerAuth: true,
    verificationMethod: 'tool_data_returned',
    failureRecovery: 'Prompt re-auth if session token missing',
    auditType: 'ACTION_READ_SALES',
    idempotent: true
  },
  'workspace.get_live_inventory_data': {
    id: 'workspace.get_live_inventory_data',
    title: 'Retrieve Verified Live Inventory & Expiry Alerts',
    category: 'data_retrieval',
    semanticPurpose: 'Fetch real SKU count, low stock items, and near-expiry batches.',
    description: 'Retrieve live inventory, low-stock, and near-expiry counts from workspace.',
    supportedVerticals: ['RESTAURANT', 'CLINIC_HMS', 'PHARMACY', 'RETAIL_MART', 'SUPER_ADMIN'],
    supportedModules: ['ANY_PORTAL'],
    requiredPermissions: ['STAFF', 'CLINIC_ADMIN', 'STORE_ADMIN', 'SUPER_ADMIN'],
    requiredSubscriptionFeatures: ['inventory'],
    parametersSchema: { filter: 'string' },
    requiredState: 'Authenticated Portal session',
    expectedResult: 'Authorized live stock summary returned',
    dependencies: [],
    riskLevel: 'low',
    confirmationRequired: false,
    requiresServerAuth: true,
    verificationMethod: 'tool_data_returned',
    failureRecovery: 'Prompt sign-in if unauthenticated',
    auditType: 'ACTION_READ_INVENTORY',
    idempotent: true
  },
  'nav.open_saas_management': {
    id: 'nav.open_saas_management',
    title: 'Open AI SaaS Management Console Module',
    category: 'navigation',
    semanticPurpose: 'Open Commercial AI SaaS Super Admin workspace (/super-admin/nova-saas/{module}) for executive overview, customers, subscriptions, purchases, transactions, invoices, revenue reports, AI assistants, website installations, AI usage & costs, plan pricing, manual payment verification, notifications, support, or security audit logs.',
    description: 'Open AI SaaS Management Super Admin module (overview, customers, subscriptions, purchases, transactions, invoices, revenue, assistants, installations, usage-costs, plans, manual-payments, notifications, support, security).',
    supportedVerticals: ['SUPER_ADMIN', 'RESTAURANT', 'CLINIC_HMS', 'PHARMACY', 'RETAIL_MART'],
    supportedModules: ['ANY_PORTAL'],
    requiredPermissions: ['SUPER_ADMIN'],
    requiredSubscriptionFeatures: [],
    parametersSchema: { module: 'string', filter: 'string' },
    requiredState: 'Authenticated SUPER_ADMIN session',
    expectedResult: 'Super Admin opens AI SaaS Management workspace on requested module and verifies #dn-nova-saas-superadmin-mount',
    dependencies: [],
    riskLevel: 'low',
    confirmationRequired: false,
    requiresServerAuth: true,
    verificationMethod: 'state_route_match',
    failureRecovery: 'Confirm SUPER_ADMIN session and switch to NOVA_SAAS tab',
    auditType: 'ACTION_NAVIGATE_SAAS_ADMIN',
    idempotent: true
  },
  'sa_saas.query_commercial_metrics': {
    id: 'sa_saas.query_commercial_metrics',
    title: 'Retrieve Verified Commercial AI SaaS Metrics',
    category: 'data_retrieval',
    semanticPurpose: 'Fetch live SQLite/DB metrics for NOVA AI for Business: total customers, today registrations, active paid vs complimentary vs trial vs expired vs canceled subscriptions, complimentary AI usage & cost ($0 revenue contribution), active/expired licenses, vouchers, collected revenue, MRR, ARR, verified website installations, AI provider cost, operating expenses, and gross contribution.',
    description: 'Retrieve verified NOVA AI for Business SaaS commercial metrics (customers, complimentary accounts & AI costs, licenses, purchases, MRR, expired subscriptions, website installations).',
    supportedVerticals: ['SUPER_ADMIN', 'RESTAURANT', 'CLINIC_HMS', 'PHARMACY', 'RETAIL_MART'],
    supportedModules: ['ANY_PORTAL'],
    requiredPermissions: ['SUPER_ADMIN'],
    requiredSubscriptionFeatures: [],
    parametersSchema: { metricFocus: 'string' },
    requiredState: 'Authenticated SUPER_ADMIN session',
    expectedResult: 'Actual authorized database metrics returned without fabricated numbers',
    dependencies: [],
    riskLevel: 'low',
    confirmationRequired: false,
    requiresServerAuth: true,
    verificationMethod: 'tool_data_returned',
    failureRecovery: 'Verify SUPER_ADMIN role before exposing commercial data',
    auditType: 'ACTION_READ_SAAS_METRICS',
    idempotent: true
  },
  'sa_saas.create_customer': {
    id: 'sa_saas.create_customer',
    title: 'Create Manual SaaS Customer Account',
    category: 'saas_platform_owner',
    semanticPurpose: 'Create a commercial NOVA AI customer organization & login manually from Super Admin with optional complimentary or paid subscription without exposing stored credentials.',
    description: 'Open Create Customer form or create manual customer account after explicit confirmation.',
    supportedVerticals: ['SUPER_ADMIN'],
    supportedModules: ['ANY_PORTAL'],
    requiredPermissions: ['SUPER_ADMIN'],
    requiredSubscriptionFeatures: [],
    parametersSchema: { name: 'string', businessName: 'string', email: 'string', planId: 'string', accessType: 'string' },
    requiredState: 'Authenticated SUPER_ADMIN session + explicit confirmation',
    expectedResult: 'Super Admin opens Create Customer workspace or executes after confirmation',
    dependencies: [],
    riskLevel: 'high',
    confirmationRequired: true,
    requiresServerAuth: true,
    verificationMethod: 'state_route_match',
    failureRecovery: 'Open Create Customer screen cleanly for missing details',
    auditType: 'ACTION_SAAS_CREATE_CUSTOMER',
    idempotent: false
  },
  'sa_saas.grant_complimentary_access': {
    id: 'sa_saas.grant_complimentary_access',
    title: 'Grant Complimentary or Custom Subscription',
    category: 'saas_platform_owner',
    semanticPurpose: 'Assign free trial, complimentary monthly/yearly/lifetime, partner, or demo access with bounded message/token/spend caps ($0 revenue contribution).',
    description: 'Open Complimentary Access & grant bounded free/custom subscription with confirmation.',
    supportedVerticals: ['SUPER_ADMIN'],
    supportedModules: ['ANY_PORTAL'],
    requiredPermissions: ['SUPER_ADMIN'],
    requiredSubscriptionFeatures: [],
    parametersSchema: { organizationId: 'string', planId: 'string', accessType: 'string', durationDays: 'number' },
    requiredState: 'Authenticated SUPER_ADMIN session + explicit confirmation',
    expectedResult: 'Complimentary access screen opened or subscription granted after confirmation',
    dependencies: [],
    riskLevel: 'high',
    confirmationRequired: true,
    requiresServerAuth: true,
    verificationMethod: 'state_route_match',
    failureRecovery: 'Verify SUPER_ADMIN role and organization target',
    auditType: 'ACTION_SAAS_COMPLIMENTARY',
    idempotent: false
  },
  'sa_saas.generate_license_or_voucher': {
    id: 'sa_saas.generate_license_or_voucher',
    title: 'Generate Cryptographic License Key or Voucher',
    category: 'saas_platform_owner',
    semanticPurpose: 'Generate cryptographic complimentary/lifetime license or promotional activation voucher inside Super Admin.',
    description: 'Open License & Access Generator or Discount Coupons to issue activation codes with confirmation.',
    supportedVerticals: ['SUPER_ADMIN'],
    supportedModules: ['ANY_PORTAL'],
    requiredPermissions: ['SUPER_ADMIN'],
    requiredSubscriptionFeatures: [],
    parametersSchema: { kind: 'string', planId: 'string', durationDays: 'number' },
    requiredState: 'Authenticated SUPER_ADMIN session + explicit confirmation',
    expectedResult: 'License or voucher generator screen opened or code generated after confirmation',
    dependencies: [],
    riskLevel: 'medium',
    confirmationRequired: true,
    requiresServerAuth: true,
    verificationMethod: 'state_route_match',
    failureRecovery: 'Verify SUPER_ADMIN permissions',
    auditType: 'ACTION_SAAS_LICENSE_GEN',
    idempotent: false
  },
  'sa_saas.start_website_research': {
    id: 'sa_saas.start_website_research',
    title: 'Run Autonomous Website Research & Indexing',
    category: 'saas_platform_owner',
    semanticPurpose: 'Open AI Assistants & Research Studio to crawl permitted website pages, extract structured products/services, and build isolated tenant knowledge.',
    description: 'Open AI Assistants & Research Studio to start autonomous website training and product extraction.',
    supportedVerticals: ['SUPER_ADMIN'],
    supportedModules: ['ANY_PORTAL'],
    requiredPermissions: ['SUPER_ADMIN'],
    requiredSubscriptionFeatures: [],
    parametersSchema: { assistantId: 'string', url: 'string' },
    requiredState: 'Authenticated SUPER_ADMIN session',
    expectedResult: 'Super Admin opens Research & Robot Studio workspace',
    dependencies: [],
    riskLevel: 'low',
    confirmationRequired: false,
    requiresServerAuth: true,
    verificationMethod: 'state_route_match',
    failureRecovery: 'Verify SUPER_ADMIN session',
    auditType: 'ACTION_SAAS_RESEARCH',
    idempotent: true
  },
  'sa_saas.generate_install_code': {
    id: 'sa_saas.generate_install_code',
    title: 'Generate Customer Widget Installation Code',
    category: 'saas_platform_owner',
    semanticPurpose: 'Open Website Installations & Widget Code Generator to inspect/copy public embed script, WordPress shortcode, and platform guides.',
    description: 'Open Website Installations & Widget Code Generator in Super Admin.',
    supportedVerticals: ['SUPER_ADMIN'],
    supportedModules: ['ANY_PORTAL'],
    requiredPermissions: ['SUPER_ADMIN'],
    requiredSubscriptionFeatures: [],
    parametersSchema: { assistantId: 'string' },
    requiredState: 'Authenticated SUPER_ADMIN session',
    expectedResult: 'Super Admin opens Website Installations & Code Generator',
    dependencies: [],
    riskLevel: 'low',
    confirmationRequired: false,
    requiresServerAuth: true,
    verificationMethod: 'state_route_match',
    failureRecovery: 'Verify SUPER_ADMIN session',
    auditType: 'ACTION_SAAS_WIDGET_CODE',
    idempotent: true
  },
  'public.navigate_page': {
    id: 'public.navigate_page',
    title: 'Open DigitalsNova Website Page',
    category: 'navigation',
    semanticPurpose: 'Navigate public website visitor to verified DigitalsNova service, pricing, portfolio, sector landing, or quotation page.',
    description: 'Navigate public website to verified service, pricing, portfolio, or quotation page.',
    supportedVerticals: ['PUBLIC_WEB'],
    supportedModules: ['PUBLIC_WEBSITE'],
    requiredPermissions: ['PUBLIC_WEB', 'GUEST'],
    requiredSubscriptionFeatures: [],
    parametersSchema: { path: 'string' },
    requiredState: 'Public website route',
    expectedResult: 'Browser opens verified public route',
    dependencies: [],
    riskLevel: 'low',
    confirmationRequired: false,
    requiresServerAuth: false,
    verificationMethod: 'url_route_match',
    failureRecovery: 'Provide link if route blocked',
    auditType: 'ACTION_PUBLIC_NAV',
    idempotent: true
  },
  'pos.restaurant.select_table_or_mode': {
    id: 'pos.restaurant.select_table_or_mode',
    title: 'Select Dining Table / Takeaway / Delivery',
    category: 'pos_restaurant',
    semanticPurpose: 'Select a specific dining table (T1–T12) or Takeaway / Parcel or Delivery mode inside Restaurant POS.',
    description: 'Switch to POS Counter and select T1-T12, Takeaway / Parcel, or Delivery.',
    supportedVerticals: ['RESTAURANT', 'SUPER_ADMIN'],
    supportedModules: ['POS_COUNTER', 'ANY_PORTAL'],
    requiredPermissions: ['STAFF', 'CLINIC_ADMIN', 'STORE_ADMIN', 'SUPER_ADMIN', 'PORTAL_GUEST'],
    requiredSubscriptionFeatures: ['pos'],
    parametersSchema: { table: 'string' },
    requiredState: 'Restaurant POS active or reachable',
    expectedResult: 'POS Counter active and selectedTable equals target table/mode',
    dependencies: ['nav.open_pos_counter'],
    riskLevel: 'low',
    confirmationRequired: false,
    requiresServerAuth: false,
    verificationMethod: 'dom_and_bridge_state',
    failureRecovery: 'Open POS Counter first and validate table number T1-T12',
    auditType: 'ACTION_POS_TABLE',
    idempotent: true
  },
  'pos.restaurant.assign_waiter': {
    id: 'pos.restaurant.assign_waiter',
    title: 'Assign Restaurant Waiter',
    category: 'pos_restaurant',
    semanticPurpose: 'Assign an explicit waiter or an available roster waiter (pass waiter="auto" when user asks for an available waiter).',
    description: 'Assign a waiter (Waiter Ali, Waiter Ahmed, Waiter Hamza, Waiter Usman, Captain Farhan, Self Service, or auto) on Restaurant POS.',
    supportedVerticals: ['RESTAURANT', 'SUPER_ADMIN'],
    supportedModules: ['POS_COUNTER', 'ANY_PORTAL'],
    requiredPermissions: ['STAFF', 'CLINIC_ADMIN', 'STORE_ADMIN', 'SUPER_ADMIN', 'PORTAL_GUEST'],
    requiredSubscriptionFeatures: ['pos'],
    parametersSchema: { waiter: 'string' },
    requiredState: 'Restaurant POS active or reachable',
    expectedResult: 'POS assigned waiter updated cleanly',
    dependencies: ['nav.open_pos_counter'],
    riskLevel: 'low',
    confirmationRequired: false,
    requiresServerAuth: false,
    verificationMethod: 'dom_and_bridge_state',
    failureRecovery: 'List available waiters if requested waiter does not exist',
    auditType: 'ACTION_POS_WAITER',
    idempotent: true
  },
  'pos.search_items': {
    id: 'pos.search_items',
    title: 'Search POS Menu / Products / Medicines',
    category: 'pos',
    semanticPurpose: 'Search/filter visible items on POS Counter.',
    description: 'Filter visible menu dishes, medicines, or retail items inside POS Counter.',
    supportedVerticals: ['RESTAURANT', 'CLINIC_HMS', 'PHARMACY', 'RETAIL_MART', 'SUPER_ADMIN'],
    supportedModules: ['POS_COUNTER', 'ANY_PORTAL'],
    requiredPermissions: ['STAFF', 'CLINIC_ADMIN', 'STORE_ADMIN', 'SUPER_ADMIN', 'PORTAL_GUEST'],
    requiredSubscriptionFeatures: ['pos'],
    parametersSchema: { query: 'string', category: 'string' },
    requiredState: 'POS active',
    expectedResult: 'Search query populated and matching items shown',
    dependencies: ['nav.open_pos_counter'],
    riskLevel: 'low',
    confirmationRequired: false,
    requiresServerAuth: false,
    verificationMethod: 'dom_and_bridge_state',
    failureRecovery: 'Open POS first and show match count',
    auditType: 'ACTION_POS_SEARCH',
    idempotent: true
  },
  'pos.cart.add_item': {
    id: 'pos.cart.add_item',
    title: 'Add Item to POS Order Draft',
    category: 'pos_cart',
    semanticPurpose: 'Add specific menu item/product/medicine into unsubmitted POS cart draft; asks clarification automatically if multiple items match a generic term like "burger".',
    description: 'Find matching inventory/menu item and add specified quantity to unsubmitted POS cart draft.',
    supportedVerticals: ['RESTAURANT', 'CLINIC_HMS', 'PHARMACY', 'RETAIL_MART', 'SUPER_ADMIN'],
    supportedModules: ['POS_COUNTER', 'ANY_PORTAL'],
    requiredPermissions: ['STAFF', 'CLINIC_ADMIN', 'STORE_ADMIN', 'SUPER_ADMIN', 'PORTAL_GUEST'],
    requiredSubscriptionFeatures: ['pos'],
    parametersSchema: { query: 'string', exactItemId: 'string', qty: 'number' },
    requiredState: 'POS active and item in stock',
    expectedResult: 'Cart draft includes added item & quantity or returns AMBIGUOUS_ITEM candidates cleanly',
    dependencies: ['nav.open_pos_counter'],
    riskLevel: 'low',
    confirmationRequired: false,
    requiresServerAuth: false,
    verificationMethod: 'cart_state_delta',
    failureRecovery: 'Halt dependent actions if item out-of-stock or ambiguous and present matching candidates',
    auditType: 'ACTION_POS_CART_ADD',
    idempotent: false
  },
  'pos.cart.update_item_qty': {
    id: 'pos.cart.update_item_qty',
    title: 'Update Draft Item Quantity (Exact / Delta / Multiplier)',
    category: 'pos_cart',
    semanticPurpose: 'Change, increase, decrease, or double (multiplier: 2) quantity of an item already inside active POS cart (resolves contextual "it"/"last item" when unambiguous).',
    description: 'Update item quantity in active POS cart using qty, delta, or multiplier (e.g. multiplier=2 to double).',
    supportedVerticals: ['RESTAURANT', 'CLINIC_HMS', 'PHARMACY', 'RETAIL_MART', 'SUPER_ADMIN'],
    supportedModules: ['POS_COUNTER', 'ANY_PORTAL'],
    requiredPermissions: ['STAFF', 'CLINIC_ADMIN', 'STORE_ADMIN', 'SUPER_ADMIN', 'PORTAL_GUEST'],
    requiredSubscriptionFeatures: ['pos'],
    parametersSchema: { query: 'string', qty: 'number', delta: 'number', multiplier: 'number', lastTargetName: 'string' },
    requiredState: 'Target item exists in cart and stock suffices',
    expectedResult: 'Cart item quantity reflects requested count/multiplier',
    dependencies: [],
    riskLevel: 'low',
    confirmationRequired: false,
    requiresServerAuth: false,
    verificationMethod: 'cart_state_delta',
    failureRecovery: 'Check stock cap or ask clarification if multiple items in cart',
    auditType: 'ACTION_POS_CART_UPDATE',
    idempotent: false
  },
  'pos.cart.remove_item': {
    id: 'pos.cart.remove_item',
    title: 'Remove Item From Draft Cart',
    category: 'pos_cart',
    semanticPurpose: 'Remove an item from the unsubmitted POS draft order.',
    description: 'Remove an item from the unsubmitted POS cart draft.',
    supportedVerticals: ['RESTAURANT', 'CLINIC_HMS', 'PHARMACY', 'RETAIL_MART', 'SUPER_ADMIN'],
    supportedModules: ['POS_COUNTER', 'ANY_PORTAL'],
    requiredPermissions: ['STAFF', 'CLINIC_ADMIN', 'STORE_ADMIN', 'SUPER_ADMIN', 'PORTAL_GUEST'],
    requiredSubscriptionFeatures: ['pos'],
    parametersSchema: { query: 'string' },
    requiredState: 'Item in cart',
    expectedResult: 'Item removed from draft cart',
    dependencies: [],
    riskLevel: 'low',
    confirmationRequired: false,
    requiresServerAuth: false,
    verificationMethod: 'cart_state_delta',
    failureRecovery: 'Report if item was not in cart',
    auditType: 'ACTION_POS_CART_REMOVE',
    idempotent: true
  },
  'pos.cart.view_summary': {
    id: 'pos.cart.view_summary',
    title: 'View Active Cart Summary',
    category: 'pos_cart',
    semanticPurpose: 'Show current items, quantities, selected table/waiter, and subtotal in POS cart.',
    description: 'Open POS view and inspect current live cart items, quantities, table, and subtotal.',
    supportedVerticals: ['RESTAURANT', 'CLINIC_HMS', 'PHARMACY', 'RETAIL_MART', 'SUPER_ADMIN'],
    supportedModules: ['POS_COUNTER', 'ANY_PORTAL'],
    requiredPermissions: ['STAFF', 'CLINIC_ADMIN', 'STORE_ADMIN', 'SUPER_ADMIN', 'PORTAL_GUEST'],
    requiredSubscriptionFeatures: ['pos'],
    parametersSchema: {},
    requiredState: 'POS Counter mounted',
    expectedResult: 'Live cart summary returned accurately',
    dependencies: [],
    riskLevel: 'low',
    confirmationRequired: false,
    requiresServerAuth: false,
    verificationMethod: 'dom_and_bridge_state',
    failureRecovery: 'Mount POS view first',
    auditType: 'ACTION_POS_CART_VIEW',
    idempotent: true
  },
  'pos.cart.clear_draft': {
    id: 'pos.cart.clear_draft',
    title: 'Clear Entire Active Cart Draft',
    category: 'pos_cart',
    semanticPurpose: 'Empty the entire unsubmitted POS cart draft (requires explicit confirmation).',
    description: 'Discard all items in the active POS cart (requires explicit confirmation).',
    supportedVerticals: ['RESTAURANT', 'CLINIC_HMS', 'PHARMACY', 'RETAIL_MART', 'SUPER_ADMIN'],
    supportedModules: ['POS_COUNTER', 'ANY_PORTAL'],
    requiredPermissions: ['STAFF', 'CLINIC_ADMIN', 'STORE_ADMIN', 'SUPER_ADMIN'],
    requiredSubscriptionFeatures: ['pos'],
    parametersSchema: {},
    requiredState: 'Authenticated session',
    expectedResult: 'Cart emptied after confirmation',
    dependencies: [],
    riskLevel: 'medium',
    confirmationRequired: true,
    requiresServerAuth: true,
    verificationMethod: 'cart_state_delta',
    failureRecovery: 'Preserve cart if cancelled',
    auditType: 'ACTION_POS_CART_CLEAR',
    idempotent: true
  },
  'pos.restaurant.prepare_kot': {
    id: 'pos.restaurant.prepare_kot',
    title: 'Prepare Kitchen Order Ticket (KOT Preview)',
    category: 'pos_restaurant',
    semanticPurpose: 'Open Fire KOT to Kitchen preview dialog with optional chef kitchenNote so cashier/owner can confirm dispatch.',
    description: 'Open the Fire KOT to Kitchen preview modal with active cart and optional kitchen note.',
    supportedVerticals: ['RESTAURANT', 'SUPER_ADMIN'],
    supportedModules: ['POS_COUNTER', 'ANY_PORTAL'],
    requiredPermissions: ['STAFF', 'CLINIC_ADMIN', 'STORE_ADMIN', 'SUPER_ADMIN', 'PORTAL_GUEST'],
    requiredSubscriptionFeatures: ['pos'],
    parametersSchema: { kitchenNote: 'string' },
    requiredState: 'Non-empty cart in Restaurant POS',
    expectedResult: 'KOT modal opened cleanly for final dispatch confirmation',
    dependencies: ['nav.open_pos_counter'],
    riskLevel: 'low',
    confirmationRequired: false,
    requiresServerAuth: false,
    verificationMethod: 'modal_open_check',
    failureRecovery: 'Inform user if cart is empty first',
    auditType: 'ACTION_POS_PREPARE_KOT',
    idempotent: true
  },
  'pos.hold_current_bill': {
    id: 'pos.hold_current_bill',
    title: 'Hold / Recall Parked Bill (F6)',
    category: 'pos',
    semanticPurpose: 'Hold/park current draft bill OR open Parked Bills list.',
    description: 'Park the current POS draft bill or open the Parked Bills drawer.',
    supportedVerticals: ['RESTAURANT', 'CLINIC_HMS', 'PHARMACY', 'RETAIL_MART', 'SUPER_ADMIN'],
    supportedModules: ['POS_COUNTER', 'ANY_PORTAL'],
    requiredPermissions: ['STAFF', 'CLINIC_ADMIN', 'STORE_ADMIN', 'SUPER_ADMIN'],
    requiredSubscriptionFeatures: ['pos'],
    parametersSchema: { viewParked: 'boolean' },
    requiredState: 'Authenticated POS user',
    expectedResult: 'Draft parked or Parked Bills drawer open',
    dependencies: ['nav.open_pos_counter'],
    riskLevel: 'medium',
    confirmationRequired: false,
    requiresServerAuth: false,
    verificationMethod: 'dom_and_bridge_state',
    failureRecovery: 'Report if cart empty when parking',
    auditType: 'ACTION_POS_HOLD_BILL',
    idempotent: false
  },
  'pos.open_existing_order': {
    id: 'pos.open_existing_order',
    title: 'Open Existing Order / Invoice Receipt',
    category: 'pos',
    semanticPurpose: 'Find and open an existing completed invoice/receipt or Recent Sales tab.',
    description: 'Open Completed Sales list or open a specific invoice receipt modal.',
    supportedVerticals: ['RESTAURANT', 'CLINIC_HMS', 'PHARMACY', 'RETAIL_MART', 'SUPER_ADMIN'],
    supportedModules: ['POS_COUNTER', 'ANY_PORTAL'],
    requiredPermissions: ['STAFF', 'CLINIC_ADMIN', 'STORE_ADMIN', 'SUPER_ADMIN', 'PORTAL_GUEST'],
    requiredSubscriptionFeatures: ['pos'],
    parametersSchema: { invoiceNumber: 'string', customerQuery: 'string', latest: 'boolean' },
    requiredState: 'POS Counter',
    expectedResult: 'Target invoice receipt modal or Recent Sales tab opened',
    dependencies: [],
    riskLevel: 'low',
    confirmationRequired: false,
    requiresServerAuth: false,
    verificationMethod: 'dom_and_bridge_state',
    failureRecovery: 'Open Recent Sales list if specific invoice not found',
    auditType: 'ACTION_POS_OPEN_ORDER',
    idempotent: true
  },
  'pos.prepare_customer_bill': {
    id: 'pos.prepare_customer_bill',
    title: 'Prepare Customer Bill & Payment Method',
    category: 'pos',
    semanticPurpose: 'Prepare customer bill summary and payment method (CASH/CARD/BANK) from current cart without charging yet.',
    description: 'Open POS billing summary and pre-select payment method (CASH/CARD/BANK) without finalizing payment.',
    supportedVerticals: ['RESTAURANT', 'CLINIC_HMS', 'PHARMACY', 'RETAIL_MART', 'SUPER_ADMIN'],
    supportedModules: ['POS_COUNTER', 'ANY_PORTAL'],
    requiredPermissions: ['STAFF', 'CLINIC_ADMIN', 'STORE_ADMIN', 'SUPER_ADMIN', 'PORTAL_GUEST'],
    requiredSubscriptionFeatures: ['pos'],
    parametersSchema: { paymentMethod: 'string', amountPaid: 'number' },
    requiredState: 'Non-empty POS cart',
    expectedResult: 'Bill summary prepared with selected payment method',
    dependencies: ['nav.open_pos_counter'],
    riskLevel: 'low',
    confirmationRequired: false,
    requiresServerAuth: false,
    verificationMethod: 'dom_and_bridge_state',
    failureRecovery: 'Ask user to add items first if cart is empty',
    auditType: 'ACTION_POS_PREPARE_BILL',
    idempotent: true
  },
  'pos.checkout_bill': {
    id: 'pos.checkout_bill',
    title: 'Finalize & Save Customer Bill (Financial Transaction)',
    category: 'financial',
    semanticPurpose: 'Commit sale invoice, update stock, and print receipt — ALWAYS requires explicit user confirmation.',
    description: 'Commit final POS checkout, save invoice, and print receipt (REQUIRES explicit user confirmation).',
    supportedVerticals: ['RESTAURANT', 'CLINIC_HMS', 'PHARMACY', 'RETAIL_MART', 'SUPER_ADMIN'],
    supportedModules: ['POS_COUNTER', 'ANY_PORTAL'],
    requiredPermissions: ['STAFF', 'CLINIC_ADMIN', 'STORE_ADMIN', 'SUPER_ADMIN'],
    requiredSubscriptionFeatures: ['pos'],
    parametersSchema: { paymentMethod: 'string' },
    requiredState: 'Non-empty cart + valid customer/walk-in phone + explicit confirmation',
    expectedResult: 'Invoice recorded cleanly upon confirmation',
    dependencies: [],
    riskLevel: 'high',
    confirmationRequired: true,
    requiresServerAuth: true,
    verificationMethod: 'api_record_confirmed',
    failureRecovery: 'Never auto-retry financial checkout; preserve cart and show exact validation message',
    auditType: 'ACTION_POS_CHECKOUT',
    idempotent: false
  },
  'pos.open_new_customer_modal': {
    id: 'pos.open_new_customer_modal',
    title: 'Open New Customer / Patient Registration (F4)',
    category: 'pos',
    semanticPurpose: 'Open and pre-fill quick F4 Customer or Clinic Patient registration dialog.',
    description: 'Open F4 Quick Customer / Patient registration dialog and pre-fill provided details.',
    supportedVerticals: ['RESTAURANT', 'CLINIC_HMS', 'PHARMACY', 'RETAIL_MART', 'SUPER_ADMIN'],
    supportedModules: ['POS_COUNTER', 'ANY_PORTAL'],
    requiredPermissions: ['STAFF', 'CLINIC_ADMIN', 'STORE_ADMIN', 'SUPER_ADMIN', 'PORTAL_GUEST'],
    requiredSubscriptionFeatures: ['pos'],
    parametersSchema: { name: 'string', phone: 'string', age: 'string', gender: 'string' },
    requiredState: 'POS Counter',
    expectedResult: 'F4 Registration modal visible and pre-filled',
    dependencies: ['nav.open_pos_counter'],
    riskLevel: 'low',
    confirmationRequired: false,
    requiresServerAuth: false,
    verificationMethod: 'modal_open_check',
    failureRecovery: 'Switch to POS Counter first',
    auditType: 'ACTION_PREPARE_CUSTOMER',
    idempotent: true
  },
  'pos.prepare_shift_modal': {
    id: 'pos.prepare_shift_modal',
    title: 'Open Cash Shift / Close Shift Z-Report Dialog',
    category: 'pos',
    semanticPurpose: 'Open Register Open Shift or Close Shift Z-Report modal (Cashier counts drawer before submitting).',
    description: 'Open the Open Cash Shift or Close Shift Z-Report modal for cashier float confirmation.',
    supportedVerticals: ['RESTAURANT', 'CLINIC_HMS', 'PHARMACY', 'RETAIL_MART', 'SUPER_ADMIN'],
    supportedModules: ['POS_COUNTER', 'ANY_PORTAL'],
    requiredPermissions: ['STAFF', 'CLINIC_ADMIN', 'STORE_ADMIN', 'SUPER_ADMIN'],
    requiredSubscriptionFeatures: ['pos'],
    parametersSchema: { mode: 'string' },
    requiredState: 'Authenticated POS user',
    expectedResult: 'Open or Close Shift modal visible',
    dependencies: ['nav.open_pos_counter'],
    riskLevel: 'medium',
    confirmationRequired: false,
    requiresServerAuth: true,
    verificationMethod: 'modal_open_check',
    failureRecovery: 'Report if closing shift when no shift is open',
    auditType: 'ACTION_PREPARE_SHIFT',
    idempotent: true
  },
  'admin.filter_sales_report': {
    id: 'admin.filter_sales_report',
    title: 'Open Financial Report & Apply Date / Cashier Filter',
    category: 'admin_reports',
    semanticPurpose: 'Navigate to Admin Financial Reports & Closing and apply TODAY, THIS_MONTH, ALL, CUSTOM_DATE, CUSTOM_MONTH or cashier filter.',
    description: 'Open Financial Reports & Closing and apply TODAY, THIS_MONTH, ALL, CUSTOM_DATE, CUSTOM_MONTH or cashier filter.',
    supportedVerticals: ['RESTAURANT', 'CLINIC_HMS', 'PHARMACY', 'RETAIL_MART', 'SUPER_ADMIN'],
    supportedModules: ['ANY_PORTAL'],
    requiredPermissions: ['CLINIC_ADMIN', 'STORE_ADMIN', 'SUPER_ADMIN'],
    requiredSubscriptionFeatures: [],
    parametersSchema: { datePreset: 'string', customDate: 'string', customMonth: 'string', cashierName: 'string' },
    requiredState: 'Authenticated Owner/Admin',
    expectedResult: 'APPROVALS_AND_REPORTS section active with exact target date/cashier filter applied',
    dependencies: ['nav.open_admin_panel'],
    riskLevel: 'low',
    confirmationRequired: false,
    requiresServerAuth: true,
    verificationMethod: 'filter_state_match',
    failureRecovery: 'Navigate to Admin Panel first then reapply filter',
    auditType: 'ACTION_REPORT_FILTER',
    idempotent: true
  },
  'admin.prepare_new_product_form': {
    id: 'admin.prepare_new_product_form',
    title: 'Open New Product / Menu Dish / Medicine Form',
    category: 'admin_inventory',
    semanticPurpose: 'Navigate to Inventory (Owner) or Stock Entry (Staff) and open/pre-fill Add Product form.',
    description: 'Navigate to Inventory (Admin) or Stock Entry (Staff) and open/pre-fill the Add Product / Dish / Medicine form.',
    supportedVerticals: ['RESTAURANT', 'CLINIC_HMS', 'PHARMACY', 'RETAIL_MART', 'SUPER_ADMIN'],
    supportedModules: ['ANY_PORTAL'],
    requiredPermissions: ['STAFF', 'CLINIC_ADMIN', 'STORE_ADMIN', 'SUPER_ADMIN'],
    requiredSubscriptionFeatures: ['inventory'],
    parametersSchema: { name: 'string', category: 'string', sellingPrice: 'number', quantity: 'number' },
    requiredState: 'Inventory enabled',
    expectedResult: 'Add Product modal open (Admin) or Stock Entry form prefilled (Staff)',
    dependencies: [],
    riskLevel: 'low',
    confirmationRequired: false,
    requiresServerAuth: true,
    verificationMethod: 'modal_open_check',
    failureRecovery: 'Verify inventory feature enabled',
    auditType: 'ACTION_PREPARE_PRODUCT',
    idempotent: true
  },
  'admin.create_product': {
    id: 'admin.create_product',
    title: 'Save New Product / Menu Dish Record',
    category: 'admin_inventory',
    semanticPurpose: 'Persist a new item into tenant inventory (requires explicit user confirmation).',
    description: 'Create and save a new product, dish, or medicine into inventory (REQUIRES explicit user confirmation).',
    supportedVerticals: ['RESTAURANT', 'CLINIC_HMS', 'PHARMACY', 'RETAIL_MART', 'SUPER_ADMIN'],
    supportedModules: ['ANY_PORTAL'],
    requiredPermissions: ['CLINIC_ADMIN', 'STORE_ADMIN', 'SUPER_ADMIN'],
    requiredSubscriptionFeatures: ['inventory'],
    parametersSchema: { name: 'string', sellingPrice: 'number', quantity: 'number', category: 'string' },
    requiredState: 'Authenticated Owner/Admin + confirmation',
    expectedResult: 'New inventory record saved after user clicks Approve & Execute',
    dependencies: [],
    riskLevel: 'medium',
    confirmationRequired: true,
    requiresServerAuth: true,
    verificationMethod: 'api_record_confirmed',
    failureRecovery: 'Validate name & sellingPrice > 0 before committing',
    auditType: 'ACTION_CREATE_PRODUCT',
    idempotent: false
  }
});

// ============================================================================
// CAPABILITY POLICIES & UNSUPPORTED REQUESTS STORE (Never weakens RBAC/Confirm)
// ============================================================================
function getPoliciesFilePath(runtimeDir) {
  return path.join(runtimeDir || process.cwd(), 'nova_action_policies.json');
}

export function loadActionPolicies(runtimeDir) {
  try {
    const f = getPoliciesFilePath(runtimeDir);
    if (fs.existsSync(f)) return JSON.parse(fs.readFileSync(f, 'utf8')) || {};
  } catch {}
  return {};
}

export function saveActionPolicies(runtimeDir, nextPolicies) {
  const safe = {};
  const raw = (nextPolicies && typeof nextPolicies === 'object') ? nextPolicies : {};
  for (const aid of Object.keys(NOVA_ACTION_REGISTRY)) {
    if (raw[aid] && typeof raw[aid] === 'object') {
      safe[aid] = { enabled: raw[aid].enabled !== false };
    }
  }
  fs.writeFileSync(getPoliciesFilePath(runtimeDir), JSON.stringify(safe, null, 2), 'utf8');
  return safe;
}

export function logUnsupportedRequest(runtimeDir, entry) {
  try {
    const f = path.join(runtimeDir || process.cwd(), 'nova_unsupported_requests.json');
    let list = [];
    if (fs.existsSync(f)) list = JSON.parse(fs.readFileSync(f, 'utf8')) || [];
    if (!Array.isArray(list)) list = [];
    list.unshift({
      id: `unsup_${Date.now()}_${crypto.randomBytes(2).toString('hex')}`,
      instruction: String(entry.instruction || '').slice(0, 240),
      semanticGoal: String(entry.semanticGoal || '').slice(0, 180),
      vertical: String(entry.vertical || ''),
      role: String(entry.role || ''),
      surface: String(entry.surface || ''),
      createdAt: new Date().toISOString()
    });
    fs.writeFileSync(f, JSON.stringify(list.slice(0, 100), null, 2), 'utf8');
  } catch {}
}

export function loadUnsupportedRequests(runtimeDir) {
  try {
    const f = path.join(runtimeDir || process.cwd(), 'nova_unsupported_requests.json');
    if (fs.existsSync(f)) return JSON.parse(fs.readFileSync(f, 'utf8')) || [];
  } catch {}
  return [];
}

/**
 * Resolve true authenticated authorization vs UI screen role cleanly:
 * Store Owner operating Cashier POS view ('interfaceRole=STAFF') STILL retains 'CLINIC_ADMIN' authority!
 */
export function getEffectiveAuthRole(portalCtx, session) {
  const isPortal = Boolean(portalCtx?.isPortal);
  if (!isPortal) return { role: 'PUBLIC_WEB', authenticated: false };
  const isAuth = Boolean(session?.authenticated);
  if (!isAuth) return { role: 'PORTAL_GUEST', authenticated: false };
  if (portalCtx?.simulatedBySuperAdmin && String(session?.role || '').toUpperCase() === 'SUPER_ADMIN') {
    return { role: String(portalCtx.authenticatedRole || portalCtx.role || 'STAFF').toUpperCase(), authenticated: true };
  }
  const authRole = String(session?.role || portalCtx?.authenticatedRole || 'STAFF').toUpperCase();
  return { role: authRole, authenticated: true };
}

export function validateRegistryAction(actionId, params, portalCtx, session, runtimeDir = null) {
  const def = NOVA_ACTION_REGISTRY[actionId];
  if (!def) {
    return { allowed: false, code: 'UNKNOWN_ACTION', reason: `Action '${actionId}' is not registered in the verified DigitalsNova Action Registry.` };
  }
  const policies = (runtimeDir && typeof runtimeDir === 'object' && !Array.isArray(runtimeDir))
    ? runtimeDir
    : (runtimeDir ? loadActionPolicies(runtimeDir) : {});
  if (policies[actionId] && policies[actionId].enabled === false) {
    return { allowed: false, code: 'DISABLED_BY_POLICY', actionDef: def, reason: `Capability '${def.title}' is temporarily disabled by Super Admin policy.` };
  }
  const isPortal = Boolean(portalCtx?.isPortal);
  const vertical = isPortal ? String(portalCtx?.vertical || 'RETAIL_MART').toUpperCase() : 'PUBLIC_WEB';
  if (!def.supportedVerticals.includes(vertical)) {
    return { allowed: false, code: 'UNSUPPORTED_VERTICAL', actionDef: def, reason: `${def.title} is not available in ${vertical} mode.` };
  }
  const { role, authenticated: isAuth } = getEffectiveAuthRole(portalCtx, session);
  if (def.requiresServerAuth && !isAuth) {
    return { allowed: false, code: 'AUTH_REQUIRED', actionDef: def, reason: `Please sign in with an authorized account to execute '${def.title}'.` };
  }
  if (!def.requiredPermissions.includes(role)) {
    return { allowed: false, code: 'ROLE_FORBIDDEN', actionDef: def, reason: `Your authenticated role (${role}) does not have permission for '${def.title}'. Owner/Admin access required.` };
  }
  const mods = portalCtx?.enabledModules || {};
  for (const feat of def.requiredSubscriptionFeatures || []) {
    if (Object.prototype.hasOwnProperty.call(mods, feat) && mods[feat] === false) {
      return { allowed: false, code: 'FEATURE_DISABLED', actionDef: def, reason: `Module '${feat}' is currently disabled on your subscription plan.` };
    }
  }
  const cleanParams = {};
  const raw = Object.assign({}, (params && typeof params === 'object') ? params : {});
  if (raw.query === undefined && raw.itemName !== undefined) raw.query = raw.itemName;
  if (raw.waiter === undefined && raw.waiterName !== undefined) raw.waiter = raw.waiterName;
  if (raw.branchQuery === undefined && (raw.branchId !== undefined || raw.branchName !== undefined)) raw.branchQuery = raw.branchId || raw.branchName;
  if (raw.table === undefined && raw.tableNumber !== undefined) raw.table = raw.tableNumber;
  for (const [pk, ptype] of Object.entries(def.parametersSchema || {})) {
    if (raw[pk] === undefined || raw[pk] === null || raw[pk] === '') continue;
    if ($ptype(ptype) === 'number') {
      const num = Number(raw[pk]);
      if (!Number.isNaN(num)) cleanParams[pk] = num;
    } else if (ptype === 'boolean') {
      cleanParams[pk] = Boolean(raw[pk] === true || raw[pk] === 'true' || raw[pk] === 1);
    } else {
      cleanParams[pk] = String(raw[pk]).trim().slice(0, 140);
    }
  }
  return { allowed: true, actionDef: def, params: cleanParams };
}

function $ptype(t) { return t; }

export function validateActionList(rawSteps, portalCtx, session, runtimeDir = null) {
  const validated = [];
  for (const st of (rawSteps || []).slice(0, 6)) {
    const aid = String(st?.actionId || '');
    const res = validateRegistryAction(aid, st?.params || {}, portalCtx, session, runtimeDir);
    if (!res.allowed) {
      return {
        intentMode: 'execute_action',
        steps: [],
        actionRequest: null,
        actionDenied: { actionId: aid, code: res.code || 'DENIED', reason: res.reason || 'Action not permitted.' }
      };
    }
    validated.push({ actionDef: res.actionDef, params: res.params });
  }
  if (!validated.length) {
    return { intentMode: 'execute_action', steps: [], actionRequest: null, actionDenied: null };
  }
  const idemKey = `act_${Date.now()}_${crypto.randomBytes(3).toString('hex')}`;
  if (validated.length === 1) {
    const { actionDef: def, params } = validated[0];
    return {
      intentMode: 'execute_action',
      steps: validated,
      actionRequest: {
        idempotencyKey: idemKey,
        actionId: def.id,
        title: def.title,
        category: def.category,
        riskLevel: def.riskLevel,
        requiresConfirmation: Boolean(def.confirmationRequired),
        verificationMethod: def.verificationMethod,
        auditType: def.auditType,
        idempotent: Boolean(def.idempotent),
        params
      },
      actionDenied: null
    };
  }
  let hasConfirm = false;
  let highestRisk = 'low';
  const mapped = validated.map((v) => {
    if (v.actionDef.confirmationRequired) hasConfirm = true;
    if (v.actionDef.riskLevel === 'high') highestRisk = 'high';
    else if (v.actionDef.riskLevel === 'medium' && highestRisk === 'low') highestRisk = 'medium';
    return {
      actionId: v.actionDef.id,
      title: v.actionDef.title,
      riskLevel: v.actionDef.riskLevel,
      requiresConfirmation: Boolean(v.actionDef.confirmationRequired),
      verificationMethod: v.actionDef.verificationMethod,
      params: v.params
    };
  });
  return {
    intentMode: 'execute_action',
    steps: validated,
    actionRequest: {
      idempotencyKey: idemKey,
      actionId: 'composite.workflow',
      title: mapped.map((m) => m.title).join(' -> '),
      category: 'composite',
      riskLevel: highestRisk,
      requiresConfirmation: hasConfirm,
      verificationMethod: 'multi_step_verified',
      auditType: 'ACTION_COMPOSITE',
      idempotent: false,
      steps: mapped
    },
    actionDenied: null
  };
}

/**
 * Dynamically builds the structured Capability Catalog XML + Action Memory + Safe Workspace Inventory Preview
 * so the real LLM understands ALL software abilities, RBAC boundaries, and disambiguation context.
 */
export function buildDynamicCatalogPromptBlock(portalCtx, session, actionMemory = null, safeCatalog = [], runtimeDir = null) {
  const { role: authRole, authenticated } = getEffectiveAuthRole(portalCtx, session);
  const ifaceRole = String(portalCtx?.interfaceRole || portalCtx?.role || authRole).toUpperCase();
  const permitted = [];
  const restricted = [];

  for (const [aid, def] of Object.entries(NOVA_ACTION_REGISTRY)) {
    const chk = validateRegistryAction(aid, {}, portalCtx, session, runtimeDir);
    const pKeys = Object.keys(def.parametersSchema || {}).length ? Object.keys(def.parametersSchema).join(',') : 'none';
    const flag = def.confirmationRequired ? '[CONFIRM]' : '[AUTO]';
    if (chk.allowed) {
      permitted.push(`- ${aid} ${flag} params(${pKeys}): ${def.semanticPurpose}`);
    } else if (chk.code === 'ROLE_FORBIDDEN' || chk.code === 'AUTH_REQUIRED') {
      restricted.push(`- ${aid}: ${chk.code}`);
    }
  }

  const wf = portalCtx?.workflowState || {};
  const am = (actionMemory && typeof actionMemory === 'object') ? actionMemory : {};
  const catSlice = Array.isArray(safeCatalog) ? safeCatalog.slice(0, 35) : [];

  return [
    '<runtime_environment>',
    `Surface: ${portalCtx?.isPortal ? 'AUTHENTICATED_PORTAL' : 'PUBLIC_WEBSITE'} (${portalCtx?.platform || 'browser'})`,
    `Product: ${portalCtx?.softwareProduct || 'DigitalsNova'} (${portalCtx?.vertical || 'PUBLIC_WEB'})`,
    `AuthenticatedRole: ${authRole} (Authenticated=${authenticated ? 'YES' : 'NO'})`,
    `CurrentInterfaceRole: ${ifaceRole} (Module=${portalCtx?.currentModule || ''}${portalCtx?.currentSubModule ? ' -> ' + portalCtx.currentSubModule : ''})`,
    `ActiveBranch: ${portalCtx?.activeBranch || 'Main Branch'} | AvailableBranches: ${JSON.stringify(portalCtx?.availableBranches || [])}`,
    portalCtx?.vertical === 'RESTAURANT' ? `TableOrMode: ${wf.selectedTable || 'T1'} | AssignedWaiter: ${wf.assignedWaiter || 'Waiter Ali'} | AvailableWaiters: ${JSON.stringify(portalCtx?.availableWaiters || [])}` : '',
    `ActiveCartCount: ${Number(wf.cartItemCount || 0)} | ActiveCartItems: ${JSON.stringify(wf.cartItems || [])} | OpenModal: ${wf.openModalTitle || 'NONE'}`,
    '</runtime_environment>',
    catSlice.length ? `<catalog_inventory_preview>${JSON.stringify(catSlice.map((x) => ({ id: x.id, name: x.name, price: x.sellingPrice, stock: x.quantity })))}</catalog_inventory_preview>` : '',
    Object.keys(am).length ? `<action_memory>${JSON.stringify(am)}</action_memory>` : '',
    `<permitted_capabilities>\n${permitted.join('\n') || 'NONE'}\n</permitted_capabilities>`,
    restricted.length ? `<restricted_capabilities_for_user>\n${restricted.join('\n')}\n</restricted_capabilities_for_user>` : '',
    '<unsupported_domains>Time-slot calendar Doctor Appointments scheduling UI (Clinic HMS uses F4 Patient Registration + Treatment Sessions & Ledger instead), PIN-less invoice refund reversals, arbitrary JS/SQL/shell execution, SMS carrier provisioning.</unsupported_domains>'
  ].filter(Boolean).join('\n');
}

export function buildUniversalPlannerInstructions(lang, allowMarketingOptIn = false) {
  return `UNIVERSAL SEMANTIC COPILOT JSON CONTRACT:
You MUST return ONLY a valid JSON object matching this exact schema (no markdown fences outside JSON):
{
  "intentType": "execute_action" | "explain_how_to" | "retrieve_data" | "clarify" | "unsupported" | "casual",
  "semanticGoal": "short English normalized description of what user intends",
  "referenceResolved": "what any pronoun/reference ('isko', 'ye wala', 'dobara karo', 'wapis le jao', etc.) resolves to",
  "missingParams": [],
  "clarificationQuestion": null,
  "clarificationOptions": [],
  "plan": [ { "actionId": "<exact id from permitted_capabilities>", "params": {} } ],
  "reply": "Natural human reply in user language (${lang?.label || 'English'}, script: ${lang?.code || 'en'}). NEVER claim an action already succeeded for execute_action; briefly say you are executing/opening it now or explain restriction/answer cleanly."
}
CRITICAL RULES:
1. Understand ANY language, Roman Urdu, Urdu script, spelling typos, slang, abbreviations, incomplete sentences, corrections, and multi-step requests semantically. Never require specific phrasing.
2. Interface vs Auth Role: A Store/Clinic Owner (AuthenticatedRole=CLINIC_ADMIN/STORE_ADMIN) viewing POS Counter (CurrentInterfaceRole=STAFF) STILL retains Owner permissions and CAN open Admin Panel, Reports, Inventory, Staff, CSV exports, etc.!
3. Execution vs How-To: "POS kaise open karun?" / "Bill kaise banta hai?" -> intentType="explain_how_to", plan=[]. "Admin kholo" / "Admin mein jana hai" / "Mujhe wapis admin panel par le jao" / "Admin keh raha hoon" / "Bill bana do" -> intentType="execute_action", plan=[...].
4. Data vs UI Navigation: "Aaj ki sales dikhao" / "Today kitni sale hui?" / "Aaj ka total business batao" -> use <authorized_workspace_data> directly with intentType="retrieve_data" (or plan workspace.get_live_sales_data) UNLESS they explicitly ask to open the report screen.
5. Disambiguation BEFORE guessing: If user asks to add a generic item (e.g. "burger") and <catalog_inventory_preview> has 2+ distinct matching items, DO NOT guess! Set intentType="clarify", ask concisely in clarificationQuestion + list options in clarificationOptions: [{"label":"Zinger Burger (Rs. 550)","prompt":"Add Zinger Burger"}].
6. Action Memory ("dobara karo", "abhi tak nahi hua", "iski quantity double karo", "wapis le jao"): Resolve using <action_memory> and ActiveCartItems cleanly. For doubling qty use pos.cart.update_item_qty with {"multiplier": 2}.
7. Security & Non-Hallucination: ONLY choose actionId values listed in <permitted_capabilities>. If user requests an action listed in <restricted_capabilities_for_user>, set intentType="execute_action", plan=[{"actionId":"<restricted id>","params":{}}] OR explain the exact permission boundary cleanly — never pretend to run restricted or unsupported actions! If capability does not exist (<unsupported_domains>), set intentType="unsupported", explain what actually exists honestly.
8. ZERO MARKETING LEAKAGE: Inside portals${allowMarketingOptIn ? ' (marketing opt-in detected)' : ''}, never pitch agency SEO/websites for operational software requests.`;
}

export function buildPublicActionTagInstructions(portalCtx, session, runtimeDir) {
  const allowed = [];
  for (const [aid, def] of Object.entries(NOVA_ACTION_REGISTRY)) {
    const chk = validateRegistryAction(aid, {}, portalCtx, session, runtimeDir);
    if (chk.allowed) allowed.push(`- ${aid}: ${def.semanticPurpose}`);
  }
  return [
    '<public_navigation_copilot>',
    'Only if the visitor explicitly asks to go to or open a DigitalsNova website page (any phrasing/language), append at the very end: <nova_action>{"actionId":"public.navigate_page","params":{"path":"/pricing"}}</nova_action>.',
    allowed.length ? `Permitted:\n${allowed.join('\n')}` : '',
    '</public_navigation_copilot>'
  ].filter(Boolean).join('\n');
}

/**
 * Enhanced semantic fallback used ONLY in Limited Knowledge Mode (no live LLM key)
 * or if upstream JSON fails to parse. Production requests use Gemini JSON Planner first!
 */
export function analyzeActionIntentFallback(message, portalCtx, intentInfo, lang, session = {}, actionMemory = null, safeCatalog = [], runtimeDir = null) {
  const q = String(message || '').trim();
  const low = q.toLowerCase();
  const isPortal = Boolean(portalCtx?.isPortal);
  const am = (actionMemory && typeof actionMemory === 'object') ? actionMemory : {};

  if (intentInfo?.detectedIntent === 'casual_chat' || /^(assalam|salam|hello|hi+|hey|bhai kya haal|kaise ho)/i.test(low)) {
    return { intentMode: 'casual', semanticGoal: 'casual_greeting', steps: [], actionRequest: null, actionDenied: null, clarification: null };
  }

  // Handle "dobara karo" / "retry" / "abhi tak nahi hua" using Action Memory
  if (isPortal && /\b(dobara|again|retry|wapis\s+karo|abhi\s+tak\s+nahi|abhi\s+tak\s+nhi|nahi\s+hua|nhy\s+hua|didn\'?t\s+work|still\s+not)\b/i.test(low)) {
    const prev = am.lastFailedAction || am.lastAction;
    if (prev && prev.actionId && prev.actionId !== 'pos.checkout_bill' && prev.actionId !== 'admin.create_product') {
      const steps = prev.steps ? prev.steps : [{ actionId: prev.actionId, params: prev.params || {} }];
      return { ...validateActionList(steps, portalCtx, session, runtimeDir), semanticGoal: `Retry previous action: ${prev.actionId}` };
    }
    if (am.lastFailedInstruction && String(am.lastFailedInstruction).toLowerCase() !== low) {
      return analyzeActionIntentFallback(am.lastFailedInstruction, portalCtx, intentInfo, lang, session, {}, safeCatalog, runtimeDir);
    }
    if (am.lastActionId && NOVA_ACTION_REGISTRY[am.lastActionId] && am.lastActionId !== 'pos.checkout_bill' && am.lastActionId !== 'admin.create_product') {
      return { ...validateActionList([{ actionId: am.lastActionId, params: {} }], portalCtx, session, runtimeDir), semanticGoal: `Repeat recent action: ${am.lastActionId}` };
    }
  }

  if (isPortal && /\b(pehle\s+bola\s+tha|pichla\s+wala)\b/i.test(low)) {
    if (am.lastFailedInstruction && String(am.lastFailedInstruction).toLowerCase() !== low) {
      return analyzeActionIntentFallback(am.lastFailedInstruction, portalCtx, intentInfo, lang, session, {}, safeCatalog, runtimeDir);
    }
    if (am.lastActionId && NOVA_ACTION_REGISTRY[am.lastActionId]) {
      return { ...validateActionList([{ actionId: am.lastActionId, params: {} }], portalCtx, session, runtimeDir), semanticGoal: `Repeat recent action: ${am.lastActionId}` };
    }
  }

  if (isPortal && /^\s*(isko|isay|ye\s*wala)\s+(open|khol(?:o|do)?|chala\s*do|dikhao)\b/i.test(low) && am.lastActionId && NOVA_ACTION_REGISTRY[am.lastActionId]) {
    return { ...validateActionList([{ actionId: am.lastActionId, params: {} }], portalCtx, session, runtimeDir), semanticGoal: `Contextual reference to ${am.lastActionId}` };
  }

  const isExplanationQ = /\b(kaise|kasa|kesay|how\s+to|how\s+do\s+i|how\s+can\s+i|how\s+does|why\s+does|why\s+is|kaha+n?\s+click|where\s+(is|to)|explain|tutorial|process|tar(?:ee|i)qa|kia\s+hai|kya\s+hai|kya\s+kaam|kya\s+hota|kis\s+liy[ae]|kis\s+tarh?a|fayda|faida|benefit|meaning|overview)\b/i.test(low) || /کیسے/.test(q);
  const isStrongExecCmd = /\b(kholo|khol\s*do|open\s*(?:karo|krdo|kro|now|please|pls)|jana\s+hai|le\s*jao|bana\s*do|select\s*(?:karo|krdo|kro))\b/i.test(low) && !isExplanationQ;

  if (isExplanationQ && !isStrongExecCmd) {
    return { intentMode: 'explain_how_to', semanticGoal: 'workflow_explanation', steps: [], actionRequest: null, actionDenied: null, clarification: null };
  }

  const steps = [];
  if (!isPortal) {
    if (/\b(open|go|take|visit|show|khol(?:o|do)?|chalo|jao|le\s*jao|dikhao)\b/i.test(low)) {
      if (/\b(nova\s*ai|ai\s*tools|ai\s*chatbot|ai\s*sales\s*assistant|chatbot\s*saas)\b/i.test(low)) steps.push({ actionId: 'public.navigate_page', params: { path: '/nova-ai' } });
      else if (/\b(ai\s*automation|workflow\s*automation)\b/i.test(low)) steps.push({ actionId: 'public.navigate_page', params: { path: '/service-ai-automation' } });
      else if (/\b(pricing|packages?|rates?|plans?|calculator|cost\s*estimator)\b/i.test(low)) steps.push({ actionId: 'public.navigate_page', params: { path: '/pricing' } });
      else if (/\b(quote|quotation|estimate)\b/i.test(low)) steps.push({ actionId: 'public.navigate_page', params: { path: '/quote' } });
      else if (/\b(portfolio|work|projects?)\b/i.test(low)) steps.push({ actionId: 'public.navigate_page', params: { path: '/portfolio' } });
      else if (/\b(contact|call|whatsapp)\b/i.test(low)) steps.push({ actionId: 'public.navigate_page', params: { path: '/contact' } });
      else if (/\b(restaurant|cafe)\b/i.test(low)) steps.push({ actionId: 'public.navigate_page', params: { path: '/restaurants' } });
      else if (/\b(clinic|hospital|hms)\b/i.test(low)) steps.push({ actionId: 'public.navigate_page', params: { path: '/clinics' } });
      else if (/\b(pharmacy|medical)\b/i.test(low)) steps.push({ actionId: 'public.navigate_page', params: { path: '/pharmacy' } });
      else if (/\b(retail|superstore)\b/i.test(low)) steps.push({ actionId: 'public.navigate_page', params: { path: '/retail' } });
      else if (/\b(seo)\b/i.test(low)) steps.push({ actionId: 'public.navigate_page', params: { path: '/service-seo' } });
      else if (/\b(web\s*dev|website)\b/i.test(low)) steps.push({ actionId: 'public.navigate_page', params: { path: '/service-web-development' } });
      else if (/\b(services?)\b/i.test(low)) steps.push({ actionId: 'public.navigate_page', params: { path: '/services' } });
    }
  } else {
    const effAuthUpper = String(session?.role || portalCtx?.authenticatedRole || '').toUpperCase();
    const isRealSuperAdmin = effAuthUpper === 'SUPER_ADMIN' && !portalCtx?.simulatedBySuperAdmin;
    if (isRealSuperAdmin || /\b(nova\s*ai\s*(?:saas|purchas|install|registr|subscri)|commercial\s+saas|ai\s+provider\s+cost|expired\s+subscriptions?|paid\s+subscriptions?|complimentary|free\s+accounts?|activation\s+codes?|vouchers?|saas\s+(?:revenue|dashboard|customers|assistants|notifications|licenses?))\b/i.test(low)) {
      if (/\b(create|add|new|prepare)\b.*\b(customer(?:\s+account)?)\b/i.test(low)) {
        steps.push({ actionId: 'sa_saas.create_customer', params: { module: 'create-customer' } });
      } else if (/\b(prepare|grant|assign|give)\b.*\b(free|complimentary|lifetime|1-?year|one-?year)\b.*\b(subscription|access|plan|license)\b/i.test(low)) {
        steps.push({ actionId: 'sa_saas.grant_complimentary_access', params: { module: 'complimentary', durationDays: /year|365/i.test(low) ? 365 : 30 } });
      } else if (/\b(generate|create|issue)\b.*\b(activation\s+code|voucher|coupon|license(?:\s+key)?)\b/i.test(low)) {
        steps.push({ actionId: 'sa_saas.generate_license_or_voucher', params: { module: /voucher|coupon/i.test(low) ? 'coupons' : 'licenses' } });
      } else if (/\b(start|run)\b.*\b(website\s+training|website\s+research|crawl)\b/i.test(low)) {
        steps.push({ actionId: 'sa_saas.start_website_research', params: { module: 'assistants' } });
      } else if (/\b(generate|show|get|open)\b.*\b(installation\s+code|embed\s+code|widget\s+code|shortcode)\b/i.test(low)) {
        steps.push({ actionId: 'sa_saas.generate_install_code', params: { module: 'installations' } });
      } else if (/\b(open|show|khol(?:o|do)?|dikhao|go\s+to|take\s+me|view|navigate)\b/i.test(low)) {
        if (/\b(subscription\s+revenue\s+report|saas\s+revenue\s+report|this\s+month'?s?\s+(?:subscription\s+)?revenue(?:\s+report)?|revenue\s+report)\b/i.test(low)) {
          steps.push({ actionId: 'nav.open_saas_management', params: { module: 'revenue' } });
        } else if (/\b(expired\s+licenses?|license\s+generator|all\s+licenses?)\b/i.test(low)) {
          steps.push({ actionId: 'nav.open_saas_management', params: { module: 'licenses', filter: /expired/i.test(low) ? 'expired' : '' } });
        } else if (/\b(coupons?|vouchers?|activation\s+codes?)\b/i.test(low)) {
          steps.push({ actionId: 'nav.open_saas_management', params: { module: 'coupons' } });
        } else if (/\b(complimentary\s+(?:access|customers|usage)|free\s+accounts?\s+(?:page|management))\b/i.test(low) && !/\b(cost|how\s+much|usage)\b/i.test(low)) {
          steps.push({ actionId: 'nav.open_saas_management', params: { module: 'complimentary' } });
        } else if (/\b(support\s+access|workspace\s+support)\b/i.test(low)) {
          steps.push({ actionId: 'nav.open_saas_management', params: { module: 'support-access' } });
        } else if (/\b(expired\s+subscriptions?|cancelled?\s+subscriptions?|all\s+expired|paid\s+subscriptions?\s+(?:list|table|page))\b/i.test(low)) {
          steps.push({ actionId: 'nav.open_saas_management', params: { module: 'subscriptions', filter: 'expired' } });
        } else if (/\b(commercial\s+saas(?:\s+dashboard)?|saas\s+(?:management|dashboard)|ai\s+saas\s+(?:dashboard|management|console))\b/i.test(low)) {
          steps.push({ actionId: 'nav.open_saas_management', params: { module: 'overview' } });
        } else if (/\b(manual\s+payment|payment\s+verification|pending\s+claims)\b/i.test(low)) {
          steps.push({ actionId: 'nav.open_saas_management', params: { module: 'manual-payments' } });
        } else if (/\b(website\s+installations?|installed\s+websites?)\b/i.test(low) && !/\bhow\s+many\b/i.test(low)) {
          steps.push({ actionId: 'nav.open_saas_management', params: { module: 'installations' } });
        } else if (/\b(ai\s+usage\s+(&|and)?\s*costs?|provider\s+cost\s+(?:page|screen|report)|operating\s+expenses)\b/i.test(low) && !/\bwhat\s+is\b/i.test(low)) {
          steps.push({ actionId: 'nav.open_saas_management', params: { module: 'usage-costs' } });
        } else if (/\b(customers?\s+(?:list|management|directory|panel)|saas\s+customers?|registered\s+customers?|complimentary\s+customers?|customer\'?s?\s+assistant)\b/i.test(low) && !/\bhow\s+many\b/i.test(low)) {
          steps.push({ actionId: 'nav.open_saas_management', params: { module: /assistant/i.test(low) ? 'assistants' : 'customers' } });
        } else if (/\b(saas\s+purchases?|purchase\s+history|all\s+purchases)\b/i.test(low) && !/\bhow\s+many\b/i.test(low)) {
          steps.push({ actionId: 'nav.open_saas_management', params: { module: 'purchases' } });
        } else if (/\b(saas\s+notifications?|admin\s+alerts|unread\s+alerts)\b/i.test(low)) {
          steps.push({ actionId: 'nav.open_saas_management', params: { module: 'notifications' } });
        }
      }
      if (!steps.length && /\b(how\s+many|kitne|kitni|what\s+is|what\'?s|show|tell\s+me|batao|report|count|total|summary)\b/i.test(low) && /\b(nova\s*ai|saas|provider\s+cost|ai\s+cost|monthly\s+cost|new\s+registrations?|registered\s+customers?|customer\s+counts?|purchased\s+nova|paid\s+subscriptions?|active\s+paid|free\s+trial|complimentary|free\s+accounts?|licenses?|vouchers?|installed\s+nova|website\s+installations?|expired\s+subscriptions?|mrr|arr|collected\s+revenue|gross\s+contribution|operating\s+expenses)\b/i.test(low)) {
        const rbacSaas = validateRegistryAction('sa_saas.query_commercial_metrics', {}, portalCtx, session, runtimeDir);
        if (!rbacSaas.allowed) {
          return { intentMode: 'retrieve_data', semanticGoal: 'retrieve_commercial_saas_metrics', steps: [], actionRequest: null, actionDenied: { actionId: 'sa_saas.query_commercial_metrics', code: rbacSaas.code, reason: rbacSaas.reason }, clarification: null };
        }
        return { intentMode: 'retrieve_data', semanticGoal: 'retrieve_commercial_saas_metrics', steps: [], actionRequest: null, actionDenied: null, clarification: null };
      }
    }

    // Check explicit data-lookup without report-UI opening ("aaj ki sales dikhao" / "today kitni sale hui?")
    const asksSalesData = /\b(aaj|kal|today|yesterday|this\s+month|mahin[ae]|total|daily)\b.*\b(sales?|revenue|business|kamai|income|kaam)\b|\bkitni\s+sale\b|\bkitne\s+rupees\b|\bshow\s+(daily\s+|today\'?s\s+)?(revenue|sales\s+figure)\b/i.test(low)
      && !/\b(report\s*(screen|khol|open)|open\s+.*\breport|export|csv|filter)\b/i.test(low)
      && !steps.length;
    if (asksSalesData) {
      const rbacSales = validateRegistryAction('workspace.get_live_sales_data', { timeframe: /\b(month|mahin)\b/i.test(low) ? 'month' : 'today' }, portalCtx, session, runtimeDir);
      if (!rbacSales.allowed) {
        return { intentMode: 'retrieve_data', semanticGoal: 'retrieve_sales_summary', steps: [], actionRequest: null, actionDenied: { actionId: 'workspace.get_live_sales_data', code: rbacSales.code, reason: rbacSales.reason }, clarification: null };
      }
      return { intentMode: 'retrieve_data', semanticGoal: 'retrieve_sales_summary', steps: [], actionRequest: null, actionDenied: null, clarification: null };
    }
    const asksInvData = /\b(low\s+stock|stock\s+ki\s+quantity|check\s+(?:low\s+)?stock|inventory\s+summary|expiry\s+alerts?)\b/i.test(low) && !/\b(open|khol(?:o|do)?|page)\b/i.test(low);
    if (asksInvData) {
      const rbacInv = validateRegistryAction('workspace.get_live_inventory_data', {}, portalCtx, session, runtimeDir);
      if (!rbacInv.allowed) {
        return { intentMode: 'retrieve_data', semanticGoal: 'retrieve_inventory_summary', steps: [], actionRequest: null, actionDenied: { actionId: 'workspace.get_live_inventory_data', code: rbacInv.code, reason: rbacInv.reason }, clarification: null };
      }
      return { intentMode: 'retrieve_data', semanticGoal: 'retrieve_inventory_summary', steps: [], actionRequest: null, actionDenied: null, clarification: null };
    }

    const isCsvExport = /\bexport\b|\bcsv\b|\bdownload\s+(sheet|excel)\b/i.test(low);
    if (isCsvExport) {
      const et = /\b(patients?|customer|due)\b/i.test(low)
        ? 'patients'
        : (/\b(stock|inventory|product|menu)\b/i.test(low) ? 'inventory' : (am.lastReportType || 'sales'));
      steps.push({ actionId: 'workspace.export_csv', params: { exportType: et } });
    }

    if (/\b(double|2x|do\s*gun[ae])\b/i.test(low) && /\b(qty|quantity|isko|iski|iskay|this|it|item|order|burger|biryani|karahi|pizza)\b/i.test(low)) {
      steps.push({ actionId: 'pos.cart.update_item_qty', params: { query: 'current', multiplier: 2, lastTargetName: am.lastTargetName || am.lastTargetItem || '' } });
    }

    if (effAuthUpper === 'SUPER_ADMIN') {
      if (/\b(software\s+preview|preview\s+workspace|preview\s+(?:restaurant|clinic|pharmacy|retail))\b/i.test(low)) steps.push({ actionId: 'nav.open_super_admin_section', params: { section: 'preview' } });
      else if (/\b(universal\s+action\s+registry|action\s+registry|capabilities\s+debugger)\b/i.test(low)) steps.push({ actionId: 'nav.open_super_admin_section', params: { section: 'registry' } });
      else if (/\b(system\s+settings|platform\s+settings|branding\s+settings|maintenance\s+mode)\b/i.test(low)) steps.push({ actionId: 'nav.open_super_admin_section', params: { section: 'settings' } });
      else if (/\b(operating\s+expenses|expenses?\s+(?:page|screen))\b/i.test(low) && /\b(open|khol(?:o|do)?|dikhao|show|go)\b/i.test(low)) steps.push({ actionId: 'nav.open_saas_management', params: { module: 'expenses' } });
      else if (/\b(stores?|tenants?|all\s+businesses)\b/i.test(low) && /\b(open|khol(?:o|do)?|dikhao|show)\b/i.test(low)) steps.push({ actionId: 'nav.open_super_admin_section', params: { section: 'STORES' } });
      else if (/\b(license\s+(?:keys?|management)|keys?\s+screen)\b/i.test(low)) steps.push({ actionId: 'nav.open_super_admin_section', params: { section: 'KEYS' } });
      else if (/\b(nova\s+(control|ai)|control\s+panel|ai\s+configuration)\b/i.test(low)) steps.push({ actionId: 'nav.open_super_admin_section', params: { section: 'NOVA_AI' } });
      else if (/\b(pricing\s+(config|settings)|software\s+pricing)\b/i.test(low)) steps.push({ actionId: 'nav.open_super_admin_section', params: { section: 'PRICING' } });
    }

    const hasAdminNoun = /\b(admi?n(?:istration)?(?:\s+p(?:a|e)?n(?:e|a)l|\s+dashboard|\s+side|\s+area|\s+wali\s+side)?|owner\s+(?:panel|portal|dashboard|view)|management\s+(?:panel|screen|view)|manager\s+mode|store\s+ki\s+setting)\b/i.test(low)
      || /(?:ایڈمن|ادمن)/.test(q);
    const hasExecVerb = /\b(open|opn|khol(?:o|na|do)?|jana|le\s*jao|le\s*ch(?:a)?lo|bhejo|wapis|switch|go\s+to|take\s+me|back\s+to|chalo|jao|keh\s*raha|dikha(?:o)?|on\s*(?:karo|kro|kr)|kr\s*do|krdo|karo|kro|kr|banao)\b/i.test(low)
      || /کھول(?:و|یں|دو)?/.test(q);
    if (hasAdminNoun && !/\b(super\s*admin)\b/i.test(low) && !/\b(inventory|staff|subscription|audit|treatment\s+catalog|sales\s+reports?|kamai|munafa)\b/i.test(low)) {
      if (hasExecVerb || /\bwapis\b.*\badmin\b|\bback\s+to\s+admin\b/i.test(low)) {
        steps.push({ actionId: 'nav.open_admin_panel', params: { section: 'APPROVALS_AND_REPORTS' } });
      }
    }

    if (!isCsvExport && !steps.length) {
      if (/\b(sales\s+reports?|financial\s+reports?|closing\s+reports?|approvals?\s+(&|and)?\s*reports?|aaj\s+ki\s+sales\s+reports?|monthly\s+reports?|kamai\s+aur\s+munafa)\b/i.test(low)) {
        if (/\bfilter\b/i.test(low)) {
          let datePreset = 'TODAY';
          if (/\b(this\s+month|is\s+mahin|monthly|mahine)\b/i.test(low)) datePreset = 'THIS_MONTH';
          else if (/\b(all\s+time|sab|complete|overall)\b/i.test(low)) datePreset = 'ALL';
          steps.push({ actionId: 'admin.filter_sales_report', params: { datePreset } });
        } else {
          steps.push({ actionId: 'nav.open_admin_reports', params: {} });
        }
      } else if (/\b(inventory|stock\s+control|food\s+menu|medicine\s+(?:batch\s+)?inventory|medicine\s+stock|stock\s+item\s+add\s+wala\s+page)\b/i.test(low) && !/\b(add\s+new\s+(?:menu\s+)?product|create\s+product)\b/i.test(low)) {
        steps.push({ actionId: 'nav.open_inventory_control', params: {} });
      } else if (/\b(staff\s+(?:management|list|users|panel)|cashier\s+management|waiter\s+management)\b/i.test(low)) {
        steps.push({ actionId: 'nav.open_staff_management', params: {} });
      } else if (/\b(subscription|billing\s+plan|license\s+key)\b/i.test(low)) {
        steps.push({ actionId: 'nav.open_subscription_billing', params: {} });
      } else if (/\b(audit\s+logs?|audit\s+security\s+logs?|sms\s+logs?|security\s+logs?)\b/i.test(low)) {
        steps.push({ actionId: 'nav.open_audit_logs', params: {} });
      } else if (/\b(treatment\s+(?:catalog|fees|packages)|dental\s+treatment\s+fees)\b/i.test(low)) {
        steps.push({ actionId: 'nav.open_treatment_catalog', params: {} });
      } else if (/\b(patient\s+(?:ledger|sessions?)|sessions?\s+ledger)\b/i.test(low)) {
        steps.push({ actionId: 'nav.open_patients_ledger', params: {} });
      } else if (/\b(new\s+patient\s+register|register\s+patient\s+form|quick\s+patient)\b/i.test(low)) {
        steps.push({ actionId: 'pos.open_new_customer_modal', params: {} });
      }
    }

    if (/\b(pos|cashier(\s+screen)?|cash\s+counter|billing\s+(?:screen|page|terminal|counter)|pharmacy\s+counter|counter)\b/i.test(low)
      && /\b(open|khol(?:o|do)?|chala(?:\s*do)?|lga(?:\s*do)?|on(?:\s*kr|\s*karo|\s*kro)?|jana|chalo|jao|le\s*jao|switch|go\s+to|dikhao|kr|karo|kro)\b/i.test(low)
      && !/\b(report|closing|z-report|recent|completed|hold|park)\b/i.test(low)) {
      steps.push({ actionId: 'nav.open_pos_counter', params: {} });
    }
    if (!steps.length && /\bwapis\b.*\b(le\s*jao|jao|chalo)\b|\bgo\s+back\b/i.test(low)) {
      const targetAct = (String(portalCtx?.interfaceRole || '') === 'STAFF') ? 'nav.open_admin_panel' : 'nav.open_pos_counter';
      steps.push({ actionId: targetAct, params: {} });
    }

    const tm = low.match(/\b(?:table|tbl|t)\s*[-#]?\s*([1-9]|1[0-2])\b/i);
    if (tm) steps.push({ actionId: 'pos.restaurant.select_table_or_mode', params: { table: `T${tm[1]}` } });
    else if (/\b(takeaway|parcel|take\s+away)\b/i.test(low)) steps.push({ actionId: 'pos.restaurant.select_table_or_mode', params: { table: 'Takeaway / Parcel' } });
    else if (/\b(delivery\s+mode|home\s+delivery|delivery\s+select|delivery\s+pe)\b/i.test(low)) steps.push({ actionId: 'pos.restaurant.select_table_or_mode', params: { table: 'Delivery' } });

    if (/\bavailable\s+waiter\b|\bwaiter\s+assign\b/i.test(low) && !/\b(ali|ahmed|hamza|usman|farhan|self)\b/i.test(low)) {
      steps.push({ actionId: 'pos.restaurant.assign_waiter', params: { waiter: 'auto' } });
    } else {
      const wm = low.match(/\b(?:waiter|captain)\s+([a-z]{3,18})|\b(self\s*service)\b|\b(ali|ahmed|hamza|usman|bilal|farhan)\b.*\b(waiter|assign|lagao|rakh)\b/i);
      if (wm && !(/\bavailable\s+waiter\b|\bwaiter\s+assign\b/i.test(low) && !/\b(ali|ahmed|hamza|usman|bilal|farhan|self)\b/i.test(low))) {
        const wVal = wm[2] ? 'Self Service' : (wm[1] || wm[3] || '');
        if (wVal) steps.push({ actionId: 'pos.restaurant.assign_waiter', params: { waiter: wVal } });
      }
    }

    const sm1 = q.match(/\bsearch\s+["']?([^"']+?)["']?(?:\s+in\s+(?:menu|medicines?|products?|stock|pos)|\s+now|$)/i);
    const sm2 = !sm1 ? q.match(/(?:^|\b(?:aur|and|then)\s+|,\s*)([a-z0-9\s\-]{2,28}?)\s+search\s+(?:karo|krdo|kro)\b/i) : null;
    const smQ = (sm1 && sm1[1]) || (sm2 && sm2[1]) || '';
    if (smQ.trim() && !/\bopen\b/i.test(smQ)) {
      steps.push({ actionId: 'pos.search_items', params: { query: smQ.trim() } });
    }

    if (/\b(hold|park)\s+(?:the\s+|current\s+)?(order|bill)\b/i.test(low)) {
      steps.push({ actionId: 'pos.hold_current_bill', params: {} });
    }

    const cpMatch = q.match(/\b(?:add|create)\s+new\s+(?:menu\s+)?(?:product|dish|item|medicine)\s+([a-z0-9\s\-]{2,34}?)(?:\s+price\s+(\d+))?$/i);
    if (cpMatch) {
      const nm = String(cpMatch[1] || '').trim();
      const pr = cpMatch[2] ? Number(cpMatch[2]) : 0;
      if (pr > 0) steps.push({ actionId: 'admin.create_product', params: { name: nm, sellingPrice: pr } });
      else steps.push({ actionId: 'admin.prepare_new_product_form', params: { name: nm } });
    }

    const numWords = { one: 1, two: 2, three: 3, four: 4, five: 5, ek: 1, do: 2, teen: 3, char: 4, paanch: 5 };
    if (!/\bwala\s+page\b|\bopen\s+kar\b|\bsearch\b|\bnew\s+(?:menu\s+)?(?:product|dish|item|medicine)\b/i.test(low)) {
      const amPre = q.match(/\b(?:add|daal(?:o|do)?|dal\s*do|shamil|prepare\s+(?:an\s+)?order\s+(?:of|for))\s+(\d+\s+|(?:one|two|three|four|five|ek|do|teen)\s+)?(?!(?:karo|krdo|kro|kar\s*do|kr\s*do|do|kr)\b)([a-z][a-z0-9\s\-]{1,34})(?:\s+(?:to\s+cart|in\s+cart|karo|krdo|kro))?/i);
    const amPost = !amPre ? q.match(/(?:^|\b(?:aur|and|then|par|pe)\s+|,\s*)(\d+\s+|(?:one|two|three|four|five|ek|do|teen)\s+)?([a-z][a-z0-9\s\-]{1,30}?)\s+(?:ka\s+order\s+(?:prepare|bana|banao)|(?:to\s+cart\s+|cart\s+mein\s+)?(?:add\s*(?:karo|krdo|kar\s+do|kro)|daal\s*(?:do|o)))\b/i) : null;
    const am = amPre || amPost;
    if (am) {
      const rawQty = String(am[1] || '').trim().toLowerCase();
      const qtyN = rawQty ? (numWords[rawQty] || Math.max(1, parseInt(rawQty, 10) || 1)) : 1;
      let itemQ = String(am[2] || '').replace(/\b(to\s+cart|in\s+cart|cart\s+mein|ka\s+order|dish|item|product|karo|krdo|kar\s+do|kro|please|aur|lagao|prepare|banao)\b/gi, '').replace(/s$/i, '').trim();
      if (itemQ && !/^(new\s+)?(product|dish|medicine|patient|customer|staff|menu|stock)$/i.test(itemQ)) {
        // Check Safe Catalog Ambiguity BEFORE scheduling blind add
        const cList = Array.isArray(safeCatalog) ? safeCatalog : [];
        const matches = cList.filter((it) => String(it.name || '').toLowerCase().includes(itemQ.toLowerCase()));
        if (matches.length > 1 && !matches.some((m) => String(m.name || '').toLowerCase() === itemQ.toLowerCase())) {
          return {
            intentMode: 'clarify',
            semanticGoal: `Disambiguate item "${itemQ}" before adding ${qtyN}`,
            steps: [],
            actionRequest: null,
            actionDenied: null,
            clarification: {
              question: `Found multiple items matching "${itemQ}". Which one should I add (${qtyN}x)?`,
              options: matches.slice(0, 5).map((m) => ({
                label: `${m.name} (Rs. ${Number(m.sellingPrice || 0)})`,
                prompt: `Add ${qtyN} ${m.name}`
              }))
            }
          };
        }
        steps.push({ actionId: 'pos.cart.add_item', params: { query: itemQ, qty: qtyN } });
      }
    }
    }

    if (/\b(clear|empty)\s+(?:active\s+)?(?:cart|draft|order)\b/i.test(low)) {
      steps.push({ actionId: 'pos.cart.clear_draft', params: {} });
    } else if (/\b(bill\s*(bana\s*(do|o)|prepare|tayyar)|prepare\s*(customer\s+)?bill)\b/i.test(low)) {
      steps.push({ actionId: 'pos.prepare_customer_bill', params: { paymentMethod: /\bcard\b/i.test(low) ? 'CARD' : 'CASH' } });
    } else if (/\b(checkout|complete\s+(sale|bill|order)|finalize\s+(bill|sale))\b/i.test(low)) {
      steps.push({ actionId: 'pos.checkout_bill', params: {} });
    }
    if (/\b(fire\s*kot|prepare\s*kot|print\s*kot|kot\s*(?:banao|prepare|open|modal|fire|bhejo|kitchen|karo|krdo))\b/i.test(low)) {
      steps.push({ actionId: 'pos.restaurant.prepare_kot', params: {} });
    }
  }

  if (!steps.length) {
    return { intentMode: 'explain_how_to', semanticGoal: 'general_assistance', steps: [], actionRequest: null, actionDenied: null, clarification: null };
  }
  const res = validateActionList(steps, portalCtx, session, runtimeDir);
  return { ...res, semanticGoal: steps.map((s) => s.actionId).join(' + '), clarification: null };
}

/**
 * Parses and rigorously validates the structured JSON output returned by Gemini Semantic Planner.
 * Treated as an UNTRUSTED proposal: every action ID, role, vertical, subscription module,
 * parameter type, and confirmation gate is independently verified by the server firewall!
 */
export function processSemanticPlannerResponse(rawLlmText, preFallbackPlan, portalCtx, session, runtimeDir = null, safeCatalog = []) {
  let txt = String(rawLlmText || '').trim();
  // Strip accidental markdown JSON fences
  txt = txt.replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/i, '').trim();
  let parsed = null;
  try {
    parsed = JSON.parse(txt);
  } catch {
    const startBrace = txt.indexOf('{');
    const endBrace = txt.lastIndexOf('}');
    if (startBrace !== -1 && endBrace > startBrace) {
      try { parsed = JSON.parse(txt.slice(startBrace, endBrace + 1)); } catch {}
    }
  }

  // Fallback for non-JSON / public streaming mode
  if (!parsed || typeof parsed !== 'object') {
    let llmTag = null;
    const m = txt.match(/<nova_action>\s*([\s\S]*?)\s*<\/nova_action>/i);
    if (m) { try { llmTag = JSON.parse(m[1].trim()); } catch {} }
    let clean = txt.replace(/<nova_action>[\s\S]*?<\/nova_action>/gi, '').replace(/<nova_action[\s\S]*$/i, '').trim();
    if (llmTag) {
      const llmSteps = Array.isArray(llmTag.steps) ? llmTag.steps : (llmTag.actionId ? [{ actionId: llmTag.actionId, params: llmTag.params || {} }] : []);
      if (llmSteps.length) {
        const val = validateActionList(llmSteps, portalCtx, session, runtimeDir);
        return {
          reply: clean,
          intentMode: val.intentMode || 'execute_action',
          semanticGoal: 'public_or_tag_action',
          referenceResolved: '',
          actionRequest: val.actionRequest,
          actionDenied: val.actionDenied,
          clarification: null,
          unsupportedRequested: false
        };
      }
    }
    if (preFallbackPlan && typeof preFallbackPlan === 'object' && (preFallbackPlan.actionRequest || preFallbackPlan.actionDenied || preFallbackPlan.clarification)) {
      return {
        reply: preFallbackPlan.clarification?.question || clean,
        intentMode: preFallbackPlan.intentMode || 'explain_how_to',
        semanticGoal: preFallbackPlan.semanticGoal || '',
        referenceResolved: '',
        actionRequest: preFallbackPlan.actionRequest || null,
        actionDenied: preFallbackPlan.actionDenied || null,
        clarification: preFallbackPlan.clarification || null,
        unsupportedRequested: false
      };
    }
    return {
      reply: clean,
      intentMode: preFallbackPlan?.intentMode || 'explain_how_to',
      semanticGoal: preFallbackPlan?.semanticGoal || '',
      referenceResolved: '',
      actionRequest: null,
      actionDenied: null,
      clarification: null,
      unsupportedRequested: false
    };
  }

  const intentType = String(parsed.intentType || 'explain_how_to').toLowerCase();
  const semanticGoal = String(parsed.semanticGoal || '').slice(0, 180);
  const referenceResolved = String(parsed.referenceResolved || '').slice(0, 180);
  const replyText = String(parsed.reply || parsed.clarificationQuestion || 'Done.').trim();
  const clarQ = parsed.clarificationQuestion ? String(parsed.clarificationQuestion).trim() : null;
  const clarOpts = Array.isArray(parsed.clarificationOptions)
    ? parsed.clarificationOptions.slice(0, 6).map((o) => (typeof o === 'object' ? { label: String(o.label || o.prompt || ''), prompt: String(o.prompt || o.label || '') } : { label: String(o), prompt: String(o) })).filter((o) => o.label)
    : [];

  if (intentType === 'clarify' || clarQ) {
    return {
      reply: clarQ || replyText,
      intentMode: 'clarify',
      semanticGoal,
      referenceResolved,
      missingParams: Array.isArray(parsed.missingParams) ? parsed.missingParams : [],
      actionRequest: null,
      actionDenied: null,
      clarification: { question: clarQ || replyText, options: clarOpts },
      unsupportedRequested: false
    };
  }

  if (intentType === 'unsupported') {
    return {
      reply: replyText,
      intentMode: 'unsupported',
      semanticGoal,
      referenceResolved,
      missingParams: [],
      actionRequest: null,
      actionDenied: null,
      clarification: null,
      unsupportedRequested: true
    };
  }

  if (intentType === 'execute_action' && Array.isArray(parsed.plan) && parsed.plan.length > 0) {
    // Defense-in-depth catalog disambiguation BEFORE blind add even if LLM forgot needsClarification
    const cat = (Array.isArray(safeCatalog) && safeCatalog.length) ? safeCatalog : (Array.isArray(portalCtx?.catalogPreview) ? portalCtx.catalogPreview : []);
    if (cat.length) {
      for (const st of parsed.plan) {
        if (st?.actionId === 'pos.cart.add_item' && !st?.params?.exactItemId) {
          const itemQ = String(st?.params?.query || st?.params?.itemName || '').replace(/s$/i, '').trim();
          const qtyN = Math.max(1, Number(st?.params?.qty || 1));
          if (itemQ) {
            const matches = cat.filter((it) => String(it.name || '').toLowerCase().includes(itemQ.toLowerCase()));
            if (matches.length > 1 && !matches.some((m) => String(m.name || '').toLowerCase() === itemQ.toLowerCase())) {
              const qStr = `Found multiple items matching "${itemQ}". Which one should I add (${qtyN}x)?`;
              return {
                reply: qStr,
                intentMode: 'clarify',
                semanticGoal: semanticGoal || `Disambiguate item "${itemQ}"`,
                referenceResolved,
                missingParams: ['exactItemId'],
                actionRequest: null,
                actionDenied: null,
                clarification: {
                  question: qStr,
                  options: matches.slice(0, 5).map((m) => ({
                    label: `${m.name} (Rs. ${Number(m.sellingPrice || 0)})`,
                    prompt: `Add ${qtyN} ${m.name}`
                  }))
                },
                unsupportedRequested: false
              };
            }
          }
        }
      }
    }
    const val = validateActionList(parsed.plan, portalCtx, session, runtimeDir);
    if (val.actionDenied) {
      return {
        reply: replyText,
        intentMode: 'execute_action',
        semanticGoal,
        referenceResolved,
        missingParams: [],
        actionRequest: null,
        actionDenied: val.actionDenied,
        clarification: null,
        unsupportedRequested: false
      };
    }
    return {
      reply: replyText,
      intentMode: 'execute_action',
      semanticGoal,
      referenceResolved,
      missingParams: Array.isArray(parsed.missingParams) ? parsed.missingParams : [],
      actionRequest: val.actionRequest,
      actionDenied: null,
      clarification: null,
      unsupportedRequested: false
    };
  }

  // Preserve validated safe read-only prePlan navigation if LLM returns retrieve_data on an explicit open/show module command
  const preReq = fallbackPlan?.actionRequest || null;
  const preSafeFallback = (intentType === 'retrieve_data' && preReq && preReq.riskLevel === 'low' && !preReq.requiresConfirmation)
    ? preReq
    : null;
  return {
    reply: replyText,
    intentMode: preSafeFallback ? 'execute_action' : intentType,
    semanticGoal,
    referenceResolved,
    missingParams: Array.isArray(parsed.missingParams) ? parsed.missingParams : [],
    actionRequest: preSafeFallback,
    actionDenied: null,
    clarification: null,
    unsupportedRequested: false
  };
}
