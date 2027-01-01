/**
 * Centralized Enterprise Super Admin Information Architecture & Navigation Registry
 * Shared across React Super Admin UI, NOVA AI Intelligence Console, Commercial SaaS Console & NOVA Portal Adapter.
 */

export const SUPERADMIN_GROUPS = [
  {
    id: 'overview',
    label: 'Overview',
    items: [
      {
        id: 'overview',
        label: 'Platform Overview',
        path: '/super-admin/overview',
        workspace: 'platform',
        icon: 'LayoutDashboard',
        description: 'Executive metrics across POS/HMS and Commercial AI SaaS.',
        keywords: ['dashboard', 'overview', 'home', 'kpi', 'executive', 'summary']
      }
    ]
  },
  {
    id: 'business',
    label: 'Business Management',
    items: [
      {
        id: 'pos-hms-group',
        label: 'POS & HMS Management',
        icon: 'Store',
        isSubgroup: true,
        children: [
          {
            id: 'pos-all',
            label: 'All Businesses',
            path: '/super-admin/pos/businesses',
            workspace: 'pos_hms',
            icon: 'Building2',
            description: 'Registered cloud POS & HMS tenants, provisioning and credentials.',
            keywords: ['stores', 'clinics', 'tenants', 'businesses', 'subdomains']
          },
          {
            id: 'pos-restaurant',
            label: 'Restaurant POS',
            path: '/super-admin/pos/restaurant',
            workspace: 'pos_hms',
            sectorFilter: 'RESTAURANT',
            icon: 'Utensils',
            description: 'Restaurant, cafe and dine-in KOT POS tenants.',
            keywords: ['restaurant', 'cafe', 'food', 'kot', 'tables']
          },
          {
            id: 'pos-clinic',
            label: 'Clinic & Hospital HMS',
            path: '/super-admin/pos/clinic',
            workspace: 'pos_hms',
            sectorFilter: 'CLINIC_HMS',
            icon: 'Stethoscope',
            description: 'Medical clinics, hospitals and patient ledger tenants.',
            keywords: ['clinic', 'hospital', 'hms', 'patient', 'doctor']
          },
          {
            id: 'pos-pharmacy',
            label: 'Pharmacy POS',
            path: '/super-admin/pos/pharmacy',
            workspace: 'pos_hms',
            sectorFilter: 'PHARMACY',
            icon: 'Pill',
            description: 'Pharmacy & medical store inventory and POS tenants.',
            keywords: ['pharmacy', 'medical', 'medicine', 'chemist']
          },
          {
            id: 'pos-retail',
            label: 'Retail POS',
            path: '/super-admin/pos/retail',
            workspace: 'pos_hms',
            sectorFilter: 'RETAIL_MART',
            icon: 'ShoppingBag',
            description: 'Retail mart, grocery & superstore POS tenants.',
            keywords: ['retail', 'mart', 'superstore', 'grocery', 'shop']
          },
          {
            id: 'pos-pricing',
            label: 'Software Pricing',
            path: '/super-admin/pos/pricing',
            workspace: 'pos_hms',
            icon: 'Tag',
            description: '4-sector monthly, annual and 3-year POS/HMS pricing (PKR).',
            keywords: ['pricing', 'tiers', 'pkr', 'plans', 'fees']
          },
          {
            id: 'pos-licenses',
            label: 'License Management',
            path: '/super-admin/pos/licenses',
            workspace: 'pos_hms',
            icon: 'KeyRound',
            description: 'Activation license key generator and active license registry.',
            keywords: ['license', 'activation', 'keys', 'serial']
          },
          {
            id: 'software-preview',
            label: 'Software Preview',
            path: '/super-admin/pos/preview',
            workspace: 'pos_hms',
            icon: 'MonitorPlay',
            description: 'Dedicated preview launcher for Restaurant, Clinic, Pharmacy & Retail portals.',
            keywords: ['preview', 'demo', 'switch store', 'industry switcher', 'vertical']
          }
        ]
      },
      {
        id: 'ai-saas-group',
        label: 'AI SaaS Products',
        icon: 'Boxes',
        isSubgroup: true,
        children: [
          {
            id: 'saas-overview',
            label: 'Commercial Overview',
            path: '/super-admin/nova-saas/overview',
            workspace: 'ai_saas',
            saasModule: 'overview',
            icon: 'BarChart3',
            description: 'Commercial AI SaaS KPIs, trial pipeline and revenue summary.',
            keywords: ['commercial', 'saas overview', 'nova saas']
          },
          {
            id: 'saas-nova-business',
            label: 'NOVA AI for Business',
            path: '/super-admin/saas/nova-business',
            workspace: 'ai_saas',
            icon: 'Sparkles',
            description: 'Flagship self-service website AI chatbot product hub & storefront links.',
            keywords: ['nova ai for business', 'product', 'studio', 'landing']
          },
          {
            id: 'saas-assistants',
            label: 'AI Assistants',
            path: '/super-admin/nova-saas/assistants',
            workspace: 'ai_saas',
            saasModule: 'assistants',
            icon: 'Bot',
            description: 'Customer AI assistants, crawl sync state and model status.',
            keywords: ['assistants', 'bots', 'widgets', 'crawls']
          },
          {
            id: 'saas-installations',
            label: 'Website Installations',
            path: '/super-admin/nova-saas/installations',
            workspace: 'ai_saas',
            saasModule: 'installations',
            icon: 'Globe',
            description: 'Verified embed installations and domains across external sites.',
            keywords: ['installations', 'domains', 'embed', 'websites', 'wordpress']
          },
          {
            id: 'saas-usage-costs',
            label: 'Usage & Costs',
            path: '/super-admin/nova-saas/usage-costs',
            workspace: 'ai_saas',
            saasModule: 'usage-costs',
            icon: 'Gauge',
            description: 'Token usage, AI message throughput and provider spend per tenant.',
            keywords: ['usage', 'tokens', 'ai cost', 'spend']
          },
          {
            id: 'saas-plans',
            label: 'Product Plans',
            path: '/super-admin/nova-saas/plans',
            workspace: 'ai_saas',
            saasModule: 'plans',
            icon: 'Layers',
            description: 'Starter, Professional and Business commercial SaaS plans & limits.',
            keywords: ['plans', 'quotas', 'commercial plans']
          }
        ]
      },
      {
        id: 'saas-customers',
        label: 'Customer Management',
        path: '/super-admin/nova-saas/customers',
        workspace: 'ai_saas',
        saasModule: 'customers',
        icon: 'Users',
        description: 'Registered AI SaaS organizations, credentials, domains and status.',
        keywords: ['customers', 'organizations', 'clients', 'accounts', 'complimentary customers']
      },
      {
        id: 'saas-create-customer',
        label: 'Create Customer',
        path: '/super-admin/saas/create-customer',
        workspace: 'ai_saas',
        icon: 'UserPlus',
        description: 'Manually provision a customer account, temp credentials, invite & initial plan.',
        keywords: ['create customer', 'add customer', 'manual account', 'provision', 'invite']
      },
      {
        id: 'saas-subscriptions',
        label: 'Subscriptions',
        path: '/super-admin/nova-saas/subscriptions',
        workspace: 'ai_saas',
        saasModule: 'subscriptions',
        icon: 'Repeat',
        description: 'Active paid, free trial, expired and canceled SaaS subscriptions.',
        keywords: ['subscriptions', 'expired', 'trials', 'renewals', 'cancelled']
      },
      {
        id: 'saas-licenses',
        label: 'License & Access Generator',
        path: '/super-admin/saas/licenses',
        workspace: 'ai_saas',
        icon: 'KeyRound',
        description: 'Cryptographic SaaS licenses, lifetime grants, entitlements and history.',
        keywords: ['license', 'activation code', 'lifetime', 'saas license', 'entitlements']
      }
    ]
  },
  {
    id: 'finance',
    label: 'Finance & Billing',
    items: [
      {
        id: 'finance-revenue',
        label: 'Revenue Overview',
        path: '/super-admin/nova-saas/revenue',
        workspace: 'ai_saas',
        saasModule: 'revenue',
        icon: 'TrendingUp',
        description: 'Collected revenue, MRR, ARR, CSV exports and contribution analysis.',
        keywords: ['revenue', 'mrr', 'arr', 'income', 'financial report']
      },
      {
        id: 'finance-purchases',
        label: 'Purchases',
        path: '/super-admin/nova-saas/purchases',
        workspace: 'ai_saas',
        saasModule: 'purchases',
        icon: 'ShoppingCart',
        description: 'Verified commercial subscription purchases and sandbox separation.',
        keywords: ['purchases', 'orders', 'sales']
      },
      {
        id: 'finance-transactions',
        label: 'Transactions',
        path: '/super-admin/nova-saas/transactions',
        workspace: 'ai_saas',
        saasModule: 'transactions',
        icon: 'ArrowLeftRight',
        description: 'Payment ledger, webhook settlements and transaction states.',
        keywords: ['transactions', 'ledger', 'payments']
      },
      {
        id: 'finance-invoices',
        label: 'Invoices',
        path: '/super-admin/nova-saas/invoices',
        workspace: 'ai_saas',
        saasModule: 'invoices',
        icon: 'FileText',
        description: 'Generated commercial billing invoices and customer receipts.',
        keywords: ['invoices', 'receipts', 'billing']
      },
      {
        id: 'finance-manual-payments',
        label: 'Manual Payments',
        path: '/super-admin/nova-saas/manual-payments',
        workspace: 'ai_saas',
        saasModule: 'manual-payments',
        icon: 'CheckCircle2',
        description: 'Verify or reject local bank, JazzCash and EasyPaisa payment claims.',
        keywords: ['manual payments', 'verify', 'bank proof', 'jazzcash', 'easypaisa']
      },
      {
        id: 'finance-coupons',
        label: 'Discount Coupons',
        path: '/super-admin/finance/coupons',
        workspace: 'ai_saas',
        icon: 'Tag',
        description: 'Single-use, partner, percentage, fixed and 100% activation vouchers.',
        keywords: ['coupons', 'vouchers', 'promo codes', 'activation codes', 'discounts']
      },
      {
        id: 'saas-complimentary',
        label: 'Complimentary Access',
        path: '/super-admin/finance/complimentary',
        workspace: 'ai_saas',
        icon: 'Sparkles',
        description: 'Grant free/lifetime plans with strict quotas & track non-revenue AI costs.',
        keywords: ['complimentary', 'free access', 'lifetime', 'free cost', 'usage caps']
      },
      {
        id: 'finance-expenses',
        label: 'Operating Expenses',
        path: '/super-admin/finance/expenses',
        workspace: 'ai_saas',
        icon: 'Receipt',
        description: 'Track platform operating expenses and net contribution against USD revenue.',
        keywords: ['expenses', 'costs', 'contribution', 'operating']
      },
      {
        id: 'finance-gateway',
        label: 'Payment Gateway Settings',
        path: '/super-admin/finance/gateway',
        workspace: 'pos_hms',
        icon: 'CreditCard',
        description: 'Configure card gateways and local bank transfer accounts.',
        keywords: ['gateway', 'stripe', 'bank', 'checkout']
      }
    ]
  },
  {
    id: 'intelligence',
    label: 'Intelligence',
    items: [
      {
        id: 'nova-overview',
        label: 'NOVA AI Overview',
        path: '/super-admin/nova-ai/overview',
        workspace: 'nova_ai',
        novaSubpage: 'overview',
        icon: 'Cpu',
        description: 'AI runtime health, active model latency and copilot telemetry.',
        keywords: ['nova overview', 'ai health', 'gemini', 'llm']
      },
      {
        id: 'nova-configuration',
        label: 'AI Configuration',
        path: '/super-admin/nova-ai/configuration',
        workspace: 'nova_ai',
        novaSubpage: 'configuration',
        icon: 'SlidersHorizontal',
        description: 'Provider credentials vault, routine/complex models and instructions.',
        keywords: ['ai config', 'provider', 'api key', 'gemini model', 'instructions']
      },
      {
        id: 'nova-knowledge-base',
        label: 'Knowledge Base',
        path: '/super-admin/nova-ai/knowledge-base',
        workspace: 'nova_ai',
        novaSubpage: 'knowledge-base',
        icon: 'BookOpen',
        description: 'RAG documents, product catalog chunks and retrieval sources.',
        keywords: ['knowledge', 'rag', 'docs', 'training']
      },
      {
        id: 'nova-playground',
        label: 'AI Playground',
        path: '/super-admin/nova-ai/playground',
        workspace: 'nova_ai',
        novaSubpage: 'playground',
        icon: 'TerminalSquare',
        description: 'Simulate vertical, role and screen context for NOVA AI copilot.',
        keywords: ['playground', 'test ai', 'sandbox', 'chat test']
      },
      {
        id: 'nova-registry',
        label: 'Universal Action Registry',
        path: '/super-admin/nova-ai/registry',
        workspace: 'nova_ai',
        novaSubpage: 'registry',
        icon: 'Workflow',
        description: 'Registered copilot capabilities, risk policies and action debugger.',
        keywords: ['action registry', 'capabilities', 'debugger', 'actions', 'policies']
      },
      {
        id: 'nova-analytics',
        label: 'AI Analytics',
        path: '/super-admin/nova-ai/analytics',
        workspace: 'nova_ai',
        novaSubpage: 'analytics',
        icon: 'PieChart',
        description: 'Copilot conversation history, usage analytics and portal settings.',
        keywords: ['analytics', 'conversations', 'portal configuration', 'latency']
      }
    ]
  },
  {
    id: 'platform',
    label: 'Platform Management',
    items: [
      {
        id: 'platform-support-access',
        label: 'Support Access',
        path: '/super-admin/platform/support-access',
        workspace: 'platform',
        icon: 'Shield',
        description: 'Launch audited time-limited support sessions into customer NOVA Studio workspaces.',
        keywords: ['support access', 'impersonate', 'support session', 'studio support']
      },
      {
        id: 'platform-support-notifications',
        label: 'Support & Notifications',
        path: '/super-admin/platform/notifications',
        workspace: 'platform',
        icon: 'Bell',
        description: 'Consolidated registrations, purchases, subscription alerts and tickets.',
        keywords: ['notifications', 'alerts', 'support', 'tickets', 'password resets']
      },
      {
        id: 'platform-security-audit',
        label: 'Security & Audit Logs',
        path: '/super-admin/platform/security',
        workspace: 'platform',
        icon: 'ShieldCheck',
        description: 'Platform audit logs, SaaS security logs and emergency kill switch.',
        keywords: ['security', 'audit', 'logs', 'kill switch']
      },
      {
        id: 'platform-webhooks-cron',
        label: 'Webhooks & Cron',
        path: '/super-admin/platform/cron',
        workspace: 'platform',
        icon: 'Webhook',
        description: 'Midnight auto-lockout cron engine, webhooks and sync logs.',
        keywords: ['webhooks', 'cron', 'jobs', 'midnight']
      },
      {
        id: 'platform-backups',
        label: 'Backups & Cleanup',
        path: '/super-admin/platform/backups',
        workspace: 'platform',
        icon: 'ShieldCheck',
        description: 'Create server snapshots and safely remove verified QA/test accounts.',
        keywords: ['backup', 'snapshot', 'cleanup', 'qa accounts', 'inventory']
      },
      {
        id: 'platform-settings',
        label: 'System Settings',
        path: '/super-admin/platform/settings',
        workspace: 'platform',
        icon: 'Settings',
        description: 'Platform branding, remote maintenance/broadcast, Master License & PWA.',
        keywords: ['settings', 'branding', 'logo', 'maintenance', 'install app', 'master license']
      }
    ]
  }
];

export const SUPERADMIN_FLAT_ITEMS = (() => {
  const flat = [];
  for (const group of SUPERADMIN_GROUPS) {
    for (const item of group.items) {
      if (item.isSubgroup && Array.isArray(item.children)) {
        for (const child of item.children) {
          flat.push({
            ...child,
            groupId: group.id,
            groupLabel: group.label,
            subgroupId: item.id,
            subgroupLabel: item.label
          });
        }
      } else {
        flat.push({
          ...item,
          groupId: group.id,
          groupLabel: group.label,
          subgroupId: null,
          subgroupLabel: null
        });
      }
    }
  }
  return flat;
})();

export const SUPERADMIN_PAGE_BY_ID = Object.fromEntries(
  SUPERADMIN_FLAT_ITEMS.map((item) => [item.id, item])
);

export const SAAS_MODULE_TO_PAGE = {
  overview: 'saas-overview',
  customers: 'saas-customers',
  'create-customer': 'saas-create-customer',
  licenses: 'saas-licenses',
  coupons: 'finance-coupons',
  vouchers: 'finance-coupons',
  complimentary: 'saas-complimentary',
  subscriptions: 'saas-subscriptions',
  purchases: 'finance-purchases',
  transactions: 'finance-transactions',
  invoices: 'finance-invoices',
  revenue: 'finance-revenue',
  assistants: 'saas-assistants',
  installations: 'saas-installations',
  'usage-costs': 'saas-usage-costs',
  plans: 'saas-plans',
  'manual-payments': 'finance-manual-payments',
  notifications: 'platform-support-notifications',
  support: 'platform-support-notifications',
  'support-access': 'platform-support-access',
  security: 'platform-security-audit',
  expenses: 'finance-expenses'
};

export const NOVA_SUBPAGE_TO_PAGE = {
  overview: 'nova-overview',
  configuration: 'nova-configuration',
  'knowledge-base': 'nova-knowledge-base',
  playground: 'nova-playground',
  registry: 'nova-registry',
  'action-registry': 'nova-registry',
  debugger: 'nova-registry',
  analytics: 'nova-analytics',
  conversations: 'nova-analytics',
  portals: 'nova-analytics',
  security: 'platform-security-audit',
  'saas-platform': 'saas-overview'
};

export const LEGACY_SA_TAB_TO_PAGE = {
  ALL: 'overview',
  OVERVIEW: 'overview',
  STORES: 'pos-all',
  BUSINESSES: 'pos-all',
  RESTAURANT: 'pos-restaurant',
  CLINIC: 'pos-clinic',
  CLINIC_HMS: 'pos-clinic',
  PHARMACY: 'pos-pharmacy',
  RETAIL: 'pos-retail',
  RETAIL_MART: 'pos-retail',
  PRICING: 'pos-pricing',
  GATEWAY: 'finance-gateway',
  KEYS: 'pos-licenses',
  LICENSES: 'pos-licenses',
  PREVIEW: 'software-preview',
  CRON: 'platform-webhooks-cron',
  SETTINGS: 'platform-settings',
  NOTIFICATIONS: 'platform-support-notifications',
  EXPENSES: 'finance-expenses'
};

export const OLD_TO_NEW_NAV_MAP = [
  { oldLocation: 'Sidebar -> Global MRR & Clinics (ALL)', newGroup: 'Overview', newPage: 'Platform Overview', pageId: 'overview' },
  { oldLocation: 'Sidebar / Tabs -> Multi-Tenant Subdomains (STORES)', newGroup: 'Business Management > POS & HMS', newPage: 'All Businesses', pageId: 'pos-all' },
  { oldLocation: 'Top Bar -> Preview Industry Vertical (Restaurant/Clinic/Pharmacy/Retail) & Preview Store', newGroup: 'Business Management > POS & HMS', newPage: 'Software Preview', pageId: 'software-preview' },
  { oldLocation: 'Top Tabs -> SaaS Pricing (PRICING)', newGroup: 'Business Management > POS & HMS', newPage: 'Software Pricing', pageId: 'pos-pricing' },
  { oldLocation: 'Top Bar HQ Master License + Central License Engine (KEYS)', newGroup: 'Business Management > POS & HMS', newPage: 'License Management', pageId: 'pos-licenses' },
  { oldLocation: 'Top Tabs -> Payment & Gateway Settings (GATEWAY)', newGroup: 'Finance & Billing', newPage: 'Payment Gateway Settings', pageId: 'finance-gateway' },
  { oldLocation: 'NOVA SaaS -> Overview / Assistants / Installations / Usage / Plans', newGroup: 'Business Management > AI SaaS Products', newPage: 'AI SaaS Products modules', pageId: 'saas-overview' },
  { oldLocation: 'NOVA SaaS -> Customers & Subscriptions', newGroup: 'Business Management', newPage: 'Customer Management & Subscriptions', pageId: 'saas-customers' },
  { oldLocation: 'NOVA SaaS -> Revenue / Purchases / Transactions / Invoices / Manual Payments', newGroup: 'Finance & Billing', newPage: 'Finance & Billing suite', pageId: 'finance-revenue' },
  { oldLocation: 'NOVA SaaS -> Notifications & Support + Resets', newGroup: 'Platform Management', newPage: 'Support & Notifications', pageId: 'platform-support-notifications' },
  { oldLocation: 'Sidebar -> NOVA AI Platform (Overview / Config / KB / Playground / Analytics / Portals / Conversations)', newGroup: 'Intelligence', newPage: 'NOVA AI sub-views & Action Registry', pageId: 'nova-overview' },
  { oldLocation: 'NOVA AI -> Security > Action Registry', newGroup: 'Intelligence', newPage: 'Universal Action Registry', pageId: 'nova-registry' },
  { oldLocation: 'NOVA AI & NOVA SaaS -> Security & Audit Logs', newGroup: 'Platform Management', newPage: 'Security & Audit Logs', pageId: 'platform-security-audit' },
  { oldLocation: 'Top Tabs / Sidebar -> Webhooks & Cron (CRON)', newGroup: 'Platform Management', newPage: 'Webhooks & Cron', pageId: 'platform-webhooks-cron' },
  { oldLocation: 'Top Section -> Branding / Remote Config / Install App / Sync', newGroup: 'Platform Management', newPage: 'System Settings', pageId: 'platform-settings' }
];

export function resolveSuperAdminPath(pathname = '', search = '') {
  const clean = String(pathname || '').split('?')[0].replace(/\/+$/, '').toLowerCase();
  const q = new URLSearchParams(search || '');
  const sub = q.get('sub') || '';

  const exactMatch = SUPERADMIN_FLAT_ITEMS.find((item) => item.path.toLowerCase() === clean);
  if (exactMatch) return exactMatch.id;

  if (clean.startsWith('/super-admin/nova-saas/')) {
    const slug = clean.replace('/super-admin/nova-saas/', '').split('/')[0];
    return SAAS_MODULE_TO_PAGE[slug] || 'saas-overview';
  }
  if (clean === '/super-admin/nova-saas') return 'saas-overview';

  if (clean.startsWith('/super-admin/nova-ai/')) {
    const slug = clean.replace('/super-admin/nova-ai/', '').split('/')[0];
    return NOVA_SUBPAGE_TO_PAGE[slug] || 'nova-overview';
  }
  if (clean === '/super-admin/nova-ai') return sub ? (NOVA_SUBPAGE_TO_PAGE[sub] || 'nova-overview') : 'nova-overview';

  if (clean === '/super-admin/pos/businesses') return 'pos-all';
  if (clean === '/super-admin/pos/restaurant') return 'pos-restaurant';
  if (clean === '/super-admin/pos/clinic') return 'pos-clinic';
  if (clean === '/super-admin/pos/pharmacy') return 'pos-pharmacy';
  if (clean === '/super-admin/pos/retail') return 'pos-retail';
  if (clean === '/super-admin/pos/pricing') return 'pos-pricing';
  if (clean === '/super-admin/pos/licenses') return 'pos-licenses';
  if (clean === '/super-admin/pos/preview') return 'software-preview';

  if (clean === '/super-admin/saas/nova-business') return 'saas-nova-business';
  if (clean === '/super-admin/finance/expenses') return 'finance-expenses';
  if (clean === '/super-admin/finance/gateway') return 'finance-gateway';
  if (clean === '/super-admin/platform/notifications') return 'platform-support-notifications';
  if (clean === '/super-admin/platform/security') return 'platform-security-audit';
  if (clean === '/super-admin/platform/cron') return 'platform-webhooks-cron';
  if (clean === '/super-admin/platform/settings') return 'platform-settings';

  return 'overview';
}

export function resolveLegacyNavigationEvent(type, detail = {}) {
  if (type === 'dn-saas-navigate') {
    const mod = String(detail.module || detail.subpage || 'overview').toLowerCase();
    return {
      pageId: SAAS_MODULE_TO_PAGE[mod] || 'saas-overview',
      filter: detail.filter || '',
      saasModule: mod
    };
  }
  if (type === 'dn-nova-navigate') {
    const sub = String(detail.subpage || 'overview').toLowerCase();
    return {
      pageId: NOVA_SUBPAGE_TO_PAGE[sub] || 'nova-overview',
      novaSubpage: sub
    };
  }
  if (type === 'dn-sa-navigate') {
    const tab = String(detail.tab || 'ALL').toUpperCase();
    if (tab === 'NOVA_SAAS') {
      const mod = String(detail.saasModule || detail.module || 'overview').toLowerCase();
      return { pageId: SAAS_MODULE_TO_PAGE[mod] || 'saas-overview', filter: detail.filter || '', saasModule: mod };
    }
    if (tab === 'NOVA_AI') {
      const sub = String(detail.novaSubpage || 'overview').toLowerCase();
      return { pageId: NOVA_SUBPAGE_TO_PAGE[sub] || 'nova-overview', novaSubpage: sub };
    }
    return {
      pageId: LEGACY_SA_TAB_TO_PAGE[tab] || 'overview',
      filter: detail.filter || ''
    };
  }
  return { pageId: 'overview', filter: '' };
}

export function getBreadcrumbForPage(pageId) {
  const item = SUPERADMIN_PAGE_BY_ID[pageId] || SUPERADMIN_PAGE_BY_ID.overview;
  const segments = ['Super Admin'];
  if (item.groupLabel && item.groupLabel !== 'Overview') {
    segments.push(item.groupLabel);
  }
  if (item.subgroupLabel) {
    segments.push(item.subgroupLabel);
  }
  segments.push(item.label);
  return segments;
}

export function searchEnterpriseNav(query, businesses = [], saasCustomers = []) {
  const q = String(query || '').trim().toLowerCase();
  if (!q) {
    return SUPERADMIN_FLAT_ITEMS.slice(0, 8).map((item) => ({
      kind: 'page',
      id: item.id,
      title: item.label,
      subtitle: `${item.groupLabel}${item.subgroupLabel ? ' · ' + item.subgroupLabel : ''}`,
      pageId: item.id
    }));
  }
  const out = [];
  for (const item of SUPERADMIN_FLAT_ITEMS) {
    const hay = [item.label, item.groupLabel, item.subgroupLabel || '', item.description || '', ...(item.keywords || [])]
      .join(' ')
      .toLowerCase();
    if (hay.includes(q)) {
      out.push({
        kind: 'page',
        id: item.id,
        title: item.label,
        subtitle: `${item.groupLabel}${item.subgroupLabel ? ' · ' + item.subgroupLabel : ''}`,
        pageId: item.id
      });
    }
  }
  for (const b of (businesses || []).slice(0, 40)) {
    const hay = `${b?.name || ''} ${b?.subdomain || ''} ${b?.vertical || ''} ${b?.businessType || ''}`.toLowerCase();
    if (hay.includes(q)) {
      out.push({
        kind: 'business',
        id: b.id || b.subdomain,
        title: b.name || b.subdomain,
        subtitle: `POS/HMS · ${(b.subdomain || '')}.digitalsnova.com`,
        pageId: 'pos-all',
        tenant: b
      });
    }
  }
  for (const c of (saasCustomers || []).slice(0, 40)) {
    const hay = `${c?.name || ''} ${c?.owner_email || ''} ${c?.primary_domain || ''}`.toLowerCase();
    if (hay.includes(q)) {
      out.push({
        kind: 'customer',
        id: c.id,
        title: c.name || c.owner_email,
        subtitle: `AI SaaS Customer · ${c.primary_domain || c.plan_id || 'trial'}`,
        pageId: 'saas-customers',
        customer: c
      });
    }
  }
  return out.slice(0, 14);
}

if (typeof window !== 'undefined') {
  window.DN_SUPERADMIN_NAV = {
    GROUPS: SUPERADMIN_GROUPS,
    FLAT_ITEMS: SUPERADMIN_FLAT_ITEMS,
    PAGE_BY_ID: SUPERADMIN_PAGE_BY_ID,
    SAAS_MODULE_TO_PAGE,
    NOVA_SUBPAGE_TO_PAGE,
    LEGACY_SA_TAB_TO_PAGE,
    OLD_TO_NEW_NAV_MAP,
    resolveSuperAdminPath,
    resolveLegacyNavigationEvent,
    getBreadcrumbForPage,
    searchEnterpriseNav
  };
}
