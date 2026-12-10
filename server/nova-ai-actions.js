import crypto from 'crypto';

/**
 * Centralized, Strongly-Typed Action Registry for NOVA AI (Shopify Sidekick-inspired Copilot Engine).
 * Every action declares verified verticals, modules, RBAC roles, subscription features, parameter schema,
 * risk classification, confirmation policy, verification strategy, audit category, and idempotency rules.
 */
export const NOVA_ACTION_REGISTRY = Object.freeze({
  'nav.open_pos_counter': {
    id: 'nav.open_pos_counter',
    title: 'Open POS Counter',
    category: 'navigation',
    description: 'Switch workspace directly to Cashier / POS Counter billing screen.',
    supportedVerticals: ['RESTAURANT', 'CLINIC_HMS', 'PHARMACY', 'RETAIL_MART', 'SUPER_ADMIN'],
    supportedModules: ['ANY_PORTAL'],
    requiredPermissions: ['STAFF', 'CLINIC_ADMIN', 'STORE_ADMIN', 'SUPER_ADMIN', 'PORTAL_GUEST'],
    requiredSubscriptionFeatures: ['pos'],
    parametersSchema: {},
    riskLevel: 'low',
    confirmationRequired: false,
    requiresServerAuth: false,
    verificationMethod: 'state_route_match',
    auditType: 'ACTION_NAVIGATE',
    idempotent: true
  },
  'nav.open_recent_sales': {
    id: 'nav.open_recent_sales',
    title: 'Open Completed Bills / Recent Sales',
    category: 'navigation',
    description: 'Open Completed POS Invoices / Recent Sales tab inside POS.',
    supportedVerticals: ['RESTAURANT', 'CLINIC_HMS', 'PHARMACY', 'RETAIL_MART', 'SUPER_ADMIN'],
    supportedModules: ['ANY_PORTAL'],
    requiredPermissions: ['STAFF', 'CLINIC_ADMIN', 'STORE_ADMIN', 'SUPER_ADMIN', 'PORTAL_GUEST'],
    requiredSubscriptionFeatures: ['pos'],
    parametersSchema: {},
    riskLevel: 'low',
    confirmationRequired: false,
    requiresServerAuth: false,
    verificationMethod: 'state_route_match',
    auditType: 'ACTION_NAVIGATE',
    idempotent: true
  },
  'nav.open_stock_entry': {
    id: 'nav.open_stock_entry',
    title: 'Open Stock / Quick Menu Entry',
    category: 'navigation',
    description: 'Open POS Stock Entry / Quick Menu Item tab.',
    supportedVerticals: ['RESTAURANT', 'CLINIC_HMS', 'PHARMACY', 'RETAIL_MART', 'SUPER_ADMIN'],
    supportedModules: ['ANY_PORTAL'],
    requiredPermissions: ['STAFF', 'CLINIC_ADMIN', 'STORE_ADMIN', 'SUPER_ADMIN', 'PORTAL_GUEST'],
    requiredSubscriptionFeatures: ['inventory'],
    parametersSchema: {},
    riskLevel: 'low',
    confirmationRequired: false,
    requiresServerAuth: false,
    verificationMethod: 'state_route_match',
    auditType: 'ACTION_NAVIGATE',
    idempotent: true
  },
  'nav.open_patients_ledger': {
    id: 'nav.open_patients_ledger',
    title: 'Open Patient Sessions & Ledger',
    category: 'navigation',
    description: 'Open Clinic HMS Patient Sessions & Ledger tab.',
    supportedVerticals: ['CLINIC_HMS', 'SUPER_ADMIN'],
    supportedModules: ['ANY_PORTAL'],
    requiredPermissions: ['STAFF', 'CLINIC_ADMIN', 'STORE_ADMIN', 'SUPER_ADMIN', 'PORTAL_GUEST'],
    requiredSubscriptionFeatures: ['patientsLedger'],
    parametersSchema: {},
    riskLevel: 'low',
    confirmationRequired: false,
    requiresServerAuth: false,
    verificationMethod: 'state_route_match',
    auditType: 'ACTION_NAVIGATE',
    idempotent: true
  },
  'nav.open_admin_reports': {
    id: 'nav.open_admin_reports',
    title: 'Open Financial Reports & Closing',
    category: 'navigation',
    description: 'Open Store/Clinic Admin Financial Reports & Closing dashboard.',
    supportedVerticals: ['RESTAURANT', 'CLINIC_HMS', 'PHARMACY', 'RETAIL_MART', 'SUPER_ADMIN'],
    supportedModules: ['ANY_PORTAL'],
    requiredPermissions: ['CLINIC_ADMIN', 'STORE_ADMIN', 'SUPER_ADMIN'],
    requiredSubscriptionFeatures: [],
    parametersSchema: { datePreset: 'string', customDate: 'string', customMonth: 'string' },
    riskLevel: 'low',
    confirmationRequired: false,
    requiresServerAuth: true,
    verificationMethod: 'state_route_match',
    auditType: 'ACTION_NAVIGATE',
    idempotent: true
  },
  'nav.open_inventory_control': {
    id: 'nav.open_inventory_control',
    title: 'Open Inventory / Menu Stock Control',
    category: 'navigation',
    description: 'Open Admin Inventory & Stock / Food Menu Control section.',
    supportedVerticals: ['RESTAURANT', 'CLINIC_HMS', 'PHARMACY', 'RETAIL_MART', 'SUPER_ADMIN'],
    supportedModules: ['ANY_PORTAL'],
    requiredPermissions: ['CLINIC_ADMIN', 'STORE_ADMIN', 'SUPER_ADMIN'],
    requiredSubscriptionFeatures: ['inventory'],
    parametersSchema: {},
    riskLevel: 'low',
    confirmationRequired: false,
    requiresServerAuth: true,
    verificationMethod: 'state_route_match',
    auditType: 'ACTION_NAVIGATE',
    idempotent: true
  },
  'nav.open_treatment_catalog': {
    id: 'nav.open_treatment_catalog',
    title: 'Open Treatment Packages Catalog',
    category: 'navigation',
    description: 'Open Clinic HMS Treatment Catalog in Admin.',
    supportedVerticals: ['CLINIC_HMS', 'SUPER_ADMIN'],
    supportedModules: ['ANY_PORTAL'],
    requiredPermissions: ['CLINIC_ADMIN', 'STORE_ADMIN', 'SUPER_ADMIN'],
    requiredSubscriptionFeatures: ['patientsLedger'],
    parametersSchema: {},
    riskLevel: 'low',
    confirmationRequired: false,
    requiresServerAuth: true,
    verificationMethod: 'state_route_match',
    auditType: 'ACTION_NAVIGATE',
    idempotent: true
  },
  'nav.open_staff_management': {
    id: 'nav.open_staff_management',
    title: 'Open Cashiers & Staff Management',
    category: 'navigation',
    description: 'Open Admin Staff & Cashiers Management module.',
    supportedVerticals: ['RESTAURANT', 'CLINIC_HMS', 'PHARMACY', 'RETAIL_MART', 'SUPER_ADMIN'],
    supportedModules: ['ANY_PORTAL'],
    requiredPermissions: ['CLINIC_ADMIN', 'STORE_ADMIN', 'SUPER_ADMIN'],
    requiredSubscriptionFeatures: [],
    parametersSchema: {},
    riskLevel: 'low',
    confirmationRequired: false,
    requiresServerAuth: true,
    verificationMethod: 'state_route_match',
    auditType: 'ACTION_NAVIGATE',
    idempotent: true
  },
  'nav.open_subscription_billing': {
    id: 'nav.open_subscription_billing',
    title: 'Open Subscription & Billing Settings',
    category: 'navigation',
    description: 'Open Admin Subscription, License Key & Plan Invoices.',
    supportedVerticals: ['RESTAURANT', 'CLINIC_HMS', 'PHARMACY', 'RETAIL_MART', 'SUPER_ADMIN'],
    supportedModules: ['ANY_PORTAL'],
    requiredPermissions: ['CLINIC_ADMIN', 'STORE_ADMIN', 'SUPER_ADMIN'],
    requiredSubscriptionFeatures: [],
    parametersSchema: {},
    riskLevel: 'low',
    confirmationRequired: false,
    requiresServerAuth: true,
    verificationMethod: 'state_route_match',
    auditType: 'ACTION_NAVIGATE',
    idempotent: true
  },
  'nav.open_audit_logs': {
    id: 'nav.open_audit_logs',
    title: 'Open Security Audit & SMS Logs',
    category: 'navigation',
    description: 'Open Admin Audit & SMS Activity Logs.',
    supportedVerticals: ['RESTAURANT', 'CLINIC_HMS', 'PHARMACY', 'RETAIL_MART', 'SUPER_ADMIN'],
    supportedModules: ['ANY_PORTAL'],
    requiredPermissions: ['CLINIC_ADMIN', 'STORE_ADMIN', 'SUPER_ADMIN'],
    requiredSubscriptionFeatures: [],
    parametersSchema: {},
    riskLevel: 'low',
    confirmationRequired: false,
    requiresServerAuth: true,
    verificationMethod: 'state_route_match',
    auditType: 'ACTION_NAVIGATE',
    idempotent: true
  },
  'nav.open_super_admin_section': {
    id: 'nav.open_super_admin_section',
    title: 'Open Super Admin Section',
    category: 'navigation',
    description: 'Navigate Super Admin console (overview, stores, licenses, cron, configuration, knowledge, conversations, playground, analytics, portals, security).',
    supportedVerticals: ['SUPER_ADMIN', 'RESTAURANT', 'CLINIC_HMS', 'PHARMACY', 'RETAIL_MART'],
    supportedModules: ['ANY_PORTAL'],
    requiredPermissions: ['SUPER_ADMIN'],
    requiredSubscriptionFeatures: [],
    parametersSchema: { section: 'string' },
    riskLevel: 'low',
    confirmationRequired: false,
    requiresServerAuth: true,
    verificationMethod: 'state_route_match',
    auditType: 'ACTION_NAVIGATE_ADMIN',
    idempotent: true
  },
  'workspace.switch_branch': {
    id: 'workspace.switch_branch',
    title: 'Switch Active Store / Clinic Branch',
    category: 'workspace',
    description: 'Switch active workspace branch filter by name or ID.',
    supportedVerticals: ['RESTAURANT', 'CLINIC_HMS', 'PHARMACY', 'RETAIL_MART', 'SUPER_ADMIN'],
    supportedModules: ['ANY_PORTAL'],
    requiredPermissions: ['CLINIC_ADMIN', 'STORE_ADMIN', 'SUPER_ADMIN'],
    requiredSubscriptionFeatures: [],
    parametersSchema: { branchQuery: 'string' },
    riskLevel: 'low',
    confirmationRequired: false,
    requiresServerAuth: true,
    verificationMethod: 'branch_state_match',
    auditType: 'ACTION_BRANCH_SWITCH',
    idempotent: true
  },
  'public.navigate_page': {
    id: 'public.navigate_page',
    title: 'Open DigitalsNova Page',
    category: 'navigation',
    description: 'Navigate public website to verified service, pricing, portfolio, or quotation page.',
    supportedVerticals: ['PUBLIC_WEB'],
    supportedModules: ['PUBLIC_WEBSITE'],
    requiredPermissions: ['PUBLIC_WEB', 'GUEST'],
    requiredSubscriptionFeatures: [],
    parametersSchema: { path: 'string' },
    riskLevel: 'low',
    confirmationRequired: false,
    requiresServerAuth: false,
    verificationMethod: 'url_route_match',
    auditType: 'ACTION_PUBLIC_NAV',
    idempotent: true
  },
  'pos.restaurant.select_table_or_mode': {
    id: 'pos.restaurant.select_table_or_mode',
    title: 'Select Dining Table / Takeaway / Delivery',
    category: 'pos_restaurant',
    description: 'Switch to POS Counter and select T1-T12, Takeaway / Parcel, or Delivery.',
    supportedVerticals: ['RESTAURANT', 'SUPER_ADMIN'],
    supportedModules: ['POS_COUNTER', 'ANY_PORTAL'],
    requiredPermissions: ['STAFF', 'CLINIC_ADMIN', 'STORE_ADMIN', 'SUPER_ADMIN', 'PORTAL_GUEST'],
    requiredSubscriptionFeatures: ['pos'],
    parametersSchema: { table: 'string' },
    riskLevel: 'low',
    confirmationRequired: false,
    requiresServerAuth: false,
    verificationMethod: 'dom_and_bridge_state',
    auditType: 'ACTION_POS_TABLE',
    idempotent: true
  },
  'pos.restaurant.assign_waiter': {
    id: 'pos.restaurant.assign_waiter',
    title: 'Assign Restaurant Waiter',
    category: 'pos_restaurant',
    description: 'Assign a waiter (Waiter Ali, Waiter Ahmed, Waiter Hamza, Waiter Usman, Captain Farhan, Self Service) on Restaurant POS.',
    supportedVerticals: ['RESTAURANT', 'SUPER_ADMIN'],
    supportedModules: ['POS_COUNTER', 'ANY_PORTAL'],
    requiredPermissions: ['STAFF', 'CLINIC_ADMIN', 'STORE_ADMIN', 'SUPER_ADMIN', 'PORTAL_GUEST'],
    requiredSubscriptionFeatures: ['pos'],
    parametersSchema: { waiter: 'string' },
    riskLevel: 'low',
    confirmationRequired: false,
    requiresServerAuth: false,
    verificationMethod: 'dom_and_bridge_state',
    auditType: 'ACTION_POS_WAITER',
    idempotent: true
  },
  'pos.search_items': {
    id: 'pos.search_items',
    title: 'Search POS Menu / Products',
    category: 'pos',
    description: 'Filter visible menu dishes, medicines, or retail items inside POS Counter.',
    supportedVerticals: ['RESTAURANT', 'CLINIC_HMS', 'PHARMACY', 'RETAIL_MART', 'SUPER_ADMIN'],
    supportedModules: ['POS_COUNTER', 'ANY_PORTAL'],
    requiredPermissions: ['STAFF', 'CLINIC_ADMIN', 'STORE_ADMIN', 'SUPER_ADMIN', 'PORTAL_GUEST'],
    requiredSubscriptionFeatures: ['pos'],
    parametersSchema: { query: 'string', category: 'string' },
    riskLevel: 'low',
    confirmationRequired: false,
    requiresServerAuth: false,
    verificationMethod: 'dom_and_bridge_state',
    auditType: 'ACTION_POS_SEARCH',
    idempotent: true
  },
  'pos.cart.add_item': {
    id: 'pos.cart.add_item',
    title: 'Add Item to POS Order Draft',
    category: 'pos_cart',
    description: 'Find matching inventory/menu item and add specified quantity to unsubmitted POS cart draft.',
    supportedVerticals: ['RESTAURANT', 'CLINIC_HMS', 'PHARMACY', 'RETAIL_MART', 'SUPER_ADMIN'],
    supportedModules: ['POS_COUNTER', 'ANY_PORTAL'],
    requiredPermissions: ['STAFF', 'CLINIC_ADMIN', 'STORE_ADMIN', 'SUPER_ADMIN', 'PORTAL_GUEST'],
    requiredSubscriptionFeatures: ['pos'],
    parametersSchema: { query: 'string', qty: 'number' },
    riskLevel: 'low',
    confirmationRequired: false,
    requiresServerAuth: false,
    verificationMethod: 'cart_state_delta',
    auditType: 'ACTION_POS_CART_ADD',
    idempotent: false
  },
  'pos.cart.update_item_qty': {
    id: 'pos.cart.update_item_qty',
    title: 'Update Draft Item Quantity',
    category: 'pos_cart',
    description: 'Change quantity of an item already inside the active POS cart draft.',
    supportedVerticals: ['RESTAURANT', 'CLINIC_HMS', 'PHARMACY', 'RETAIL_MART', 'SUPER_ADMIN'],
    supportedModules: ['POS_COUNTER', 'ANY_PORTAL'],
    requiredPermissions: ['STAFF', 'CLINIC_ADMIN', 'STORE_ADMIN', 'SUPER_ADMIN', 'PORTAL_GUEST'],
    requiredSubscriptionFeatures: ['pos'],
    parametersSchema: { query: 'string', qty: 'number', delta: 'number' },
    riskLevel: 'low',
    confirmationRequired: false,
    requiresServerAuth: false,
    verificationMethod: 'cart_state_delta',
    auditType: 'ACTION_POS_CART_UPDATE',
    idempotent: true
  },
  'pos.cart.remove_item': {
    id: 'pos.cart.remove_item',
    title: 'Remove Item From Draft Cart',
    category: 'pos_cart',
    description: 'Remove an item from the unsubmitted POS cart draft.',
    supportedVerticals: ['RESTAURANT', 'CLINIC_HMS', 'PHARMACY', 'RETAIL_MART', 'SUPER_ADMIN'],
    supportedModules: ['POS_COUNTER', 'ANY_PORTAL'],
    requiredPermissions: ['STAFF', 'CLINIC_ADMIN', 'STORE_ADMIN', 'SUPER_ADMIN', 'PORTAL_GUEST'],
    requiredSubscriptionFeatures: ['pos'],
    parametersSchema: { query: 'string' },
    riskLevel: 'low',
    confirmationRequired: false,
    requiresServerAuth: false,
    verificationMethod: 'cart_state_delta',
    auditType: 'ACTION_POS_CART_REMOVE',
    idempotent: true
  },
  'pos.cart.view_summary': {
    id: 'pos.cart.view_summary',
    title: 'View Active Cart Summary',
    category: 'pos_cart',
    description: 'Open POS view and inspect current live cart items, quantities, table, and subtotal.',
    supportedVerticals: ['RESTAURANT', 'CLINIC_HMS', 'PHARMACY', 'RETAIL_MART', 'SUPER_ADMIN'],
    supportedModules: ['POS_COUNTER', 'ANY_PORTAL'],
    requiredPermissions: ['STAFF', 'CLINIC_ADMIN', 'STORE_ADMIN', 'SUPER_ADMIN', 'PORTAL_GUEST'],
    requiredSubscriptionFeatures: ['pos'],
    parametersSchema: {},
    riskLevel: 'low',
    confirmationRequired: false,
    requiresServerAuth: false,
    verificationMethod: 'dom_and_bridge_state',
    auditType: 'ACTION_POS_CART_VIEW',
    idempotent: true
  },
  'pos.cart.clear_draft': {
    id: 'pos.cart.clear_draft',
    title: 'Clear Entire Active Cart Draft',
    category: 'pos_cart',
    description: 'Discard all items in the active POS cart (requires explicit confirmation).',
    supportedVerticals: ['RESTAURANT', 'CLINIC_HMS', 'PHARMACY', 'RETAIL_MART', 'SUPER_ADMIN'],
    supportedModules: ['POS_COUNTER', 'ANY_PORTAL'],
    requiredPermissions: ['STAFF', 'CLINIC_ADMIN', 'STORE_ADMIN', 'SUPER_ADMIN'],
    requiredSubscriptionFeatures: ['pos'],
    parametersSchema: {},
    riskLevel: 'medium',
    confirmationRequired: true,
    requiresServerAuth: true,
    verificationMethod: 'cart_state_delta',
    auditType: 'ACTION_POS_CART_CLEAR',
    idempotent: true
  },
  'pos.restaurant.prepare_kot': {
    id: 'pos.restaurant.prepare_kot',
    title: 'Prepare Kitchen Order Ticket (KOT)',
    category: 'pos_restaurant',
    description: 'Open the Fire KOT to Kitchen preview modal with active cart and optional kitchen note.',
    supportedVerticals: ['RESTAURANT', 'SUPER_ADMIN'],
    supportedModules: ['POS_COUNTER', 'ANY_PORTAL'],
    requiredPermissions: ['STAFF', 'CLINIC_ADMIN', 'STORE_ADMIN', 'SUPER_ADMIN', 'PORTAL_GUEST'],
    requiredSubscriptionFeatures: ['pos'],
    parametersSchema: { kitchenNote: 'string' },
    riskLevel: 'low',
    confirmationRequired: false,
    requiresServerAuth: false,
    verificationMethod: 'modal_open_check',
    auditType: 'ACTION_POS_PREPARE_KOT',
    idempotent: true
  },
  'pos.hold_current_bill': {
    id: 'pos.hold_current_bill',
    title: 'Hold / Recall Parked Bill (F6)',
    category: 'pos',
    description: 'Park the current POS draft bill or open the Parked Bills drawer.',
    supportedVerticals: ['RESTAURANT', 'CLINIC_HMS', 'PHARMACY', 'RETAIL_MART', 'SUPER_ADMIN'],
    supportedModules: ['POS_COUNTER', 'ANY_PORTAL'],
    requiredPermissions: ['STAFF', 'CLINIC_ADMIN', 'STORE_ADMIN', 'SUPER_ADMIN'],
    requiredSubscriptionFeatures: ['pos'],
    parametersSchema: { viewParked: 'boolean' },
    riskLevel: 'medium',
    confirmationRequired: false,
    requiresServerAuth: false,
    verificationMethod: 'dom_and_bridge_state',
    auditType: 'ACTION_POS_HOLD_BILL',
    idempotent: false
  },
  'pos.open_existing_order': {
    id: 'pos.open_existing_order',
    title: 'Open Existing Order / Invoice Receipt',
    category: 'pos',
    description: 'Open Completed Sales list or open a specific invoice receipt modal.',
    supportedVerticals: ['RESTAURANT', 'CLINIC_HMS', 'PHARMACY', 'RETAIL_MART', 'SUPER_ADMIN'],
    supportedModules: ['POS_COUNTER', 'ANY_PORTAL'],
    requiredPermissions: ['STAFF', 'CLINIC_ADMIN', 'STORE_ADMIN', 'SUPER_ADMIN', 'PORTAL_GUEST'],
    requiredSubscriptionFeatures: ['pos'],
    parametersSchema: { invoiceNumber: 'string', customerQuery: 'string', latest: 'boolean' },
    riskLevel: 'low',
    confirmationRequired: false,
    requiresServerAuth: false,
    verificationMethod: 'dom_and_bridge_state',
    auditType: 'ACTION_POS_OPEN_ORDER',
    idempotent: true
  },
  'pos.prepare_customer_bill': {
    id: 'pos.prepare_customer_bill',
    title: 'Prepare Customer Bill & Payment Method',
    category: 'pos',
    description: 'Open POS billing summary and pre-select payment method (CASH/CARD/BANK) without finalizing payment.',
    supportedVerticals: ['RESTAURANT', 'CLINIC_HMS', 'PHARMACY', 'RETAIL_MART', 'SUPER_ADMIN'],
    supportedModules: ['POS_COUNTER', 'ANY_PORTAL'],
    requiredPermissions: ['STAFF', 'CLINIC_ADMIN', 'STORE_ADMIN', 'SUPER_ADMIN', 'PORTAL_GUEST'],
    requiredSubscriptionFeatures: ['pos'],
    parametersSchema: { paymentMethod: 'string', amountPaid: 'number' },
    riskLevel: 'low',
    confirmationRequired: false,
    requiresServerAuth: false,
    verificationMethod: 'dom_and_bridge_state',
    auditType: 'ACTION_POS_PREPARE_BILL',
    idempotent: true
  },
  'pos.checkout_bill': {
    id: 'pos.checkout_bill',
    title: 'Finalize & Save Customer Bill',
    category: 'financial',
    description: 'Commit final POS checkout, save invoice, and print receipt (REQUIRES explicit user confirmation).',
    supportedVerticals: ['RESTAURANT', 'CLINIC_HMS', 'PHARMACY', 'RETAIL_MART', 'SUPER_ADMIN'],
    supportedModules: ['POS_COUNTER', 'ANY_PORTAL'],
    requiredPermissions: ['STAFF', 'CLINIC_ADMIN', 'STORE_ADMIN', 'SUPER_ADMIN'],
    requiredSubscriptionFeatures: ['pos'],
    parametersSchema: { paymentMethod: 'string' },
    riskLevel: 'high',
    confirmationRequired: true,
    requiresServerAuth: true,
    verificationMethod: 'api_record_confirmed',
    auditType: 'ACTION_POS_CHECKOUT',
    idempotent: false
  },
  'pos.open_new_customer_modal': {
    id: 'pos.open_new_customer_modal',
    title: 'Open New Customer / Patient Registration (F4)',
    category: 'pos',
    description: 'Open F4 Quick Customer / Patient registration dialog and pre-fill provided details.',
    supportedVerticals: ['RESTAURANT', 'CLINIC_HMS', 'PHARMACY', 'RETAIL_MART', 'SUPER_ADMIN'],
    supportedModules: ['POS_COUNTER', 'ANY_PORTAL'],
    requiredPermissions: ['STAFF', 'CLINIC_ADMIN', 'STORE_ADMIN', 'SUPER_ADMIN', 'PORTAL_GUEST'],
    requiredSubscriptionFeatures: ['pos'],
    parametersSchema: { name: 'string', phone: 'string', age: 'string', gender: 'string' },
    riskLevel: 'low',
    confirmationRequired: false,
    requiresServerAuth: false,
    verificationMethod: 'modal_open_check',
    auditType: 'ACTION_PREPARE_CUSTOMER',
    idempotent: true
  },
  'pos.prepare_shift_modal': {
    id: 'pos.prepare_shift_modal',
    title: 'Open Cash Shift / Close Shift Z-Report Dialog',
    category: 'pos',
    description: 'Open the Open Cash Shift or Close Shift Z-Report modal for cashier float confirmation.',
    supportedVerticals: ['RESTAURANT', 'CLINIC_HMS', 'PHARMACY', 'RETAIL_MART', 'SUPER_ADMIN'],
    supportedModules: ['POS_COUNTER', 'ANY_PORTAL'],
    requiredPermissions: ['STAFF', 'CLINIC_ADMIN', 'STORE_ADMIN', 'SUPER_ADMIN'],
    requiredSubscriptionFeatures: ['pos'],
    parametersSchema: { mode: 'string' },
    riskLevel: 'medium',
    confirmationRequired: false,
    requiresServerAuth: true,
    verificationMethod: 'modal_open_check',
    auditType: 'ACTION_PREPARE_SHIFT',
    idempotent: true
  },
  'admin.filter_sales_report': {
    id: 'admin.filter_sales_report',
    title: 'Open Financial Report & Apply Filter',
    category: 'admin_reports',
    description: 'Open Financial Reports & Closing and apply TODAY, THIS_MONTH, ALL, CUSTOM_DATE, CUSTOM_MONTH or cashier filter.',
    supportedVerticals: ['RESTAURANT', 'CLINIC_HMS', 'PHARMACY', 'RETAIL_MART', 'SUPER_ADMIN'],
    supportedModules: ['ANY_PORTAL'],
    requiredPermissions: ['CLINIC_ADMIN', 'STORE_ADMIN', 'SUPER_ADMIN'],
    requiredSubscriptionFeatures: [],
    parametersSchema: { datePreset: 'string', customDate: 'string', customMonth: 'string', cashierName: 'string' },
    riskLevel: 'low',
    confirmationRequired: false,
    requiresServerAuth: true,
    verificationMethod: 'filter_state_match',
    auditType: 'ACTION_REPORT_FILTER',
    idempotent: true
  },
  'admin.prepare_new_product_form': {
    id: 'admin.prepare_new_product_form',
    title: 'Open New Product / Menu Dish Form',
    category: 'admin_inventory',
    description: 'Navigate to Inventory (Admin) or Stock Entry (Staff) and open/pre-fill the Add Product / Dish / Medicine form.',
    supportedVerticals: ['RESTAURANT', 'CLINIC_HMS', 'PHARMACY', 'RETAIL_MART', 'SUPER_ADMIN'],
    supportedModules: ['ANY_PORTAL'],
    requiredPermissions: ['STAFF', 'CLINIC_ADMIN', 'STORE_ADMIN', 'SUPER_ADMIN'],
    requiredSubscriptionFeatures: ['inventory'],
    parametersSchema: { name: 'string', category: 'string', sellingPrice: 'number', quantity: 'number' },
    riskLevel: 'low',
    confirmationRequired: false,
    requiresServerAuth: true,
    verificationMethod: 'modal_open_check',
    auditType: 'ACTION_PREPARE_PRODUCT',
    idempotent: true
  },
  'admin.create_product': {
    id: 'admin.create_product',
    title: 'Save New Product / Menu Dish Record',
    category: 'admin_inventory',
    description: 'Create and save a new product, dish, or medicine into inventory (REQUIRES explicit user confirmation).',
    supportedVerticals: ['RESTAURANT', 'CLINIC_HMS', 'PHARMACY', 'RETAIL_MART', 'SUPER_ADMIN'],
    supportedModules: ['ANY_PORTAL'],
    requiredPermissions: ['CLINIC_ADMIN', 'STORE_ADMIN', 'SUPER_ADMIN'],
    requiredSubscriptionFeatures: ['inventory'],
    parametersSchema: { name: 'string', sellingPrice: 'number', quantity: 'number', category: 'string' },
    riskLevel: 'medium',
    confirmationRequired: true,
    requiresServerAuth: true,
    verificationMethod: 'api_record_confirmed',
    auditType: 'ACTION_CREATE_PRODUCT',
    idempotent: false
  }
});

export function validateRegistryAction(actionId, params, portalCtx, session) {
  const def = NOVA_ACTION_REGISTRY[actionId];
  if (!def) {
    return { allowed: false, code: 'UNKNOWN_ACTION', reason: `Action '${actionId}' is not registered in the verified DigitalsNova Action Registry.` };
  }
  const isPortal = Boolean(portalCtx?.isPortal);
  const vertical = isPortal ? String(portalCtx?.vertical || 'RETAIL_MART').toUpperCase() : 'PUBLIC_WEB';
  if (!def.supportedVerticals.includes(vertical)) {
    return { allowed: false, code: 'UNSUPPORTED_VERTICAL', actionDef: def, reason: `${def.title} is not available in ${vertical} mode.` };
  }
  const isAuth = Boolean(portalCtx?.authenticated && session?.authenticated);
  const role = isPortal ? (isAuth ? String(portalCtx?.role || 'STAFF').toUpperCase() : 'PORTAL_GUEST') : 'PUBLIC_WEB';
  if (def.requiresServerAuth && !isAuth) {
    return { allowed: false, code: 'AUTH_REQUIRED', actionDef: def, reason: `Please sign in with an authorized account to execute '${def.title}'.` };
  }
  if (!def.requiredPermissions.includes(role)) {
    return { allowed: false, code: 'ROLE_FORBIDDEN', actionDef: def, reason: `Your current role (${role}) does not have permission for '${def.title}'. Admin/Owner access required.` };
  }
  const mods = portalCtx?.enabledModules || {};
  for (const feat of def.requiredSubscriptionFeatures || []) {
    if (Object.prototype.hasOwnProperty.call(mods, feat) && mods[feat] === false) {
      return { allowed: false, code: 'FEATURE_DISABLED', actionDef: def, reason: `Module '${feat}' is currently disabled on your subscription plan.` };
    }
  }
  const cleanParams = {};
  const raw = (params && typeof params === 'object') ? params : {};
  for (const [pk, ptype] of Object.entries(def.parametersSchema || {})) {
    if (raw[pk] === undefined || raw[pk] === null || raw[pk] === '') continue;
    if (ptype === 'number') {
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

function validateActionList(rawSteps, portalCtx, session) {
  const validated = [];
  for (const st of (rawSteps || []).slice(0, 5)) {
    const aid = String(st?.actionId || '');
    const res = validateRegistryAction(aid, st?.params || {}, portalCtx, session);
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

export function analyzeActionIntent(message, portalCtx, intentInfo, lang, session = {}) {
  const q = String(message || '').trim();
  const low = q.toLowerCase();
  const isPortal = Boolean(portalCtx?.isPortal);

  const isExplanationQ = /\b(kaise|kasa|kesay|how\s+to|how\s+do\s+i|how\s+can\s+i|how\s+does|kaha+n?\s+click|where\s+(is|to)|explain|kia\s+hai|kya\s+hai|kya\s+hota|kis\s+liy[ae]|kis\s+tarh?a|fayda|faida|benefit|meaning|overview)\b/i.test(low);
  const hasActionVerb = /\b(open|kholo|khol|kholein|chalo|jao|le\s*jao|switch|select|choose|lagao|laga\s*do|rakh\s*do|assign|set\s+(table|waiter|filter|branch|mode)|add|daalo|dal\s*do|shamil|remove|hatao|nikalo|clear|khali|update|barhao|kam\s*karo|fire\s*kot|kot\s*(banao|prepare|karo|bhejo|send)|hold|park|bill\s*(banao|prepare|kholo)|checkout|finalize|filter|register|prefill|dikhao|show\s+me|kr\s*tum|kar\s*tum|krdo|kar\s*do|karo|kro)\b/i.test(low);

  if (intentInfo?.detectedIntent === 'casual_chat') {
    return { intentMode: 'casual', steps: [], actionRequest: null, actionDenied: null };
  }
  if (!hasActionVerb || (isExplanationQ && !/\b(open\s+kr|open\s+karo|kholo|khol\s+do|select\s+karo|add\s+karo|kr\s*tum)\b/i.test(low))) {
    const mode = isExplanationQ ? 'explain_how_to' : (intentInfo?.detectedIntent === 'live_business_data' ? 'retrieve_data' : 'explain_how_to');
    return { intentMode: mode, steps: [], actionRequest: null, actionDenied: null };
  }

  const steps = [];
  if (!isPortal) {
    if (/\b(pricing|packages?|rates?|plans?)\b/i.test(low)) steps.push({ actionId: 'public.navigate_page', params: { path: '/pricing' } });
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
  } else {
    if (/\b(pos|cashier|counter|billing\s+screen)\b/i.test(low) && /\b(open|khol|chalo|jao|switch|go\s+to|dikhao|kr\s*tum|karo|kro)\b/i.test(low) && !/\b(report|closing|z-report|recent|completed|hold|park)\b/i.test(low)) {
      steps.push({ actionId: 'nav.open_pos_counter', params: {} });
    }
    if (/\b(recent\s+sales?|completed\s+(bills?|orders?|invoices?)|puran[ae]\s+bill|invoice\s+#?\w+)\b/i.test(low)) {
      const invM = q.match(/\b(?:invoice|inv|bill|order)\s*#?\s*([A-Za-z0-9\-]{3,})\b/i);
      if (invM || /\b(last|latest|recent|open|show|dikhao|khol)\b/i.test(low)) {
        steps.push({ actionId: 'pos.open_existing_order', params: invM ? { invoiceNumber: invM[1] } : { latest: /\b(last|latest|aakhri)\b/i.test(low) } });
      } else {
        steps.push({ actionId: 'nav.open_recent_sales', params: {} });
      }
    }
    if (/\b(patient\s+(ledger|sessions?)|sessions?\s+ledger)\b/i.test(low)) steps.push({ actionId: 'nav.open_patients_ledger', params: {} });
    if (/\b(stock\s+entry|quick\s+stock)\b/i.test(low)) steps.push({ actionId: 'nav.open_stock_entry', params: {} });
    if (/\b(sales\s+report|financial\s+report|closing\s+report|approvals?\s+(&|and)?\s*reports?|aaj\s+ki\s+sales\s+report|monthly\s+report)\b/i.test(low)) {
      let datePreset = 'TODAY';
      if (/\b(this\s+month|is\s+mahin|monthly|mahine)\b/i.test(low)) datePreset = 'THIS_MONTH';
      else if (/\b(all\s+time|sab|complete|overall)\b/i.test(low)) datePreset = 'ALL';
      steps.push({ actionId: 'admin.filter_sales_report', params: { datePreset } });
    } else if (/\b(inventory|stock\s+control|food\s+menu|medicine\s+stock)\b/i.test(low) && !/\b(add|new|naya|create)\b/i.test(low)) {
      steps.push({ actionId: 'nav.open_inventory_control', params: {} });
    } else if (/\b(treatment\s+catalog|package\s+catalog)\b/i.test(low)) steps.push({ actionId: 'nav.open_treatment_catalog', params: {} });
    else if (/\b(staff\s+management|cashier\s+management|team|employees?)\b/i.test(low)) steps.push({ actionId: 'nav.open_staff_management', params: {} });
    else if (/\b(subscription|billing\s+plan|license\s+key)\b/i.test(low)) steps.push({ actionId: 'nav.open_subscription_billing', params: {} });
    else if (/\b(audit\s+log|sms\s+log|security\s+log)\b/i.test(low)) steps.push({ actionId: 'nav.open_audit_logs', params: {} });

    const tm = low.match(/\b(?:table|tbl|t)\s*[-#]?\s*([1-9]|1[0-2])\b/i);
    if (tm) steps.push({ actionId: 'pos.restaurant.select_table_or_mode', params: { table: `T${tm[1]}` } });
    else if (/\b(takeaway|parcel|take\s+away)\b/i.test(low)) steps.push({ actionId: 'pos.restaurant.select_table_or_mode', params: { table: 'Takeaway / Parcel' } });
    else if (/\b(delivery\s+mode|home\s+delivery|delivery\s+select|delivery\s+pe)\b/i.test(low)) steps.push({ actionId: 'pos.restaurant.select_table_or_mode', params: { table: 'Delivery' } });

    const wm = low.match(/\b(?:waiter|captain)\s+([a-z]{3,18})|\b(self\s*service)\b|\b(ali|ahmed|hamza|usman|farhan)\b.*\b(waiter|assign|lagao|rakh)\b/i);
    if (wm) {
      const wVal = wm[2] ? 'Self Service' : (wm[1] || wm[3] || '');
      if (wVal) steps.push({ actionId: 'pos.restaurant.assign_waiter', params: { waiter: wVal } });
    }

    if (/\b(clear\s+cart|empty\s+cart|cart\s+khali|saaf\s+karo)\b/i.test(low)) {
      steps.push({ actionId: 'pos.cart.clear_draft', params: {} });
    } else {
      const rm = q.match(/\b(?:remove|hatao|delete|nikal)\s+(?:from\s+cart\s+)?([a-z0-9\s\-]{2,32})$/i);
      const amPre = q.match(/\b(?:add|daal(?:o|do)?|dal\s*do|shamil)\s+(\d+\s+)?(?!(?:karo|krdo|kro|kar\s*do|kr\s*do|do|kr)\b)([a-z][a-z0-9\s\-]{1,34})(?:\s+(?:to\s+cart|in\s+cart|in\s+order|cart\s+mein|karo|krdo|kar\s+do|kro))?/i);
      const amPost = !amPre ? q.match(/(?:^|\b(?:aur|and|then|par|pe)\s+|,\s*)(\d+\s+)?([a-z][a-z0-9\s\-]{1,30}?)\s+(?:to\s+cart\s+|cart\s+mein\s+)?(?:add\s*(?:karo|krdo|kar\s+do|kro)|daal\s*(?:do|o)|shamil\s*(?:karo|kro))\b/i) : null;
      const am = amPre || amPost;
      if (rm) {
        const rq = rm[1].replace(/\b(from\s+cart|cart\s+se|ko|karo|do)\b/gi, '').trim();
        if (rq) steps.push({ actionId: 'pos.cart.remove_item', params: { query: rq } });
      } else if (/\b(cart\s+summary|show\s+cart|view\s+cart|cart\s+dikhao)\b/i.test(low)) {
        steps.push({ actionId: 'pos.cart.view_summary', params: {} });
      } else if (am) {
        const itemQ = am[2].replace(/\b(to\s+cart|in\s+cart|cart\s+mein|dish|item|product|karo|krdo|kar\s+do|kro|to\s+order|please|aur|lagao)\b/gi, '').trim();
        if (itemQ && !/^(new\s+)?(product|dish|medicine|patient|customer|staff|menu|stock)$/i.test(itemQ)) {
          steps.push({ actionId: 'pos.cart.add_item', params: { query: itemQ, qty: am[1] ? Math.max(1, parseInt(am[1], 10)) : 1 } });
        }
      }
    }
    if (/\b(fire\s*kot|prepare\s*kot|kot\s*(banao|prepare|open|modal|fire|bhejo|karo|krdo)|kitchen\s*(order\s*ticket|parchi))\b/i.test(low)) steps.push({ actionId: 'pos.restaurant.prepare_kot', params: {} });
    if (/\b(hold\s+(this\s+)?bill|park\s+(this\s+)?(bill|cart)|bill\s+hold)\b/i.test(low)) steps.push({ actionId: 'pos.hold_current_bill', params: { viewParked: false } });
    else if (/\b(held\s+bills?|parked\s+bills?|hold\s+bills?\s+dikhao)\b/i.test(low)) steps.push({ actionId: 'pos.hold_current_bill', params: { viewParked: true } });

    if (/\b(prepare\s+(customer\s+)?bill|billing\s+ready|checkout\s+open|bill\s+tayyar|bill\s+banao)\b/i.test(low)) {
      const pm = /\bcard\b/i.test(low) ? 'CARD' : (/\b(bank|online|easypaisa|jazzcash)\b/i.test(low) ? 'BANK' : 'CASH');
      steps.push({ actionId: 'pos.prepare_customer_bill', params: { paymentMethod: pm } });
    } else if (/\b(checkout|complete\s+(sale|bill|order)|finalize\s+(bill|sale))\b/i.test(low)) {
      steps.push({ actionId: 'pos.checkout_bill', params: {} });
    }
    if (/\b(new\s+(patient|customer)|patient\s+register|register\s+patient|f4\s*modal)\b/i.test(low)) steps.push({ actionId: 'pos.open_new_customer_modal', params: {} });
    if (/\b(new\s+(product|dish|medicine|menu\s+item)|(product|dish|medicine)\s+add\s*(karo|kro|krdo)|add\s+(new\s+)?(product|dish|medicine|item))\b/i.test(low)) steps.push({ actionId: 'admin.prepare_new_product_form', params: {} });
    if (/\b(close\s+shift|z-?report\s+close)\b/i.test(low)) steps.push({ actionId: 'pos.prepare_shift_modal', params: { mode: 'CLOSE' } });
    else if (/\b(open\s+shift|shift\s+shuru)\b/i.test(low)) steps.push({ actionId: 'pos.prepare_shift_modal', params: { mode: 'OPEN' } });
  }

  if (!steps.length) return { intentMode: 'execute_action', steps: [], actionRequest: null, actionDenied: null };
  return validateActionList(steps, portalCtx, session);
}

export function buildAvailableActionsXml(portalCtx, session, actionPlan) {
  const allowedLines = [];
  for (const [aid, def] of Object.entries(NOVA_ACTION_REGISTRY)) {
    const chk = validateRegistryAction(aid, {}, portalCtx, session);
    if (chk.allowed) {
      const pKeys = Object.keys(def.parametersSchema || {}).length ? Object.keys(def.parametersSchema).join(',') : 'none';
      const flag = def.confirmationRequired ? '[CONFIRM]' : '[AUTO]';
      allowedLines.push(`- ${aid} ${flag} (${pKeys}): ${def.description}`);
    }
  }
  const req = actionPlan?.actionRequest || null;
  const denied = actionPlan?.actionDenied || null;
  let status = 'EXPLANATION_ONLY';
  if (denied) status = `PERMISSION_DENIED: ${denied.reason}`;
  else if (req?.requiresConfirmation) status = `PENDING_USER_CONFIRMATION: ${req.actionId} params=${JSON.stringify(req.params || req.steps || {})}`;
  else if (req) status = `WILL_AUTO_EXECUTE: ${req.actionId} params=${JSON.stringify(req.params || req.steps || {})}`;
  else if (actionPlan?.intentMode === 'execute_action') status = 'ELIGIBLE_FOR_LLM_ACTION_SELECTION';

  return [
    '<action_copilot_context>',
    `IntentMode: ${actionPlan?.intentMode || 'explain_how_to'}`,
    `PreEvaluatedStatus: ${status}`,
    'COPILOT EXECUTION RULES:',
    '- If PreEvaluatedStatus starts with WILL_AUTO_EXECUTE, write 1-3 short natural sentences confirming what you are doing right now in the user language, without giving manual click instructions.',
    '- If PreEvaluatedStatus starts with PENDING_USER_CONFIRMATION, clearly summarize the exact action/bill details and tell the user to approve via the confirmation card.',
    '- If PreEvaluatedStatus starts with PERMISSION_DENIED, politely explain the verified role/module restriction without pretending it opened.',
    '- If IntentMode is explain_how_to or retrieve_data, explain clearly and DO NOT emit <nova_action>.',
    '- If IntentMode is execute_action and you run or refine a permitted action from <available_actions>, append ONE tag at the very end of your reply: <nova_action>{"actionId":"...","params":{...}}</nova_action> or <nova_action>{"steps":[{"actionId":"...","params":{...}}]}</nova_action>.',
    allowedLines.length ? `<available_actions>\n${allowedLines.slice(0, 18).join('\n')}\n</available_actions>` : '<available_actions>NONE</available_actions>',
    '</action_copilot_context>'
  ].join('\n');
}

export function finalizeActionPlan(rawReply, prePlan, portalCtx, session) {
  const text = String(rawReply || '');
  let llmTag = null;
  const m = text.match(/<nova_action>\s*([\s\S]*?)\s*<\/nova_action>/i);
  if (m) {
    try { llmTag = JSON.parse(m[1].trim()); } catch {}
  }
  let cleanReply = text.replace(/<nova_action>[\s\S]*?<\/nova_action>/gi, '').trim();
  cleanReply = cleanReply.replace(/<nova_action[\s\S]*$/i, '').trim();

  const mode = String(prePlan?.intentMode || 'explain_how_to');
  if (mode === 'explain_how_to' || mode === 'casual') {
    return { reply: cleanReply, actionRequest: null, actionDenied: prePlan?.actionDenied || null, intentMode: mode };
  }
  if (prePlan?.actionDenied) {
    return { reply: cleanReply, actionRequest: null, actionDenied: prePlan.actionDenied, intentMode: mode };
  }
  if (llmTag) {
    const llmSteps = Array.isArray(llmTag.steps)
      ? llmTag.steps
      : (llmTag.actionId ? [{ actionId: llmTag.actionId, params: llmTag.params || {} }] : []);
    if (llmSteps.length) {
      const llmVal = validateActionList(llmSteps, portalCtx, session);
      if (llmVal.actionDenied) return { reply: cleanReply, actionRequest: null, actionDenied: llmVal.actionDenied, intentMode: mode };
      if (llmVal.actionRequest) return { reply: cleanReply, actionRequest: llmVal.actionRequest, actionDenied: null, intentMode: mode };
    }
  }
  return {
    reply: cleanReply,
    actionRequest: prePlan?.actionRequest || null,
    actionDenied: prePlan?.actionDenied || null,
    intentMode: mode
  };
}
