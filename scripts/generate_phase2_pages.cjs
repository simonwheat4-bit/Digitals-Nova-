/**
 * DigitalsNova Phase 2 Page Generator
 * Builds high-intent SEO service sub-pages, Industry/Trust/Support/Downloads/Changelog hubs,
 * and 4 deep editorial blog articles using verified header/footer templates + live SHA-256 hashes.
 */
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const ROOT = path.resolve(__dirname, '..');
const templatePath = path.join(ROOT, 'blog', 'core-web-vitals-canonical-indexing-checklist', 'index.html');
const tplHtml = fs.readFileSync(templatePath, 'utf8');

// Extract exact verified header (from <header class="site-header"> through </aside>) and footer (<footer class="site-footer"> to </html>)
const headerMatch = tplHtml.match(/(<header class="site-header">[\s\S]*?<\/aside>)/);
const footerMatch = tplHtml.match(/(<footer class="site-footer">[\s\S]*?<\/html>)/);
if (!headerMatch || !footerMatch) {
  throw new Error('Could not extract verified header/footer from template HTML.');
}
const HEADER_HTML = headerMatch[1];
const FOOTER_HTML = footerMatch[1];

function escHtml(s) {
  return String(s || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function buildShell({ canonicalPath, title, description, breadcrumbItems, eyebrow, h1Html, heroLead, bodyHtml, extraSchema = [] }) {
  const canonicalUrl = `https://digitalsnova.com${canonicalPath}`;
  const ldGraph = [
    {
      '@type': ['Organization', 'ProfessionalService', 'LocalBusiness'],
      '@id': 'https://digitalsnova.com/#organization',
      name: 'DigitalsNova',
      url: 'https://digitalsnova.com/',
      logo: { '@type': 'ImageObject', '@id': 'https://digitalsnova.com/#logo', url: 'https://digitalsnova.com/assets/logo.png' },
      image: 'https://digitalsnova.com/assets/logo.png',
      description: 'Full-stack SEO, Shopify development, AI automation, paid acquisition, and Cloud POS SaaS engineering firm headquartered in Karachi, Pakistan.',
      email: 'digitalsnovaofficial@gmail.com',
      telephone: '+923492116670',
      founder: { '@type': 'Person', '@id': 'https://digitalsnova.com/#founder', name: 'Ubaid ur Rehman', jobTitle: 'Founder & Senior SEO / Shopify Engineer' },
      address: { '@type': 'PostalAddress', addressLocality: 'Karachi', addressRegion: 'Sindh', addressCountry: 'PK' },
      areaServed: ['Pakistan', 'United Arab Emirates', 'United Kingdom', 'United States', 'Canada', 'Australia'],
      priceRange: '$$'
    },
    { '@type': 'WebSite', '@id': 'https://digitalsnova.com/#website', url: 'https://digitalsnova.com/', name: 'DigitalsNova', publisher: { '@id': 'https://digitalsnova.com/#organization' }, inLanguage: 'en' },
    { '@type': 'WebPage', '@id': `${canonicalUrl}#webpage`, url: canonicalUrl, name: title, description, isPartOf: { '@id': 'https://digitalsnova.com/#website' } },
    {
      '@type': 'BreadcrumbList',
      itemListElement: breadcrumbItems.map((b, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: b.name,
        item: b.item
      }))
    },
    ...extraSchema
  ];

  const bcHtml = breadcrumbItems
    .map((b, i) => (i === breadcrumbItems.length - 1 ? `<span style="color:#E2E8F0;">${escHtml(b.name)}</span>` : `<a href="${b.href}">${escHtml(b.name)}</a> <span>/</span> `))
    .join('');

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escHtml(title)}</title>
  <meta name="description" content="${escHtml(description)}">
  <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large">
  <link rel="canonical" href="${canonicalUrl}">
  <script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': ldGraph })}</script>
  <meta property="og:type" content="website">
  <meta property="og:title" content="${escHtml(title)}">
  <meta property="og:description" content="${escHtml(description)}">
  <meta property="og:url" content="${canonicalUrl}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${escHtml(title)}">
  <meta name="twitter:description" content="${escHtml(description)}">
  <link rel="icon" type="image/png" href="/assets/logo.png">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800;900&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="/style.css">
  <link rel="stylesheet" href="/css/style.css">
</head>
<body>
  <a href="#main-content" class="skip-to-content">Skip to main content</a>
  ${HEADER_HTML}
  <main id="main-content" tabindex="-1">
    <section class="page-hero">
      <div class="container">
        <nav class="breadcrumb" aria-label="Breadcrumb">${bcHtml}</nav>
        <span class="card-num-badge">${escHtml(eyebrow)}</span>
        <h1 class="page-hero-title">${h1Html}</h1>
        <p class="page-hero-desc">${heroLead}</p>
      </div>
    </section>
    ${bodyHtml}
    <section class="cta-banner-section">
      <div class="container">
        <div class="cta-banner-box" style="grid-template-columns:1fr;text-align:center;padding:44px 24px;">
          <div>
            <span class="eyebrow">READY TO EXECUTE?</span>
            <h2 style="font-size:30px;margin:10px 0;color:#0F172A;">Work Directly With DigitalsNova Engineering</h2>
            <p style="max-width:620px;margin:0 auto 22px;color:#475569;">Run a free technical SEO check in RankPulse AI or book a strategy call with our Karachi engineering desk serving PK, UAE, UK, USA, Canada &amp; Australia.</p>
            <div style="display:flex;justify-content:center;gap:12px;flex-wrap:wrap;">
              <a href="/contact/#book-call" class="btn-primary" style="padding:13px 28px;">Book a Strategy Call &rarr;</a>
              <a href="/tools/rankpulse-ai/" class="btn-secondary" style="padding:13px 24px;">Run Free SEO Audit</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  </main>
  ${FOOTER_HTML}
`;
}

function writePage(relDir, html) {
  const fullDir = path.join(ROOT, ...relDir.split('/').filter(Boolean));
  fs.mkdirSync(fullDir, { recursive: true });
  fs.writeFileSync(path.join(fullDir, 'index.html'), html, 'utf8');
  console.log('✓ Generated', `/${relDir.replace(/^\/|\/$/g, '')}/index.html`);
}

function computeFileChecksums() {
  const dlDir = path.join(ROOT, 'downloads');
  const files = fs.existsSync(dlDir) ? fs.readdirSync(dlDir).sort() : [];
  return files.map((name) => {
    const fp = path.join(dlDir, name);
    const buf = fs.readFileSync(fp);
    const hash = crypto.createHash('sha256').update(buf).digest('hex');
    const sizeKb = (buf.length / 1024).toFixed(2);
    return { name, href: `/downloads/${name}`, sha256: hash, sizeKb };
  });
}

const checksums = computeFileChecksums();

// 1. /services/seo/technical-seo/
writePage('services/seo/technical-seo', buildShell({
  canonicalPath: '/services/seo/technical-seo/',
  title: 'Technical SEO Architecture & Crawlability | DigitalsNova',
  description: 'Fix crawl budget waste, canonical conflicts, faceted navigation, single-hop 301 maps, schema JSON-LD, and Core Web Vitals across global sites.',
  breadcrumbItems: [
    { name: 'Home', href: '/', item: 'https://digitalsnova.com/' },
    { name: 'Services', href: '/services/', item: 'https://digitalsnova.com/services/' },
    { name: 'SEO & Growth', href: '/services/seo/', item: 'https://digitalsnova.com/services/seo/' },
    { name: 'Technical SEO', href: '/services/seo/technical-seo/', item: 'https://digitalsnova.com/services/seo/technical-seo/' }
  ],
  eyebrow: 'TECHNICAL SEO ENGINEERING',
  h1Html: 'Technical SEO Architecture, <span class="text-cyan">Crawlability &amp; Indexation</span>',
  heroLead: 'Built for complex Shopify, WordPress, and multi-region SaaS websites in Pakistan, UAE, UK, USA, Canada, and Australia. No generic automated PDF dumps—real codebase fixes.',
  bodyHtml: `
  <section class="ds-slate-section" style="padding:72px 0;">
    <div class="container" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:24px;">
      <div class="service-card" style="padding:28px;background:#FFFFFF;border:1px solid #E2E8F0;border-radius:16px;">
        <h2 style="font-size:20px;margin-bottom:10px;">Crawl Budget &amp; Faceted Hygiene</h2>
        <p style="color:#475569;font-size:14px;line-height:1.7;">Eliminate infinite filter parameter combinations (<code>?sort_by=</code>, <code>?filter.v.</code>, internal search URLs) using canonical tags, robots directives, and clean XML sitemap segmentation.</p>
      </div>
      <div class="service-card" style="padding:28px;background:#FFFFFF;border:1px solid #E2E8F0;border-radius:16px;">
        <h2 style="font-size:20px;margin-bottom:10px;">Single-Hop 301 &amp; Domain Migrations</h2>
        <p style="color:#475569;font-size:14px;line-height:1.7;">Every legacy URL mapped 1-to-1 to its exact replacement before DNS cutover—eliminating redirect loops, chains, and broken backlinks across Shopify or Apache/Cloudflare.</p>
      </div>
      <div class="service-card" style="padding:28px;background:#FFFFFF;border:1px solid #E2E8F0;border-radius:16px;">
        <h2 style="font-size:20px;margin-bottom:10px;">Core Web Vitals &amp; Structured Data</h2>
        <p style="color:#475569;font-size:14px;line-height:1.7;">Code-level LCP preloads, INP main-thread trimming, CLS dimension locks, and verified Organization, Product, LocalBusiness, and FAQPage JSON-LD aligned with Google Search Central.</p>
      </div>
    </div>
    <div class="container" style="margin-top:32px;background:#FFFFFF;border:1px solid #E2E8F0;border-radius:16px;padding:28px;">
      <h2 style="font-size:22px;margin-bottom:12px;">Inspect Your Site First</h2>
      <p style="color:#475569;font-size:14px;line-height:1.7;margin-bottom:14px;">Test your canonicals, robots rules, schema types, and page speed transparently with our <a href="/tools/rankpulse-ai/" style="color:#4F46E5;font-weight:700;">RankPulse AI Free SEO Auditor</a>, or review our <a href="/blog/core-web-vitals-canonical-indexing-checklist/" style="color:#4F46E5;font-weight:700;">Core Web Vitals &amp; Indexing Checklist</a>.</p>
    </div>
  </section>`
}));

// 2. /services/seo/shopify-seo/
writePage('services/seo/shopify-seo', buildShell({
  canonicalPath: '/services/seo/shopify-seo/',
  title: 'Shopify SEO Engineering & Duplicate URL Fixes | DigitalsNova',
  description: 'Fix Shopify collection product duplicate URLs, faceted tag bloat, Product/Offer JSON-LD, Merchant Center feeds, and Shopify Markets hreflang cleanly.',
  breadcrumbItems: [
    { name: 'Home', href: '/', item: 'https://digitalsnova.com/' },
    { name: 'Services', href: '/services/', item: 'https://digitalsnova.com/services/' },
    { name: 'SEO & Growth', href: '/services/seo/', item: 'https://digitalsnova.com/services/seo/' },
    { name: 'Shopify SEO', href: '/services/seo/shopify-seo/', item: 'https://digitalsnova.com/services/seo/shopify-seo/' }
  ],
  eyebrow: 'SHOPIFY SEO SPECIALIZATION',
  h1Html: 'Shopify SEO Engineering for <span class="text-cyan">Collection &amp; Market Scale</span>',
  heroLead: 'Shopify stores out-of-the-box generate duplicate /collections/*/products/* URLs, /tagged/ crawl bloat, and incomplete schema. We fix them directly in your Liquid templates.',
  bodyHtml: `
  <section class="ds-slate-section" style="padding:72px 0;">
    <div class="container" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:24px;">
      <div class="service-card" style="padding:28px;background:#FFFFFF;border:1px solid #E2E8F0;border-radius:16px;">
        <h2 style="font-size:20px;margin-bottom:10px;">1. Eliminate <code>| within: collection</code></h2>
        <p style="color:#475569;font-size:14px;line-height:1.7;">We update Liquid card snippets so every internal link points directly to the canonical <code>/products/handle</code> URL, preserving equity and stopping split crawl signals.</p>
      </div>
      <div class="service-card" style="padding:28px;background:#FFFFFF;border:1px solid #E2E8F0;border-radius:16px;">
        <h2 style="font-size:20px;margin-bottom:10px;">2. Rich Product &amp; Offer Schema</h2>
        <p style="color:#475569;font-size:14px;line-height:1.7;">Verified GTIN/SKU, variant pricing, availability, shipping, and merchant return policies aligned cleanly with Google Merchant Center and Organic Shopping listings.</p>
      </div>
      <div class="service-card" style="padding:28px;background:#FFFFFF;border:1px solid #E2E8F0;border-radius:16px;">
        <h2 style="font-size:20px;margin-bottom:10px;">3. Multi-Region Shopify Markets</h2>
        <p style="color:#475569;font-size:14px;line-height:1.7;">Clean subfolder <code>hreflang</code> mapping across Pakistan, UAE (<code>en-ae</code>/<code>ar-ae</code>), UK, US, Canada, and Australia without cannibalizing SERP territories.</p>
      </div>
    </div>
    <div class="container" style="margin-top:28px;background:#FFFFFF;border:1px solid #E2E8F0;border-radius:16px;padding:28px;">
      <h2 style="font-size:20px;margin-bottom:8px;">Related Engineering Proof &amp; Playbooks</h2>
      <p style="color:#475569;font-size:14px;">See how we migrated <a href="/case-studies/" style="color:#4F46E5;font-weight:700;">Al Tahir Clinics &amp; Phlox Official</a> cleanly, or read <a href="/blog/fixing-shopify-duplicate-product-urls/" style="color:#4F46E5;font-weight:700;">How to Fix Shopify Duplicate Product URLs</a>.</p>
    </div>
  </section>`
}));

// 3. /services/ecommerce/shopify-development/
writePage('services/ecommerce/shopify-development', buildShell({
  canonicalPath: '/services/ecommerce/shopify-development/',
  title: 'Custom Shopify OS 2.0 Development & CRO | DigitalsNova',
  description: 'High-speed Shopify OS 2.0 Liquid builds, custom sections, slide-out cart drawers, metafield architecture, and lightweight app replacement.',
  breadcrumbItems: [
    { name: 'Home', href: '/', item: 'https://digitalsnova.com/' },
    { name: 'Services', href: '/services/', item: 'https://digitalsnova.com/services/' },
    { name: 'E-Commerce', href: '/services/ecommerce/', item: 'https://digitalsnova.com/services/ecommerce/' },
    { name: 'Shopify Development', href: '/services/ecommerce/shopify-development/', item: 'https://digitalsnova.com/services/ecommerce/shopify-development/' }
  ],
  eyebrow: 'SHOPIFY OS 2.0 ENGINEERING',
  h1Html: 'Custom Shopify OS 2.0 <span class="text-cyan">Development &amp; Speed</span>',
  heroLead: 'Replace bloated 25-app store setups with clean Liquid sections, native metafields, fast collection filtering, and high-converting mobile cart drawers.',
  bodyHtml: `
  <section class="ds-slate-section" style="padding:72px 0;">
    <div class="container" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:24px;">
      <div class="service-card" style="padding:28px;background:#FFFFFF;border:1px solid #E2E8F0;border-radius:16px;">
        <h2 style="font-size:20px;margin-bottom:10px;">Clean Liquid OS 2.0 Architecture</h2>
        <p style="color:#475569;font-size:14px;line-height:1.7;">Modular merchant-editable sections built for fast Largest Contentful Paint and zero layout shift across mobile product grids.</p>
      </div>
      <div class="service-card" style="padding:28px;background:#FFFFFF;border:1px solid #E2E8F0;border-radius:16px;">
        <h2 style="font-size:20px;margin-bottom:10px;">App Bloat Removal</h2>
        <p style="color:#475569;font-size:14px;line-height:1.7;">Replace heavy third-party announcement bars, bundles, sticky ATC, and trust badges with lightweight native Liquid + deferred vanilla JS—cutting recurring app fees.</p>
      </div>
      <div class="service-card" style="padding:28px;background:#FFFFFF;border:1px solid #E2E8F0;border-radius:16px;">
        <h2 style="font-size:20px;margin-bottom:10px;">AI Sales Rep Integration</h2>
        <p style="color:#475569;font-size:14px;line-height:1.7;">Pair your catalog with <a href="/nova-ai/" style="color:#4F46E5;font-weight:700;">NOVA AI for Business</a> so shoppers get grounded answers on sizing, delivery, and stock availability 24/7.</p>
      </div>
    </div>
  </section>`
}));

// 4. /services/ecommerce/shopify-migration/
writePage('services/ecommerce/shopify-migration', buildShell({
  canonicalPath: '/services/ecommerce/shopify-migration/',
  title: 'WordPress & WooCommerce to Shopify Migration | DigitalsNova',
  description: 'Zero-traffic-loss WooCommerce, Magento, and custom PHP migrations to Shopify with 1-to-1 301 redirect mapping, SKU parity, and Google Search Console QA.',
  breadcrumbItems: [
    { name: 'Home', href: '/', item: 'https://digitalsnova.com/' },
    { name: 'Services', href: '/services/', item: 'https://digitalsnova.com/services/' },
    { name: 'E-Commerce', href: '/services/ecommerce/', item: 'https://digitalsnova.com/services/ecommerce/' },
    { name: 'Shopify Migration', href: '/services/ecommerce/shopify-migration/', item: 'https://digitalsnova.com/services/ecommerce/shopify-migration/' }
  ],
  eyebrow: 'ZERO-TRAFFIC-LOSS MIGRATIONS',
  h1Html: 'WordPress &amp; WooCommerce to <span class="text-cyan">Shopify Migration</span>',
  heroLead: 'Moving platforms does not require losing years of Google rankings. We preserve organic visibility through full URL parity, 301 mapping, metadata transfer, and Search Console verification.',
  bodyHtml: `
  <section class="ds-slate-section" style="padding:72px 0;">
    <div class="container" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:24px;">
      <div class="service-card" style="padding:28px;background:#FFFFFF;border:1px solid #E2E8F0;border-radius:16px;">
        <h2 style="font-size:20px;margin-bottom:10px;">Phase 1: Full Crawl &amp; URL Matrix</h2>
        <p style="color:#475569;font-size:14px;line-height:1.7;">Export all indexed URLs, top-linked pages, blog posts, and product slugs before migration so zero high-value landing pages drop to 404.</p>
      </div>
      <div class="service-card" style="padding:28px;background:#FFFFFF;border:1px solid #E2E8F0;border-radius:16px;">
        <h2 style="font-size:20px;margin-bottom:10px;">Phase 2: Catalog &amp; 301 Import</h2>
        <p style="color:#475569;font-size:14px;line-height:1.7;">Migrate SKUs, variant images, customer records, meta titles, and verified single-hop Shopify 301 URL redirects matching WooCommerce paths cleanly.</p>
      </div>
      <div class="service-card" style="padding:28px;background:#FFFFFF;border:1px solid #E2E8F0;border-radius:16px;">
        <h2 style="font-size:20px;margin-bottom:10px;">Phase 3: Cutover &amp; Search Console QA</h2>
        <p style="color:#475569;font-size:14px;line-height:1.7;">Live sitemap submission, 404/redirect-chain monitoring, and GA4 conversion verification. Follow our full <a href="/blog/wordpress-to-shopify-migration-seo-checklist/" style="color:#4F46E5;font-weight:700;">Migration SEO Checklist</a>.</p>
      </div>
    </div>
  </section>`
}));

// 5. /industries/
writePage('industries', buildShell({
  canonicalPath: '/industries/',
  title: 'Industries We Serve | Healthcare, Pharmacy, F&B & Retail | DigitalsNova',
  description: 'Dedicated Cloud POS, OPD Clinic HMS, Technical SEO, and Shopify engineering workflows tailored for Clinics, Pharmacies, Restaurants, Superstores, and D2C Brands.',
  breadcrumbItems: [
    { name: 'Home', href: '/', item: 'https://digitalsnova.com/' },
    { name: 'Industries', href: '/industries/', item: 'https://digitalsnova.com/industries/' }
  ],
  eyebrow: 'SECTOR-SPECIFIC ENGINEERING',
  h1Html: 'Industries Powered by <span class="text-cyan">DigitalsNova</span>',
  heroLead: 'Every vertical combines sector-built software with measurable search and conversion infrastructure.',
  bodyHtml: `
  <section class="ds-slate-section" style="padding:72px 0;">
    <div class="container" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(290px,1fr));gap:24px;">
      <div class="service-card" style="padding:28px;background:#FFFFFF;border:1px solid #E2E8F0;border-radius:16px;">
        <h2 style="font-size:20px;margin-bottom:10px;">Clinics &amp; Outpatient Medical Centers</h2>
        <p style="color:#475569;font-size:14px;line-height:1.7;margin-bottom:14px;">OPD queue tokens, doctor consultation commission splits, digital patient history, and E-E-A-T compliant medical SEO content.</p>
        <a href="/products/clinic-management/" style="color:#4F46E5;font-weight:700;font-size:13px;">Explore Clinic HMS &rarr;</a>
      </div>
      <div class="service-card" style="padding:28px;background:#FFFFFF;border:1px solid #E2E8F0;border-radius:16px;">
        <h2 style="font-size:20px;margin-bottom:10px;">Pharmacies &amp; Medical Stores</h2>
        <p style="color:#475569;font-size:14px;line-height:1.7;margin-bottom:14px;">90/30/7-day FEFO batch-expiry blocks, salt/generic ingredient lookup, box/strip/loose tablet math, and distributor payables.</p>
        <a href="/products/pharmacy-pos/" style="color:#4F46E5;font-weight:700;font-size:13px;">Explore Pharmacy POS &rarr;</a>
      </div>
      <div class="service-card" style="padding:28px;background:#FFFFFF;border:1px solid #E2E8F0;border-radius:16px;">
        <h2 style="font-size:20px;margin-bottom:10px;">Restaurants, Cafes &amp; Cloud Kitchens</h2>
        <p style="color:#475569;font-size:14px;line-height:1.7;margin-bottom:14px;">Sub-second KOT/BOT printing, floor-map table tracking, split checks, recipe stock deduction, and Local SEO visibility.</p>
        <a href="/products/restaurant-pos/" style="color:#4F46E5;font-weight:700;font-size:13px;">Explore Restaurant POS &rarr;</a>
      </div>
      <div class="service-card" style="padding:28px;background:#FFFFFF;border:1px solid #E2E8F0;border-radius:16px;">
        <h2 style="font-size:20px;margin-bottom:10px;">Retail Marts, Superstores &amp; D2C E-Commerce</h2>
        <p style="color:#475569;font-size:14px;line-height:1.7;margin-bottom:14px;">High-speed barcode billing, F6 Hold Bill queues, Z-Report cash control, plus Shopify OS 2.0 storefronts &amp; Google Shopping SEO.</p>
        <a href="/products/cloud-pos/" style="color:#4F46E5;font-weight:700;font-size:13px;">Explore Retail POS &rarr;</a>
      </div>
    </div>
  </section>`
}));

// 6. /products/security/
writePage('products/security', buildShell({
  canonicalPath: '/products/security/',
  title: 'Platform Security, Tenant Isolation & Encryption | DigitalsNova',
  description: 'How DigitalsNova protects Cloud POS, Clinic HMS, RankPulse AI, and NOVA AI workspaces using HMAC-SHA256 tokens, tenant isolation, and SSRF controls.',
  breadcrumbItems: [
    { name: 'Home', href: '/', item: 'https://digitalsnova.com/' },
    { name: 'POS Suites', href: '/products/', item: 'https://digitalsnova.com/products/' },
    { name: 'Security Architecture', href: '/products/security/', item: 'https://digitalsnova.com/products/security/' }
  ],
  eyebrow: 'SECURITY & TENANT ISOLATION',
  h1Html: 'Platform Security &amp; <span class="text-cyan">Tenant Isolation</span>',
  heroLead: 'Transparent documentation of the authentication, isolation, and network controls protecting DigitalsNova SaaS workspaces—without fabricated third-party compliance badges.',
  bodyHtml: `
  <section class="ds-slate-section" style="padding:72px 0;">
    <div class="container" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:24px;">
      <div class="service-card" style="padding:28px;background:#FFFFFF;border:1px solid #E2E8F0;border-radius:16px;">
        <h2 style="font-size:20px;margin-bottom:10px;">Signed Session &amp; Role Enforcement</h2>
        <p style="color:#475569;font-size:14px;line-height:1.7;">API requests enforce signed HMAC-SHA256 session tokens bound to tenant subdomain, role (Super Admin, Business Admin, Staff/Cashier), and expiry.</p>
      </div>
      <div class="service-card" style="padding:28px;background:#FFFFFF;border:1px solid #E2E8F0;border-radius:16px;">
        <h2 style="font-size:20px;margin-bottom:10px;">Strict Cross-Tenant Data Boundaries</h2>
        <p style="color:#475569;font-size:14px;line-height:1.7;">Every store workspace, clinical outpatient record, and NOVA AI vector index is strictly scoped to its authenticated organization identifier.</p>
      </div>
      <div class="service-card" style="padding:28px;background:#FFFFFF;border:1px solid #E2E8F0;border-radius:16px;">
        <h2 style="font-size:20px;margin-bottom:10px;">SSRF &amp; Environment Secret Hygiene</h2>
        <p style="color:#475569;font-size:14px;line-height:1.7;">Web crawlers in RankPulse AI and NOVA AI validate public DNS/IP resolution to block private RFC1918/loopback targets, while SMTP &amp; API credentials remain strictly server-side in <code>.env</code>.</p>
      </div>
    </div>
    <div class="container" style="margin-top:28px;background:#FFF7ED;border:1px solid #FDBA74;border-radius:14px;padding:22px;">
      <h2 style="font-size:17px;color:#9A3412;margin-bottom:6px;">Honest Scope Disclosure</h2>
      <p style="color:#7C2D12;font-size:13.5px;line-height:1.65;">DigitalsNova Cloud POS &amp; Outpatient Clinic HMS are engineered for operational store/OPD workflow efficiency and currently do not claim formal HIPAA, SOC 2 Type II, or DRAP third-party audit certifications. Automated real-money billing remains intentionally disabled until verified merchant gateways are configured.</p>
    </div>
  </section>`
}));

// 7. /products/downloads/
const checksumRows = checksums.map(c => `
  <tr style="border-bottom:1px solid #E2E8F0;">
    <td style="padding:12px 10px;font-weight:700;color:#0F172A;"><code>${escHtml(c.name)}</code></td>
    <td style="padding:12px 10px;color:#475569;">${escHtml(c.sizeKb)} KB</td>
    <td style="padding:12px 10px;font-family:monospace;font-size:11.5px;word-break:break-all;color:#334155;">${escHtml(c.sha256)}</td>
    <td style="padding:12px 10px;"><a href="${escHtml(c.href)}" download style="color:#4F46E5;font-weight:700;text-decoration:none;">Download &rarr;</a></td>
  </tr>`).join('');

writePage('products/downloads', buildShell({
  canonicalPath: '/products/downloads/',
  title: 'Downloads, Windows Launchers & SHA-256 Checksums | DigitalsNova',
  description: 'Verified DigitalsNova desktop launchers and NOVA AI WordPress plugin ZIP packages with live SHA-256 cryptographic checksums.',
  breadcrumbItems: [
    { name: 'Home', href: '/', item: 'https://digitalsnova.com/' },
    { name: 'POS Suites', href: '/products/', item: 'https://digitalsnova.com/products/' },
    { name: 'Downloads & Checksums', href: '/products/downloads/', item: 'https://digitalsnova.com/products/downloads/' }
  ],
  eyebrow: 'VERIFIED INSTALLERS & CHECKSUMS',
  h1Html: 'Desktop Launchers &amp; <span class="text-cyan">SHA-256 Verification</span>',
  heroLead: 'Every installer and plugin archive below includes its live SHA-256 checksum generated directly from the distribution artifact so your IT desk can verify file integrity.',
  bodyHtml: `
  <section class="ds-slate-section" style="padding:72px 0;">
    <div class="container">
      <div style="background:#FFFFFF;border:1px solid #E2E8F0;border-radius:16px;padding:24px;overflow-x:auto;">
        <h2 style="font-size:20px;margin-bottom:14px;">Official Release Packages</h2>
        <table style="width:100%;border-collapse:collapse;text-align:left;font-size:13px;">
          <thead>
            <tr style="border-bottom:2px solid #E2E8F0;color:#475569;text-transform:uppercase;font-size:11px;">
              <th style="padding:10px;">Package Name</th>
              <th style="padding:10px;">Size</th>
              <th style="padding:10px;">SHA-256 Checksum</th>
              <th style="padding:10px;">Action</th>
            </tr>
          </thead>
          <tbody>${checksumRows || '<tr><td colspan="4" style="padding:16px;">No downloadable files found.</td></tr>'}</tbody>
        </table>
      </div>
      <p style="margin-top:16px;font-size:13px;color:#475569;">Verify on Windows PowerShell via: <code>Get-FileHash .\\DigitalsNova-Retail-POS-Windows-Setup.bat -Algorithm SHA256</code></p>
    </div>
  </section>`
}));

// 8. /support/
writePage('support', buildShell({
  canonicalPath: '/support/',
  title: 'Support Center, Onboarding & Keyboard Shortcuts | DigitalsNova',
  description: 'Get setup help for Cloud POS, Clinic HMS, NOVA AI, and RankPulse AI. Includes verified POS keyboard shortcuts (F2 Print, F4 New Patient, F6 Hold Bill) and direct support.',
  breadcrumbItems: [
    { name: 'Home', href: '/', item: 'https://digitalsnova.com/' },
    { name: 'Support Center', href: '/support/', item: 'https://digitalsnova.com/support/' }
  ],
  eyebrow: 'TECHNICAL SUPPORT DESK',
  h1Html: 'DigitalsNova Support, Onboarding &amp; <span class="text-cyan">Shortcuts</span>',
  heroLead: 'Practical guides for your reception, cashier, pharmacy, and marketing operators—plus direct Karachi/UAE engineering desk contacts.',
  bodyHtml: `
  <section class="ds-slate-section" style="padding:72px 0;">
    <div class="container" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:24px;">
      <div class="service-card" style="padding:28px;background:#FFFFFF;border:1px solid #E2E8F0;border-radius:16px;">
        <h2 style="font-size:20px;margin-bottom:12px;">Verified POS &amp; OPD Keyboard Shortcuts</h2>
        <ul style="padding-left:18px;color:#475569;font-size:14px;line-height:1.9;">
          <li><strong>F2</strong> &mdash; Save &amp; Print Current Invoice / Token Receipt</li>
          <li><strong>F4</strong> &mdash; Quick Register New Patient (Clinic OPD Desk)</li>
          <li><strong>F6</strong> &mdash; Hold Active Bill to Parked Queue</li>
          <li><strong>Barcode Scanner (HID)</strong> &mdash; Auto-adds SKU &amp; validates pharmacy batch expiry</li>
        </ul>
      </div>
      <div class="service-card" style="padding:28px;background:#FFFFFF;border:1px solid #E2E8F0;border-radius:16px;">
        <h2 style="font-size:20px;margin-bottom:12px;">14-Day Free Trial &amp; Billing Policy</h2>
        <p style="color:#475569;font-size:14px;line-height:1.7;margin-bottom:12px;">New POS/HMS tenants start with a 14-day free evaluation period. Automated online card payments are intentionally disabled; renewals and upgrades are approved cleanly via bank invoice by the Platform Owner.</p>
        <a href="/products/downloads/" style="color:#4F46E5;font-weight:700;font-size:13px;">Desktop Launchers &amp; Checksums &rarr;</a>
      </div>
      <div class="service-card" style="padding:28px;background:#FFFFFF;border:1px solid #E2E8F0;border-radius:16px;">
        <h2 style="font-size:20px;margin-bottom:12px;">Direct Escalation Channels</h2>
        <p style="color:#475569;font-size:14px;line-height:1.7;">Email: <a href="mailto:digitalsnovaofficial@gmail.com" style="color:#4F46E5;font-weight:700;">digitalsnovaofficial@gmail.com</a><br>Phone / Desk: <a href="tel:+923492116670" style="color:#4F46E5;font-weight:700;">+92 349 2116670</a> (03492116670)<br>Hours: Mon &ndash; Sat, 10:00 AM &ndash; 8:00 PM PKT</p>
      </div>
    </div>
  </section>`
}));

// 9. /changelog/
writePage('changelog', buildShell({
  canonicalPath: '/changelog/',
  title: 'Product Changelog & Engineering Release Notes | DigitalsNova',
  description: 'Release history for DigitalsNova Platform, RankPulse AI V5, NOVA AI for Business, and Cloud POS / Clinic HMS security & feature upgrades.',
  breadcrumbItems: [
    { name: 'Home', href: '/', item: 'https://digitalsnova.com/' },
    { name: 'Changelog', href: '/changelog/', item: 'https://digitalsnova.com/changelog/' }
  ],
  eyebrow: 'RELEASE HISTORY',
  h1Html: 'Product <span class="text-cyan">Changelog</span>',
  heroLead: 'Verified updates across DigitalsNova Cloud POS, Clinic HMS, RankPulse AI, and NOVA AI for Business.',
  bodyHtml: `
  <section class="ds-slate-section" style="padding:72px 0;">
    <div class="container" style="display:grid;gap:20px;max-width:920px;">
      <article style="background:#FFFFFF;border:1px solid #E2E8F0;border-radius:16px;padding:28px;">
        <div style="font-size:12px;font-weight:700;color:#4F46E5;margin-bottom:6px;">December 2026 &bull; Platform &amp; Security Release 2.0</div>
        <h2 style="font-size:20px;margin-bottom:10px;">Hardened Multi-Tenant Auth, SMTP Queue Monitoring &amp; 14-Day Trial</h2>
        <ul style="padding-left:18px;color:#475569;font-size:14px;line-height:1.8;">
          <li>Enforced cryptographic tenant ownership and role-based checks on POS/HMS workspace actions and offline sync.</li>
          <li>Server-side <code>.env</code> SMTP delivery pipeline with Super Admin Leads &amp; Email Retry visibility.</li>
          <li>Unified POS shortcut documentation (<code>F6</code> Hold Bill, <code>F4</code> New Patient, <code>F2</code> Save &amp; Print).</li>
          <li>RankPulse AI rule-level re-audit diff verification, issue dismissal persistence, and HTML fixture regression suite.</li>
        </ul>
      </article>
      <article style="background:#FFFFFF;border:1px solid #E2E8F0;border-radius:16px;padding:28px;">
        <div style="font-size:12px;font-weight:700;color:#4F46E5;margin-bottom:6px;">December 2026 &bull; Site Architecture &amp; RankPulse V4</div>
        <h2 style="font-size:20px;margin-bottom:10px;">Single-Click Audit Orchestration &amp; NOVA AI Shopify Widget Fixes</h2>
        <ul style="padding-left:18px;color:#475569;font-size:14px;line-height:1.8;">
          <li>Introduced 6-pillar agency architecture + dedicated standalone SaaS hubs for RankPulse AI, NOVA AI, and 4 Cloud POS Suites.</li>
          <li>Solved Shopify <code>.myshopify.com</code> domain alias matching and transparent 3D NOVA robot launcher rendering.</li>
        </ul>
      </article>
    </div>
  </section>`
}));

// 10-13. Four deep editorial blog posts
const newArticles = [
  {
    slug: 'wordpress-to-shopify-migration-seo-checklist',
    title: 'WordPress & WooCommerce to Shopify Migration SEO Checklist | DigitalsNova',
    h1: 'WordPress &amp; WooCommerce to Shopify Migration <span class="text-cyan">SEO Checklist</span>',
    desc: 'Preserve rankings when moving from WooCommerce or WordPress to Shopify: pre-cutover crawl exports, single-hop 301 maps, schema swaps, and Search Console checks.',
    category: 'E-Commerce Migration',
    readTime: '8 min read',
    sections: [
      ['1. Freeze & Benchmark Your Current URL Inventory', 'Before touching DNS, run a full crawl of your existing WordPress/WooCommerce site plus export top organic landing pages from Google Search Console. Note every <code>/product/</code>, <code>/product-category/</code>, <code>/blog/</code>, and custom landing URL receiving impressions or external backlinks.'],
      ['2. Build a 1-to-1 Single-Hop 301 Redirect Map', 'Shopify enforces <code>/products/</code>, <code>/collections/</code>, and <code>/pages/</code> path prefixes. Map every old WooCommerce permalink directly to its final Shopify canonical destination—never point category pages blindly to the homepage, and eliminate multi-hop chains.'],
      ['3. Migrate Meta Titles, Descriptions, Alt Text & Structured Data', 'Preserve high-performing meta titles and H1 headings verbatim during the first 30 days post-launch so Google can reconcile page identity quickly before iterative CRO updates. Swap WooCommerce Product schema for clean OS 2.0 JSON-LD with verified GTIN/SKU fields.'],
      ['4. Cutover Day & 14-Day Search Console Monitoring', 'Remove storefront password protection cleanly, submit the new Shopify `/sitemap.xml` inside Google Search Console, and monitor 404 logs daily for missed pagination or legacy media URLs. Need hands-on help? Explore our <a href="/services/ecommerce/shopify-migration/" style="color:#4F46E5;font-weight:700;">Shopify Migration Service</a>.']
    ]
  },
  {
    slug: 'fixing-shopify-duplicate-product-urls',
    title: 'How to Fix Shopify Duplicate Product URLs | DigitalsNova',
    h1: 'How to Fix Shopify <span class="text-cyan">Duplicate Product URLs</span> in Collection Grids',
    desc: 'Stop wasting crawl budget on /collections/*/products/* URLs in Shopify OS 2.0 themes by auditing Liquid within filters, canonical tags, and internal links.',
    category: 'Shopify SEO',
    readTime: '6 min read',
    sections: [
      ['Why Shopify Creates Collection-Scoped Product URLs', 'Many themes use <code>{{ product.url | within: collection }}</code> inside collection grid cards. That renders links like <code>/collections/skincare/products/vitamin-c-serum</code> alongside <code>/collections/best-sellers/products/vitamin-c-serum</code>, diluting internal link equity across dozens of paths even though canonical tags point to <code>/products/vitamin-c-serum</code>.'],
      ['How to Patch Your OS 2.0 Liquid Card Snippets', 'Inspect <code>snippets/card-product.liquid</code> or <code>product-grid-item.liquid</code> in your Shopify theme editor and replace <code>product.url | within: collection</code> with <code>product.url</code>. Also audit wishlist drawers, upsells, and predictive search templates for the same pattern.'],
      ['Verify Clean Canonical Internal Links After Publishing', 'Crawl your updated collection pages using <a href="/tools/rankpulse-ai/" style="color:#4F46E5;font-weight:700;">RankPulse AI</a> or Screaming Frog to confirm 100% of product links point directly to <code>/products/&lt;handle&gt;</code>. Pair this with clean collection pagination and see our <a href="/services/seo/shopify-seo/" style="color:#4F46E5;font-weight:700;">Shopify SEO Service</a>.']
    ]
  },
  {
    slug: 'seo-vs-aeo-vs-geo-practical-differences',
    title: 'SEO vs. AEO vs. GEO: Practical Differences in Code & Content | DigitalsNova',
    h1: 'SEO vs. AEO vs. GEO: <span class="text-cyan">What Actually Changes</span> in Code &amp; Content',
    desc: 'Separate real technical SEO, Answer Engine Optimization (AEO), and Generative Engine Optimization (GEO) tactics from buzzwords—grounded in Google Search Essentials.',
    category: 'AEO & GEO Search',
    readTime: '7 min read',
    sections: [
      ['Traditional Search (SEO) Remains the Foundation', 'None of the newer acronyms work if Googlebot cannot crawl, render, or trust your pages. Clean canonicals, fast LCP/INP, accurate internal linking, and people-first helpful content remain prerequisite infrastructure.'],
      ['Answer Engine Optimization (AEO): Concise Direct Answers', 'AEO focuses on structuring explicit question-and-answer blocks: clear H2 question headings followed immediately by a 40–60 word factual definition or comparison table, supported by valid FAQPage or Product JSON-LD where eligible.'],
      ['Generative Engine Optimization (GEO): Grounded Evidence & Citations', 'LLM-powered answer engines reward primary-source clarity: verifiable dates, explicit entity relationships (Organization, Author, Location, Service Scope), original benchmarks, and zero unsubstantiated superlatives. Inspect your own readiness on <a href="/tools/rankpulse-ai/" style="color:#4F46E5;font-weight:700;">RankPulse AI</a>.']
    ]
  },
  {
    slug: 'batch-expiry-fefo-inventory-management-pharmacies',
    title: 'Batch Expiry & FEFO Inventory Management for Pharmacies | DigitalsNova',
    h1: 'Batch Expiry &amp; <span class="text-cyan">FEFO Inventory Control</span> for Multi-Branch Pharmacies',
    desc: 'How community and hospital pharmacies stop dead-stock losses with 90/30/7-day FEFO expiry tracking, box-to-strip math, and server-side checkout blocks.',
    category: 'Pharmacy Operations',
    readTime: '6 min read',
    sections: [
      ['Why Weighted-Average Stock Fails Retail Pharmacies', 'Tracking paracetamol or insulin only as an aggregate unit count hides expired shelf batches behind newer supplier deliveries. Every GRN (Goods Received Note) must capture Lot/Batch Number, Expiry Date, Purchase Rate, and Strip/Box conversion ratio.'],
      ['Implementing FEFO (First-Expired, First-Out) & 90/30/7 Alerts', 'Separate near-expiry inventory into 90-day supplier-return buckets, 30-day priority dispensing queues, and hard server-side checkout blocks once any batch crosses today\'s expiry date—never relying only on cashier visual checks.'],
      ['Reconciling Box, Strip & Loose-Tablet Fractions', 'When a customer buys 4 tablets out of a 10-tablet strip inside a 10-strip box, ledger math must deduct exact base units (<code>0.4</code> strips / <code>4</code> tablets) so end-of-month shrinkage reconciles accurately. Explore <a href="/products/pharmacy-pos/" style="color:#4F46E5;font-weight:700;">DigitalsNova Pharmacy POS</a>.']
    ]
  }
];

newArticles.forEach((art) => {
  const secHtml = art.sections.map(([h, p]) => `
    <div style="margin-bottom:24px;">
      <h2 style="font-size:21px;color:#0F172A;margin-bottom:8px;">${h}</h2>
      <p style="font-size:15px;color:#334155;line-height:1.75;">${p}</p>
    </div>`).join('');

  writePage(`blog/${art.slug}`, buildShell({
    canonicalPath: `/blog/${art.slug}/`,
    title: art.title,
    description: art.desc,
    breadcrumbItems: [
      { name: 'Home', href: '/', item: 'https://digitalsnova.com/' },
      { name: 'Blog', href: '/blog/', item: 'https://digitalsnova.com/blog/' },
      { name: art.category, href: `/blog/${art.slug}/`, item: `https://digitalsnova.com/blog/${art.slug}/` }
    ],
    eyebrow: `${art.category.toUpperCase()} • ${art.readTime.toUpperCase()}`,
    h1Html: art.h1,
    heroLead: art.desc,
    bodyHtml: `
    <section class="ds-slate-section" style="padding:72px 0;">
      <div class="container" style="max-width:860px;background:#FFFFFF;border:1px solid #E2E8F0;border-radius:18px;padding:36px;">
        <div style="font-size:12.5px;color:#64748B;margin-bottom:22px;padding-bottom:14px;border-bottom:1px solid #E2E8F0;">
          Written &amp; Technically Reviewed by <strong style="color:#0F172A;">Ubaid ur Rehman</strong> (Senior SEO &amp; Shopify Engineer, DigitalsNova Karachi) &bull; Updated Dec 31, 2026
        </div>
        ${secHtml}
      </div>
    </section>`,
    extraSchema: [{
      '@type': 'BlogPosting',
      '@id': `https://digitalsnova.com/blog/${art.slug}/#article`,
      headline: art.desc,
      url: `https://digitalsnova.com/blog/${art.slug}/`,
      datePublished: '2026-12-31',
      dateModified: '2026-12-31',
      author: { '@type': 'Person', '@id': 'https://digitalsnova.com/#founder', name: 'Ubaid ur Rehman' },
      publisher: { '@id': 'https://digitalsnova.com/#organization' },
      isPartOf: { '@type': 'Blog', '@id': 'https://digitalsnova.com/blog/', url: 'https://digitalsnova.com/blog/', name: 'DigitalsNova Insights' }
    }]
  }));
});
