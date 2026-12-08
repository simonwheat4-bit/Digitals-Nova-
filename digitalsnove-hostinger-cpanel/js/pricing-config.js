/**
 * DigitalSnove — Centralized Global Pricing Configuration & Calculator Rules
 * Edit prices, package names, deliverables, billing models, and timelines here
 * (or override dynamically via /api/sync.php?action=get_pricing_plans).
 *
 * Notice: All published USD figures are proposed starting / project / monthly rates
 * subject to written Statement of Work (SOW) approval.
 */
(function (global) {
  'use strict';

  var WEB_DEFAULTS = {
    note: 'Indicative USD starting rates subject to final written scope approval. Domain, hosting, paid third-party licenses, and taxes are excluded unless agreed. No guaranteed commercial or ranking outcomes.'
  };

  var SEO_DEFAULTS = {
    note: 'Indicative USD starting rates subject to final website audit and scope agreement. DigitalSnove never guarantees search rankings, backlinks, traffic volume, conversions, or AI search citations.'
  };

  var ADS_DEFAULTS = {
    note: 'Advertising management fees are billed separately from your ad spend. All media budgets are paid directly to Google Ads or Meta Ads under your own ad account with 100% ownership and zero guaranteed ROAS.'
  };

  var CUSTOM_QUOTE_NOTE = 'Custom engagement pricing is scoped after discovery based on deliverables, complexity, and timeline. Client retains 100% ownership of approved source files and accounts.';

  var config = {
    version: '2026.12.08',
    currency: 'USD',
    disclaimer: 'All displayed prices are indicative USD starting rates subject to final written scope confirmation. Taxes, paid third-party licenses, hosting, and paid media spend are excluded unless explicitly stated.',
    calculator: {
      websiteTypes: [
        { id: 'corporate', label: 'Corporate / Business Website', baseAdd: 0, customOnly: false },
        { id: 'landing', label: 'High-Converting Landing Page', baseAdd: -250, customOnly: false },
        { id: 'wordpress', label: 'WordPress & Custom CMS Website', baseAdd: -100, customOnly: false },
        { id: 'ecommerce', label: 'eCommerce Storefront (Shopify / Woo)', baseAdd: 400, customOnly: false },
        { id: 'webapp', label: 'Custom Web Application / Portal', baseAdd: 0, customOnly: true }
      ],
      pageTiers: [
        { id: 'p5', label: 'Up to 5 pages ($499 base)', price: 499, customOnly: false },
        { id: 'p15', label: 'Up to 15 pages ($999 base)', price: 999, customOnly: false },
        { id: 'p25', label: 'Up to 25 pages ($1,999 base)', price: 1999, customOnly: false },
        { id: 'p25plus', label: '25+ Pages / Multi-Portal Architecture (Custom Quote)', price: 0, customOnly: true }
      ],
      designLevels: [
        { id: 'standard', label: 'Standard Branded UI ($0)', price: 0, customOnly: false },
        { id: 'custom', label: 'Additional Custom UI/UX Design (+$300)', price: 300, customOnly: false },
        { id: 'enterprise_ds', label: 'Full Multi-Brand Design System (Custom Quote)', price: 0, customOnly: true }
      ],
      cmsOptions: [
        { id: 'none', label: 'Static Clean HTML / No CMS ($0)', price: 0, customOnly: false },
        { id: 'cms', label: 'WordPress / Headless CMS Setup (+$150)', price: 150, customOnly: false }
      ],
      ecomOptions: [
        { id: 'no_ecom', label: 'No Online Checkout ($0)', price: 0, customOnly: false },
        { id: 'std_ecom', label: 'Standard Store & Checkout (+$400)', price: 400, customOnly: false },
        { id: 'adv_ecom', label: 'Multi-Currency / Subscription Commerce (Custom Quote)', price: 0, customOnly: true }
      ],
      productCounts: [
        { id: 'sku_na', label: 'Not Applicable / 0 Products ($0)', price: 0, customOnly: false },
        { id: 'sku_50', label: 'Up to 50 Products (+$0)', price: 0, customOnly: false },
        { id: 'sku_250', label: '51–250 Products (+$250)', price: 250, customOnly: false },
        { id: 'sku_250plus', label: '250+ SKUs / ERP Catalog Sync (Custom Quote)', price: 0, customOnly: true }
      ],
      integrations: [
        { id: 'int_none', label: 'No Additional Integration ($0)', price: 0, customOnly: false },
        { id: 'int_basic', label: 'Basic Integration — CRM / WhatsApp / GA4 (+$250)', price: 250, customOnly: false },
        { id: 'int_erp', label: 'Multi-System ERP / Payment / Custom API (Custom Quote)', price: 0, customOnly: true }
      ],
      customFeatures: [
        { id: 'feat_std', label: 'Standard Marketing Forms & Navigation ($0)', price: 0, customOnly: false },
        { id: 'feat_portal', label: 'Custom User Roles, Dashboards & Workflows (Custom Quote)', price: 0, customOnly: true }
      ],
      multilingual: [
        { id: 'lang_1', label: 'Single Language ($0)', price: 0, customOnly: false },
        { id: 'lang_multi', label: 'Multilingual + Hreflang Routing (+$300)', price: 300, customOnly: false }
      ],
      contentNeeds: [
        { id: 'copy_client', label: 'Client-Provided Copy & Assets ($0)', price: 0, customOnly: false },
        { id: 'copy_pro', label: 'Professional Conversion Copywriting (+$250)', price: 250, customOnly: false }
      ],
      maintenancePlans: [
        { id: 'maint_none', label: 'No Ongoing Retainer ($0/mo)', monthly: 0 },
        { id: 'maint_starter', label: 'Website Maintenance Starter ($99/mo)', monthly: 99 },
        { id: 'maint_growth', label: 'Website Maintenance Growth ($249/mo)', monthly: 249 },
        { id: 'maint_adv', label: 'Website Maintenance Advanced ($499/mo)', monthly: 499 }
      ],
      seoAddons: [
        { id: 'seo_none', label: 'No SEO Add-On ($0)', oneTime: 0, monthly: 0 },
        { id: 'seo_tech', label: 'Technical SEO Starter (+$299 one-time)', oneTime: 299, monthly: 0 },
        { id: 'seo_starter', label: 'Complete SEO Starter (+$399/mo)', oneTime: 0, monthly: 399 },
        { id: 'seo_growth', label: 'Complete SEO Growth (+$799/mo)', oneTime: 0, monthly: 799 }
      ]
    },
    services: {
      // =========================================================================
      // 1. WEB DEVELOPMENT SERVICES (7 PAGES)
      // =========================================================================
      'service-web-development': {
        category: 'Web Development',
        name: 'Web Development',
        quoteKey: 'web-development',
        showCalculator: true,
        calcPresetType: 'corporate',
        billingSummary: 'Project-based USD starting rates',
        note: WEB_DEFAULTS.note,
        plans: [
          {
            name: 'Starter',
            subtitle: 'Lean, responsive web presence built cleanly from scratch.',
            price: '$499',
            billing: 'Starting from · One-Time Project',
            timeline: '1–2 Weeks',
            support: '30-Day Defect Support',
            scopeLimit: 'Up to 5 pages; excludes custom web app logic.',
            deliverables: ['Up to 5 responsive pages', 'Mobile-first UI & speed QA', 'Lead form + WhatsApp routing', 'Basic on-page SEO & sitemap'],
            cta: 'Start Starter Scope',
            isCustom: false
          },
          {
            name: 'Growth',
            subtitle: 'Custom UI/UX, CMS architecture, and conversion tracking.',
            price: '$999',
            billing: 'Starting from · One-Time Project',
            timeline: '2–4 Weeks',
            support: '60-Day Defect Support',
            scopeLimit: 'Up to 15 pages; includes 1 CRM or analytics integration.',
            deliverables: ['Up to 15 bespoke pages', 'Custom UI/UX component system', 'CMS setup & structured JSON-LD', 'GA4 events & CRM form webhook'],
            cta: 'Choose Growth Package',
            featured: true,
            isCustom: false
          },
          {
            name: 'Advanced',
            subtitle: 'Bespoke portals, APIs, and multi-system architectures.',
            price: 'Custom Quote',
            billing: 'Scoped Proposal · After Discovery',
            timeline: '4–10+ Weeks',
            support: 'SLA Support Agreement',
            scopeLimit: 'Defined in written Statement of Work.',
            deliverables: ['Custom frontend & backend architecture', 'Role-based auth & database schema', 'Third-party ERP & payment APIs', 'Staging QA & source repo handover'],
            cta: 'Request a Custom Quote',
            isCustom: true
          }
        ]
      },
      'service-corporate-websites': {
        category: 'Web Development',
        name: 'Corporate Website',
        quoteKey: 'web-development',
        showCalculator: true,
        calcPresetType: 'corporate',
        billingSummary: 'Project-based USD starting rates',
        note: WEB_DEFAULTS.note,
        plans: [
          {
            name: 'Starter',
            subtitle: 'Credible flagship website for emerging B2B & service firms.',
            price: '$499',
            billing: 'Starting from · One-Time Project',
            timeline: '2 Weeks',
            support: '30-Day Launch Support',
            scopeLimit: 'Up to 5 core pages using client-supplied copy.',
            deliverables: ['Up to 5 corporate pages', 'Clean navigation & trust sections', 'Technical SEO & schema baseline', 'Contact form & staging deployment'],
            cta: 'Select Starter',
            isCustom: false
          },
          {
            name: 'Growth',
            subtitle: 'Multi-service authority site with CMS and conversion UX.',
            price: '$999',
            billing: 'Starting from · One-Time Project',
            timeline: '3–4 Weeks',
            support: '60-Day Defect Support',
            scopeLimit: 'Up to 15 pages across services, case studies, and blog.',
            deliverables: ['Up to 15 custom responsive pages', 'CMS/blog publishing structure', 'GA4 lead tracking & CRM integration', 'Core Web Vitals asset optimization'],
            cta: 'Select Growth',
            featured: true,
            isCustom: false
          },
          {
            name: 'Advanced',
            subtitle: 'Multi-region enterprise corporate platform & portal links.',
            price: '$1,999',
            billing: 'Starting from · One-Time Project',
            timeline: '4–6 Weeks',
            support: '90-Day Priority Support',
            scopeLimit: 'Up to 25 pages; complex ERP integrations quoted separately.',
            deliverables: ['Up to 25 tailored enterprise pages', 'Custom design tokens & accessibility QA', 'Multi-language / region readiness', 'Migration redirect map & DNS cutover'],
            cta: 'Select Advanced',
            isCustom: false
          }
        ]
      },
      'service-web-applications': {
        category: 'Web Development',
        name: 'Custom Web Applications',
        quoteKey: 'web-development',
        showCalculator: true,
        calcPresetType: 'webapp',
        billingSummary: 'Scoped engineering engagement models (no fixed template pricing)',
        note: 'Custom web applications require technical discovery before quoting fixed development budgets. All estimates exclude cloud hosting infrastructure and third-party API fees.',
        plans: [
          {
            name: 'Discovery',
            subtitle: 'Architecture specification, database design & sprint plan.',
            price: 'Custom Quote',
            billing: 'Fixed Discovery Engagement',
            timeline: '1–2 Weeks',
            support: 'Architecture Handover',
            scopeLimit: 'Deliverable is technical specification & validated prototype.',
            deliverables: ['System architecture & ERD schema', 'User roles & permission matrix', 'API & integration feasibility audit', 'Itemized MVP build estimate & roadmap'],
            cta: 'Request Discovery Quote',
            isCustom: true
          },
          {
            name: 'MVP Development',
            subtitle: 'Production v1 portal or SaaS workflow shipped in milestones.',
            price: 'Custom Quote',
            billing: 'Milestone-Based Build',
            timeline: '4–8 Weeks',
            support: '30-Day Post-Launch Care',
            scopeLimit: 'Focused core workflow scoped in approved SOW.',
            deliverables: ['React / Next.js + Node / Laravel build', 'Secure auth, tenant isolation & dashboards', 'Payment, email, or POS API wiring', 'Automated staging QA & full Git handover'],
            cta: 'Scope MVP Build',
            featured: true,
            isCustom: true
          },
          {
            name: 'Enterprise Solutions',
            subtitle: 'Dedicated engineering pod for complex multi-tenant systems.',
            price: 'Custom Quote',
            billing: 'Dedicated Retainer / Enterprise SOW',
            timeline: '8–16+ Weeks',
            support: 'Custom SLA Agreement',
            scopeLimit: 'Tailored security, compliance & scale targets.',
            deliverables: ['Multi-tenant / multi-branch scaling', 'SSO, audit logs & RBAC hardening', 'Load testing & CI/CD deployment pipeline', 'Dedicated engineering channel & docs'],
            cta: 'Discuss Enterprise Scope',
            isCustom: true
          }
        ]
      },
      'service-wordpress-development': {
        category: 'Web Development',
        name: 'WordPress & CMS',
        quoteKey: 'web-development',
        showCalculator: true,
        calcPresetType: 'wordpress',
        billingSummary: 'Project-based USD starting rates',
        note: WEB_DEFAULTS.note,
        plans: [
          {
            name: 'Starter',
            subtitle: 'Clean, fast WordPress build without bloated page builders.',
            price: '$399',
            billing: 'Starting from · One-Time Project',
            timeline: '1–2 Weeks',
            support: '30-Day Defect Support',
            scopeLimit: 'Up to 5 templates; paid premium plugins excluded.',
            deliverables: ['Up to 5 core page templates', 'Lightweight block architecture', 'Security & cache hardening', 'SEO metadata & XML sitemap setup'],
            cta: 'Select Starter',
            isCustom: false
          },
          {
            name: 'Growth',
            subtitle: 'Custom Gutenberg blocks & multi-category content CMS.',
            price: '$899',
            billing: 'Starting from · One-Time Project',
            timeline: '2–4 Weeks',
            support: '60-Day Defect Support',
            scopeLimit: 'Up to 15 pages + 2 custom post types.',
            deliverables: ['Up to 15 pages + custom post types', 'Reusable custom block library', 'Editor training & workflow roles', 'CRM form + GA4 tracking hooks'],
            cta: 'Select Growth',
            featured: true,
            isCustom: false
          },
          {
            name: 'Advanced',
            subtitle: 'High-traffic WordPress / headless CMS with APIs.',
            price: '$1,699',
            billing: 'Starting from · One-Time Project',
            timeline: '4–6 Weeks',
            support: '90-Day Priority Support',
            scopeLimit: 'Up to 25 pages; WooCommerce enterprise sync scoped if needed.',
            deliverables: ['Up to 25 custom templates & taxons', 'Core Web Vitals tuning & CDN setup', 'Custom REST/webhook integrations', 'Redirect mapping & staging QA'],
            cta: 'Select Advanced',
            isCustom: false
          }
        ]
      },
      'service-landing-page-development': {
        category: 'Web Development',
        name: 'Landing Page Development',
        quoteKey: 'web-development',
        showCalculator: true,
        calcPresetType: 'landing',
        billingSummary: 'Project-based USD starting rates',
        note: WEB_DEFAULTS.note,
        plans: [
          {
            name: 'Starter',
            subtitle: 'Single focused campaign page built for ad & search speed.',
            price: '$249',
            billing: 'Starting from · One-Time Project',
            timeline: '5–7 Days',
            support: '14-Day Launch Support',
            scopeLimit: '1 landing page; client-supplied final copy.',
            deliverables: ['1 responsive conversion landing page', 'Clear hero, proof & lead form flow', 'Sub-2s asset optimization', 'GA4 / Meta Pixel conversion hook'],
            cta: 'Select Starter',
            isCustom: false
          },
          {
            name: 'Growth',
            subtitle: 'Conversion-focused page + A/B variant & CRM wiring.',
            price: '$499',
            billing: 'Starting from · One-Time Project',
            timeline: '1–2 Weeks',
            support: '30-Day Defect Support',
            scopeLimit: 'Up to 3 pages or 2 hero/offer test variants.',
            deliverables: ['Up to 3 modular landing pages', 'Conversion copy hierarchy review', 'CRM / WhatsApp instant lead routing', 'GTM / Meta CAPI event verification'],
            cta: 'Select Growth',
            featured: true,
            isCustom: false
          },
          {
            name: 'Advanced',
            subtitle: 'Full multi-campaign funnel system with dynamic offers.',
            price: '$899',
            billing: 'Starting from · One-Time Project',
            timeline: '2–3 Weeks',
            support: '60-Day Optimization Care',
            scopeLimit: 'Up to 6 campaign-matched funnel pages.',
            deliverables: ['Up to 6 campaign landing templates', 'Dynamic URL / UTM personalization', 'Multi-step lead qualification form', 'Analytics dashboard + speed QA'],
            cta: 'Select Advanced',
            isCustom: false
          }
        ]
      },
      'service-ui-ux-design': {
        category: 'Web Development',
        name: 'UI/UX Design',
        quoteKey: 'web-development',
        showCalculator: true,
        calcPresetType: 'corporate',
        billingSummary: 'Project-based USD starting rates (Figma deliverables)',
        note: WEB_DEFAULTS.note,
        plans: [
          {
            name: 'Starter',
            subtitle: 'High-clarity wireframes & UI screens for core user flows.',
            price: '$299',
            billing: 'Starting from · One-Time Project',
            timeline: '1–2 Weeks',
            support: '2 Revision Rounds',
            scopeLimit: 'Up to 5 key screens (desktop & mobile) in Figma.',
            deliverables: ['Up to 5 responsive screens in Figma', 'Color & typography style sheet', 'Mobile ergonomics & tap-target QA', 'Developer inspect-ready file handover'],
            cta: 'Select Starter',
            isCustom: false
          },
          {
            name: 'Growth',
            subtitle: 'Complete multi-screen UX flow + interactive prototype.',
            price: '$799',
            billing: 'Starting from · One-Time Project',
            timeline: '2–3 Weeks',
            support: '3 Revision Rounds',
            scopeLimit: 'Up to 15 screens; coding billed separately if required.',
            deliverables: ['Up to 15 responsive product/web screens', 'User journey & IA wireframing', 'Clickable Figma prototype for sign-off', 'Tokenized UI component library'],
            cta: 'Select Growth',
            featured: true,
            isCustom: false
          },
          {
            name: 'Advanced',
            subtitle: 'Full SaaS / web app design system & edge-state specs.',
            price: '$1,499',
            billing: 'Starting from · One-Time Project',
            timeline: '3–5 Weeks',
            support: 'Design QA During Build',
            scopeLimit: 'Up to 30+ screens with dark/light or role variants.',
            deliverables: ['Comprehensive multi-state UI kit', 'Role dashboards, tables & empty states', 'WCAG AA contrast & keyboard specs', 'Design-to-dev token documentation'],
            cta: 'Select Advanced',
            isCustom: false
          }
        ]
      },
      'service-website-maintenance': {
        category: 'Web Development',
        name: 'Website Maintenance',
        quoteKey: 'web-development',
        showCalculator: true,
        calcPresetType: 'corporate',
        billingSummary: 'Monthly retainer USD starting rates (cancel anytime with 15 days notice)',
        note: WEB_DEFAULTS.note,
        plans: [
          {
            name: 'Starter',
            subtitle: 'Essential security patching, backups & uptime checks.',
            price: '$99',
            period: '/mo',
            billing: 'Monthly Retainer · USD',
            timeline: '48h SLA Response',
            support: '1 hr/mo Minor Edits',
            scopeLimit: 'Excludes major feature rebuilds or hosting fees.',
            deliverables: ['Weekly offsite cloud backups', 'CMS / dependency security updates', '24/7 uptime & SSL expiry monitoring', 'Up to 1 hr minor content/layout fixes'],
            cta: 'Start Care Plan',
            isCustom: false
          },
          {
            name: 'Growth',
            subtitle: 'Proactive speed monitoring, staging QA & dev hours.',
            price: '$249',
            period: '/mo',
            billing: 'Monthly Retainer · USD',
            timeline: '24h SLA Response',
            support: '4 hrs/mo Dev Support',
            scopeLimit: 'Unused hours do not roll over beyond 30 days.',
            deliverables: ['Daily automated backups + staging test', 'Core Web Vitals monthly audit & fixes', 'Broken link, 404 & form delivery QA', 'Up to 4 hrs/mo feature & UI updates'],
            cta: 'Choose Growth Care',
            featured: true,
            isCustom: false
          },
          {
            name: 'Advanced',
            subtitle: 'Priority engineering partner for revenue-critical sites.',
            price: '$499',
            period: '/mo',
            billing: 'Monthly Retainer · USD',
            timeline: 'Same-Day SLA',
            support: '10 hrs/mo Engineering',
            scopeLimit: 'Custom multi-server DevOps quoted separately.',
            deliverables: ['Real-time security & malware shielding', 'Up to 10 hrs/mo sprint engineering', 'Pre-release staging + regression QA', 'Monthly performance & uptime executive brief'],
            cta: 'Choose Advanced Care',
            isCustom: false
          }
        ]
      },

      // =========================================================================
      // 2. SEO SERVICES (10 PAGES: 5 MONTHLY + 5 PROJECT-BASED)
      // =========================================================================
      'service-seo': {
        category: 'SEO Services',
        name: 'Complete SEO',
        quoteKey: 'digital-marketing',
        billingSummary: 'Monthly retainer USD starting rates (ongoing optimization)',
        note: SEO_DEFAULTS.note,
        plans: [
          {
            name: 'Starter',
            subtitle: 'Foundational technical, on-page, and search measurement care.',
            price: '$399',
            period: '/mo',
            billing: 'Monthly Retainer · USD',
            timeline: 'Monthly Cycle',
            support: 'Monthly Reporting Call',
            scopeLimit: 'Up to 10 priority pages/mo; content production scoped per plan.',
            deliverables: ['Technical crawl & Search Console triage', 'On-page metadata & internal linking fixes', 'Priority keyword-to-page mapping', 'Monthly progress & action roadmap report'],
            cta: 'Select Starter SEO',
            isCustom: false
          },
          {
            name: 'Growth',
            subtitle: 'Connected technical, content SEO & digital PR execution.',
            price: '$799',
            period: '/mo',
            billing: 'Monthly Retainer · USD',
            timeline: 'Bi-Weekly Sprints',
            support: 'Strategy & Execution Reviews',
            scopeLimit: 'Up to 25 pages/mo + editorial briefs & schema updates.',
            deliverables: ['Full technical, on-page & schema sprints', 'Editorial topic cluster & brief creation', 'Competitor gap & query opportunity tracking', 'GA4 conversion attribution + action backlog'],
            cta: 'Choose Growth SEO',
            featured: true,
            isCustom: false
          },
          {
            name: 'Advanced',
            subtitle: 'Multi-market, eCommerce, or high-competition organic growth.',
            price: '$1,499',
            period: '/mo',
            billing: 'Monthly Retainer · USD',
            timeline: 'Weekly Engineering Sync',
            support: 'Dedicated SEO Strategist',
            scopeLimit: 'Enterprise/multi-domain scope finalized after discovery.',
            deliverables: ['Advanced architecture, log & CWV tuning', 'Multi-market / AI search (GEO) optimization', 'Digital PR & authority outreach workflows', 'Custom Looker / GA4 executive reporting'],
            cta: 'Select Advanced SEO',
            isCustom: false
          }
        ]
      },
      'service-technical-seo': {
        category: 'SEO Services',
        name: 'Technical SEO',
        quoteKey: 'digital-marketing',
        billingSummary: 'Project-based USD starting rates (audit & implementation)',
        note: SEO_DEFAULTS.note,
        plans: [
          {
            name: 'Starter',
            subtitle: 'Crawlability, XML sitemap, robots & canonical hygiene project.',
            price: '$299',
            billing: 'Project-Based · Starting USD',
            timeline: '1–2 Weeks',
            support: '14-Day Validation QA',
            scopeLimit: 'Up to 500 URLs; developer-heavy codebase changes documented.',
            deliverables: ['Full crawl & index coverage diagnostic', 'Robots.txt, XML sitemap & canonical spec', 'Broken link & 301 redirect chain cleanup', 'Prioritized implementation checklist'],
            cta: 'Select Starter Project',
            isCustom: false
          },
          {
            name: 'Growth',
            subtitle: 'Architecture, JS rendering, Core Web Vitals & schema fix sprint.',
            price: '$699',
            billing: 'Project-Based · Starting USD',
            timeline: '2–3 Weeks',
            support: '30-Day Re-Crawl Check',
            scopeLimit: 'Up to 5,000 URLs across standard CMS or React/HTML templates.',
            deliverables: ['Deep crawl, orphan & click-depth audit', 'Rendering / JS indexability verification', 'LCP, INP & CLS diagnostic specifications', 'JSON-LD structured data validation'],
            cta: 'Choose Growth Project',
            featured: true,
            isCustom: false
          },
          {
            name: 'Advanced',
            subtitle: 'Large site migrations, faceted URLs & enterprise platforms.',
            price: 'Custom Quote',
            billing: 'Scoped Project · After Audit',
            timeline: '3–8 Weeks',
            support: 'Launch Day Monitoring',
            scopeLimit: 'Scoped by URL volume, stack complexity & migration risk.',
            deliverables: ['Full domain / URL migration redirect map', 'Faceted navigation & crawl-budget rules', 'Server log & international hreflang audit', 'Staging QA + post-launch Search Console checks'],
            cta: 'Request Custom Quote',
            isCustom: true
          }
        ]
      },
      'service-on-page-seo': {
        category: 'SEO Services',
        name: 'On-Page SEO',
        quoteKey: 'digital-marketing',
        billingSummary: 'Project-based USD starting rates',
        note: SEO_DEFAULTS.note,
        plans: [
          {
            name: 'Starter',
            subtitle: 'Intent alignment & metadata refresh for core landing pages.',
            price: '$249',
            billing: 'Project-Based · Starting USD',
            timeline: '1 Week',
            support: '14-Day Review Support',
            scopeLimit: 'Up to 5 commercial or service URLs.',
            deliverables: ['Keyword-to-page intent mapping (5 URLs)', 'Title tag, meta & H1–H3 optimization', 'Image alt text & internal link updates', 'Documented before/after change log'],
            cta: 'Select Starter',
            isCustom: false
          },
          {
            name: 'Growth',
            subtitle: 'Comprehensive page optimization + cannibalization cleanup.',
            price: '$499',
            billing: 'Project-Based · Starting USD',
            timeline: '2 Weeks',
            support: '30-Day Follow-Up Audit',
            scopeLimit: 'Up to 15 pages; full copywriting billed separately if needed.',
            deliverables: ['Intent & SERP alignment for 15 URLs', 'Content gap & cannibalization audit', 'Contextual internal link hub architecture', 'FAQ & snippet structure improvements'],
            cta: 'Choose Growth',
            featured: true,
            isCustom: false
          },
          {
            name: 'Advanced',
            subtitle: 'Site-wide commercial taxonomy & template optimization.',
            price: '$999',
            billing: 'Project-Based · Starting USD',
            timeline: '3–4 Weeks',
            support: '45-Day Post-Deploy QA',
            scopeLimit: 'Up to 40 key landing/category pages.',
            deliverables: ['Full 40-page on-page & UX copy brief', 'Template-level heading & schema patterns', 'Internal PageRank sculpting roadmap', 'Post-deployment Search Console check'],
            cta: 'Select Advanced',
            isCustom: false
          }
        ]
      },
      'service-local-seo': {
        category: 'SEO Services',
        name: 'Local SEO',
        quoteKey: 'digital-marketing',
        billingSummary: 'Monthly retainer USD starting rates',
        note: SEO_DEFAULTS.note,
        plans: [
          {
            name: 'Starter',
            subtitle: 'Single-location Google Business Profile & citation care.',
            price: '$249',
            period: '/mo',
            billing: 'Monthly Retainer · USD',
            timeline: 'Monthly Cycle',
            support: 'GBP & Email Support',
            scopeLimit: '1 physical location or verified service-area profile.',
            deliverables: ['Google Business Profile optimization & posts', 'NAP consistency & directory audit', 'Primary local landing page alignment', 'Authentic review request & reply guide'],
            cta: 'Select Starter',
            isCustom: false
          },
          {
            name: 'Growth',
            subtitle: 'Multi-service local expansion, geo pages & call tracking.',
            price: '$499',
            period: '/mo',
            billing: 'Monthly Retainer · USD',
            timeline: 'Bi-Weekly Updates',
            support: 'Monthly Local Report',
            scopeLimit: 'Up to 3 verified business locations.',
            deliverables: ['Multi-location GBP governance (up to 3)', 'Unique non-doorway city/branch pages', 'LocalBusiness schema & map embeds', 'Profile clicks, calls & lead attribution'],
            cta: 'Choose Growth',
            featured: true,
            isCustom: false
          },
          {
            name: 'Advanced',
            subtitle: 'Multi-branch clinics, franchises & regional networks.',
            price: 'Custom Quote',
            billing: 'Monthly Retainer · Scoped',
            timeline: 'Custom Cadence',
            support: 'Dedicated Local Lead',
            scopeLimit: '4+ locations scoped individually.',
            deliverables: ['Bulk location GBP feed management', 'Branch-level landing template governance', 'Localized authority & PR outreach', 'Branch-by-branch executive dashboards'],
            cta: 'Request Custom Quote',
            isCustom: true
          }
        ]
      },
      'service-ecommerce-seo': {
        category: 'SEO Services',
        name: 'eCommerce SEO',
        quoteKey: 'ecommerce',
        billingSummary: 'Monthly retainer USD starting rates',
        note: SEO_DEFAULTS.note,
        plans: [
          {
            name: 'Starter',
            subtitle: 'Collection taxonomy, product schema & core store hygiene.',
            price: '$499',
            period: '/mo',
            billing: 'Monthly Retainer · USD',
            timeline: 'Monthly Cycle',
            support: 'Monthly Store Report',
            scopeLimit: 'Stores up to 250 active SKUs (Shopify or WooCommerce).',
            deliverables: ['Category/collection keyword mapping', 'Product & Offer JSON-LD validation', 'Out-of-stock & canonical URL handling', 'Search Console & organic revenue tracking'],
            cta: 'Select Starter',
            isCustom: false
          },
          {
            name: 'Growth',
            subtitle: 'Faceted filter control, buying guides & Merchant readiness.',
            price: '$999',
            period: '/mo',
            billing: 'Monthly Retainer · USD',
            timeline: 'Bi-Weekly Sprints',
            support: 'Bi-Weekly Sync',
            scopeLimit: 'Up to 2,500 SKUs; large migrations scoped cleanly.',
            deliverables: ['Faceted navigation & index-bloat fixes', 'Top-margin collection & PDP copy briefs', 'Merchant Center feed hygiene alignment', 'Internal category cross-linking + GA4'],
            cta: 'Choose Growth',
            featured: true,
            isCustom: false
          },
          {
            name: 'Advanced',
            subtitle: 'High-SKU catalogs, headless commerce & global markets.',
            price: 'Custom Quote',
            billing: 'Monthly Retainer · Scoped',
            timeline: 'Weekly Engineering Sync',
            support: 'Dedicated eCom Strategist',
            scopeLimit: '2,500+ SKUs or multi-currency stores.',
            deliverables: ['Enterprise crawl & programmatic taxonomy', 'Multi-currency / hreflang storefront SEO', 'Digital PR for seasonal collections', 'Custom revenue & margin attribution'],
            cta: 'Request Custom Quote',
            isCustom: true
          }
        ]
      },
      'service-content-seo': {
        category: 'SEO Services',
        name: 'Content SEO',
        quoteKey: 'content-creation',
        billingSummary: 'Monthly retainer USD starting rates',
        note: SEO_DEFAULTS.note,
        plans: [
          {
            name: 'Starter',
            subtitle: 'Search-led briefs & optimization for existing guides.',
            price: '$299',
            period: '/mo',
            billing: 'Monthly Retainer · USD',
            timeline: 'Monthly Cycle',
            support: 'Editorial Calendar Sync',
            scopeLimit: '4 detailed briefs/refreshes per month.',
            deliverables: ['Topic & entity opportunity research', '4 search-intent editorial briefs/mo', 'Refresh existing underperforming pages', 'Internal hub-and-spoke link mapping'],
            cta: 'Select Starter',
            isCustom: false
          },
          {
            name: 'Growth',
            subtitle: 'Topic clusters, SME-reviewed articles & funnel linking.',
            price: '$599',
            period: '/mo',
            billing: 'Monthly Retainer · USD',
            timeline: 'Bi-Weekly Publishing',
            support: 'SME Review Workflow',
            scopeLimit: '6 full researched briefs or 4 written articles/mo.',
            deliverables: ['Pillar-cluster architecture planning', 'E-E-A-T author & evidence checklists', 'SERP query & People Also Ask coverage', 'Landing-page conversion CTA linking'],
            cta: 'Choose Growth',
            featured: true,
            isCustom: false
          },
          {
            name: 'Advanced',
            subtitle: 'Multi-vertical authority publishing & content pruning.',
            price: '$1,199',
            period: '/mo',
            billing: 'Monthly Retainer · USD',
            timeline: 'Weekly Sprint',
            support: 'Dedicated Content Lead',
            scopeLimit: 'Custom high-volume editorial matrix.',
            deliverables: ['Comprehensive topical authority roadmap', 'High-cadence briefs + expert-vetted drafts', 'Historical content pruning & consolidation', 'Organic assisted-conversion reporting'],
            cta: 'Select Advanced',
            isCustom: false
          }
        ]
      },
      'service-off-page-seo': {
        category: 'SEO Services',
        name: 'Off-Page SEO',
        quoteKey: 'digital-marketing',
        billingSummary: 'Monthly retainer USD starting rates (white-hat PR & earned mentions)',
        note: SEO_DEFAULTS.note,
        plans: [
          {
            name: 'Starter',
            subtitle: 'Authority audit, toxic risk cleanup & brand mention tracking.',
            price: '$299',
            period: '/mo',
            billing: 'Monthly Retainer · USD',
            timeline: 'Monthly Cycle',
            support: 'Monthly Outreach Log',
            scopeLimit: 'Zero paid link farms or guaranteed DR/DA claims.',
            deliverables: ['Backlink profile & anchor ratio audit', 'Competitor authority gap benchmarking', 'Unlinked brand mention reclamation', 'Reputable business/industry profile hygiene'],
            cta: 'Select Starter',
            isCustom: false
          },
          {
            name: 'Growth',
            subtitle: 'Editorial digital PR outreach & linkable resource strategy.',
            price: '$599',
            period: '/mo',
            billing: 'Monthly Retainer · USD',
            timeline: 'Bi-Weekly Sprints',
            support: 'Transparent Outreach Tracker',
            scopeLimit: 'Ethical publisher outreach; editorial placement never guaranteed.',
            deliverables: ['Digital PR angles & data-asset planning', 'Targeted publisher & journalist outreach', 'Journalist / podcast citation workflows', 'Monthly earned mention & referral report'],
            cta: 'Choose Growth',
            featured: true,
            isCustom: false
          },
          {
            name: 'Advanced',
            subtitle: 'Multi-region PR campaigns & original industry studies.',
            price: '$1,199',
            period: '/mo',
            billing: 'Monthly Retainer · USD',
            timeline: 'Weekly PR Sync',
            support: 'Dedicated Digital PR Lead',
            scopeLimit: 'Custom outreach scope; no link-count guarantees.',
            deliverables: ['Original research & PR asset production', 'Multi-market trade publication outreach', 'Brand entity & third-party trust signals', 'Full referral & brand query reporting'],
            cta: 'Select Advanced',
            isCustom: false
          }
        ]
      },
      'service-international-seo': {
        category: 'SEO Services',
        name: 'International SEO',
        quoteKey: 'digital-marketing',
        billingSummary: 'Project-based USD starting rates',
        note: SEO_DEFAULTS.note,
        plans: [
          {
            name: 'Starter',
            subtitle: 'Hreflang validation, URL structure & 2-market roadmap.',
            price: '$499',
            billing: 'Project-Based · Starting USD',
            timeline: '2 Weeks',
            support: '14-Day Dev QA',
            scopeLimit: 'Up to 2 countries or language variants.',
            deliverables: ['ccTLD vs subfolder URL recommendation', 'Hreflang tag & x-default audit specs', 'Regional search demand comparison', 'Indexation verification by market'],
            cta: 'Select Starter',
            isCustom: false
          },
          {
            name: 'Growth',
            subtitle: 'Multi-market localization blueprint & regional taxonomy.',
            price: '$999',
            billing: 'Project-Based · Starting USD',
            timeline: '3–4 Weeks',
            support: '30-Day Launch QA',
            scopeLimit: 'Up to 5 country/language variants.',
            deliverables: ['5-market native keyword & intent research', 'Full hreflang sitemap/header spec', 'Localized currency & shipping UX checks', 'Per-market Search Console segmentation'],
            cta: 'Choose Growth',
            featured: true,
            isCustom: false
          },
          {
            name: 'Advanced',
            subtitle: 'Global multi-region enterprise rollout & translation ops.',
            price: 'Custom Quote',
            billing: 'Scoped Project · After Discovery',
            timeline: '4–10 Weeks',
            support: 'Rollout Engineering QA',
            scopeLimit: '6+ markets or localized CMS architectures.',
            deliverables: ['Enterprise global information architecture', 'Localized copy & cultural review framework', 'CDN geo-routing & canonical governance', 'Multi-region executive reporting'],
            cta: 'Request Custom Quote',
            isCustom: true
          }
        ]
      },
      'service-ai-search-optimization': {
        category: 'SEO Services',
        name: 'AI SEO & GEO',
        quoteKey: 'digital-marketing',
        billingSummary: 'Project-based USD starting rates (AEO / GEO readiness)',
        note: SEO_DEFAULTS.note,
        plans: [
          {
            name: 'Starter',
            subtitle: 'Entity clarity audit, Q&A page structure & crawl readiness.',
            price: '$299',
            billing: 'Project-Based · Starting USD',
            timeline: '1–2 Weeks',
            support: '14-Day Q&A Support',
            scopeLimit: 'Audits key brand & service pages; AI citations not guaranteed.',
            deliverables: ['AI discovery & bot crawlability audit', 'Brand entity & schema consistency review', 'Direct-answer formatting recommendations', 'Priority 5-page optimization brief'],
            cta: 'Select Starter',
            isCustom: false
          },
          {
            name: 'Growth',
            subtitle: 'Question-led topic architecture & verifiable authority schema.',
            price: '$699',
            billing: 'Project-Based · Starting USD',
            timeline: '2–3 Weeks',
            support: '30-Day Monitoring Check',
            scopeLimit: 'Up to 15 pages; third-party inclusion depends on model engines.',
            deliverables: ['Question-led & conversational query map', 'Structured Organization/Service/FAQ schema', 'Original data & citation-ready copy guide', 'AI referral & overview monitoring setup'],
            cta: 'Choose Growth',
            featured: true,
            isCustom: false
          },
          {
            name: 'Advanced',
            subtitle: 'Full-site semantic knowledge graph & AI visibility ops.',
            price: 'Custom Quote',
            billing: 'Scoped Project · After Audit',
            timeline: '4–6 Weeks',
            support: 'Quarterly Re-Audit',
            scopeLimit: 'Enterprise documentation, SaaS & multi-vertical catalogs.',
            deliverables: ['Cross-platform entity disambiguation', 'Documentation & comparison hub structuring', 'Custom telemetry for AI referral tracking', 'Executive editorial & schema governance'],
            cta: 'Request Custom Quote',
            isCustom: true
          }
        ]
      },
      'service-seo-audit-analytics': {
        category: 'SEO Services',
        name: 'SEO Audit & Analytics',
        quoteKey: 'digital-marketing',
        billingSummary: 'Project-based USD starting rates',
        note: SEO_DEFAULTS.note,
        plans: [
          {
            name: 'Starter',
            subtitle: 'Diagnostic website health audit + GA4/GSC checkup.',
            price: '$299',
            billing: 'Project-Based · Starting USD',
            timeline: '1 Week',
            support: 'Walkthrough Call',
            scopeLimit: 'Sites up to 1,000 URLs; implementation billed separately.',
            deliverables: ['Technical, on-page & indexation health audit', 'GA4 & Search Console verification', 'Top 15 quick-win opportunity list', 'Prioritized PDF + spreadsheet backlog'],
            cta: 'Select Starter Audit',
            isCustom: false
          },
          {
            name: 'Growth',
            subtitle: 'Deep commercial audit + conversion & revenue tracking.',
            price: '$699',
            billing: 'Project-Based · Starting USD',
            timeline: '2 Weeks',
            support: '30-Day Team Q&A',
            scopeLimit: 'Up to 10,000 URLs + GTM event architecture.',
            deliverables: ['Comprehensive technical & content gap audit', 'GTM conversion & lead event instrumentation', 'Competitor organic share benchmarking', '90-day prioritized execution roadmap'],
            cta: 'Choose Growth Audit',
            featured: true,
            isCustom: false
          },
          {
            name: 'Advanced',
            subtitle: 'Enterprise analytics architecture, BigQuery & multi-site audit.',
            price: 'Custom Quote',
            billing: 'Scoped Project · After Discovery',
            timeline: '3–6 Weeks',
            support: 'Engineering Handover',
            scopeLimit: 'Multi-domain, CRM offline conversions or BigQuery.',
            deliverables: ['Log-file analysis & large-scale crawl audit', 'CRM closed-loop revenue attribution', 'Custom Looker Studio executive dashboards', 'Executive presentation + sprint backlog'],
            cta: 'Request Custom Quote',
            isCustom: true
          }
        ]
      },

      // =========================================================================
      // 3. DIGITAL MARKETING & PAID ADS (CUSTOM SCOPED + CLEAR AD SPEND SEPARATION)
      // =========================================================================
      'service-digital-marketing': {
        category: 'Digital Marketing & Ads',
        name: 'Digital Marketing Hub',
        quoteKey: 'digital-marketing',
        billingSummary: 'Modular retainers (management fees separate from ad spend)',
        note: ADS_DEFAULTS.note,
        plans: [
          {
            name: 'Single-Channel Focus',
            subtitle: 'Targeted execution on SEO ($399/mo+), Google Ads, or Meta Ads.',
            price: 'From $399/mo',
            billing: 'Management Fee · Excludes Ad Spend',
            timeline: 'Monthly Cycle',
            support: 'Client-Owned Accounts',
            scopeLimit: '1 core growth channel; paid ad spend billed directly by platform.',
            deliverables: ['1 dedicated growth channel execution', 'GA4 / conversion event tracking', 'Client-owned ad & Search Console access', 'Transparent monthly performance review'],
            cta: 'Explore Channel Quote',
            isCustom: false
          },
          {
            name: 'Omnichannel Growth',
            subtitle: 'Connected SEO, paid search/social & CRO landing sprints.',
            price: 'Custom Quote',
            billing: 'Tailored Monthly Retainer',
            timeline: 'Bi-Weekly Sprints',
            support: 'Dedicated Growth Strategist',
            scopeLimit: 'Scoped across selected channels & monthly ad budget.',
            deliverables: ['Integrated SEO + Google/Meta management', 'CRO landing improvements & creative briefs', 'Live blended CAC & pipeline attribution', 'No ad markup — direct card billing to platforms'],
            cta: 'Request Custom Quote',
            featured: true,
            isCustom: true
          },
          {
            name: 'Multi-Market Scale',
            subtitle: 'International acquisition, analytics & dedicated pod.',
            price: 'Custom Quote',
            billing: 'Enterprise Retainer',
            timeline: 'Weekly War Room',
            support: 'Senior Engineering + Ads Pod',
            scopeLimit: 'Multi-country acquisition & CRM closed-loop tracking.',
            deliverables: ['Cross-border campaign & SEO governance', 'Server-side CAPI & CRM revenue matching', 'Custom Looker executive telemetry', 'Quarterly growth modeling & experiments'],
            cta: 'Request Custom Quote',
            isCustom: true
          }
        ]
      },
      'service-google-ads': {
        category: 'Digital Marketing & Ads',
        name: 'Google Ads Management',
        quoteKey: 'digital-marketing',
        billingSummary: 'Custom management fee (ad spend paid directly to Google)',
        note: ADS_DEFAULTS.note,
        plans: [
          {
            name: 'Search Foundation',
            subtitle: 'High-intent Search campaign build, negatives & conversion tracking.',
            price: 'Custom Quote',
            billing: 'Management Fee · Excludes Ad Spend',
            timeline: '1–2 Weeks Setup',
            support: 'Bi-Weekly Optimization',
            scopeLimit: 'Ad spend paid directly via your own Google Ads billing.',
            deliverables: ['Keyword intent & negative list architecture', 'Responsive Search Ad copywriting', 'GTM / GA4 conversion & call tracking', 'Bi-weekly search term & bid optimization'],
            cta: 'Request a Custom Quote',
            isCustom: true
          },
          {
            name: 'Performance Scale',
            subtitle: 'Search + Shopping / PMax with landing page CRO alignment.',
            price: 'Custom Quote',
            billing: 'Monthly Management Retainer',
            timeline: 'Weekly Sprints',
            support: '100% Owned Account',
            scopeLimit: 'Scoped by campaign count, regions & monthly media budget.',
            deliverables: ['Search + Shopping / PMax segmentation', 'Merchant feed & landing page alignment', 'Enhanced conversions & CRM lead sync', 'Wasted spend pruning + weekly audit logs'],
            cta: 'Request a Custom Quote',
            featured: true,
            isCustom: true
          },
          {
            name: 'Multi-Region Enterprise',
            subtitle: 'Cross-country acquisition with offline CRM attribution.',
            price: 'Custom Quote',
            billing: 'Enterprise Management SOW',
            timeline: 'Weekly Review',
            support: 'Dedicated PPC Lead',
            scopeLimit: 'Custom multi-account & multi-currency ad governance.',
            deliverables: ['Multi-region & language campaign matrix', 'Offline conversion (GCLID / CRM) import', 'Creative & extension testing roadmap', 'Executive blended CPA / ROAS reporting'],
            cta: 'Request a Custom Quote',
            isCustom: true
          }
        ]
      },
      'service-meta-ads': {
        category: 'Digital Marketing & Ads',
        name: 'Meta Ads Management',
        quoteKey: 'digital-marketing',
        billingSummary: 'Custom management fee (ad spend paid directly to Meta)',
        note: ADS_DEFAULTS.note,
        plans: [
          {
            name: 'Creative & Pixel Setup',
            subtitle: 'Clean Business Manager, Meta Pixel + CAPI & starter tests.',
            price: 'Custom Quote',
            billing: 'Management Fee · Excludes Ad Spend',
            timeline: '1–2 Weeks Launch',
            support: 'Bi-Weekly Optimization',
            scopeLimit: 'Media spend paid directly to Meta under your Business Manager.',
            deliverables: ['Pixel + Conversion API (CAPI) verification', 'Prospecting & retargeting funnel structure', 'Ad copy hooks & static/video briefs', 'Creative fatigue & CPA monitoring'],
            cta: 'Request a Custom Quote',
            isCustom: true
          },
          {
            name: 'Full-Funnel Growth',
            subtitle: 'Structured bi-weekly creative testing + catalog scaling.',
            price: 'Custom Quote',
            billing: 'Monthly Management Retainer',
            timeline: 'Bi-Weekly Creative Drops',
            support: 'Creative + Media Sync',
            scopeLimit: 'Scoped by monthly creative batch size and ad spend.',
            deliverables: ['Structured hook/angle creative testing', 'Catalog Advantage+ & dynamic retargeting', 'Landing page message-match review', 'Clear MER, CAC & cohort reporting'],
            cta: 'Request a Custom Quote',
            featured: true,
            isCustom: true
          },
          {
            name: 'Omnichannel Paid Social',
            subtitle: 'High-velocity paid social + multi-market scaling.',
            price: 'Custom Quote',
            billing: 'Enterprise Management SOW',
            timeline: 'Weekly Sprints',
            support: 'Dedicated Strategist & Designer',
            scopeLimit: 'Custom creative production & CRM integration scope.',
            deliverables: ['Weekly multi-format ad creative matrix', 'Server-side CAPI deduplication & offline leads', 'Cross-channel Google + Meta budget pacing', 'Executive attribution dashboard'],
            cta: 'Request a Custom Quote',
            isCustom: true
          }
        ]
      },
      'service-cro': {
        category: 'Digital Marketing & Ads',
        name: 'Conversion Rate Optimization (CRO)',
        quoteKey: 'digital-marketing',
        billingSummary: 'Custom scoped audit & experimentation sprints',
        note: CUSTOM_QUOTE_NOTE,
        plans: [
          {
            name: 'Funnel UX Audit',
            subtitle: 'Heuristic, heatmap & drop-off inspection of key funnels.',
            price: 'Custom Quote',
            billing: 'Fixed Audit Project',
            timeline: '1–2 Weeks',
            support: 'Walkthrough Session',
            scopeLimit: 'Covers up to 5 high-traffic funnel pages.',
            deliverables: ['Analytics & form drop-off diagnosis', 'Mobile & desktop friction audit', 'Prioritized wireframe/copy fixes', 'Developer implementation brief'],
            cta: 'Request a Custom Quote',
            isCustom: true
          },
          {
            name: 'UX Redesign & Implementation',
            subtitle: 'High-impact landing, cart & lead flow overhaul.',
            price: 'Custom Quote',
            billing: 'Scoped Sprint',
            timeline: '2–4 Weeks',
            support: '30-Day Validation',
            scopeLimit: 'Includes UI design & frontend shipping of agreed pages.',
            deliverables: ['Redesigned hero, offer & trust hierarchy', 'Mobile thumb-zone & checkout cleanup', 'Before/after funnel event validation', 'Staging QA across 375px–1440px'],
            cta: 'Request a Custom Quote',
            featured: true,
            isCustom: true
          },
          {
            name: 'Continuous Experimentation',
            subtitle: 'Monthly A/B testing program & conversion telemetry.',
            price: 'Custom Quote',
            billing: 'Monthly Retainer',
            timeline: 'Monthly Test Cycles',
            support: 'Dedicated CRO Specialist',
            scopeLimit: 'Requires sufficient monthly traffic for clean A/B significance.',
            deliverables: ['Monthly hypothesis backlog & A/B setup', 'Micro-copy & pricing presentation tests', 'Statistical readout & rollout QA', 'Cumulative conversion insight log'],
            cta: 'Request a Custom Quote',
            isCustom: true
          }
        ]
      },
      'service-analytics-attribution': {
        category: 'Digital Marketing & Ads',
        name: 'Analytics & Attribution',
        quoteKey: 'digital-marketing',
        billingSummary: 'Custom scoped telemetry & dashboard projects',
        note: CUSTOM_QUOTE_NOTE,
        plans: [
          {
            name: 'GA4 & GTM Baseline',
            subtitle: 'Clean container setup, key events & consent alignment.',
            price: 'Custom Quote',
            billing: 'Fixed Implementation',
            timeline: '1 Week',
            support: 'Event Verification QA',
            scopeLimit: 'Standard website lead & outbound tracking.',
            deliverables: ['Clean GA4 property & GTM workspace', 'Form, call, WhatsApp & CTA events', 'Cross-domain & internal exclusion rules', 'Consent-mode compatibility check'],
            cta: 'Request a Custom Quote',
            isCustom: true
          },
          {
            name: 'Server-Side & eCom Tracking',
            subtitle: 'Enhanced conversions, Meta CAPI & GA4 checkout funnel.',
            price: 'Custom Quote',
            billing: 'Scoped Project',
            timeline: '2–3 Weeks',
            support: '30-Day Data QA',
            scopeLimit: 'Third-party server hosting (Stape/Cloud) billed at cost.',
            deliverables: ['Full GA4 eCommerce dataLayer schema', 'Server-side GTM & Meta CAPI deduplication', 'Google Ads Enhanced Conversions wiring', 'Looker Studio channel dashboard'],
            cta: 'Request a Custom Quote',
            featured: true,
            isCustom: true
          },
          {
            name: 'Closed-Loop CRM BI',
            subtitle: 'Connect ad clicks & organic sessions to CRM pipeline revenue.',
            price: 'Custom Quote',
            billing: 'Enterprise Data Project',
            timeline: '3–6 Weeks',
            support: 'Documentation & Handover',
            scopeLimit: 'Scoped by CRM/ERP API access & warehouse needs.',
            deliverables: ['UTM & GCLID capture into CRM records', 'Offline deal stage import to ad platforms', 'Multi-touch executive BI dashboard', 'Full data dictionary & governance'],
            cta: 'Request a Custom Quote',
            isCustom: true
          }
        ]
      },

      // =========================================================================
      // 4. GRAPHIC DESIGN & BRANDING (7 PAGES)
      // =========================================================================
      'service-graphic-design': {
        category: 'Design & Branding',
        name: 'Graphic Design & Branding',
        quoteKey: 'graphic-design',
        billingSummary: 'Custom scoped creative packages & design retainers',
        note: CUSTOM_QUOTE_NOTE,
        plans: [
          {
            name: 'Brand Starter Kit',
            subtitle: 'Logo, color palette, typography & core social templates.',
            price: 'Custom Quote',
            billing: 'Project-Based Proposal',
            timeline: '1–2 Weeks',
            support: 'Print & Vector Files',
            scopeLimit: 'Includes 2 concepts & 2 structured revision rounds.',
            deliverables: ['Custom vector logo & mark variations', 'Strict color & typography style sheet', 'Editable social post & banner kit', 'SVG, PNG & PDF production handover'],
            cta: 'Request a Custom Quote',
            isCustom: true
          },
          {
            name: 'Complete Brand Identity',
            subtitle: 'End-to-end brand system, collateral, packaging & decks.',
            price: 'Custom Quote',
            billing: 'Comprehensive Project',
            timeline: '2–4 Weeks',
            support: 'Brand Guidelines PDF',
            scopeLimit: 'Scoped around required deliverables & product SKU count.',
            deliverables: ['Full brand guidelines book & usage rules', 'Ad creative kit + social carousel templates', 'Stationery / packaging or pitch deck suite', 'Source Figma, AI & print-ready files'],
            cta: 'Request a Custom Quote',
            featured: true,
            isCustom: true
          },
          {
            name: 'Ongoing Creative Pod',
            subtitle: 'Dedicated monthly designer for ads, social & campaigns.',
            price: 'Custom Quote',
            billing: 'Monthly Creative Retainer',
            timeline: '48h Turnaround',
            support: 'Dedicated Designer',
            scopeLimit: 'Active queue sized by monthly asset volume.',
            deliverables: ['Continuous Meta/Google ad creative drops', 'Social graphics, carousels & promos', 'Print, packaging & sales collateral updates', 'Consistent brand governance across channels'],
            cta: 'Request a Custom Quote',
            isCustom: true
          }
        ]
      },
      'service-logo-design': { category: 'Design & Branding', name: 'Logo & Visual Identity', quoteKey: 'graphic-design', note: CUSTOM_QUOTE_NOTE, preset: 'design_sub' },
      'service-social-media-design': { category: 'Design & Branding', name: 'Social Media Design', quoteKey: 'graphic-design', note: CUSTOM_QUOTE_NOTE, preset: 'design_sub' },
      'service-advertising-creatives': { category: 'Design & Branding', name: 'Advertising Creatives', quoteKey: 'graphic-design', note: CUSTOM_QUOTE_NOTE, preset: 'design_sub' },
      'service-packaging-design': { category: 'Design & Branding', name: 'Packaging & Label Design', quoteKey: 'graphic-design', note: CUSTOM_QUOTE_NOTE, preset: 'design_sub' },
      'service-print-design': { category: 'Design & Branding', name: 'Print & Collateral Design', quoteKey: 'graphic-design', note: CUSTOM_QUOTE_NOTE, preset: 'design_sub' },
      'service-pitch-deck-design': { category: 'Design & Branding', name: 'Pitch Deck & Presentations', quoteKey: 'graphic-design', note: CUSTOM_QUOTE_NOTE, preset: 'design_sub' },

      // =========================================================================
      // 5. E-COMMERCE SOLUTIONS (6 NON-SEO PAGES; service-ecommerce-seo IS ABOVE)
      // =========================================================================
      'service-ecommerce': {
        category: 'E-Commerce Solutions',
        name: 'E-Commerce Development',
        quoteKey: 'ecommerce',
        showCalculator: true,
        calcPresetType: 'ecommerce',
        billingSummary: 'Custom scoped store builds & optimization retainers',
        note: CUSTOM_QUOTE_NOTE,
        plans: [
          {
            name: 'Launch Storefront',
            subtitle: 'Clean Shopify or WooCommerce store ready to sell.',
            price: 'Custom Quote',
            billing: 'Project-Based Proposal',
            timeline: '2–3 Weeks',
            support: '30-Day Launch Care',
            scopeLimit: 'Platform subscriptions & paid apps billed directly to your account.',
            deliverables: ['Responsive home, collection & PDP UX', 'Payment gateway & shipping zone setup', 'Clean product schema & basic SEO', 'GA4 checkout events + staff handover'],
            cta: 'Request a Custom Quote',
            isCustom: true
          },
          {
            name: 'Conversion Growth Build',
            subtitle: 'Custom theme UX, slide-cart CRO & speed engineering.',
            price: 'Custom Quote',
            billing: 'Scoped Project',
            timeline: '3–6 Weeks',
            support: '60-Day Post-Launch QA',
            scopeLimit: 'Tailored to catalog complexity & ERP/POS integrations.',
            deliverables: ['Custom Shopify OS 2.0 or headless UI', 'Cart drawer upsells & checkout friction fixes', 'Mobile sub-2s speed & image optimization', 'Meta CAPI & Google Shopping feed sync'],
            cta: 'Request a Custom Quote',
            featured: true,
            isCustom: true
          },
          {
            name: 'Multi-Market Commerce',
            subtitle: 'Cross-border currencies, localized catalogs & ERP sync.',
            price: 'Custom Quote',
            billing: 'Enterprise SOW',
            timeline: '6–12 Weeks',
            support: 'Custom SLA',
            scopeLimit: 'Multi-warehouse, ERP/POS inventory & multi-currency.',
            deliverables: ['Multi-currency & localized domain routing', 'Custom ERP / warehouse API sync', 'Enterprise catalog architecture', 'Ongoing CRO + technical support retainer'],
            cta: 'Request a Custom Quote',
            isCustom: true
          }
        ]
      },
      'service-shopify-development': { category: 'E-Commerce Solutions', name: 'Shopify & Shopify Plus', quoteKey: 'ecommerce', showCalculator: true, calcPresetType: 'ecommerce', note: CUSTOM_QUOTE_NOTE, preset: 'ecom_sub' },
      'service-woocommerce-development': { category: 'E-Commerce Solutions', name: 'WooCommerce & Headless', quoteKey: 'ecommerce', showCalculator: true, calcPresetType: 'ecommerce', note: CUSTOM_QUOTE_NOTE, preset: 'ecom_sub' },
      'service-checkout-optimization': { category: 'E-Commerce Solutions', name: 'Checkout Optimization', quoteKey: 'ecommerce', note: CUSTOM_QUOTE_NOTE, preset: 'ecom_sub' },
      'service-mobile-commerce': { category: 'E-Commerce Solutions', name: 'Mobile Commerce & Speed', quoteKey: 'ecommerce', note: CUSTOM_QUOTE_NOTE, preset: 'ecom_sub' },
      'service-global-commerce': { category: 'E-Commerce Solutions', name: 'Global Shipping & Multi-Currency', quoteKey: 'ecommerce', note: CUSTOM_QUOTE_NOTE, preset: 'ecom_sub' },

      // =========================================================================
      // 6. CONTENT CREATION & COPYWRITING (7 PAGES)
      // =========================================================================
      'service-content-creation': {
        category: 'Content Creation',
        name: 'Content Creation & Copywriting',
        quoteKey: 'content-creation',
        billingSummary: 'Custom scoped copy projects & monthly editorial retainers',
        note: CUSTOM_QUOTE_NOTE,
        plans: [
          {
            name: 'Core Messaging Pack',
            subtitle: 'Website copy overhaul for your core commercial pages.',
            price: 'Custom Quote',
            billing: 'Project-Based Proposal',
            timeline: '1–2 Weeks',
            support: '2 Revision Rounds',
            scopeLimit: 'Scoped by page count & SME interview requirements.',
            deliverables: ['Buyer-first positioning & value props', 'Wireframe-ready page copy deck', 'CTA & micro-copy conversion edits', '100% client ownership of final copy'],
            cta: 'Request a Custom Quote',
            isCustom: true
          },
          {
            name: 'Monthly Growth Editorial',
            subtitle: 'Consistent E-E-A-T articles, emails & campaign scripts.',
            price: 'Custom Quote',
            billing: 'Monthly Content Retainer',
            timeline: 'Bi-Weekly Delivery',
            support: 'Editorial Calendar',
            scopeLimit: 'Sized by monthly deliverable mix (blogs, emails, scripts).',
            deliverables: ['Search-led long-form articles & guides', 'Lifecycle email & ad copywriting', 'SME fact-checking & tone calibration', 'Internal links + CMS formatting ready'],
            cta: 'Request a Custom Quote',
            featured: true,
            isCustom: true
          },
          {
            name: 'Authority & Case Studies',
            subtitle: 'Executive whitepapers, verified case studies & launch kits.',
            price: 'Custom Quote',
            billing: 'Custom Retainer / SOW',
            timeline: '2–4 Weeks',
            support: 'Dedicated Lead Writer',
            scopeLimit: 'Requires stakeholder interviews & factual proof.',
            deliverables: ['Deep stakeholder-interviewed case studies', 'B2B whitepapers & product documentation', 'Video scripts & sales enablement decks', 'Strict editorial & factual review QA'],
            cta: 'Request a Custom Quote',
            isCustom: true
          }
        ]
      },
      'service-website-copywriting': { category: 'Content Creation', name: 'Website Copywriting', quoteKey: 'content-creation', note: CUSTOM_QUOTE_NOTE, preset: 'content_sub' },
      'service-seo-content-writing': { category: 'Content Creation', name: 'SEO Articles & Thought Leadership', quoteKey: 'content-creation', note: CUSTOM_QUOTE_NOTE, preset: 'content_sub' },
      'service-email-copywriting': { category: 'Content Creation', name: 'Email Marketing Sequences', quoteKey: 'content-creation', note: CUSTOM_QUOTE_NOTE, preset: 'content_sub' },
      'service-ad-copywriting': { category: 'Content Creation', name: 'Advertising Copywriting', quoteKey: 'content-creation', note: CUSTOM_QUOTE_NOTE, preset: 'content_sub' },
      'service-video-scriptwriting': { category: 'Content Creation', name: 'Video & Commercial Scripts', quoteKey: 'content-creation', note: CUSTOM_QUOTE_NOTE, preset: 'content_sub' },
      'service-case-study-writing': { category: 'Content Creation', name: 'Case Studies & Whitepapers', quoteKey: 'content-creation', note: CUSTOM_QUOTE_NOTE, preset: 'content_sub' },

      // =========================================================================
      // 7. AI TOOLS & AUTOMATION (EARLY ACCESS / CUSTOM PILOT)
      // =========================================================================
      'service-ai-automation': {
        category: 'AI Tools & Automation',
        name: 'AI Tools & Workflow Automation',
        quoteKey: 'ai-automation',
        billingSummary: 'Pilot & custom engineering scope (Coming Soon — Early Access)',
        note: 'AI automation workflows are currently scoped as custom pilot deployments with human-in-the-loop safeguards and explicit API cost transparency.',
        plans: [
          {
            name: 'Workflow Audit',
            subtitle: 'Map manual ops bottlenecks & safe automation ROI.',
            price: 'Custom Quote',
            billing: 'Discovery Engagement',
            timeline: '1 Week',
            support: 'Blueprint Handover',
            scopeLimit: 'Covers operational mapping & API feasibility.',
            deliverables: ['Operational process & tool audit', 'Guardrail & data-privacy specification', 'Build vs off-the-shelf cost model', 'Prioritized pilot automation plan'],
            cta: 'Join Early Access',
            isCustom: true
          },
          {
            name: 'Pilot Bot & CRM Sync',
            subtitle: 'Controlled WhatsApp / site triage bot + webhook routing.',
            price: 'Custom Quote',
            billing: 'Scoped Pilot Build',
            timeline: '2–4 Weeks',
            support: '30-Day Pilot Care',
            scopeLimit: 'LLM/API usage billed directly under your API keys.',
            deliverables: ['Custom triage bot with human fallback', 'CRM, calendar & POS webhook sync', 'Prompt & hallucination guardrail testing', 'Prompt/workflow repo under your ownership'],
            cta: 'Request Pilot Scope',
            featured: true,
            isCustom: true
          },
          {
            name: 'Enterprise Automation Pod',
            subtitle: 'Multi-department API orchestration & ERP integration.',
            price: 'Custom Quote',
            billing: 'Custom Engineering SOW',
            timeline: '4–8+ Weeks',
            support: 'SLA Monitoring',
            scopeLimit: 'Scoped to security & compliance requirements.',
            deliverables: ['Custom middleware & queue reliability', 'Audit logs, retry policies & alerts', 'Staff training & runbook documentation', 'Full repository & infrastructure ownership'],
            cta: 'Discuss Enterprise Pilot',
            isCustom: true
          }
        ]
      }
    }
  };

  // Expand lightweight sub-page presets so every single sub-page has bespoke 3-column tiers
  Object.keys(config.services).forEach(function (slug) {
    var svc = config.services[slug];
    if (svc.plans) return;
    var label = svc.name;
    if (svc.preset === 'design_sub') {
      svc.billingSummary = 'Custom scoped creative deliverables';
      svc.plans = [
        {
          name: 'Focused Package',
          subtitle: 'Targeted ' + label.toLowerCase() + ' sprint for a single campaign or brand.',
          price: 'Custom Quote',
          billing: 'Project-Based Proposal',
          timeline: '5–10 Days',
          support: '2 Revision Rounds',
          scopeLimit: 'Specific deliverables & formats confirmed before start.',
          deliverables: ['Concept exploration for ' + label, 'Polished primary deliverable set', 'Web, social & print export formats', 'Editable source files included'],
          cta: 'Request a Custom Quote',
          isCustom: true
        },
        {
          name: 'Complete System',
          subtitle: 'Full multi-format ' + label.toLowerCase() + ' suite with guidelines.',
          price: 'Custom Quote',
          billing: 'Comprehensive Project',
          timeline: '2–3 Weeks',
          support: '3 Revision Rounds',
          scopeLimit: 'Sized around asset variations and collateral scope.',
          deliverables: ['Comprehensive ' + label + ' system', 'Brand-locked templates & variants', 'Accessibility & print production QA', 'Full source & guideline handover'],
          cta: 'Request a Custom Quote',
          featured: true,
          isCustom: true
        },
        {
          name: 'Ongoing Creative',
          subtitle: 'Monthly design capacity for campaigns & seasonal updates.',
          price: 'Custom Quote',
          billing: 'Monthly Retainer',
          timeline: '48h Sprint Drops',
          support: 'Dedicated Designer',
          scopeLimit: 'Monthly asset queue agreed in advance.',
          deliverables: ['Continuous ' + label + ' updates', 'Multi-size campaign adaptations', 'Direct creative slack/brief workflow', 'Priority seasonal turnaround'],
          cta: 'Request a Custom Quote',
          isCustom: true
        }
      ];
    } else if (svc.preset === 'ecom_sub') {
      svc.billingSummary = 'Custom scoped eCommerce engineering';
      svc.plans = [
        {
          name: 'Diagnostic & Spec',
          subtitle: 'Targeted audit & engineering plan for ' + label.toLowerCase() + '.',
          price: 'Custom Quote',
          billing: 'Fixed Sprint',
          timeline: '1–2 Weeks',
          support: 'Walkthrough Handover',
          scopeLimit: 'Covers diagnostic review + priority technical plan.',
          deliverables: ['Storefront ' + label + ' audit', 'Mobile checkout & speed bottleneck log', 'App bloat & script impact review', 'Prioritized implementation checklist'],
          cta: 'Request a Custom Quote',
          isCustom: true
        },
        {
          name: 'Full Implementation',
          subtitle: 'End-to-end ' + label.toLowerCase() + ' build & staging QA.',
          price: 'Custom Quote',
          billing: 'Project-Based Proposal',
          timeline: '2–5 Weeks',
          support: '30-Day Launch Care',
          scopeLimit: 'Third-party SaaS apps billed directly to merchant.',
          deliverables: ['Production ' + label + ' engineering', 'Mobile-first cart & PDP ergonomics', 'Clean schema, SEO & GA4 tracking', 'Staging QA + zero-downtime deploy'],
          cta: 'Request a Custom Quote',
          featured: true,
          isCustom: true
        },
        {
          name: 'Growth Partner',
          subtitle: 'Continuous store UX, speed & conversion optimization.',
          price: 'Custom Quote',
          billing: 'Monthly Store Retainer',
          timeline: 'Bi-Weekly Releases',
          support: 'Dedicated Store Dev',
          scopeLimit: 'Scoped by monthly engineering hours.',
          deliverables: ['Ongoing ' + label + ' enhancements', 'Seasonal promo & bundle UX updates', 'Continuous Core Web Vitals checks', 'Direct repo & theme governance'],
          cta: 'Request a Custom Quote',
          isCustom: true
        }
      ];
    } else if (svc.preset === 'content_sub') {
      svc.billingSummary = 'Custom scoped editorial & conversion copy';
      svc.plans = [
        {
          name: 'Single Campaign / Pack',
          subtitle: 'Focused ' + label.toLowerCase() + ' deliverable for an upcoming launch.',
          price: 'Custom Quote',
          billing: 'Project-Based Proposal',
          timeline: '5–10 Days',
          support: '2 Revision Rounds',
          scopeLimit: 'Deliverable word/piece count agreed upfront.',
          deliverables: ['Audience & offer research brief', 'Polished ' + label + ' deliverables', 'Conversion CTA & headline variants', '100% client IP ownership'],
          cta: 'Request a Custom Quote',
          isCustom: true
        },
        {
          name: 'Growth Editorial',
          subtitle: 'Ongoing ' + label.toLowerCase() + ' aligned with SEO & paid funnels.',
          price: 'Custom Quote',
          billing: 'Monthly Retainer',
          timeline: 'Bi-Weekly Delivery',
          support: 'SME Review Workflow',
          scopeLimit: 'Sized by monthly output volume.',
          deliverables: ['Consistent ' + label + ' cadence', 'Brand voice & evidence guidelines', 'Intent-matched funnel integration', 'Publish-ready formatting & meta'],
          cta: 'Request a Custom Quote',
          featured: true,
          isCustom: true
        },
        {
          name: 'Full Funnel Editorial',
          subtitle: 'Multi-channel messaging + executive thought leadership.',
          price: 'Custom Quote',
          billing: 'Custom Retainer / SOW',
          timeline: 'Weekly Sync',
          support: 'Dedicated Senior Writer',
          scopeLimit: 'Requires subject-matter interviews.',
          deliverables: ['Comprehensive ' + label + ' program', 'Cross-channel campaign alignment', 'Stakeholder interview synthesis', 'Quarterly messaging audit'],
          cta: 'Request a Custom Quote',
          isCustom: true
        }
      ];
    }
  });

  global.DIGITALSNOVE_PRICING_CONFIG = config;
})(window);
