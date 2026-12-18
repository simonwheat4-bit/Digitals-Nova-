/**
 * DigitalSnove — Official JavaScript Engine
 * Brand: DigitalSnove | Tagline: Think Digital. Go Global.
 * Written in clean, vanilla JavaScript for 100% compatibility with Hostinger / cPanel
 * Easy to read and edit section-by-section.
 */

document.addEventListener('DOMContentLoaded', function () {
  'use strict';

  // =========================================================================
  // 0. Clean URLs in Browser Address Bar (Hide .html)
  // =========================================================================
  if (window.location.protocol.startsWith('http') && window.location.pathname.endsWith('.html')) {
    try {
      const cleanPath = window.location.pathname.replace(/\.html$/, '');
      window.history.replaceState(null, '', cleanPath + window.location.search + window.location.hash);
    } catch(e) {}
  }

  // =========================================================================
  // 1. Header Scroll Blur & Sticky Effect
  // =========================================================================
  const siteHeader = document.querySelector('.site-header');
  if (siteHeader) {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        siteHeader.classList.add('scrolled');
      } else {
        siteHeader.classList.remove('scrolled');
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
  }

  // =========================================================================
  // 2. Mobile Navigation Drawer & Overlay
  // =========================================================================
  const mobileToggle = document.querySelector('.mobile-toggle');
  const drawerCloseBtn = document.querySelector('.drawer-close-btn');
  const mobileDrawer = document.querySelector('.mobile-nav-drawer');
  const mobileOverlay = document.querySelector('.mobile-overlay');

  function openMobileDrawer() {
    if (mobileDrawer) mobileDrawer.classList.add('open');
    if (mobileOverlay) mobileOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeMobileDrawer() {
    if (mobileDrawer) mobileDrawer.classList.remove('open');
    if (mobileOverlay) mobileOverlay.classList.remove('active');
    document.body.style.overflow = '';
  }

  if (mobileToggle) {
    mobileToggle.addEventListener('click', openMobileDrawer);
  }
  if (drawerCloseBtn) {
    drawerCloseBtn.addEventListener('click', closeMobileDrawer);
  }
  if (mobileOverlay) {
    mobileOverlay.addEventListener('click', closeMobileDrawer);
  }

  // Close on Escape key
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      closeMobileDrawer();
      document.querySelectorAll('.dropdown-parent.open').forEach((d) => d.classList.remove('open'));
    }
  });

  // =========================================================================
  // 2B. Accessible Click / Touch Toggle for Mega Dropdowns (Services & POS Software)
  // =========================================================================
  const dropdownParents = document.querySelectorAll('.dropdown-parent');
  dropdownParents.forEach((parent) => {
    const trigger = parent.querySelector(':scope > a.nav-link, :scope > button.nav-link');
    if (!trigger) return;
    trigger.addEventListener('click', function (e) {
      const isTouchLike = window.matchMedia('(hover: none), (pointer: coarse)').matches;
      if (isTouchLike && !parent.classList.contains('open')) {
        e.preventDefault();
        dropdownParents.forEach((other) => {
          if (other !== parent) other.classList.remove('open');
        });
        parent.classList.add('open');
      }
    });
  });

  document.addEventListener('click', function (e) {
    if (!e.target.closest('.dropdown-parent')) {
      document.querySelectorAll('.dropdown-parent.open').forEach((d) => d.classList.remove('open'));
    }
  });

  // =========================================================================
  // 2C. Interactive 3-Column Hover-Activated Mega Menu & Mobile Sub-Services
  // =========================================================================
  const SEO_SUB_SERVICES = [
    { name: 'Technical SEO', href: 'service-technical-seo.html', desc: 'Crawlability, CWV & Schema' },
    { name: 'On-Page SEO', href: 'service-on-page-seo.html', desc: 'Intent, metadata & links' },
    { name: 'Local SEO', href: 'service-local-seo.html', desc: 'Google Business & Maps' },
    { name: 'eCommerce SEO', href: 'service-ecommerce-seo.html', desc: 'Product feeds & categories' },
    { name: 'Content SEO', href: 'service-content-seo.html', desc: 'Topic clusters & E-E-A-T' },
    { name: 'Off-Page SEO', href: 'service-off-page-seo.html', desc: 'Digital PR & authority' },
    { name: 'International SEO', href: 'service-international-seo.html', desc: 'Hreflang & global markets' },
    { name: 'AI Search / GEO', href: 'service-ai-search-optimization.html', desc: 'AI answers & entity clarity' },
    { name: 'SEO Audits & GA4', href: 'service-seo-audit-analytics.html', desc: 'Audits, GSC & attribution' }
  ];

  // Keyed by sub-service filename for instant hover drill-down across ALL hubs
  const SUBPAGE_DRILLDOWN = {
    'service-seo.html': {
      title: 'SEO (Search Engine Optimization)',
      subtitle: 'All 9 dedicated SEO sub-services & monthly plans',
      badge: 'From $399/mo · 9 Pages',
      overviewLabel: 'SEO Overview →',
      items: SEO_SUB_SERVICES
    },
    'service-google-ads.html': {
      title: 'PPC (Google Ads)',
      subtitle: 'Campaign types, tracking & scoped management',
      badge: 'Custom Quote · Ad Spend Separate',
      overviewLabel: 'Google Ads Overview →',
      items: [
        { name: 'Search Campaigns', href: 'service-google-ads.html#capabilities', desc: 'High-intent keyword & negative architecture' },
        { name: 'Shopping & Feeds', href: 'service-google-ads.html#capabilities', desc: 'Merchant Center & product tiers' },
        { name: 'Performance Max', href: 'service-google-ads.html#capabilities', desc: 'Segmented PMax asset & feed groups' },
        { name: 'Remarketing & Video', href: 'service-google-ads.html#capabilities', desc: 'Full-funnel YouTube & display recapture' },
        { name: 'Conversion Tracking', href: 'service-google-ads.html#measurement', desc: 'Enhanced conversions, GTM & call logs' },
        { name: 'Pricing & Spend Note', href: 'service-google-ads.html#pricing', desc: 'Management scope vs direct media spend' }
      ]
    },
    'service-meta-ads.html': {
      title: 'Paid Social (Meta Ads)',
      subtitle: 'Creative testing, CAPI & acquisition scopes',
      badge: 'Custom Quote · Ad Spend Separate',
      overviewLabel: 'Meta Ads Overview →',
      items: [
        { name: 'Creative Strategy', href: 'service-meta-ads.html#capabilities', desc: 'Hook/angle matrices & ad direction' },
        { name: 'Campaign Architecture', href: 'service-meta-ads.html#capabilities', desc: 'Prospecting, Advantage+ & retargeting' },
        { name: 'Lead Generation', href: 'service-meta-ads.html#capabilities', desc: 'High-intent lead forms & landing pages' },
        { name: 'E-Commerce Ads', href: 'service-meta-ads.html#capabilities', desc: 'Catalog DPA & ROAS measurement' },
        { name: 'Pixel & Meta CAPI', href: 'service-meta-ads.html#measurement', desc: 'Server-side event match quality' },
        { name: 'Pricing & Spend Note', href: 'service-meta-ads.html#pricing', desc: 'Management packages & ad spend rules' }
      ]
    },
    'service-cro.html': {
      title: 'Conversion Optimization (CRO)',
      subtitle: 'Research, UX fixes & experimentation cadence',
      badge: 'Custom Quote',
      overviewLabel: 'CRO Overview →',
      items: [
        { name: 'Funnel Diagnostics', href: 'service-cro.html#capabilities', desc: 'Drop-off mapping across key flows' },
        { name: 'Behavior Research', href: 'service-cro.html#capabilities', desc: 'Heatmaps, scroll & usability audits' },
        { name: 'Landing Page Design', href: 'service-cro.html#capabilities', desc: 'Message-matched hero & trust UX' },
        { name: 'Checkout & Forms', href: 'service-cro.html#capabilities', desc: 'Field reduction & mobile friction fixes' },
        { name: 'Experimentation & QA', href: 'service-cro.html#measurement', desc: 'Hypothesis tracking & split tests' },
        { name: 'CRO Pricing & Packages', href: 'service-cro.html#pricing', desc: 'Audit, sprint & retainer engagements' }
      ]
    },
    'service-local-seo.html': {
      title: 'Local SEO & Maps',
      subtitle: 'Local visibility scopes + sibling SEO services',
      badge: 'From $249/mo',
      overviewLabel: 'Local SEO Overview →',
      items: [
        { name: 'Business Profile Setup', href: 'service-local-seo.html#expertise', desc: 'Categories, services & GBP completeness' },
        { name: 'Location Landing Pages', href: 'service-local-seo.html#expertise', desc: 'City & service-area page architecture' },
        { name: 'Citation Consistency', href: 'service-local-seo.html#expertise', desc: 'NAP cleanup & directory alignment' },
        { name: 'Review Workflows', href: 'service-local-seo.html#process', desc: 'Authentic review request systems' },
        { name: 'Local SEO Plans ($249/mo+)', href: 'service-local-seo.html#pricing', desc: 'Single-location, multi-city & custom' },
        { name: 'All 9 SEO Sub-Pages →', href: 'service-seo.html', desc: 'Technical, On-Page, Content & GEO' }
      ]
    },
    'service-analytics-attribution.html': {
      title: 'Analytics & Attribution',
      subtitle: 'GA4, GTM, server-side & CRM pipelines',
      badge: 'Custom Quote',
      overviewLabel: 'Analytics Overview →',
      items: [
        { name: 'Measurement Strategy', href: 'service-analytics-attribution.html#capabilities', desc: 'KPI framework tied to pipeline revenue' },
        { name: 'GA4 Implementation', href: 'service-analytics-attribution.html#capabilities', desc: 'Clean events, funnels & key actions' },
        { name: 'Tag Manager & Server-Side', href: 'service-analytics-attribution.html#measurement', desc: 'GTM containers & first-party signals' },
        { name: 'CRM Attribution', href: 'service-analytics-attribution.html#measurement', desc: 'UTM capture & lead-to-close sync' },
        { name: 'Dashboards & QA', href: 'service-analytics-attribution.html#process', desc: 'Looker Studio executive reporting' },
        { name: 'Pricing & Packages', href: 'service-analytics-attribution.html#pricing', desc: 'Audit, setup & retainer models' }
      ]
    },
    'service-corporate-websites.html': {
      title: 'Corporate Websites',
      subtitle: 'B2B flagship pages, IA, CRM sync & pricing',
      badge: '$499 – $1,999',
      overviewLabel: 'Corporate Websites →',
      items: [
        { name: 'IA & Sitemap Planning', href: 'service-corporate-websites.html#capabilities', desc: 'Clear positioning & navigation hierarchy' },
        { name: 'Responsive Page System', href: 'service-corporate-websites.html#deliverables', desc: 'Mobile-first UI & modular components' },
        { name: 'CRM & WhatsApp Routing', href: 'service-corporate-websites.html#deliverables', desc: 'Lead forms synced to calendar & CRM' },
        { name: 'Technical SEO & Speed QA', href: 'service-corporate-websites.html#measurement', desc: 'Schema, canonicals & Core Web Vitals' },
        { name: 'Pricing ($499 / $999 / $1,999)', href: 'service-corporate-websites.html#pricing', desc: 'Starter, Growth & Advanced builds' },
        { name: 'Project Cost Calculator', href: 'pricing.html#calculator', desc: 'Estimate pages, design & add-ons live' }
      ]
    },
    'service-landing-page-development.html': {
      title: 'Landing Page Development',
      subtitle: 'Campaign conversion architecture & packages',
      badge: '$249 – $899',
      overviewLabel: 'Landing Pages →',
      items: [
        { name: 'Message-Matched Hero', href: 'service-landing-page-development.html#capabilities', desc: 'Ad-aligned headline & proof stack' },
        { name: 'Conversion Engineering', href: 'service-landing-page-development.html#deliverables', desc: 'Ultra-lightweight HTML/CSS/JS delivery' },
        { name: 'Lead & WhatsApp Flows', href: 'service-landing-page-development.html#deliverables', desc: 'Validation, spam guard & routing' },
        { name: 'GTM, GA4 & CAPI Hooks', href: 'service-landing-page-development.html#measurement', desc: 'Verified conversion attribution setup' },
        { name: 'Pricing ($249 / $499 / $899)', href: 'service-landing-page-development.html#pricing', desc: 'Single page, 3-variant & funnel tiers' },
        { name: 'Project Cost Calculator', href: 'pricing.html#calculator', desc: 'Interactive scope & add-on estimator' }
      ]
    },
    'service-wordpress-development.html': {
      title: 'WordPress & Custom CMS',
      subtitle: 'Bloat-free custom blocks, security & pricing',
      badge: '$399 – $1,699',
      overviewLabel: 'WordPress & CMS →',
      items: [
        { name: 'Custom Theme & Blocks', href: 'service-wordpress-development.html#capabilities', desc: 'Native Gutenberg blocks without bloat' },
        { name: 'Plugin Consolidation', href: 'service-wordpress-development.html#deliverables', desc: 'Lean stack for speed & stability' },
        { name: 'Security & Backup Rules', href: 'service-wordpress-development.html#measurement', desc: 'Hardened headers & automated backups' },
        { name: 'Editor Walkthrough', href: 'service-wordpress-development.html#process', desc: 'Team training & clean content docs' },
        { name: 'Pricing ($399 / $899 / $1,699)', href: 'service-wordpress-development.html#pricing', desc: 'Starter, Growth & Advanced CMS' },
        { name: 'Project Cost Calculator', href: 'pricing.html#calculator', desc: 'Estimate CMS & integration budget' }
      ]
    },
    'service-web-applications.html': {
      title: 'Web Applications & Portals',
      subtitle: 'Multi-tenant portals, APIs & engagement models',
      badge: 'Discovery / MVP / Enterprise',
      overviewLabel: 'Web Applications →',
      items: [
        { name: 'Role Access & Isolation', href: 'service-web-applications.html#capabilities', desc: 'Tenant auth, RBAC & audit security' },
        { name: 'Interactive Dashboards', href: 'service-web-applications.html#deliverables', desc: 'React / Next.js real-time interfaces' },
        { name: 'REST API & Payments', href: 'service-web-applications.html#deliverables', desc: 'Stripe, webhooks & ERP integration' },
        { name: 'Workflow & Data Modeling', href: 'service-web-applications.html#process', desc: 'Database schema & architecture blueprint' },
        { name: 'Engagement Models (Custom)', href: 'service-web-applications.html#pricing', desc: 'Discovery, MVP Build & Enterprise' },
        { name: 'Project Cost Calculator', href: 'pricing.html#calculator', desc: 'Route complex specs to custom quote' }
      ]
    },
    'service-ui-ux-design.html': {
      title: 'Responsive Design & UI/UX',
      subtitle: 'User flows, Figma systems & design pricing',
      badge: '$299 – $1,499',
      overviewLabel: 'UI/UX Design →',
      items: [
        { name: 'User Flows & Journeys', href: 'service-ui-ux-design.html#capabilities', desc: 'Friction-free screen & funnel mapping' },
        { name: 'Interactive Prototypes', href: 'service-ui-ux-design.html#deliverables', desc: 'Clickable Figma user-tested screens' },
        { name: 'Token Component Library', href: 'service-ui-ux-design.html#deliverables', desc: 'AA contrast, responsive grids & states' },
        { name: 'Dev Engineering Handoff', href: 'service-ui-ux-design.html#process', desc: 'Clean specs for rapid frontend build' },
        { name: 'Pricing ($299 / $799 / $1,499)', href: 'service-ui-ux-design.html#pricing', desc: 'Audit/Redesign, Multi-Page & System' },
        { name: 'Project Cost Calculator', href: 'pricing.html#calculator', desc: 'Add custom UI/UX to web builds' }
      ]
    },
    'service-website-maintenance.html': {
      title: 'Core Web Vitals & Maintenance',
      subtitle: 'Ongoing care retainers, backups & CWV',
      badge: '$99 – $499/mo',
      overviewLabel: 'Maintenance Overview →',
      items: [
        { name: 'CWV Speed Diagnostics', href: 'service-website-maintenance.html#capabilities', desc: 'LCP, CLS & INP optimization sprints' },
        { name: 'Staging Updates & Backups', href: 'service-website-maintenance.html#deliverables', desc: 'Safe updates tested before live deploy' },
        { name: 'Uptime, Link & Form Checks', href: 'service-website-maintenance.html#measurement', desc: 'Broken link, SSL & form delivery QA' },
        { name: 'Monthly Health Log', href: 'service-website-maintenance.html#process', desc: 'Plain-English report of fixes shipped' },
        { name: 'Retainers ($99 / $249 / $499)', href: 'service-website-maintenance.html#pricing', desc: 'Monthly recurring care & SLA options' },
        { name: 'Web Cost Calculator', href: 'service-web-development.html#calculator', desc: 'Include monthly care in estimate' }
      ]
    },
    'service-logo-design.html': {
      title: 'Logo & Visual Identity',
      subtitle: 'Vector marks, guidelines & master source files',
      badge: 'Custom Quote',
      overviewLabel: 'Logo Design →',
      items: [
        { name: 'Custom Vector Marks', href: 'service-logo-design.html#capabilities', desc: 'Scalable marks for web, app & signage' },
        { name: 'Color & Type System', href: 'service-logo-design.html#deliverables', desc: 'Cohesive digital & print brand rules' },
        { name: 'Brand Guidelines PDF', href: 'service-logo-design.html#deliverables', desc: 'Spacing, contrast & usage dos/don’ts' },
        { name: '100% Editable Source Files', href: 'service-logo-design.html#measurement', desc: 'AI, SVG, EPS & PNG deliverables' },
        { name: 'Design Process', href: 'service-logo-design.html#process', desc: 'Audit, monochrome concepts & polish' },
        { name: 'Pricing & Packages', href: 'service-logo-design.html#pricing', desc: 'Scoped identity & full brand tiers' }
      ]
    },
    'service-social-media-design.html': {
      title: 'Social Media Design',
      subtitle: 'Carousels, Reels kits & Figma/Canva masters',
      badge: 'Custom Quote',
      overviewLabel: 'Social Media Design →',
      items: [
        { name: 'Carousel & Feed Systems', href: 'service-social-media-design.html#capabilities', desc: 'Scroll-stopping multi-slide layouts' },
        { name: 'Story & Reel Cover Kits', href: 'service-social-media-design.html#deliverables', desc: 'Cohesive short-form brand framing' },
        { name: 'B2B LinkedIn & YouTube', href: 'service-social-media-design.html#deliverables', desc: 'Thumbnails & executive carousel kits' },
        { name: 'Editable Master Library', href: 'service-social-media-design.html#measurement', desc: 'Reusable Figma & Canva templates' },
        { name: 'Creative Workflow', href: 'service-social-media-design.html#process', desc: 'Niche audit, stylescape & template rollout' },
        { name: 'Pricing & Retainers', href: 'service-social-media-design.html#pricing', desc: 'Kit setup & monthly creative batches' }
      ]
    },
    'service-advertising-creatives.html': {
      title: 'Advertising Creatives',
      subtitle: 'Multi-angle static packs & ad ratios',
      badge: 'Custom Quote',
      overviewLabel: 'Ad Creatives →',
      items: [
        { name: 'Multi-Angle Ad Concepts', href: 'service-advertising-creatives.html#capabilities', desc: 'Hook & objection test variations' },
        { name: 'Cross-Format Ratios', href: 'service-advertising-creatives.html#deliverables', desc: '1:1, 4:5, 9:16 & GDN display cuts' },
        { name: 'Motion-Ready Layers', href: 'service-advertising-creatives.html#deliverables', desc: 'Organized files for video/UGC editors' },
        { name: 'Policy-Safe Layouts', href: 'service-advertising-creatives.html#measurement', desc: 'Meta & Google compliance hygiene' },
        { name: 'Production Process', href: 'service-advertising-creatives.html#process', desc: 'Winning angle audit & sprint delivery' },
        { name: 'Pricing & Batch Scopes', href: 'service-advertising-creatives.html#pricing', desc: 'Single pack, sprint & monthly creative' }
      ]
    },
    'service-packaging-design.html': {
      title: 'Packaging & Label Design',
      subtitle: 'Dieline artwork, CMYK specs & 3D renders',
      badge: 'Custom Quote',
      overviewLabel: 'Packaging Design →',
      items: [
        { name: 'Dieline Structural Art', href: 'service-packaging-design.html#capabilities', desc: 'Press-verified box, pouch & bottle files' },
        { name: 'Shelf & Label Hierarchy', href: 'service-packaging-design.html#deliverables', desc: 'Clear SKU, ingredients & barcode layout' },
        { name: 'CMYK & Finish Specs', href: 'service-packaging-design.html#measurement', desc: 'Spot UV, foil, Pantone & bleed rules' },
        { name: '3D Storefront Renders', href: 'service-packaging-design.html#deliverables', desc: 'Clean PDP mockups before print run' },
        { name: 'SKU Production Process', href: 'service-packaging-design.html#process', desc: 'Dieline check, hero concept & prepress' },
        { name: 'Pricing & SKU Scopes', href: 'service-packaging-design.html#pricing', desc: 'Single SKU, line extension & range' }
      ]
    },
    'service-print-design.html': {
      title: 'Print & Collateral',
      subtitle: 'Brochures, stationery & booth signage',
      badge: 'Custom Quote',
      overviewLabel: 'Print Design →',
      items: [
        { name: 'Profiles & Brochures', href: 'service-print-design.html#capabilities', desc: 'Company profiles, catalogs & tri-folds' },
        { name: 'Clinic, Menu & Inserts', href: 'service-print-design.html#deliverables', desc: 'Stationery, folders & box inserts' },
        { name: 'Exhibition & Booths', href: 'service-print-design.html#deliverables', desc: 'Large-format banners & event signage' },
        { name: 'Press-Ready PDF/X', href: 'service-print-design.html#measurement', desc: 'Trim, bleed & 300 DPI print QA' },
        { name: 'Editorial Process', href: 'service-print-design.html#process', desc: 'Spec brief, grid layout & print proof' },
        { name: 'Pricing & Scopes', href: 'service-print-design.html#pricing', desc: 'Individual piece & full collateral kit' }
      ]
    },
    'service-pitch-deck-design.html': {
      title: 'Pitch Deck & Presentations',
      subtitle: 'Investor narratives, diagrams & editable decks',
      badge: 'Custom Quote',
      overviewLabel: 'Pitch Decks →',
      items: [
        { name: 'Narrative Arc & Flow', href: 'service-pitch-deck-design.html#capabilities', desc: 'Problem, traction & ask storytelling' },
        { name: 'Custom Charts & Diagrams', href: 'service-pitch-deck-design.html#deliverables', desc: 'Clean financials & architecture visuals' },
        { name: 'Branded Master Slides', href: 'service-pitch-deck-design.html#deliverables', desc: 'Consistent slide templates & icons' },
        { name: 'PPT, Google Slides & PDF', href: 'service-pitch-deck-design.html#measurement', desc: '100% editable handover files' },
        { name: 'Storyline Process', href: 'service-pitch-deck-design.html#process', desc: 'Metric review, art direction & polish' },
        { name: 'Pricing & Slide Scopes', href: 'service-pitch-deck-design.html#pricing', desc: 'Sales deck, Seed/Series A & enterprise' }
      ]
    },
    'nova-ai': {
      title: 'NOVA AI for Business',
      subtitle: 'Your 24/7 AI Sales Representative & Customer Support Agent',
      badge: 'Standalone AI SaaS · From $0',
      overviewLabel: 'Explore NOVA AI →',
      items: [
        { name: 'Interactive Animated Robot Demo', href: 'nova-ai#nova-live-demo', desc: 'Test Sales Rep, Support & Lead Capture roles live' },
        { name: '6-in-1 Sales & Support Capabilities', href: 'nova-ai#nova-capabilities', desc: 'Sales Rep, Support Agent, Consultant & Concierge' },
        { name: 'Website URL Research & Analyzer', href: 'nova-ai#nova-website-analyzer', desc: 'Automatic business detection & catalog indexing' },
        { name: 'Robot Branding & Platform Install', href: 'nova-ai#nova-platforms', desc: 'WordPress, WooCommerce, Shopify, HTML, React & Next.js' },
        { name: 'Subscription Plans & Free Trial', href: 'nova-ai#saas-pricing', desc: '$0 Free Trial, $19 Starter, $49 Pro, $99 Business' },
        { name: 'Create Your AI Assistant (Studio)', href: 'nova-ai/studio/', desc: 'Enter URL, preview branded robot & go live' }
      ]
    },
    'service-ai-automation.html#custom-automation': {
      title: 'Custom AI Workflow Engineering',
      subtitle: 'Bespoke CRM webhooks, WhatsApp triage & ERP pipelines',
      badge: 'Agency Consulting SOW',
      overviewLabel: 'Workflow Engineering →',
      items: [
        { name: 'Looking for Self-Service Chatbot?', href: 'nova-ai', desc: 'Visit NOVA AI for Business under AI Tools →' },
        { name: 'Multi-App CRM Pipelines', href: 'service-ai-automation.html#custom-automation', desc: 'HubSpot, Sheets, Make, n8n & REST hooks' },
        { name: 'WhatsApp & Lead Triage', href: 'service-ai-automation.html#custom-automation', desc: '24/7 booking & qualified staff handoff' },
        { name: 'DigitalsNova Portal Copilot', href: 'cloud-pos-saas.html', desc: 'Action-capable AI inside Restaurant/Clinic POS' },
        { name: 'Engineering Packages', href: 'service-ai-automation.html#pricing', desc: 'Workflow Audit, Pilot Bot & Enterprise Pod' },
        { name: 'Request Automation Proposal', href: 'quote.html?service=ai-automation', desc: 'Custom scoped engineering inquiry' }
      ]
    },
    'service-ai-automation.html#service-scopes': {
      title: 'Custom AI & Automation',
      subtitle: 'Agency workflow engineering + AEO/GEO consulting',
      badge: 'Agency Consulting',
      overviewLabel: 'Automation Overview →',
      items: [
        { name: 'Multi-App Workflow Automation', href: 'service-ai-automation.html#custom-automation', desc: 'Connect ERP, CRM, WhatsApp & POS webhooks' },
        { name: 'AI Search Optimization (AEO / GEO)', href: 'service-ai-search-optimization.html', desc: 'Rank in AI Overviews, ChatGPT & Perplexity' },
        { name: 'Engineering Packages', href: 'service-ai-automation.html#pricing', desc: 'Workflow Audit, Pilot Bot & Enterprise Pod' },
        { name: 'NOVA AI for Business (Product)', href: 'nova-ai', desc: 'Turnkey 24/7 website AI Sales & Support SaaS' },
        { name: 'Request Custom Architecture', href: 'quote.html?service=ai-automation', desc: 'Scoped automation SOW inquiry' }
      ]
    },
    'service-website-copywriting.html': {
      title: 'Website Copywriting',
      subtitle: 'Buyer messaging, wireframes & E-E-A-T copy',
      badge: 'Custom Quote',
      overviewLabel: 'Website Copy →',
      items: [
        { name: 'Positioning & Messaging', href: 'service-website-copywriting.html#capabilities', desc: 'Value prop & objection clarity' },
        { name: 'Wireframe-Mapped Copy', href: 'service-website-copywriting.html#deliverables', desc: 'Section-by-section ready draft' },
        { name: 'Micro-Copy & CTAs', href: 'service-website-copywriting.html#deliverables', desc: 'Form hints, buttons & trust lines' },
        { name: 'On-Page E-E-A-T Headings', href: 'service-website-copywriting.html#measurement', desc: 'Semantic H1-H3 & search alignment' },
        { name: 'Drafting Process', href: 'service-website-copywriting.html#process', desc: 'Messaging brief & stakeholder edits' },
        { name: 'Pricing & Page Scopes', href: 'service-website-copywriting.html#pricing', desc: 'Landing, core site & full portal copy' }
      ]
    },
    'service-seo-content-writing.html': {
      title: 'SEO Articles & Thought Leadership',
      subtitle: 'Search-intent briefs, clusters & E-E-A-T drafts',
      badge: 'Custom Quote',
      overviewLabel: 'SEO Content →',
      items: [
        { name: 'Information-Gain Briefs', href: 'service-seo-content-writing.html#capabilities', desc: 'Query intent, entities & SME angle' },
        { name: 'Structured Editorial Drafts', href: 'service-seo-content-writing.html#deliverables', desc: 'Original research without fluff' },
        { name: 'Cluster & Internal Linking', href: 'service-seo-content-writing.html#deliverables', desc: 'Hub-and-spoke commercial paths' },
        { name: 'Meta & FAQ Readiness', href: 'service-seo-content-writing.html#measurement', desc: 'Clean snippet titles & structured answers' },
        { name: 'Editorial Process', href: 'service-seo-content-writing.html#process', desc: 'Gap priority, outline & expert review' },
        { name: 'Pricing & Content Packs', href: 'service-seo-content-writing.html#pricing', desc: 'Per-article batch & monthly cadence' }
      ]
    },
    'service-email-copywriting.html': {
      title: 'Email Marketing Sequences',
      subtitle: 'Lifecycle flows, triggers & conversion copy',
      badge: 'Custom Quote',
      overviewLabel: 'Email Copywriting →',
      items: [
        { name: 'Lifecycle Flow Architecture', href: 'service-email-copywriting.html#capabilities', desc: 'Welcome, onboarding & winback triggers' },
        { name: 'Subject & Preview Lines', href: 'service-email-copywriting.html#deliverables', desc: 'High-clarity A/B open variants' },
        { name: 'Modular Sequence Copy', href: 'service-email-copywriting.html#deliverables', desc: 'Plain-text & designed HTML blocks' },
        { name: 'Segmentation & Splits', href: 'service-email-copywriting.html#measurement', desc: 'Behavior-triggered personalization' },
        { name: 'Funnel Mapping Process', href: 'service-email-copywriting.html#process', desc: 'Drop-off audit & flow wireframing' },
        { name: 'Pricing & Flow Packages', href: 'service-email-copywriting.html#pricing', desc: 'Single sequence, core pack & lifecycle' }
      ]
    },
    'service-ad-copywriting.html': {
      title: 'Advertising Copywriting',
      subtitle: 'Google RSAs, Meta hooks & compliant scripts',
      badge: 'Custom Quote',
      overviewLabel: 'Ad Copywriting →',
      items: [
        { name: 'Audience Hook Matrix', href: 'service-ad-copywriting.html#capabilities', desc: 'Problem, proof & offer test angles' },
        { name: 'Google RSA Headline Packs', href: 'service-ad-copywriting.html#deliverables', desc: 'Tight-intent search pins & assets' },
        { name: 'Meta & LinkedIn Variants', href: 'service-ad-copywriting.html#deliverables', desc: 'Short punchy vs long-form proof' },
        { name: 'Policy-Compliant Review', href: 'service-ad-copywriting.html#measurement', desc: 'Zero banned claims or disapprovals' },
        { name: 'Copy Testing Process', href: 'service-ad-copywriting.html#process', desc: 'Objection mining & matrix build' },
        { name: 'Pricing & Copy Packs', href: 'service-ad-copywriting.html#pricing', desc: 'Search, social & full-funnel copy' }
      ]
    },
    'service-video-scriptwriting.html': {
      title: 'Video & Commercial Scripts',
      subtitle: 'UGC hooks, dual-column scripts & CTAs',
      badge: 'Custom Quote',
      overviewLabel: 'Video Scripts →',
      items: [
        { name: '3-Second Hook Variants', href: 'service-video-scriptwriting.html#capabilities', desc: 'Scroll-stopping opening lines' },
        { name: 'Audio & Visual Columns', href: 'service-video-scriptwriting.html#deliverables', desc: 'Shot notes synced to spoken script' },
        { name: 'Natural Conversational Pacing', href: 'service-video-scriptwriting.html#deliverables', desc: 'Spoken-word rhythm without jargon' },
        { name: 'Landing Page CTA Bridge', href: 'service-video-scriptwriting.html#measurement', desc: 'Seamless ad-to-offer continuation' },
        { name: 'Scripting Process', href: 'service-video-scriptwriting.html#process', desc: 'Channel brief, hooks & storyboard pass' },
        { name: 'Pricing & Script Packs', href: 'service-video-scriptwriting.html#pricing', desc: 'UGC batch, explainer & campaign set' }
      ]
    },
    'service-case-study-writing.html': {
      title: 'Case Studies & Whitepapers',
      subtitle: 'Client interviews, architecture proofs & E-E-A-T',
      badge: 'Custom Quote',
      overviewLabel: 'Case Studies →',
      items: [
        { name: 'Structured Interview Guide', href: 'service-case-study-writing.html#capabilities', desc: '20-min stakeholder extraction prep' },
        { name: 'Problem -> Proof Narrative', href: 'service-case-study-writing.html#deliverables', desc: 'B2B technical & commercial depth' },
        { name: 'Executive Summary Cards', href: 'service-case-study-writing.html#deliverables', desc: 'Scannable outcomes for sales decks' },
        { name: 'Honest Evidence Standards', href: 'service-case-study-writing.html#measurement', desc: 'Verified facts without exaggeration' },
        { name: 'Extraction Process', href: 'service-case-study-writing.html#process', desc: 'Interview, draft & client sign-off' },
        { name: 'Pricing & Packs', href: 'service-case-study-writing.html#pricing', desc: 'Single story, sales library & paper' }
      ]
    },
    'service-shopify-development.html': {
      title: 'Shopify & Shopify Plus',
      subtitle: 'OS 2.0 custom Liquid themes, PDPs & POS sync',
      badge: 'Custom Quote + Calc',
      overviewLabel: 'Shopify Overview →',
      items: [
        { name: 'Custom OS 2.0 Liquid', href: 'service-shopify-development.html#capabilities', desc: 'Modular sections with clean speed' },
        { name: 'Product & Collection UX', href: 'service-shopify-development.html#deliverables', desc: 'Swatches, size guides & bundle flows' },
        { name: 'App, ERP & POS Sync', href: 'service-shopify-development.html#deliverables', desc: 'Inventory, courier & webhook setup' },
        { name: 'Launch & Speed QA', href: 'service-shopify-development.html#measurement', desc: 'Checkout test & Core Web Vitals check' },
        { name: 'Shopify Packages', href: 'service-shopify-development.html#pricing', desc: 'Store setup, custom theme & Plus' },
        { name: 'eCommerce Cost Calculator', href: 'service-ecommerce.html#calculator', desc: 'Estimate SKUs, theme & integrations' }
      ]
    },
    'service-woocommerce-development.html': {
      title: 'WooCommerce & Headless',
      subtitle: 'Fast custom stores, B2B rules & gateway sync',
      badge: 'Custom Quote + Calc',
      overviewLabel: 'WooCommerce Overview →',
      items: [
        { name: 'Custom WooCommerce Theme', href: 'service-woocommerce-development.html#capabilities', desc: 'Zero heavy page-builder overhead' },
        { name: 'B2B & Wholesale Pricing', href: 'service-woocommerce-development.html#deliverables', desc: 'Role tiers, bulk rules & custom cart' },
        { name: 'Database & Query Tuning', href: 'service-woocommerce-development.html#measurement', desc: 'Fast catalog filtering under load' },
        { name: 'Gateways & POS Webhooks', href: 'service-woocommerce-development.html#deliverables', desc: 'Local & global payment routing' },
        { name: 'WooCommerce Packages', href: 'service-woocommerce-development.html#pricing', desc: 'Store build, B2B & headless scopes' },
        { name: 'eCommerce Cost Calculator', href: 'service-ecommerce.html#calculator', desc: 'Estimate store complexity & add-ons' }
      ]
    },
    'service-checkout-optimization.html': {
      title: 'Checkout Optimization',
      subtitle: 'Cart drawers, mobile input & abandonment fixes',
      badge: 'Custom Quote',
      overviewLabel: 'Checkout CRO →',
      items: [
        { name: 'Cart-to-Order Diagnostic', href: 'service-checkout-optimization.html#capabilities', desc: 'Pinpoint mobile & payment drop-offs' },
        { name: 'Slide-Out Cart & Progress', href: 'service-checkout-optimization.html#deliverables', desc: 'Threshold incentives & clean upsells' },
        { name: 'Frictionless Mobile Inputs', href: 'service-checkout-optimization.html#deliverables', desc: 'Autofill, express pay & clear errors' },
        { name: 'Trust & Delivery Clarity', href: 'service-checkout-optimization.html#measurement', desc: 'Upfront shipping, COD & return badges' },
        { name: 'Optimization Process', href: 'service-checkout-optimization.html#process', desc: 'Drop-off audit, UX sprint & QA' },
        { name: 'Pricing & Sprint Scopes', href: 'service-checkout-optimization.html#pricing', desc: 'Audit, implementation & CRO care' }
      ]
    },
    'service-mobile-commerce.html': {
      title: 'Mobile Commerce & Speed',
      subtitle: 'Thumb-zone PDP UX & sub-2s mobile loads',
      badge: 'Custom Quote',
      overviewLabel: 'Mobile Commerce →',
      items: [
        { name: 'Mobile Thumb-Zone PDP', href: 'service-mobile-commerce.html#capabilities', desc: 'Sticky Add-to-Cart & swipe galleries' },
        { name: 'Collection Filter UX', href: 'service-mobile-commerce.html#deliverables', desc: 'Instant drawer filters & quick-view' },
        { name: 'Script & Media Pruning', href: 'service-mobile-commerce.html#measurement', desc: 'LCP/INP wins on 4G mobile networks' },
        { name: 'PWA / App-Like Feel', href: 'service-mobile-commerce.html#deliverables', desc: 'Smooth transitions & home caching' },
        { name: 'Telemetry Process', href: 'service-mobile-commerce.html#process', desc: 'Real-device audit & bottleneck fixes' },
        { name: 'Pricing & Speed Scopes', href: 'service-mobile-commerce.html#pricing', desc: 'Mobile UX sprint & CWV tuning' }
      ]
    },
    'service-ecommerce-seo.html': {
      title: 'eCommerce SEO & Feeds',
      subtitle: 'Category SEO, faceted URLs, Merchant feeds & SEO suite',
      badge: 'From $499/mo',
      overviewLabel: 'eCommerce SEO →',
      items: [
        { name: 'Category & Product SEO', href: 'service-ecommerce-seo.html#expertise', desc: 'High-intent collection & PDP mapping' },
        { name: 'Faceted Navigation Rules', href: 'service-ecommerce-seo.html#expertise', desc: 'Clean canonicals & crawl budget control' },
        { name: 'Product Schema & Feeds', href: 'service-ecommerce-seo.html#expertise', desc: 'Merchant Center, price & stock schema' },
        { name: 'Out-of-Stock Strategy', href: 'service-ecommerce-seo.html#process', desc: 'Preserve equity for seasonal SKUs' },
        { name: 'Monthly Plans ($499–$999/mo)', href: 'service-ecommerce-seo.html#pricing', desc: 'Growing catalog & multi-market tiers' },
        { name: 'Explore All 9 SEO Sub-Pages →', href: 'service-seo.html', desc: 'Technical, On-Page, Content & GEO' }
      ]
    },
    'service-global-commerce.html': {
      title: 'Global Shipping & Multi-Currency',
      subtitle: 'Cross-border markets, courier rules & hreflang',
      badge: 'Custom Quote',
      overviewLabel: 'Global Commerce →',
      items: [
        { name: 'Multi-Currency Routing', href: 'service-global-commerce.html#capabilities', desc: 'Shopify Markets & regional pricing' },
        { name: 'Weight & Zone Matrix', href: 'service-global-commerce.html#deliverables', desc: 'Automated duties, courier & tax rules' },
        { name: 'International Gateways', href: 'service-global-commerce.html#deliverables', desc: 'Stripe, PayPal & local wallet support' },
        { name: 'Cross-Border Hreflang SEO', href: 'service-global-commerce.html#measurement', desc: 'Country subfolders & localized indexing' },
        { name: 'Market Setup Process', href: 'service-global-commerce.html#process', desc: 'Margin scope & shipping rules QA' },
        { name: 'Pricing & Market Scopes', href: 'service-global-commerce.html#pricing', desc: 'Single expansion & multi-region' }
      ]
    }
  };

  // Centralized Global Navigation Config & Progressive Subpage Lookup
  const DS_NAV_CONFIG = {
    aiToolsMenu: {
      label: 'AI Tools',
      defaultHref: '/nova-ai',
      products: [
        {
          id: 'nova-ai',
          title: 'NOVA AI for Business',
          badge: '24/7 Sales &amp; Support',
          icon: '&#129302;',
          href: '/nova-ai',
          desc: 'Your 24/7 AI Sales Representative &amp; Customer Support Agent trained automatically on your website.',
          tags: ['Auto Research', 'Animated Robot', 'Plug &amp; Play']
        },
        {
          id: 'nova-ai-studio',
          title: 'NOVA AI Studio',
          badge: 'Customer Portal',
          icon: '&#9889;',
          href: '/nova-ai/studio/',
          desc: 'Enter your website URL, preview your branded AI robot, pick your platform &amp; go live.',
          tags: ['Create Assistant', 'Customer Login', 'WP &amp; Shopify']
        }
      ],
      quickLinks: [
        { label: 'Try Live Demo &rarr;', href: '/nova-ai#nova-live-demo' },
        { label: 'View Pricing &rarr;', href: '/nova-ai#saas-pricing' },
        { label: 'Create Your AI Assistant &rarr;', href: '/nova-ai/studio/' },
        { label: 'Customer Login &rarr;', href: '/nova-ai/studio/' }
      ],
      futureSlotText: 'Extensible AI Tools suite &mdash; future DigitalsNova commercial AI products will appear here automatically upon release.'
    },
    freeToolsMenu: {
      label: 'SEO Tools',
      defaultHref: '/tools/',
      tools: [
        {
          id: 'rankpulse-ai',
          title: 'RankPulse AI',
          badge: 'FLAGSHIP · LIVE',
          icon: '&#128202;',
          href: '/tools/seo-auditor/',
          desc: 'AI-Powered SEO &amp; Website Intelligence &mdash; Powered by DigitalsNova. Technical crawl, AEO/GEO, E-E-A-T, schema, accessibility &amp; AI Smart Fixer.',
          tags: ['39 Google Checks', 'AI Smart Fixer', 'Zero Login Gate']
        },
        {
          id: 'tools-directory',
          title: 'SEO Tools Directory',
          badge: 'ALL TOOLS',
          icon: '&#128736;',
          href: '/tools/',
          desc: 'Browse DigitalsNova website diagnostics and upcoming standalone SEO utilities.',
          tags: ['RankPulse AI', 'Official Google Docs']
        }
      ],
      upcomingTools: ['Responsive Checker', 'Website Speed Checker', 'Schema Generator', 'Meta Tag Analyzer', 'Broken Link Checker', 'Sitemap Analyzer'],
      quickLinks: [
        { label: 'Launch RankPulse AI &rarr;', href: '/tools/seo-auditor/' },
        { label: 'Explore SEO Tools Directory &rarr;', href: '/tools/' },
        { label: 'Managed SEO Services &rarr;', href: '/service-seo' }
      ],
      footerNote: 'RankPulse AI &mdash; AI-Powered SEO &amp; Website Intelligence &middot; Powered by DigitalsNova.'
    },
    aiCategory: {
      key: 'ai',
      title: 'AI Consulting &amp; Automation',
      shortDesc: 'Custom Workflows, AEO SEO &amp; APIs',
      href: 'service-ai-automation.html',
      paneTitle: 'AI Consulting &amp; Workflow Automation',
      paneDesc: 'Bespoke CRM/ERP pipelines &amp; AI Search Optimization. Looking for website AI chatbots? Visit <strong>AI Tools &rarr; NOVA AI</strong>.',
      cards: [
        {
          href: 'service-ai-automation.html#custom-automation',
          title: 'Custom Workflow Automation',
          badge: 'Custom SOW',
          desc: 'CRM, WhatsApp Cloud &amp; multi-app REST webhooks'
        },
        {
          href: 'service-ai-search-optimization.html',
          title: 'AI Search Optimization (AEO/GEO)',
          badge: 'SEO Service',
          desc: 'Brand visibility across ChatGPT, Perplexity &amp; AI Overviews'
        },
        {
          href: 'nova-ai',
          title: 'NOVA AI for Business (Product)',
          badge: 'AI Tools SaaS',
          desc: 'Standalone 24/7 AI Sales &amp; Support website assistant'
        },
        {
          href: 'service-ai-automation.html#pricing',
          title: 'Custom Engineering Packages',
          badge: 'Custom Quote',
          desc: 'Workflow Audit, Pilot Bot &amp; Enterprise Pod'
        }
      ]
    },
    subpageAliases: {
      'nova-ai.html': 'nova-ai',
      'nova-ai': 'nova-ai',
      'nova-ai/': 'nova-ai',
      'nova-ai/studio/': 'nova-ai',
      'nova-ai/studio': 'nova-ai'
    }
  };
  window.DS_NAV_CONFIG = DS_NAV_CONFIG;

  function getSubpageKey(href) {
    if (!href) return '';
    const raw = href.trim().replace(/^\//, '');
    if (SUBPAGE_DRILLDOWN[raw]) return raw;
    if (DS_NAV_CONFIG.subpageAliases[raw]) return DS_NAV_CONFIG.subpageAliases[raw];
    const base = raw.split('#')[0].split('?')[0];
    if (SUBPAGE_DRILLDOWN[base]) return base;
    if (DS_NAV_CONFIG.subpageAliases[base]) return DS_NAV_CONFIG.subpageAliases[base];
    if (raw.includes('nova-ai')) return 'nova-ai';
    if (raw.includes('service-ai-automation.html')) return 'service-ai-automation.html#custom-automation';
    return '';
  }

  function buildAiToolsDropdownHtml(cfg) {
    const cardsHtml = (cfg.products || []).map((p) =>
      '<a href="' + p.href + '" class="dropdown-item" data-ai-product="' + p.id + '">' +
        '<span class="icon-box">' + p.icon + '</span>' +
        '<div class="dropdown-item-content">' +
          '<div class="dropdown-item-title">' + p.title + '</div>' +
          '<div class="dropdown-item-sub">' + p.desc + '</div>' +
          '<div class="dropdown-subtags">' +
            '<span class="dropdown-subtag" style="background:rgba(79,70,229,0.12);color:#4338CA;font-weight:700;">' + p.badge + '</span>' +
            (p.tags || []).map((t) => '<span class="dropdown-subtag">' + t + '</span>').join('') +
          '</div>' +
        '</div>' +
      '</a>'
    ).join('');
    const quickHtml = (cfg.quickLinks || []).map((q) =>
      '<a href="' + q.href + '">' + q.label + '</a>'
    ).join('');
    return (
      '<div class="ds-ai-tools-head">' +
        '<span>DigitalsNova AI Tools</span>' +
        '<small>Commercial AI Products</small>' +
      '</div>' +
      '<div class="ds-ai-tools-products">' + cardsHtml + '</div>' +
      '<div class="ds-ai-future-slot" aria-label="Upcoming AI tools roadmap note">' +
        '<span>&#10024; ' + cfg.futureSlotText + '</span>' +
      '</div>' +
      '<div class="ds-ai-tools-quick">' + quickHtml + '</div>' +
      '<div class="dropdown-footer">' +
        '<a href="/nova-ai">Explore NOVA AI for Business &rarr;</a>' +
        '<a href="/service-ai-automation" style="color:#64748B;">Custom Agency AI Workflows &rarr;</a>' +
      '</div>'
    );
  }

  function ensureAiToolsNavDom() {
    const cfg = DS_NAV_CONFIG.aiToolsMenu;
    if (!cfg) return;
    const isNovaActive = /\/nova-ai/i.test(window.location.pathname || '');

    // 1. Desktop <nav class="main-nav">
    document.querySelectorAll('nav.main-nav').forEach((mainNav) => {
      let aiParent = mainNav.querySelector('.ds-ai-tools-parent');
      if (!aiParent) {
        aiParent = document.createElement('div');
        aiParent.className = 'dropdown-parent ds-ai-tools-parent';
        aiParent.innerHTML =
          '<a href="' + cfg.defaultHref + '" class="nav-link' + (isNovaActive ? ' active' : '') + '" aria-haspopup="true" aria-expanded="false">' + cfg.label + ' &#9662;</a>' +
          '<div class="dropdown-menu dropdown-menu-ai-tools" role="menu"></div>';
        const servicesParent = Array.from(mainNav.querySelectorAll('.dropdown-parent')).find((d) =>
          !!d.querySelector('.ds-services-mega') || ((d.textContent || '').includes('Services'))
        );
        if (servicesParent && servicesParent.nextSibling) {
          mainNav.insertBefore(aiParent, servicesParent.nextSibling);
        } else if (mainNav.firstChild && mainNav.firstChild.nextSibling) {
          mainNav.insertBefore(aiParent, mainNav.firstChild.nextSibling);
        } else {
          mainNav.appendChild(aiParent);
        }
      }
      const triggerLink = aiParent.querySelector(':scope > a.nav-link');
      if (triggerLink) {
        triggerLink.setAttribute('href', cfg.defaultHref);
        triggerLink.setAttribute('aria-haspopup', 'true');
        if (isNovaActive) triggerLink.classList.add('active');
      }
      const menuEl = aiParent.querySelector('.dropdown-menu-ai-tools');
      if (menuEl) {
        menuEl.innerHTML = buildAiToolsDropdownHtml(cfg);
      }
    });

    // 2. Mobile <nav class="drawer-nav">
    document.querySelectorAll('nav.drawer-nav').forEach((drawerNav) => {
      let aiNode = drawerNav.querySelector('.drawer-ai-tools-node');
      const itemsHtml = (cfg.products || []).map((p) =>
        '<a href="' + p.href + '">&rarr; ' + p.title + '</a>'
      ).join('') +
        '<a href="/nova-ai#nova-live-demo">&rarr; Interactive Robot Demo</a>' +
        '<a href="/nova-ai#saas-pricing">&rarr; View Subscription Pricing</a>';
      if (!aiNode) {
        aiNode = document.createElement('div');
        aiNode.className = 'drawer-srv-node drawer-ai-tools-node';
        aiNode.innerHTML =
          '<div class="drawer-srv-row">' +
            '<a href="' + cfg.defaultHref + '" style="color:#4F46E5;font-weight:800;">&#129302; ' + cfg.label + ' <span style="background:#EEF2FF;color:#4338CA;padding:2px 6px;border-radius:999px;font-size:10px;font-weight:800;">NOVA AI</span></a>' +
            '<button type="button" class="drawer-srv-toggle" aria-expanded="false" aria-label="Toggle AI Tools menu">&#9662;</button>' +
          '</div>' +
          '<div class="drawer-srv-children">' + itemsHtml + '</div>';
        const subServices = drawerNav.querySelector('.drawer-sub-services');
        if (subServices && subServices.nextSibling) {
          drawerNav.insertBefore(aiNode, subServices.nextSibling);
        } else {
          drawerNav.appendChild(aiNode);
        }
      } else {
        const childrenEl = aiNode.querySelector('.drawer-srv-children');
        if (childrenEl) childrenEl.innerHTML = itemsHtml;
      }
    });
  }

  function buildFreeToolsDropdownHtml(cfg) {
    const cardsHtml = (cfg.tools || []).map((t) =>
      '<a href="' + t.href + '" class="dropdown-item" data-free-tool="' + t.id + '">' +
        '<span class="icon-box">' + t.icon + '</span>' +
        '<div class="dropdown-item-content">' +
          '<div class="dropdown-item-title">' + t.title + '</div>' +
          '<div class="dropdown-item-sub">' + t.desc + '</div>' +
          '<div class="dropdown-subtags">' +
            '<span class="dropdown-subtag" style="background:rgba(16,185,129,0.14);color:#047857;font-weight:700;">' + t.badge + '</span>' +
            (t.tags || []).map((tg) => '<span class="dropdown-subtag">' + tg + '</span>').join('') +
          '</div>' +
        '</div>' +
      '</a>'
    ).join('');
    const quickHtml = (cfg.quickLinks || []).map((q) =>
      '<a href="' + q.href + '">' + q.label + '</a>'
    ).join('');
    const upcomingText = (cfg.upcomingTools || []).join(' &middot; ');
    return (
      '<div class="ds-ai-tools-head">' +
        '<span>DigitalsNova SEO Tools</span>' +
        '<small>RankPulse AI Platform</small>' +
      '</div>' +
      '<div class="ds-ai-tools-products">' + cardsHtml + '</div>' +
      '<div class="ds-ai-future-slot" aria-label="Upcoming standalone tools roadmap">' +
        '<span>&#10024; Upcoming standalone tools (integrated inside RankPulse AI today): ' + upcomingText + '.</span>' +
      '</div>' +
      '<div class="ds-ai-tools-quick">' + quickHtml + '</div>' +
      '<div class="dropdown-footer">' +
        '<a href="/tools/seo-auditor/">Launch RankPulse AI &rarr;</a>' +
        '<a href="/tools/" style="color:#64748B;">Browse SEO Tools Directory &rarr;</a>' +
      '</div>'
    );
  }

  function ensureFreeToolsNavDom() {
    const cfg = DS_NAV_CONFIG.freeToolsMenu;
    if (!cfg) return;
    const isToolsActive = /^\/tools(\/|$)/i.test(window.location.pathname || '');

    document.querySelectorAll('nav.main-nav').forEach((mainNav) => {
      let ftParent = mainNav.querySelector('.ds-free-tools-parent');
      if (!ftParent) {
        ftParent = document.createElement('div');
        ftParent.className = 'dropdown-parent ds-free-tools-parent';
        ftParent.innerHTML =
          '<a href="' + cfg.defaultHref + '" class="nav-link' + (isToolsActive ? ' active' : '') + '" aria-haspopup="true" aria-expanded="false">' + cfg.label + ' &#9662;</a>' +
          '<div class="dropdown-menu dropdown-menu-ai-tools dropdown-menu-free-tools" role="menu"></div>';
        const aiParent = mainNav.querySelector('.ds-ai-tools-parent');
        if (aiParent && aiParent.nextSibling) {
          mainNav.insertBefore(ftParent, aiParent.nextSibling);
        } else {
          mainNav.appendChild(ftParent);
        }
      }
      const triggerLink = ftParent.querySelector(':scope > a.nav-link');
      if (triggerLink) {
        triggerLink.setAttribute('href', cfg.defaultHref);
        triggerLink.setAttribute('aria-haspopup', 'true');
        triggerLink.innerHTML = cfg.label + ' &#9662;';
        if (isToolsActive) triggerLink.classList.add('active');
      }
      const menuEl = ftParent.querySelector('.dropdown-menu-free-tools');
      if (menuEl) menuEl.innerHTML = buildFreeToolsDropdownHtml(cfg);
    });

    document.querySelectorAll('nav.drawer-nav').forEach((drawerNav) => {
      let ftNode = drawerNav.querySelector('.drawer-free-tools-node');
      const itemsHtml = (cfg.tools || []).map((t) =>
        '<a href="' + t.href + '">&rarr; ' + t.title + '</a>'
      ).join('') + '<a href="/service-seo">&rarr; DigitalsNova SEO Services</a>';
      if (!ftNode) {
        ftNode = document.createElement('div');
        ftNode.className = 'drawer-srv-node drawer-free-tools-node';
        ftNode.innerHTML =
          '<div class="drawer-srv-row">' +
            '<a href="' + cfg.defaultHref + '" style="color:#059669;font-weight:800;">&#128202; ' + cfg.label + ' <span style="background:#ECFDF5;color:#047857;padding:2px 6px;border-radius:999px;font-size:10px;font-weight:800;">LIVE</span></a>' +
            '<button type="button" class="drawer-srv-toggle" aria-expanded="false" aria-label="Toggle SEO Tools menu">&#9662;</button>' +
          '</div>' +
          '<div class="drawer-srv-children">' + itemsHtml + '</div>';
        const aiNode = drawerNav.querySelector('.drawer-ai-tools-node');
        if (aiNode && aiNode.nextSibling) {
          drawerNav.insertBefore(ftNode, aiNode.nextSibling);
        } else {
          drawerNav.appendChild(ftNode);
        }
      } else {
        const childrenEl = ftNode.querySelector('.drawer-srv-children');
        if (childrenEl) childrenEl.innerHTML = itemsHtml;
      }
    });
  }

  // Hydrate AI Tools & Free Tools nav + AI Consulting Services uniformly across every page + mobile drawer
  function hydrateCentralizedNav() {
    ensureAiToolsNavDom();
    ensureFreeToolsNavDom();
    const aiCfg = DS_NAV_CONFIG.aiCategory;
    document.querySelectorAll('.ds-srv-trigger[data-srv="ai"]').forEach((tr) => {
      const link = tr.querySelector('a.ds-srv-trigger-link');
      if (link) {
        link.setAttribute('href', aiCfg.href);
        const strong = link.querySelector('.ds-srv-trigger-text strong');
        const small = link.querySelector('.ds-srv-trigger-text small');
        if (strong) strong.innerHTML = aiCfg.title;
        if (small) small.innerHTML = aiCfg.shortDesc;
      }
      const cbtn = tr.querySelector('.ds-srv-caret-btn');
      if (cbtn) cbtn.setAttribute('aria-label', 'Show AI Consulting & Automation sub-services');
    });

    document.querySelectorAll('.ds-sub-pane[data-srv="ai"]').forEach((pane) => {
      const headH4 = pane.querySelector('.ds-sub-pane-head h4');
      const headP = pane.querySelector('.ds-sub-pane-head p');
      const ovLink = pane.querySelector('.ds-sub-overview-link');
      const grid = pane.querySelector('.ds-sub-grid');
      if (headH4) headH4.innerHTML = aiCfg.paneTitle;
      if (headP) headP.innerHTML = aiCfg.paneDesc;
      if (ovLink) {
        ovLink.setAttribute('href', aiCfg.href);
        ovLink.textContent = 'Engineering Hub →';
      }
      if (grid) {
        grid.innerHTML = aiCfg.cards.map((card) =>
          '<a href="' + card.href + '" class="ds-sub-card">' +
            '<strong>' + card.title + ' <span>' + card.badge + '</span></strong>' +
            '<small>' + card.desc + '</small>' +
          '</a>'
        ).join('');
      }
    });

    // Update mobile drawer Agency AI Consulting group inside Services accordion
    document.querySelectorAll('.drawer-srv-node:not(.drawer-ai-tools-node)').forEach((grp) => {
      const link = grp.querySelector('a[href*="service-ai-automation"]');
      if (!link) return;
      link.innerHTML = '&bull; AI Consulting &amp; Automation';
      const childrenWrap = grp.querySelector('.drawer-srv-children');
      if (childrenWrap) {
        childrenWrap.innerHTML =
          '<a href="service-ai-automation.html#custom-automation">&rarr; Custom Workflow Automation</a>' +
          '<a href="service-ai-search-optimization.html">&rarr; AI Search Optimization (AEO/GEO)</a>' +
          '<a href="service-ai-automation.html#pricing">&rarr; Engineering Packages</a>' +
          '<a href="nova-ai">&rarr; NOVA AI for Business (AI Tools Product)</a>';
      }
    });
  }
  hydrateCentralizedNav();

  document.querySelectorAll('.ds-services-mega').forEach((mega) => {
    const triggers = mega.querySelectorAll('.ds-srv-trigger');
    const panes = mega.querySelectorAll('.ds-sub-pane');
    const rightCol = mega.querySelector('.ds-mega-right');
    const parentDropdown = mega.closest('.dropdown-parent');
    const parentTriggerLink = parentDropdown ? parentDropdown.querySelector(':scope > a.nav-link') : null;
    const footerEl = mega.querySelector('.dropdown-footer');

    // Create Column 3 container dynamically right after .ds-mega-right
    let col3 = mega.querySelector('.ds-mega-col3');
    if (!col3 && rightCol) {
      col3 = document.createElement('div');
      col3.className = 'ds-mega-col3';
      col3.setAttribute('aria-live', 'polite');
      if (footerEl) {
        mega.insertBefore(col3, footerEl);
      } else {
        mega.appendChild(col3);
      }
    }

    function clampMegaPosition() {
      if (!parentDropdown) return;
      const pRect = parentDropdown.getBoundingClientRect();
      const vw = window.innerWidth || document.documentElement.clientWidth;
      let targetW = Math.min(300, vw - 24);
      if (mega.classList.contains('ds-mega--has-col3')) {
        targetW = Math.min(1090, vw - 24);
      } else if (mega.classList.contains('ds-mega--has-col2')) {
        targetW = Math.min(760, vw - 32);
      }
      const minLeft = -pRect.left + 12;
      const maxLeft = vw - pRect.left - targetW - 12;
      const clampedLeft = Math.max(minLeft, Math.min(-32, maxLeft));
      mega.style.setProperty('left', clampedLeft.toFixed(0) + 'px', 'important');
    }

    function clearCol3(preserveHorizontalOffset) {
      mega.classList.remove('ds-mega--has-col3');
      mega.querySelectorAll('.ds-sub-card.is-col2-active').forEach((c) => {
        c.classList.remove('is-col2-active');
        c.setAttribute('aria-expanded', 'false');
      });
      if (col3) col3.innerHTML = '';
      if (!preserveHorizontalOffset) clampMegaPosition();
    }

    function resetMegaSelection() {
      mega.classList.remove('ds-mega--has-col2');
      clearCol3(true);
      triggers.forEach((tr) => {
        tr.classList.remove('active');
        tr.setAttribute('aria-expanded', 'false');
      });
      panes.forEach((pn) => pn.classList.remove('active'));
      delete mega.dataset.activeHub;
      clampMegaPosition();
    }

    function openCol3ForCard(card, hubKey) {
      if (!col3 || !card) return;
      const href = card.getAttribute('href') || '';
      const key = getSubpageKey(href);
      const data = SUBPAGE_DRILLDOWN[key];
      if (!data) {
        clearCol3();
        return;
      }

      mega.querySelectorAll('.ds-sub-card.is-col2-active').forEach((c) => {
        c.classList.remove('is-col2-active');
        c.setAttribute('aria-expanded', 'false');
      });
      card.classList.add('is-col2-active');
      card.setAttribute('aria-expanded', 'true');

      const overviewHref = href;
      const isNineGrid = data.items.length >= 9;
      col3.innerHTML =
        '<div class="ds-col3-head">' +
          '<div>' +
            '<div class="ds-col3-eyebrow">' + data.badge + '</div>' +
            '<h4>' + data.title + '</h4>' +
            '<p>' + data.subtitle + '</p>' +
          '</div>' +
          '<a href="' + overviewHref + '" class="ds-sub-overview-link">' + (data.overviewLabel || 'Open Page →') + '</a>' +
        '</div>' +
        '<div class="ds-col3-grid' + (isNineGrid ? ' ds-col3-grid--dense' : '') + '">' +
          data.items.map((item) =>
            '<a href="' + item.href + '" class="ds-sub-card ds-col3-card">' +
              '<strong>' + item.name + ' <span>&rarr;</span></strong>' +
              '<small>' + item.desc + '</small>' +
            '</a>'
          ).join('') +
        '</div>';

      mega.classList.add('ds-mega--has-col3');
      mega.dataset.activeHub = hubKey || '';
      clampMegaPosition();
    }

    function activateServicePane(key) {
      if (!key) {
        resetMegaSelection();
        return;
      }
      const changed = mega.dataset.activeHub !== key;
      mega.classList.add('ds-mega--has-col2');
      triggers.forEach((tr) => {
        const match = tr.dataset.srv === key;
        tr.classList.toggle('active', match);
        tr.setAttribute('aria-expanded', match ? 'true' : 'false');
      });
      panes.forEach((pn) => {
        pn.classList.toggle('active', pn.dataset.srv === key);
      });
      mega.dataset.activeHub = key;
      // Strict progressive disclosure: switching categories resets Column 3 without jumping Col 1 under cursor
      if (changed) {
        clearCol3(true);
      } else {
        clampMegaPosition();
      }
    }

    // Wire Column 2 subcategory cards (open Column 3 ONLY on hover/focus/click)
    panes.forEach((pane) => {
      const hubKey = pane.dataset.srv;
      pane.querySelectorAll('a.ds-sub-card').forEach((card) => {
        const subKey = getSubpageKey(card.getAttribute('href') || '');
        if (!subKey) return;
        const badgeSpan = card.querySelector('strong span');
        const info = SUBPAGE_DRILLDOWN[subKey];
        if (badgeSpan && info) {
          badgeSpan.className = 'ds-sub-expand-pill';
          badgeSpan.innerHTML = info.items.length + ' &#9656;';
        }
        card.setAttribute('aria-haspopup', 'true');
        card.setAttribute('aria-expanded', 'false');
        card.addEventListener('mouseenter', () => openCol3ForCard(card, hubKey));
        card.addEventListener('focus', () => openCol3ForCard(card, hubKey));
        // On touch or closed Col 3 state: first click expands Column 3; second click navigates
        card.addEventListener('click', (e) => {
          const isTouch = window.matchMedia('(hover: none), (pointer: coarse)').matches;
          if (isTouch && !card.classList.contains('is-col2-active')) {
            e.preventDefault();
            e.stopPropagation();
            if (parentDropdown) parentDropdown.classList.add('open');
            openCol3ForCard(card, hubKey);
          }
        });
      });
    });

    // Strict progressive init: NO pre-selected category or subcategory! Start with Col 1 only.
    resetMegaSelection();

    if (parentDropdown) {
      let leaveTimer = null;
      parentDropdown.addEventListener('mouseenter', () => {
        if (leaveTimer) { clearTimeout(leaveTimer); leaveTimer = null; }
        clampMegaPosition();
      });
      parentDropdown.addEventListener('mouseleave', () => {
        if (window.matchMedia('(hover: hover)').matches) {
          if (leaveTimer) clearTimeout(leaveTimer);
          leaveTimer = setTimeout(() => {
            if (!parentDropdown.matches(':hover')) {
              parentDropdown.classList.remove('open');
              resetMegaSelection();
            }
          }, 80);
        }
      });
      parentDropdown.addEventListener('focusout', (e) => {
        if (!parentDropdown.contains(e.relatedTarget)) {
          parentDropdown.classList.remove('open');
          resetMegaSelection();
        }
      });
      // Keyboard navigation across Services -> Col 1 -> Col 2 -> Col 3
      parentDropdown.addEventListener('keydown', (e) => {
        const key = e.key;
        if (key === 'Escape') {
          parentDropdown.classList.remove('open');
          resetMegaSelection();
          if (parentTriggerLink) parentTriggerLink.focus();
          return;
        }
        if (key === 'ArrowDown' || key === 'ArrowUp') {
          const activeEl = document.activeElement;
          if (activeEl === parentTriggerLink && key === 'ArrowDown') {
            e.preventDefault();
            parentDropdown.classList.add('open');
            const firstLink = mega.querySelector('.ds-srv-trigger-link');
            if (firstLink) firstLink.focus();
            return;
          }
          if (mega.contains(activeEl)) {
            let groupLinks = [];
            if (activeEl.closest('.ds-mega-left')) {
              groupLinks = Array.from(mega.querySelectorAll('.ds-mega-left .ds-srv-trigger-link'));
            } else if (activeEl.closest('.ds-mega-right')) {
              const ap = mega.querySelector('.ds-sub-pane.active');
              if (ap) groupLinks = Array.from(ap.querySelectorAll('a.ds-sub-card'));
            } else if (activeEl.closest('.ds-mega-col3')) {
              groupLinks = Array.from(col3.querySelectorAll('a'));
            }
            const idx = groupLinks.indexOf(activeEl);
            if (idx !== -1 && groupLinks.length) {
              e.preventDefault();
              const nextIdx = key === 'ArrowDown'
                ? (idx + 1) % groupLinks.length
                : (idx - 1 + groupLinks.length) % groupLinks.length;
              groupLinks[nextIdx].focus();
            }
          }
        } else if (key === 'ArrowRight') {
          const activeEl = document.activeElement;
          const tr = activeEl.closest && activeEl.closest('.ds-srv-trigger');
          if (tr) {
            e.preventDefault();
            activateServicePane(tr.dataset.srv);
            const firstCard = mega.querySelector('.ds-sub-pane.active a.ds-sub-card');
            if (firstCard) firstCard.focus();
          } else if (activeEl.classList && activeEl.classList.contains('ds-sub-card') && activeEl.closest('.ds-mega-right')) {
            e.preventDefault();
            openCol3ForCard(activeEl, mega.dataset.activeHub);
            const firstCol3 = col3 && col3.querySelector('.ds-col3-grid a');
            if (firstCol3) firstCol3.focus();
          }
        } else if (key === 'ArrowLeft') {
          const activeEl = document.activeElement;
          if (activeEl.closest && activeEl.closest('.ds-mega-col3')) {
            e.preventDefault();
            const actCard = mega.querySelector('.ds-sub-card.is-col2-active');
            clearCol3();
            if (actCard) actCard.focus();
          } else if (activeEl.closest && activeEl.closest('.ds-mega-right')) {
            e.preventDefault();
            const actTrLink = mega.querySelector('.ds-srv-trigger.active .ds-srv-trigger-link');
            resetMegaSelection();
            if (actTrLink) actTrLink.focus();
          }
        }
      });
    }

    triggers.forEach((tr) => {
      tr.setAttribute('aria-expanded', 'false');
      tr.addEventListener('mouseenter', () => activateServicePane(tr.dataset.srv));
      tr.addEventListener('focusin', () => activateServicePane(tr.dataset.srv));
      const trLink = tr.querySelector('.ds-srv-trigger-link');
      if (trLink) {
        trLink.addEventListener('click', (e) => {
          const isTouch = window.matchMedia('(hover: none), (pointer: coarse)').matches;
          if (isTouch && !tr.classList.contains('active')) {
            e.preventDefault();
            e.stopPropagation();
            if (parentDropdown) parentDropdown.classList.add('open');
            activateServicePane(tr.dataset.srv);
          }
        });
      }
      const caretBtn = tr.querySelector('.ds-srv-caret-btn');
      if (caretBtn) {
        caretBtn.addEventListener('click', (e) => {
          e.preventDefault();
          e.stopPropagation();
          if (parentDropdown) parentDropdown.classList.add('open');
          activateServicePane(tr.dataset.srv);
        });
      }
    });
  });

  // Clicking outside closes mega menus and clears active Col 2/3 state
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.dropdown-parent')) {
      document.querySelectorAll('.ds-services-mega').forEach((mega) => {
        mega.classList.remove('ds-mega--has-col2', 'ds-mega--has-col3');
        mega.querySelectorAll('.ds-srv-trigger.active').forEach((t) => t.classList.remove('active'));
        mega.querySelectorAll('.ds-sub-pane.active').forEach((p) => p.classList.remove('active'));
        mega.querySelectorAll('.ds-sub-card.is-col2-active').forEach((c) => c.classList.remove('is-col2-active'));
        const c3 = mega.querySelector('.ds-mega-col3');
        if (c3) c3.innerHTML = '';
      });
    }
  });

  // Expandable sub-page links inside Mobile Drawer across Services categories
  document.querySelectorAll('.drawer-srv-children a').forEach((linkEl) => {
    if (linkEl.closest('.drawer-sub-nested, .drawer-ai-tools-node')) return;
    const subKey = getSubpageKey(linkEl.getAttribute('href') || '');
    const info = SUBPAGE_DRILLDOWN[subKey];
    if (!info || !info.items || !info.items.length) return;

    const nestedWrap = document.createElement('div');
    nestedWrap.className = 'drawer-sub-nested';
    nestedWrap.innerHTML =
      '<div class="drawer-sub-nested-row"></div>' +
      '<div class="drawer-sub-nested-list">' +
        info.items.map((s) => '<a href="' + s.href + '">&bull; ' + s.name + '</a>').join('') +
      '</div>';
    linkEl.parentNode.insertBefore(nestedWrap, linkEl);
    nestedWrap.querySelector('.drawer-sub-nested-row').appendChild(linkEl);

    const toggleBtn = document.createElement('button');
    toggleBtn.type = 'button';
    toggleBtn.className = 'drawer-sub-nested-toggle';
    toggleBtn.setAttribute('aria-expanded', 'false');
    toggleBtn.setAttribute('aria-label', 'Toggle ' + info.title + ' sub-items');
    toggleBtn.innerHTML = info.items.length + ' &#9662;';
    nestedWrap.querySelector('.drawer-sub-nested-row').appendChild(toggleBtn);
    toggleBtn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      const willOpen = !nestedWrap.classList.contains('open');
      nestedWrap.classList.toggle('open', willOpen);
      toggleBtn.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
    });
  });

  document.querySelectorAll('.drawer-srv-toggle').forEach((btn) => {
    btn.addEventListener('click', function (e) {
      e.preventDefault();
      e.stopPropagation();
      const node = btn.closest('.drawer-srv-node');
      if (!node) return;
      const willOpen = !node.classList.contains('open');
      document.querySelectorAll('.drawer-srv-node.open').forEach((n) => {
        if (n !== node) {
          n.classList.remove('open');
          const b = n.querySelector('.drawer-srv-toggle');
          if (b) b.setAttribute('aria-expanded', 'false');
        }
      });
      node.classList.toggle('open', willOpen);
      btn.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
    });
  });

  // =========================================================================
  // 3. Services Slider / Carousel (Homepage)
  // =========================================================================
  const servicesTrack = document.getElementById('services-slider-track');
  const prevServiceBtn = document.getElementById('services-prev-btn');
  const nextServiceBtn = document.getElementById('services-next-btn');

  if (servicesTrack && prevServiceBtn && nextServiceBtn) {
    const scrollAmount = 380;

    nextServiceBtn.addEventListener('click', function () {
      servicesTrack.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    });

    prevServiceBtn.addEventListener('click', function () {
      servicesTrack.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
    });
  }

  // =========================================================================
  // 4. Testimonials Slider
  // =========================================================================
  const testimonialCards = document.querySelectorAll('.testimonial-slide-item');
  const testPrevBtn = document.getElementById('test-prev-btn');
  const testNextBtn = document.getElementById('test-next-btn');
  const testDots = document.querySelectorAll('.slider-dots .dot');

  if (testimonialCards.length > 0) {
    let currentTestimonial = 0;

    function showTestimonial(index) {
      testimonialCards.forEach((card, i) => {
        card.style.display = i === index ? 'flex' : 'none';
      });
      testDots.forEach((dot, i) => {
        dot.classList.toggle('active', i === index);
      });
      currentTestimonial = index;
    }

    if (testNextBtn) {
      testNextBtn.addEventListener('click', function () {
        let nextIndex = (currentTestimonial + 1) % testimonialCards.length;
        showTestimonial(nextIndex);
      });
    }

    if (testPrevBtn) {
      testPrevBtn.addEventListener('click', function () {
        let prevIndex = (currentTestimonial - 1 + testimonialCards.length) % testimonialCards.length;
        showTestimonial(prevIndex);
      });
    }

    testDots.forEach((dot, i) => {
      dot.addEventListener('click', function () {
        showTestimonial(i);
      });
    });

    // Auto-advance testimonials every 7 seconds
    let testimonialTimer = setInterval(() => {
      let nextIndex = (currentTestimonial + 1) % testimonialCards.length;
      showTestimonial(nextIndex);
    }, 7000);

    const testContainer = document.querySelector('.testimonials-slider-wrap');
    if (testContainer) {
      testContainer.addEventListener('mouseenter', () => clearInterval(testimonialTimer));
      testContainer.addEventListener('mouseleave', () => {
        clearInterval(testimonialTimer);
        testimonialTimer = setInterval(() => {
          let nextIndex = (currentTestimonial + 1) % testimonialCards.length;
          showTestimonial(nextIndex);
        }, 7000);
      });
    }

    showTestimonial(0);
  }

  // =========================================================================
  // 5. FAQ Accordion
  // =========================================================================
  const accordionTriggers = document.querySelectorAll('.accordion-trigger');
  accordionTriggers.forEach((trigger) => {
    trigger.addEventListener('click', function () {
      const parentItem = this.closest('.accordion-item');
      const isOpen = parentItem.classList.contains('open');

      // Optional: Close other open accordion items
      document.querySelectorAll('.accordion-item.open').forEach((openItem) => {
        if (openItem !== parentItem) {
          openItem.classList.remove('open');
        }
      });

      // Toggle current
      if (isOpen) {
        parentItem.classList.remove('open');
      } else {
        parentItem.classList.add('open');
      }
    });
  });

  // =========================================================================
  // 6. Animated Statistics Numbers on Scroll
  // =========================================================================
  const statNumbers = document.querySelectorAll('.stat-count');
  if ('IntersectionObserver' in window && statNumbers.length > 0) {
    const countObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target;
            const target = parseInt(el.getAttribute('data-target'), 10) || 0;
            const suffix = el.getAttribute('data-suffix') || '';
            const duration = 1800; // ms
            const stepTime = 30;
            const steps = duration / stepTime;
            const increment = target / steps;
            let current = 0;

            const timer = setInterval(() => {
              current += increment;
              if (current >= target) {
                el.textContent = target + suffix;
                clearInterval(timer);
              } else {
                el.textContent = Math.floor(current) + suffix;
              }
            }, stepTime);

            observer.unobserve(el);
          }
        });
      },
      { threshold: 0.5 }
    );

    statNumbers.forEach((el) => countObserver.observe(el));
  }

  // =========================================================================
  // 7. Portfolio Category Filters & Coming Soon Panel
  // =========================================================================
  const filterBtns = document.querySelectorAll('.filter-btn');
  const portfolioCards = document.querySelectorAll('.portfolio-item-card');
  const aiComingSoonPanel = document.getElementById('portfolio-coming-soon-panel');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', function () {
      filterBtns.forEach((b) => b.classList.remove('active'));
      this.classList.add('active');

      const filterValue = this.getAttribute('data-filter');

      if (aiComingSoonPanel) {
        aiComingSoonPanel.style.display = filterValue === 'ai-coming-soon' ? 'block' : 'none';
      }

      portfolioCards.forEach((card) => {
        const category = card.getAttribute('data-category');
        if (filterValue === 'all' || category === filterValue) {
          card.style.display = 'flex';
          card.style.opacity = '1';
          card.style.transform = 'translateY(0)';
        } else {
          card.style.opacity = '0';
          card.style.display = 'none';
        }
      });
    });
  });

  // =========================================================================
  // 8. Contact Form Handler (Live PHP Cloud Sync)
  // =========================================================================
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', async function (e) {
      e.preventDefault();
      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const alertBox = document.getElementById('form-alert-success');
      const nameEl = document.getElementById('full-name');
      const emailEl = document.getElementById('email');
      const phoneEl = document.getElementById('phone');
      const serviceEl = document.getElementById('service-select');
      const msgEl = document.getElementById('message');

      const origBtnHtml = submitBtn ? submitBtn.innerHTML : 'Send Message &rarr;';
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = 'Sending message...';
      }
      if (alertBox) {
        alertBox.style.display = 'none';
      }

      const payload = {
        source: 'CONTACT_FORM',
        name: nameEl ? nameEl.value.trim() : '',
        email: emailEl ? emailEl.value.trim() : '',
        phone: phoneEl ? phoneEl.value.trim() : '',
        service: serviceEl ? serviceEl.value : '',
        message: msgEl ? msgEl.value.trim() : ''
      };

      try {
        const res = await fetch('/api/sync.php?action=submit_lead', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
        const data = await res.json().catch(() => null);
        if (!res.ok || !data || !data.success) {
          throw new Error((data && data.error) || 'Failed to send message. Please check your details and try again.');
        }
        if (alertBox) {
          alertBox.className = 'alert-box alert-success';
          alertBox.style.background = '';
          alertBox.style.border = '';
          alertBox.style.color = '';
          alertBox.style.display = 'flex';
          alertBox.innerHTML = '&#10003; ' + (data.message || 'Thank you! Your message has been sent successfully. We will contact you within 24 hours.');
        }
        contactForm.reset();
      } catch (err) {
        if (alertBox) {
          alertBox.className = 'alert-box';
          alertBox.style.background = 'rgba(239, 68, 68, 0.15)';
          alertBox.style.border = '1px solid rgba(239, 68, 68, 0.5)';
          alertBox.style.color = '#fca5a5';
          alertBox.style.display = 'flex';
          alertBox.innerHTML = '&#9888; ' + ((err && err.message) || 'Network error while sending message. Please try again.');
        }
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = origBtnHtml;
        }
      }
    });
  }

  // =========================================================================
  // 9. Get a Quote Form Handler + Pricing CTA Auto-Population (Live PHP Sync)
  // =========================================================================
  const quoteForm = document.getElementById('quote-form');
  if (quoteForm) {
    // Auto-populate from URL params when navigated from pricing card or calculator
    try {
      const qParams = new URLSearchParams(window.location.search);
      const pService = qParams.get('service') || '';
      const pServiceName = qParams.get('serviceName') || '';
      const pPkg = qParams.get('package') || '';
      const pBilling = qParams.get('billing') || '';
      const pBudget = qParams.get('budget') || '';
      const pAddons = qParams.get('addons') || '';
      const pReqs = qParams.get('requirements') || '';
      const pSource = qParams.get('source') || '';

      if (pService) {
        const svcCb = quoteForm.querySelector('input[name="services"][value="' + pService + '"]');
        if (svcCb) svcCb.checked = true;
      }
      if (pPkg || pServiceName || pBudget || pReqs) {
        const setVal = (id, v) => { const el = document.getElementById(id); if (el) el.value = v; };
        setVal('quote-package', pPkg);
        setVal('quote-billing', pBilling);
        setVal('quote-est-budget', pBudget);
        setVal('quote-addons', pAddons);
        setVal('quote-source-page', pSource);

        const summaryBox = document.getElementById('ds-selected-plan-summary');
        const summaryTxt = document.getElementById('ds-selected-plan-text');
        if (summaryBox && summaryTxt) {
          summaryBox.style.display = 'block';
          const parts = [];
          if (pServiceName) parts.push('<strong>Service:</strong> ' + pServiceName.replace(/</g, '&lt;'));
          if (pPkg) parts.push('<strong>Package:</strong> ' + pPkg.replace(/</g, '&lt;'));
          if (pBudget) parts.push('<strong>Estimate:</strong> ' + pBudget.replace(/</g, '&lt;'));
          if (pBilling) parts.push('<strong>Billing:</strong> ' + pBilling.replace(/</g, '&lt;'));
          if (pAddons) parts.push('<strong>Add-Ons:</strong> ' + pAddons.replace(/</g, '&lt;'));
          summaryTxt.innerHTML = parts.join(' &bull; ');
        }

        const notesEl = document.getElementById('quote-notes');
        if (notesEl && !notesEl.value.trim()) {
          const lines = [];
          if (pServiceName) lines.push('Selected Service: ' + pServiceName);
          if (pPkg) lines.push('Selected Package: ' + pPkg);
          if (pBudget) lines.push('Estimated Budget: ' + pBudget);
          if (pBilling) lines.push('Billing Model: ' + pBilling);
          if (pAddons) lines.push('Selected Add-Ons: ' + pAddons);
          if (pSource) lines.push('Source Page: ' + pSource);
          if (pReqs) lines.push('Requirements / Calculator Selections:\n' + pReqs.replace(/\s*\|\s*/g, '\n'));
          notesEl.value = lines.join('\n');
        }
      }
    } catch (_) {}

    quoteForm.addEventListener('submit', async function (e) {
      e.preventDefault();
      const submitBtn = quoteForm.querySelector('button[type="submit"]');
      const alertBox = document.getElementById('quote-alert-success');
      const origBtnHtml = submitBtn ? submitBtn.innerHTML : 'Submit Quote Request &rarr;';
      const hpEl = document.getElementById('quote-hp');
      const consentEl = document.getElementById('quote-consent');

      if (hpEl && hpEl.value.trim() !== '') return;
      if (consentEl && !consentEl.checked) {
        if (alertBox) {
          alertBox.className = 'alert-box';
          alertBox.style.background = '#FEF2F2';
          alertBox.style.border = '1px solid #FCA5A5';
          alertBox.style.color = '#991B1B';
          alertBox.style.display = 'flex';
          alertBox.innerHTML = 'Please accept the Privacy Policy consent checkbox before submitting.';
        }
        return;
      }

      const selectedServices = Array.from(quoteForm.querySelectorAll('input[name="services"]:checked')).map((el) => el.value);
      const budgetEl = quoteForm.querySelector('input[name="budget"]:checked');
      const timelineEl = quoteForm.querySelector('input[name="timeline"]:checked');
      const nameEl = document.getElementById('quote-name');
      const emailEl = document.getElementById('quote-email');
      const phoneEl = document.getElementById('quote-phone');
      const companyEl = document.getElementById('quote-company');
      const notesEl = document.getElementById('quote-notes');
      const pkgEl = document.getElementById('quote-package');
      const billEl = document.getElementById('quote-billing');
      const estEl = document.getElementById('quote-est-budget');
      const addEl = document.getElementById('quote-addons');
      const srcEl = document.getElementById('quote-source-page');

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = 'Submitting quote request...';
      }
      if (alertBox) {
        alertBox.style.display = 'none';
      }

      const payload = {
        source: 'QUOTE_FORM',
        website_hp: hpEl ? hpEl.value : '',
        services: selectedServices,
        budget: budgetEl ? budgetEl.value : '',
        estimatedBudget: estEl && estEl.value ? estEl.value : (budgetEl ? budgetEl.value : ''),
        package: pkgEl ? pkgEl.value : '',
        billingModel: billEl ? billEl.value : '',
        addons: addEl ? addEl.value : '',
        sourcePage: srcEl ? srcEl.value : window.location.pathname,
        timeline: timelineEl ? timelineEl.value : '',
        name: nameEl ? nameEl.value.trim() : '',
        email: emailEl ? emailEl.value.trim() : '',
        phone: phoneEl ? phoneEl.value.trim() : '',
        company: companyEl ? companyEl.value.trim() : '',
        notes: notesEl ? notesEl.value.trim() : ''
      };

      try {
        const res = await fetch('/api/sync.php?action=submit_lead', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
        const data = await res.json().catch(() => null);
        if (!res.ok || !data || !data.success) {
          throw new Error((data && data.error) || 'Failed to send request to server. Please email info@digitalsnove.com or message us directly.');
        }
        if (typeof window.dsTrackPricingEvent === 'function') {
          window.dsTrackPricingEvent('generate_lead', {
            lead_source: 'QUOTE_FORM',
            package_name: payload.package || 'Custom Quote',
            billing_model: payload.billingModel || 'Project'
          });
        }
        if (alertBox) {
          alertBox.className = 'alert-box alert-success';
          alertBox.style.background = '';
          alertBox.style.border = '';
          alertBox.style.color = '';
          alertBox.style.display = 'flex';
          alertBox.innerHTML = '&#10003; ' + (data.message || 'Quote inquiry received! Our senior strategy team will review your requirements and provide a customized proposal shortly.');
        }
        quoteForm.reset();
      } catch (err) {
        if (alertBox) {
          alertBox.className = 'alert-box';
          alertBox.style.background = '#FEF2F2';
          alertBox.style.border = '1px solid #FCA5A5';
          alertBox.style.color = '#991B1B';
          alertBox.style.display = 'flex';
          alertBox.innerHTML = '&#9888; ' + ((err && err.message) || 'Backend unavailable or network error. Your inquiry was NOT submitted — please email info@digitalsnove.com.');
        }
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = origBtnHtml;
        }
      }
    });
  }

  // =========================================================================
  // 10. Smooth Scrolling for Anchor Links
  // =========================================================================
  document.querySelectorAll('a[href^="#"]:not([href="#"])').forEach((anchor) => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      const targetElem = document.querySelector(targetId);
      if (targetElem) {
        e.preventDefault();
        targetElem.scrollIntoView({ behavior: 'smooth', block: 'start' });
        closeMobileDrawer();
      }
    });
  });

});
